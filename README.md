# Weather Station Platform — Project Overview & Roadmap

**Stack:** bare-metal TM4C123GH6PM (Tiva C LaunchPad) → ESP32 gateway → MQTT → Node/Express/TS → Postgres → React admin dashboard
**v1 scope:** one DHT22 temperature reading travelling the full stack end to end.

---

## 1. What this is

A telemetry pipeline built as four loosely coupled parts. The hardware side and the web side are independent: the backend and dashboard can be built and demoed before a single real reading exists, because the MQTT contract is the only interface between them.

```
┌─────────────────────────────┐        ┌──────────────────────────┐
│  TM4C123GXL (bare metal)    │        │   ESP32 (smart gateway)  │
│                             │  UART  │                          │
│  DHT22 read on GPIO  ──►    │ 115200 │  • parses frame          │
│  (µs bit-bang, no SDK)      │ 8N1    │  • SNTP timestamp        │
│  frame → UART TX  ──►       │ ─────► │  • Wi-Fi + reconnect     │
│                             │ ◄───── │  • offline ring buffer   │
│  later: RX for commands     │        │  • MQTT publish/subscribe│
└─────────────────────────────┘        └────────────┬─────────────┘
                                                    │ MQTT 3.1.1
                                                    │ over TCP (TLS later)
                                          ┌─────────▼─────────┐
                                          │     Mosquitto     │
                                          └─────────┬─────────┘
                     ┌──────────────────────────────┼───────────────────────────┐
                     │                              │                           │
             ┌───────▼────────┐          ┌──────────▼──────────┐     ┌──────────▼─────────┐
             │  Node/Express  │◄────────►│      Postgres       │     │  dev simulator     │
             │  subscriber +  │          │  devices, readings, │     │  (fake telemetry,  │
             │  REST API      │          │  users              │     │   same topic/path) │
             └───────┬────────┘          └─────────────────────┘     └────────────────────┘
                     │ REST + SSE (JWT)
             ┌───────▼────────┐
             │  React admin   │
             │  dashboard     │
             └────────────────┘
```

**Design rule:** nothing below the MQTT broker knows or cares where a reading came from. A firmware bug and a simulator run look identical to the server. That is what keeps the two halves parallelisable.

---

## 2. Repository layout

```
weather-station/
├── firmware/                 # TM4C123 — bare metal, no HAL, no vendor SDK
│   ├── include/
│   │   ├── tm4c123gh6pm.h    # your own register/memory map (already written)
│   │   ├── uart.h
│   │   ├── gpio.h
│   │   ├── systick.h
│   │   ├── dht22.h
│   │   └── proto.h           # frame encoding shared with gateway/
│   ├── src/
│   │   ├── startup.c         # vector table, Reset_Handler, .data/.bss init
│   │   ├── main.c
│   │   ├── uart.c
│   │   ├── gpio.c
│   │   ├── systick.c         # µs delay + monotonic tick
│   │   ├── dht22.c
│   │   └── proto.c
│   ├── linker/tm4c123gh6pm.ld
│   ├── openocd/tm4c123gxl.cfg
│   ├── Makefile
│   └── README.md             # pinout table, flash/debug commands
├── gateway/                  # ESP32 (ESP-IDF or Arduino-core — pick one, see §9)
│   ├── src/{main,uart_link,mqtt_client,time_sync,buffer}.*
│   └── README.md
├── server/                   # Node + Express + TypeScript
│   ├── src/
│   │   ├── index.ts
│   │   ├── config.ts
│   │   ├── mqtt/subscriber.ts
│   │   ├── db/{pool,migrations/}
│   │   ├── routes/{auth,devices,readings,commands}.ts
│   │   ├── middleware/{auth,validate,errors}.ts
│   │   └── services/{ingest,devices}.ts
│   ├── scripts/seed-admin.ts
│   ├── test/
│   └── docker-compose.yml    # mosquitto + postgres for local dev
├── simulator/                # publishes fake telemetry to MQTT
├── web/                      # React + Vite + TypeScript
│   ├── src/{api,auth,pages,components,hooks}/
│   └── README.md
├── docs/
│   ├── protocol.md           # wire format spec (single source of truth)
│   ├── mqtt-topics.md
│   └── api.md
└── README.md
```

`docs/protocol.md` exists because two languages and two MCUs have to agree on it. Write the spec first, then implement against it on both sides.

---

## 3. Hardware bill of materials

| Item | Notes |
|---|---|
| TM4C123GXL LaunchPad | TM4C123GH6PM, 80 MHz max, on-board ICDI |
| ESP32 dev board | Any ESP32/ESP32-S3 with Wi-Fi; 3.3 V logic |
| DHT22 / AM2302 | 3.3 V–5 V supply, single-wire data |
| 4.7 kΩ–10 kΩ resistor | Pull-up on the DHT22 data line (some modules have it) |
| Jumper wires | 3 wires UART + GND common + 3 wires sensor |

Common ground between the two boards is mandatory. Both are 3.3 V logic, so no level shifting is needed.

### TM4C pin plan (verify against the LaunchPad headers before wiring)

| Function | Peripheral | Pins | Note |
|---|---|---|---|
| LED heartbeat | GPIO Port F | PF1 (red), PF2 (blue), PF3 (green) | PF1/PF2/PF3 already proven |
| User switch | GPIO Port F | PF4 (SW1), PF0 (SW2) | PF0 needs `URT`/commit unlock; optional |
| UART link to ESP32 | UART1 | PB0 (TX) → ESP32 RX, PB1 (RX) ← ESP32 TX | **Preferred** |
| DHT22 data | GPIO, e.g. PB2 | open-drain output, input read | Requires µs timing |

**Why UART1 and not UART0:** UART0 (PA0/PA1) is the ICDI virtual COM port on the LaunchPad. Keeping it free means `printf`-style debug output to a terminal still works while the ESP32 link runs on UART1. If you would rather use UART0 for the ESP32, use UART1 or UART2 (PD6/PD7) for debug instead.

### TM4C clock choice

Stay on the 16 MHz PIOSC for the DHT22 work. One cycle is 62.5 ns, which makes a calibrated busy-wait loop for the 40-bit read easy to reason about and easy to verify on a logic analyser. Moving to the PLL (80 MHz, via `RCC` + `RIS` + `CC`) is a later optimisation — do not do it in the same commit as the sensor driver.

---

## 4. Wire protocol: UART frames

Newline-delimited JSON at 115200 8N1, ASCII. It costs bytes the TM4C does not care about and buys you a link you can read with any serial terminal and reproduce from Node in five lines. Binary framing is a later optimisation if you ever need the bandwidth.

**Uplink (TM4C → ESP32), one JSON object per line:**

```json
{"v":1,"type":"telemetry","seq":42,"temp_c":23.4,"humidity_pct":48.1,"ok":true}
```

- `seq` — monotonic uint32 from boot; lets the ESP32 and the server detect drops and duplicates.
- `ok` — false means the sensor read failed (checksum mismatch or timeout); the value fields are then absent. Report failures, do not invent numbers.
- The TM4C has no RTC. **Timestamps are added by the ESP32** (SNTP) or, if SNTP is not yet up, by the server on ingest.

**Downlink (ESP32 → TM4C) — reserved for the control phase:**

```json
{"v":1,"type":"cmd","id":"c-0017","action":"reboot"}
```

The v1 firmware only needs to *receive* and ignore lines on RX, so that the RX path is already exercised. `ack` frames come in Phase 6.

Error line:

```json
{"v":1,"type":"error","code":"DHT_CHECKSUM"}
```

**Rules both sides must honour:** max line length 256 bytes, unknown `type` ignored, invalid JSON discarded with no side effects, one `\n` terminator, no pretty-printing.

---

## 5. MQTT contract

| Topic | Direction | Retained | Payload |
|---|---|---|---|
| `weather/{deviceId}/telemetry` | gateway → server | no | `{"seq":42,"ts":1735603200123,"temp_c":23.4,"humidity_pct":48.1,"ok":true,"fw":"0.1.0"}` |
| `weather/{deviceId}/status` | gateway → server | **yes** | `{"online":true,"rssi":-61,"uptime_s":812,"ip":"192.168.1.44"}` — also used as the LWT, retained `{"online":false}` |
| `weather/{deviceId}/cmd` | server → gateway | no | `{"id":"c-0017","action":"reboot","issued_by":1}` |
| `weather/{deviceId}/ack` | gateway → server | no | `{"id":"c-0017","ok":true}` |

- QoS 1 for telemetry, QoS 1 for commands, QoS 0 acceptable for status.
- Client ID = `{deviceId}`; clean session = false so a reconnect does not silently drop queued commands.
- The server subscribes to `weather/+/telemetry`, `weather/+/status`, `weather/+/ack` — never to `#`, so it does not eat its own commands.
- Broker credentials in v1: username/password on a private broker. TLS with a self-signed CA is Phase 7 work; note it as a known gap, do not forget it.

---

## 6. Backend (Node + Express + TypeScript)

**Components**

- **Ingest:** MQTT subscriber → validate payload (zod) → look up device by `deviceId` → insert reading → push to SSE subscribers. Reject and log unknown devices rather than auto-creating them.
- **Auth:** `POST /api/auth/login` with email + password → bcrypt/argon2 compare → signed JWT (HS256, short-lived, e.g. 15 min) + refresh token in an httpOnly cookie (or a single 8 h token if you want v1 minimal — the seeded-admin requirement suggests starting there).
- **Seeded admin:** `npm run seed:admin` reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the environment, hashes, upserts. No public registration route in v1.
- **Dev simulator:** `simulator/` publishes telemetry to the same topics on a timer, with a `deviceId` from an env var. The server cannot tell the difference — this is the whole reason the two tracks can proceed in parallel.

### Schema

```sql
CREATE TABLE devices (
  id          TEXT PRIMARY KEY,          -- deviceId used in MQTT topics
  name        TEXT NOT NULL,
  location    TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen   TIMESTAMPTZ
);

CREATE TABLE readings (
  id            BIGSERIAL PRIMARY KEY,
  device_id     TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  ts            TIMESTAMPTZ NOT NULL,
  temp_c        REAL,
  humidity_pct  REAL,
  ok            BOOLEAN NOT NULL,
  received_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (device_id, ts, seq_marker)   -- see note
);

CREATE INDEX readings_device_ts_idx ON readings (device_id, ts DESC);

CREATE TABLE users (
  id             SERIAL PRIMARY KEY,
  email          TEXT UNIQUE NOT NULL,
  password_hash  TEXT NOT NULL,
  role           TEXT NOT NULL DEFAULT 'admin',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

Notes: keep `seq` in the readings table (`seq INTEGER`) and make the uniqueness constraint `UNIQUE (device_id, seq)` where `seq` is stable per boot — add a `boot_id` if you want strict dedupe across reboots. `(device_id, ts DESC)` is the index every dashboard query will use.

### REST API

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | none | → `{ accessToken }` + refresh cookie |
| POST | `/api/auth/refresh` | cookie | new access token |
| POST | `/api/auth/logout` | JWT | revoke refresh cookie |
| GET | `/api/me` | JWT | current user, drives the route guard on page load |
| GET | `/api/devices` | JWT | devices + online state + last reading |
| GET | `/api/devices/:id` | JWT | one device |
| GET | `/api/devices/:id/readings?from&to&limit` | JWT | history, newest first |
| GET | `/api/devices/:id/latest` | JWT | most recent reading |
| GET | `/api/stream` | JWT (query token or cookie) | SSE: `reading`, `status` events |
| POST | `/api/devices/:id/commands` | JWT | **Phase 6** — publish to `cmd` topic |
| GET | `/api/health` | none | liveness for docker-compose / uptime checks |

SSE rather than WebSocket for live updates: one-way is all the dashboard needs, it survives proxies, and it needs no extra library. Swap later if control latency demands it.

---

## 7. Frontend (React + Vite + TypeScript)

**Pages**

1. **Login** — email/password, error states, redirect back to intended route.
2. **Dashboard** — for each device: online badge, current temperature (and later humidity/pressure/wind/rain), "last updated" relative time, sparkline of the last hour.
3. **Device detail** — big current reading, history chart with a time-range selector (1 h / 24 h / 7 d), raw readings table, and a placeholder section for controls.
4. **Settings** — admin profile, token logout. Kept deliberately thin in v1.

**Suggested libraries:** TanStack Query (server state, polling/SSE cache updates), React Router, Recharts or Chart.js for history, a small form library or plain controlled inputs. Token in memory + refresh cookie is the clean option; `localStorage` is the expedient one — pick consciously.

**Control panel (Phase 6, UI behind a flag):** `Reboot device`, `Read sensor now`, `Power cycle sensor rail`. Each button shows pending → ack → done/failed, driven by the `ack` topic. Never a fire-and-forget button.

---

## 8. Roadmap

Phases are grouped by track. Track A (hardware) and Track B (web) have no dependency on each other until Phase 5 — work whichever you feel like on a given day.

### Phase 0 — Foundations (both tracks)
- Monorepo + README, `docs/protocol.md` and `docs/mqtt-topics.md` written before any code that depends on them.
- `docker-compose.yml`: Mosquitto 2.x with a password file, Postgres 16.
- **Done when:** `docker compose up` gives a broker you can `mosquitto_pub`/`mosquitto_sub` against and a database you can `psql` into.

### Track A — Hardware

**Phase 1 — TM4C reads a DHT22 and prints it** *(the hard part; everything after this is plumbing)*
- SysTick-based `delay_us()` calibrated against a logic analyser or scope.
- DHT22 driver: start pulse ≥ 1 ms low, release, wait for the 80 µs/80 µs response, sample 40 bits, verify checksum. Retry once on failure, report `ok:false` rather than a wrong number.
- Read interval ≥ 2 s hard-coded; LED blinks on each successful read.
- UART1 init (clock, GPIO alt function, baud divisor at 16 MHz, TX/RX enable), blocking `uart_putc`, `uart_puts`, newline framing.
- **Done when:** a serial terminal on the ESP32's USB-UART (or a second adapter) shows `{"v":1,"type":"telemetry","seq":1,"temp_c":23.4,"ok":true}` every 2 s and it matches a reference thermometer within the DHT22's ±0.5 °C spec.

**Phase 2 — ESP32 smart gateway**
- UART RX ring buffer + line assembly; JSON parse; reject malformed lines.
- Wi-Fi connect with backoff; SNTP time sync; MQTT connect with LWT on `status`.
- Publish telemetry; on broker/Wi-Fi loss, buffer readings (ring buffer, e.g. 200 entries) and flush on reconnect with original timestamps.
- **Done when:** the board runs standalone for 24 h, telemetry arrives in a terminal subscriber, unplugging the router for 10 minutes loses no readings, and `status` flips to offline via LWT.

**Phase 2.5 — (optional) logic analyser captures** of the UART line and DHT22 bus saved under `docs/captures/` for the README.

### Track B — Web

**Phase 3 — Backend**
- Express + TS skeleton, config from env, health route, structured logging.
- Migrations, seed-admin script, login + JWT middleware, `/api/me`.
- MQTT subscriber → ingest service → Postgres; device status cache from retained `status`.
- Readings endpoints.
- Simulator publishing fake telemetry.
- **Done when:** with only Docker and the simulator running, `curl` against login → devices → readings returns data that a human reading the simulator log would recognise.

**Phase 4 — Dashboard**
- Vite + TS, router with a protected-route wrapper, login page calling the real API.
- Dashboard cards fed by `/api/devices`, history chart fed by `/readings`, SSE hook updating current values without a refresh.
- **Done when:** logging in shows a simulated device going live, values ticking, chart filling, and logging out closes everything behind the guard.

### Phase 5 — Integration
- Boards wired (common ground, UART1 ↔ ESP32 UART2), firmware flashed via OpenOCD, gateway configured with broker IP and a `deviceId`, row inserted in `devices`.
- End-to-end run: breathe on the DHT22 and watch the dashboard change. Unplug power, confirm LWT goes offline within the keepalive window.
- Write `docs/bring-up.md`: the wiring, commands and gotchas that made it work, so it can be repeated.
- **Done when:** a real sensor reading is visible in the browser within 2 s of being taken, and a full power cycle recovers without manual steps.

### Phase 6 — More sensors, then controls
- **Sensors:** tipping-bucket rain gauge (GPIO interrupt, pulse counter, mm per tip), anemometer (pulse counting over a known window, m/s), wind vane (ADC or reed codes). Each gets: a new field in the telemetry schema, a DB column, a card, a chart. Keep `ok` per sensor, not per device.
- **Controls:** gateway subscribes to `cmd`, forwards the line to TM4C UART RX, TM4C dispatches by `action` and replies with `ack`. First actions: `read_now` (safe, testable), then `reboot` via a watchdog or `SYSRESETREQ`. Power-off of hardware needs a relay/MOSFET on a GPIO — plan the board change before promising the feature.
- **Done when:** a command from the dashboard round-trips to a visible `ack` and every action has a timeout + failure path in the UI.

### Phase 7 — Hardening
- TM4C watchdog timer; brown-out/recovery behaviour; gateway heap and disconnect tests over days.
- TLS on MQTT (self-signed CA), dashboard over HTTPS, refresh-token rotation, rate limiting on login.
- Backups for Postgres; retention/downsampling policy for readings; uptime monitoring on `/api/health`.

---

## 9. Open decisions to settle before they bite

| Decision | Recommendation | Why it matters |
|---|---|---|
| ESP32 toolchain: ESP-IDF vs Arduino core | ESP-IDF if you already live in C and want the LWT/reconnect control; Arduino if you want it working this week | Changes `gateway/` layout and how much of the reconnect logic you write yourself |
| ESP32 UART pin pair | Any free pair, e.g. GPIO16/17 on classic ESP32 | Avoid the strapping pins and the UART0 console |
| DHT22 sensor failures | Report `ok:false`, never a stale value | A dashboard that shows yesterday's temperature as current is worse than one showing "sensor error" |
| Time source before SNTP is up | Server stamps on ingest using `received_at` | Avoids 1970 timestamps sneaking into history |
| Broker location | Local Docker for dev; Pi or a small VPS for integration | The gateway's broker IP must be reachable from Wi-Fi, not `localhost` |
| Token lifetime | Start with one 8 h access token, add refresh in Phase 7 | Keeps Phase 3 small without painting you into a corner |
| How the dashboard talks to the API in dev | Vite proxy `/api` → `localhost:4000` | No CORS config, no hard-coded hosts |

---

## 10. Definition of done for v1

- [ ] TM4C reads DHT22, reports `ok:true/false`, sends a well-formed frame every 2 s over UART1.
- [ ] ESP32 timestamps, publishes to MQTT, survives Wi-Fi loss without losing readings.
- [ ] Server ingests, stores, serves history and latest, rejects unauthenticated requests.
- [ ] Seeded admin can log in; the dashboard shows live temperature and a history chart; logout works.
- [ ] `docker compose up` + `npm run dev` in `server/` and `web/` + simulator = a working demo on a fresh machine, documented in the README.
- [ ] A real reading from the board appears in the browser without touching the simulator.

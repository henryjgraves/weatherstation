#include "hardware/LEDColors.h"
#include "hardware/memory.h"
#include "drivers/gpio/gpio.h"
#include "drivers/system/system.h"

const int fastDelay = 50;
const int shortDelay = 200;
const int longDelay = 2000;

void SetLED (uint32_t value, int delay) {
    *GetRegister(GPIO_PORTF_DATA) = value;
    Delay(delay);
}

void InitializePort(uint32_t PortBase, uint32_t PortClock, uint32_t PinDirConfig, uint32_t PinDenConfig) {
  SetGPIOPortClock(PortClock, ON);
  SetPortPinDirections(PortBase + GPIO_DIR_OFFSET, PinDirConfig);
  SetPortDigitalEnabled(PortBase + GPIO_DEN_OFFSET, PinDenConfig);
}

int main (void) {

  SetGPIOPortClock(GPIO_PORT_F_CLOCK, ON);
  SetPortPinDirections(GPIO_PORTF_DIR, GPIO_PIN_1_IN | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT);
  SetPortDigitalEnabled(GPIO_PORTF_DEN, GPIO_PIN_1_OUT | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT);
  SetLED(BLUE, 100);

  // uint32_t direction = GPIO_PIN_1_IN | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
  // uint32_t digitalEnable = GPIO_PIN_1_OUT | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
  // InitializePort(GPIO_PORTF_BASE_APB, GPIO_PORT_F_CLOCK, direction, digitalEnable);

  // *GetRegister(GPIO_PORTF_LOCK) = GPIO_UNLOCK;
  // *GetRegister(GPIO_PORTF_COMMIT) |= (1u << 0);
  // *GetRegister(GPIO_PORTF_AFSEL) = 0x00;

  // need to debug these api functions
  // DisablePortFLEDPins();
  // SetGPIOPortClock(GPIO_CLOCK_RESET);


  int count = 0;
  while (GPIOPortClockEnabled(GPIO_PORT_F_CLOCK) && count != 5) {
    SetLED(WHITE, 50);
    SetLED(BLUE, 50);
    SetLED(WHITE, 50);
    count++;
  }

  // SetGPIOPortClock(GPIO_PORT_D_CLOCK_BITMASK)
  SetGPIOPortClock(GPIO_PORT_D_CLOCK, ON);
  SetPortPinDirections(GPIO_PORT_D_BASE + GPIO_DIR_OFFSET, GPIO_PIN_1_OUT);
  SetPortDigitalEnabled(GPIO_PORT_D_BASE + GPIO_DEN_OFFSET, GPIO_PIN_1_OUT);

  while (GPIOPortClockEnabled(GPIO_PORT_D_CLOCK)) {
    SetLED(GREEN, shortDelay);
    *GetRegister(GPIO_PORT_D_DATA) = 0xFF;
  }

  return 0;
}


#include <stdint.h>
#include "hardware/memory.h"
#include "hardware/driver.h"
#include "hardware/LEDColors.h"

const int fastDelay = 100;
const int shortDelay = 200;
const int longDelay = 2000;

void SetLED (uint32_t value, int delay) {
    *GetRegister(GPIO_PORTF_DATA) = value;
    Delay(delay);
}

int main (void) {

  SetGPIOPortClock(GPIO_PORTF_CLOCK_BITMASK);
  EnablePortFLEDPins();

  *GetRegister(GPIO_PORTF_LOCK) = GPIO_UNLOCK;
  *GetRegister(GPIO_PORTF_COMMIT) |= (1u << 0);
  *GetRegister(GPIO_PORTF_AFSEL) = 0x00;

  // need to debug these api functions
  // DisablePortFLEDPins();
  // SetGPIOPortClock(GPIO_CLOCK_RESET);

  SetLED(WHITE, 0);
  Delay(longDelay);

  int count = 0;

  while (GPIOPortClockEnabled(GPIO_PORTF_CLOCK_BITMASK) && count != 10) {
    SetLED(BLUE, fastDelay);
    SetLED(OFF, fastDelay);
    SetLED(GREEN, fastDelay);
    count++;
  }

  SetLED(OFF, shortDelay);

  SetLED(GREEN, longDelay);
  SetLED(BLUE, fastDelay);
  SetLED(WHITE, fastDelay);
  SetLED(OFF, 0);


  return 0;
}


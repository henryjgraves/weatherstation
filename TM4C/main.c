#include <stdint.h>
#include "hardware/memory.h"
#include "hardware/driver.h"
#include "hardware/LEDColors.h"


int main (void) {
  volatile uint32_t* GPIO_PortFDataRegPtr = GetRegisterPtr(GPIO_PORTF_BASE_APB + 0x038U);

  Delay(1000);
  SetGPIOPortClock(GPIO_PORTF_CLOCK_BITMASK);
  EnablePortFLEDPins();
  Delay(1000);
  *GPIO_PortFDataRegPtr = 0xFF;
  Delay(1000);
  DisablePortFLEDPins();
  SetGPIOPortClock(GPIO_CLOCK_RESET);


  while (GPIOPortClockEnabled(GPIO_PORTF_CLOCK_BITMASK)) {


  }

  return 0;
}


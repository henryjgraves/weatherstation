#ifndef __GPIO_DRIVER__
#define __GPIO_DRIVER__

#include <stdint.h>
#include "../../hardware/memory.h"

void SetGPIOPortClock(uint32_t PortClock, uint32_t State);
int GPIOPortClockEnabled(uint32_t PortClock);
void EnablePortFLEDPins();
void SetPortPinDirections(uint32_t PortDirectionAddress, uint32_t PinDirectionValues);
void SetPortDigitalEnabled(uint32_t PortDigitalEnableAddress, uint32_t PinDigitalEnableValues);
void DisablePortFLEDPins();

#endif // __GPIO_DRIVER__
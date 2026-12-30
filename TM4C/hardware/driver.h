#ifndef DRIVER_H
#define DRIVER_H

#include <stdint.h>

volatile uint32_t* GetRegisterPtr(uint32_t RegisterMemoryLocation);

void SetGPIOPortClock(uint32_t PortClockBitMask);
void DisableGPIOPortClock(uint32_t PortClockBitMask);
int GPIOPortClockEnabled(uint32_t PortClockBitMask);
void Delay(int ms);

void EnablePortFLEDPins();
void DisablePortFLEDPins();

#endif // DRIVER_H
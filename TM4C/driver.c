#include "hardware/driver.h"
#include "hardware/memory.h"

volatile uint32_t* GetRegisterPtr(uint32_t RegisterMemoryLocation) {
  return (volatile uint32_t *)(RegisterMemoryLocation);
}

void SetGPIOPortClock(uint32_t PortClockBitMask) {
  volatile uint32_t* RCGCGPIO = GetRegisterPtr(GPIO_CLOCK_BASE + GPIO_CLOCK_OFFSET);
  *RCGCGPIO |= PortClockBitMask;
  (void)*RCGCGPIO;
}

void DisableGPIOPortClock(uint32_t PortClockBitMask) {
  volatile uint32_t* RCGCGPIO = GetRegisterPtr(GPIO_CLOCK_BASE + GPIO_CLOCK_OFFSET);
  if (!PortClockBitMask) {
    *RCGCGPIO |= RESET;
  } else {
    *RCGCGPIO |= PortClockBitMask;
  }
  (void)*RCGCGPIO;
}

int GPIOPortClockEnabled(uint32_t PortClockBitMask) {
  volatile uint32_t* RCGCGPIO = GetRegisterPtr(GPIO_CLOCK_BASE + GPIO_CLOCK_OFFSET);
  return (*RCGCGPIO & PortClockBitMask);
}

void Delay(int ms) {
  for (int i = 0; i < ms*1000; i++);
}

// specific to Port F
void EnablePortFLEDPins() {
  volatile uint32_t* GPIO_PortFDirRegPtr = GetRegisterPtr(GPIO_PORTF_DIR);
  volatile uint32_t* GPIO_PortFDenRegPtr = GetRegisterPtr(GPIO_PORTF_DEN);

  if (GPIOPortClockEnabled(GPIO_PORTF_CLOCK_BITMASK)) {
    // Set Pins 1-3 as output, enable pins as digital
    *GPIO_PortFDirRegPtr |= GPIO_PIN_1_OUT | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
    *GPIO_PortFDenRegPtr |= GPIO_PIN_1_OUT | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
  }
}

void DisablePortFLEDPins() {
  volatile uint32_t* GPIO_PortFDirRegPtr = GetRegisterPtr(GPIO_PORTF_DIR);
  volatile uint32_t* GPIO_PortFDenRegPtr = GetRegisterPtr(GPIO_PORTF_DEN);
  // Reset registers
  *GPIO_PortFDirRegPtr |= RESET;
  *GPIO_PortFDenRegPtr |= RESET;
}



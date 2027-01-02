#include "gpio.h"


void SetGPIOPortClock(uint32_t PortClock, uint32_t State) {
  volatile uint32_t* RCGCGPIO = GetRegister(GPIO_CLOCK);
  *RCGCGPIO |= (State << PortClock);
  (void)*RCGCGPIO;
}


int GPIOPortClockEnabled(uint32_t PortClock) {
  volatile uint32_t* RCGCGPIO = GetRegister(GPIO_CLOCK);
  return (*RCGCGPIO & (1ul << PortClock));
}

// specific to Port F
void EnablePortFLEDPins() {
  volatile uint32_t* GPIO_PortFDirRegPtr = GetRegister(GPIO_PORTF_DIR);
  volatile uint32_t* GPIO_PortFDenRegPtr = GetRegister(GPIO_PORTF_DEN);

  if (GPIOPortClockEnabled(GPIO_PORTF_CLOCK_BITMASK)) {
    // Set Pins 1-3 as output, enable pins as digital
    // pin 1 (red LED) is set as input to disable it because it's BORKEN.
    *GPIO_PortFDirRegPtr |= GPIO_PIN_1_IN | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
    *GPIO_PortFDenRegPtr |= GPIO_PIN_1_OUT | GPIO_PIN_2_OUT | GPIO_PIN_3_OUT;
  }
}

void SetPortPinDirections(uint32_t PortDirectionAddress, uint32_t PinDirectionValues) {
  *GetRegister(PortDirectionAddress) |= PinDirectionValues;
}

void SetPortDigitalEnabled(uint32_t PortDigitalEnableAddress, uint32_t PinDigitalEnableValues) {
  *GetRegister(PortDigitalEnableAddress) |= PinDigitalEnableValues;
}

void DisablePortFLEDPins() {
  volatile uint32_t* GPIO_PortFDirRegPtr = GetRegister(GPIO_PORTF_DIR);
  volatile uint32_t* GPIO_PortFDenRegPtr = GetRegister(GPIO_PORTF_DEN);
  // Reset registers
  *GPIO_PortFDirRegPtr |= RESET;
  *GPIO_PortFDenRegPtr |= RESET;
}



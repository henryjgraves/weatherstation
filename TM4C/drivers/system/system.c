#include "system.h"

volatile uint32_t* GetRegister(uint32_t RegisterMemoryLocation) {
  return (volatile uint32_t *)(RegisterMemoryLocation);
}

void Delay(int ms) {
  for (int i = 0; i < ms*1000; i++);
}
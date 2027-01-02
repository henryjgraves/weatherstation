#ifndef __SYSTEM_DRIVER__
#define __SYSTEM_DRIVER__

#include "../../hardware/memory.h"

volatile uint32_t* GetRegister(uint32_t RegisterMemoryLocation);
void Delay(int ms);

#endif
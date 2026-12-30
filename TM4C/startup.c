/* Minimal startup for TM4C123GH6PM (Cortex-M4F), vector table at 0x0 */
#include <stdint.h>

extern uint32_t _estack;                 /* from linker script */
extern uint32_t _sidata, _sdata, _edata; /* .data load/ram addrs */
extern uint32_t _sbss, _ebss;

void Reset_Handler(void) __attribute__((noreturn));

static __attribute__((noreturn)) void Default_Handler(void) { for (;;) ; }

/* Anything unhandled just hangs */
#define WEAK(name) void name(void) __attribute__((weak, alias("Default_Handler")))
WEAK(NMI_Handler);        WEAK(HardFault_Handler);
WEAK(MemManage_Handler);  WEAK(BusFault_Handler);
WEAK(UsageFault_Handler); WEAK(SVC_Handler);
WEAK(DebugMon_Handler);   WEAK(PendSV_Handler);
WEAK(SysTick_Handler);

/* First 16 vectors (the ARM core ones). Device IRQs would be appended here. */
__attribute__((section(".isr_vector"), used))
const void *const vectors[] = {
    &_estack,             /* 0: initial stack pointer */
    Reset_Handler,        /* 1: reset */
    NMI_Handler,          /* 2 */
    HardFault_Handler,    /* 3 */
    MemManage_Handler,    /* 4 */
    BusFault_Handler,     /* 5 */
    UsageFault_Handler,   /* 6 */
    0, 0, 0, 0,           /* 7-10: reserved */
    SVC_Handler,          /* 11 */
    DebugMon_Handler,     /* 12 */
    0,                    /* 13: reserved */
    PendSV_Handler,       /* 14 */
    SysTick_Handler,      /* 15 */
};

__attribute__((noreturn)) void Reset_Handler(void)
{
    uint32_t *src = &_sidata;
    for (uint32_t *d = &_sdata; d < &_edata; ) *d++ = *src++; /* copy .data */
    for (uint32_t *d = &_sbss;  d < &_ebss;  ) *d++ = 0;      /* zero .bss */

    extern int main(void);
    main();

    for (;;) ;
}
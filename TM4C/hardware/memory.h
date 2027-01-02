#ifndef MEMORY_MAP_H
#define MEMORY_MAP_H

#define NULL                  (0x0UL)

#define RESET                 (0x00000000UL)

#define ON                    (1ul)
#define OFF                   (0ul)

/**
  The base (starting) address for flash memory
*/
#define FLASH_BASE_ADDR       (0x00000000UL)

/**
  The end of the flash memory definition
*/
#define FLASH_END_ADDR        (0x00030000UL)

/**
  The beginning of SRAM memory
*/
#define SRAM_BASE_ADDR        (0x20000000UL)

/**
  The beginning of memory for peripherals
*/
#define PERIPH_BASE_ADDR      (0x40000000UL)

/**
  GPIO Run Mode Clock Gating Control Register (RCGCGPIO)
*/
#define GPIO_CLOCK_BASE           (0x400FE000UL)
#define GPIO_CLOCK_OFFSET         (0x608UL)
#define GPIO_CLOCK_RESET          (0x00000000UL)
#define GPIO_CLOCK                (GPIO_CLOCK_BASE + GPIO_CLOCK_OFFSET)


/**
  GPIO Data Offset (same for all gpio ports)
*/
// 0x38?
#define GPIODATA              (0x00000000UL)

/**
  GPIO Lock Value
*/
#define GPIO_UNLOCK           (0x4C4F434BUL)

/**
  GPIO Pin Definitions

  We can use these definitions for ALL GPIO ports as they follow
  the same standard. "pins" are defined on each register as bits
  0 - 7? 
  So, GPIO_DIR_PIN_1 == GPIO_PIN_1,
      GPIO_DEN_PIN_1 == GPIO_PIN_1, etc.. 
  example:
    GPIO_F_DIR_REG |= GPIO_PIN_1 // sets direction of pin 1 on gpio port F to output
    GPIO_F_DEN_REG |= GPIO_PIN_1 // sets digital enable to true for gpio port F.
*/
#define GPIO_PIN_1_OUT    (1ul << 1)
#define GPIO_PIN_2_OUT    (1ul << 2)
#define GPIO_PIN_3_OUT    (1ul << 3)

#define GPIO_PIN_1_IN     (0ul << 1)
#define GPIO_PIN_2_IN     (0ul << 2)
#define GPIO_PIN_3_IN     (0ul << 3)


/**
  GPIO PORT OFFSETS
*/
#define GPIO_DIR_OFFSET     (0x400U)
#define GPIO_DEN_OFFSET     (0x51CU)
#define GPIO_LOCK_OFFSET    (0x520U)
#define GPIO_COMMIT_OFFSET  (0x524U)
#define GPIO_AFSEL_OFFSET   (0x420U)

/**
  GPIO PORT F
*/
#define GPIO_PORTF_BASE_APB       (0x40025000UL)
// #define GPIO_PORTF_BASE_AHB       (0x4005D000UL) // not using
#define GPIO_PORTF_CLOCK_BITMASK  (1ul << 5)
#define GPIO_PORT_F_CLOCK         (5)
#define GPIO_PORTF_DIR            (GPIO_PORTF_BASE_APB + GPIO_DIR_OFFSET)
#define GPIO_PORTF_DEN            (GPIO_PORTF_BASE_APB + GPIO_DEN_OFFSET)
#define GPIO_PORTF_LOCK           (GPIO_PORTF_BASE_APB + GPIO_LOCK_OFFSET)
#define GPIO_PORTF_COMMIT         (GPIO_PORTF_BASE_APB + GPIO_COMMIT_OFFSET)
#define GPIO_PORTF_AFSEL          (GPIO_PORTF_BASE_APB + GPIO_AFSEL_OFFSET)
#define GPIO_PORTF_DATA_OFFSET    (0x38U)

#define GPIO_PORTF_DATA           (GPIO_PORTF_BASE_APB + GPIO_PORTF_DATA_OFFSET)

/**
  GPIO Port D 
*/
#define GPIO_PORT_D_BASE          (0x40007000UL)
#define GPIO_PORT_D_CLOCK              (3)
#define GPIO_PORT_D_DATA          (GPIO_PORT_D_BASE + 0x098UL)

/**
  SysTick Control and Status Register
*/
#define STCTRL_REG_BASE       (0xE000E000UL)
#define STCTRL_REG_OFFSET     (0x010UL)
#define STCTRL_RESET          (0x00000004UL)


/**
  16/32-bit General-Purpose Timer Run Mode Clock Gating Control (RCGCTIMER), offset 0x604
*/
#define RCGCTIMER_BASE        (0x400FE000UL)
#define RCGCTIMER_OFFSET      (0x604U)

/**
  RCGCPWM
  Pulse Width Modulator Run Mode Clock Gating Control
*/
#define RCGCPWM_BASE          (0x400FE000UL)
#define RCGCPWM_OFFSET        (0x640U)
#define RCGCPWM_PWM0          (0)
#define RCGCPWM_PWM1          (1)

#endif // MEMORY_MAP_H


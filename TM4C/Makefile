TARGET := main
BUILD  := build

CFLAGS  := -mcpu=cortex-m4 -mthumb 
CFLAGS 	+= -mfloat-abi=hard -mfpu=fpv4-sp-d16   # add when you actually use floats
CFLAGS  += -std=c11 -O0 -g -ffreestanding -fno-builtin
CFLAGS  += -ffunction-sections -fdata-sections -Wall -Wextra

LDFLAGS := -mcpu=cortex-m4 -mthumb
LDFLAGS += -T linker.ld -nostdlib
LDFLAGS += -Wl,--gc-sections -Wl,-Map=$(BUILD)/$(TARGET).map

SRC := startup.c main.c driver.c
OBJ := $(addprefix $(BUILD)/,$(SRC:.c=.o))

all: $(BUILD)/$(TARGET).bin
	arm-none-eabi-size $(BUILD)/$(TARGET).elf

$(BUILD)/%.o: %.c
	@mkdir -p $(BUILD)
	arm-none-eabi-gcc $(CFLAGS) -c $< -o $@

$(BUILD)/$(TARGET).elf: $(OBJ) linker.ld
	arm-none-eabi-gcc $(CFLAGS) $(LDFLAGS) -o $@ $(OBJ)

$(BUILD)/$(TARGET).bin: $(BUILD)/$(TARGET).elf
	arm-none-eabi-objcopy -O binary $< $@

clean:
	rm -rf $(BUILD)

flash: $(BUILD)/$(TARGET).bin
	openocd -f board/ti_ek-tm4c123gxl.cfg \
	        -c "program $(BUILD)/$(TARGET).bin verify reset exit"
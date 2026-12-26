/*
 * 《程序设计与计算思维（基于C语言）》附录 B/D/E
 * 知识点：枚举 enum、typedef 自定义类型、6种位运算符 (& | ^ ~ << >>) 实战技巧
 */
#include <stdio.h>

typedef enum { MON = 1, TUE, WED, THU, FRI, SAT, SUN } Weekday;

Weekday next_day(Weekday d) {
    return (Weekday)((d % 7) + 1);
}

void print_binary_8(unsigned char v) {
    for (int i = 7; i >= 0; i--) {
        putchar(((v >> i) & 1) ? '1' : '0');
    }
}

int main(void) {
    Weekday today = SUN;
    printf("今天=%d, 明天=%d\n", today, next_day(today));

    /* 位运算高频考点 */
    unsigned int x = 0xAC; /* 1010 1100 */
    printf("x 的二进制: ");
    print_binary_8((unsigned char)x);
    printf("\n");

    /* 1. 判断奇偶: (n & 1) */
    printf("17 & 1 = %u (1为奇, 0为偶)\n", 17u & 1u);
    /* 2. 异或无临时变量交换 */
    int a = 15, b = 27;
    a ^= b; b ^= a; a ^= b;
    printf("异或交换后: a=%d, b=%d\n", a, b);
    /* 3. 取低4位、将第2位置1、将第3位清0 */
    printf("低4位 = 0x%X\n", x & 0x0F);
    printf("第0位置1 = 0x%X\n", x | (1u << 0));
    printf("第2位清0 = 0x%X\n", x & ~(1u << 2));
    /* 4. 消去二进制最低位的1: n & (n - 1)，常用于判断 2 的幂或统计1的个数 */
    unsigned int n = 16;
    printf("%u 是否为2的幂: %s\n", n, (n > 0 && (n & (n - 1)) == 0) ? "是" : "否");
    return 0;
}

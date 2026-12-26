/*
 * 《程序设计与计算思维（基于C语言）》例 4.3-15 & 实践第3章递归专题
 * 知识点：函数递归调用栈、递归终止条件、阶乘 / 十进制转任意进制 / 从高位到低位打印整数各位
 */
#include <stdio.h>

unsigned long long fact(int n) {
    if (n <= 1) return 1ULL;
    return (unsigned long long)n * fact(n - 1);
}

/* 递归将十进制非负整数转为 base (2~16) 进制输出 */
void print_base(unsigned int n, int base) {
    if (n >= (unsigned int)base) {
        print_base(n / (unsigned int)base, base);
    }
    int r = (int)(n % (unsigned int)base);
    putchar(r < 10 ? ('0' + r) : ('A' + r - 10));
}

/* 递归按高位到低位拆分打印整数各位数字 */
void print_digits(int n) {
    if (n < 0) {
        putchar('-');
        /* 防止 INT_MIN 取反溢出 */
        unsigned int un = (unsigned int)(-(long long)n);
        if (un >= 10) print_digits((int)(un / 10));
        printf("%u ", un % 10);
        return;
    }
    if (n >= 10) {
        print_digits(n / 10);
    }
    printf("%d ", n % 10);
}

int main(void) {
    int n = 10, val = 255;
    printf("请输入两个整数(n用于求阶乘, val用于进制和拆位演示): ");
    if (scanf("%d %d", &n, &val) != 2) {
        n = 10;
        val = 255;
    }
    printf("%d! = %llu\n", n, fact(n));
    printf("%d 的十六进制: ", val);
    print_base((unsigned int)(val < 0 ? -val : val), 16);
    printf("\n%d 按位拆分: ", val);
    print_digits(val);
    printf("\n");
    return 0;
}

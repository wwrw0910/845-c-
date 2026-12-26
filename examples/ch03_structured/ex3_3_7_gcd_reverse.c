/*
 * 《程序设计与计算思维（基于C语言）》例 3.3-7 & 例 3.3-8
 * 知识点：while 与 do-while 循环、辗转相除法(欧几里得算法)、整数按位拆解逆序
 */
#include <stdio.h>

int gcd(int a, int b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int reverse_int(int n) {
    int sign = (n < 0) ? -1 : 1;
    unsigned int un = (n < 0) ? (unsigned int)(-(long long)n) : (unsigned int)n;
    int rev = 0;
    do {
        rev = rev * 10 + (int)(un % 10);
        un /= 10;
    } while (un != 0);
    return sign * rev;
}

int main(void) {
    int a, b, num;
    printf("请输入两个正整数求最大公约数，以及一个待逆序整数: ");
    if (scanf("%d %d %d", &a, &b, &num) != 3) {
        return 1;
    }
    printf("gcd(%d, %d) = %d\n", a, b, gcd(a, b));
    printf("reverse(%d) = %d\n", num, reverse_int(num));
    return 0;
}

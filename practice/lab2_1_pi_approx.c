/*
 * 《计算机程序设计学习实践（基础版）》第2章 2.2.1 例1：求 π 的近似值
 * 知识点：莱布尼茨级数 π/4 = 1 - 1/3 + 1/5 - 1/7 + ...，整数除法 1/n 与浮点除法 1.0/n 陷阱
 */
#include <stdio.h>
#include <math.h>

int main(void) {
    double eps = 1e-6;
    double sum = 0.0, term = 1.0;
    int sign = 1;
    long denom = 1;

    while (fabs(term) >= eps) {
        sum += term;
        sign = -sign;
        denom += 2;
        term = sign * 1.0 / denom; /* 注意必须用 1.0，避免整数除法截断为 0 */
    }

    printf("当精度 eps = %.0e 时，pi ≈ %.6f (共累加 %ld 项)\n",
           eps, 4.0 * sum, (denom + 1) / 2);
    return 0;
}

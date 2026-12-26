/*
 * 《程序设计与计算思维（基于C语言）》例 3.3-4
 * 知识点：多分支 if-else、浮点零值判断 (fabs(x) < eps)、求根公式与复数根处理
 * 功能：求解一元二次方程 ax^2 + bx + c = 0
 */
#include <stdio.h>
#include <math.h>

#define EPS 1e-6

int main(void) {
    double a, b, c;
    printf("请输入一元二次方程系数 a b c: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3) {
        return 1;
    }

    if (fabs(a) < EPS) {
        if (fabs(b) < EPS) {
            printf("非有效方程\n");
        } else {
            printf("退化为一元一次方程，解 x = %.4f\n", -c / b);
        }
    } else {
        double disc = b * b - 4.0 * a * c;
        if (disc > EPS) {
            double x1 = (-b + sqrt(disc)) / (2.0 * a);
            double x2 = (-b - sqrt(disc)) / (2.0 * a);
            printf("两个不等实根: x1 = %.4f, x2 = %.4f\n", x1, x2);
        } else if (fabs(disc) <= EPS) {
            printf("两个相等实根: x1 = x2 = %.4f\n", -b / (2.0 * a));
        } else {
            double real = -b / (2.0 * a);
            double imag = sqrt(-disc) / (2.0 * a);
            printf("两个共轭复根: %.4f + %.4fi, %.4f - %.4fi\n", real, imag, real, imag);
        }
    }
    return 0;
}

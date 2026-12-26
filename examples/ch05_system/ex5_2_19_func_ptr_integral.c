/*
 * 《程序设计与计算思维（基于C语言）》例 5.2-18 & 例 5.2-19
 * 知识点：函数指针 (double (*f)(double)) 作参数、一元函数定积分的梯形法数值求解
 */
#include <stdio.h>
#include <math.h>

double integral(double (*f)(double), double a, double b) {
    int n = 1000;
    double h = (b - a) / n;
    double s = (f(a) + f(b)) / 2.0;
    for (int i = 1; i < n; i++) {
        s += f(a + i * h);
    }
    return s * h;
}

double square_fn(double x) {
    return x * x;
}

int main(void) {
    double y1 = integral(sin, 0.0, 1.0);
    double y2 = integral(cos, 0.0, 2.0);
    double y3 = integral(exp, 0.0, 3.5);
    double y4 = integral(square_fn, 0.0, 3.0); /* 理论值 = 9.0 */

    printf("∫[0,1] sin(x)dx ≈ %.6f\n", y1);
    printf("∫[0,2] cos(x)dx ≈ %.6f\n", y2);
    printf("∫[0,3.5] exp(x)dx ≈ %.6f\n", y3);
    printf("∫[0,3] x^2 dx ≈ %.6f (理论值 9.0)\n", y4);
    return 0;
}

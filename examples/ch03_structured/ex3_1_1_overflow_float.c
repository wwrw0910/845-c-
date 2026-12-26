/*
 * 《程序设计与计算思维（基于C语言）》例 3.1-1 ~ 3.1-3
 * 知识点：sizeof 编译时求值、整数溢出、浮点数精度误差与 fabs 比较
 */
#include <stdio.h>
#include <limits.h>
#include <math.h>

int main(void) {
    int a = 10;
    /* sizeof 不会真正计算括号内的表达式，只在编译时推导类型大小 */
    printf("sizeof(int)=%zu, sizeof(a=a+1)=%zu, a=%d\n",
           sizeof(int), sizeof(a = a + 1), a);
    printf("sizeof(a+3.0)=%zu (隐式转换为 double)\n", sizeof(a + 3.0));

    /* 有符号整型溢出与无符号截断 */
    int max_i = INT_MAX;
    unsigned short us = (unsigned short)-1;
    printf("INT_MAX = %d, INT_MAX + 1u = %u, (unsigned short)-1 = %u\n",
           max_i, (unsigned int)max_i + 1u, us);

    /* 浮点数精度误差：不能直接用 == 比较两个浮点数 */
    float f = 0.1f;
    double d = 0.1;
    printf("float 0.1 = %.10f, double 0.1 = %.17f\n", f, d);
    printf("f == 0.1 ? %d, fabs(d - 0.1) < 1e-9 ? %d\n",
           (f == 0.1), (fabs(d - 0.1) < 1e-9));
    return 0;
}

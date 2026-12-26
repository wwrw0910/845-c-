/*
 * 《程序设计与计算思维（基于C语言）》例 5.2-1 & 例 5.2-2 & 例 5.2-8
 * 知识点：指针作函数参数实现“多返回值”（交换两数、拆解浮点数整数与小数部分）、动态内存返回指针
 */
#include <stdio.h>
#include <stdlib.h>

void swap_int(int *p, int *q) {
    int tmp = *p;
    *p = *q;
    *q = tmp;
}

void split_float(double x, long *int_part, double *frac_part) {
    *int_part = (long)x;
    *frac_part = x - (double)(*int_part);
}

int *create_seq(int n) {
    int *buf = (int *)malloc((size_t)n * sizeof(int));
    if (!buf) return NULL;
    for (int i = 0; i < n; i++) {
        buf[i] = (i + 1) * 10;
    }
    return buf; /* 动态分配在堆区，函数返回后依然有效；切勿返回局部变量地址！ */
}

int main(void) {
    int x = 3, y = 7;
    swap_int(&x, &y);
    printf("交换后: x=%d, y=%d\n", x, y);

    double val = 123.456;
    long ip = 0;
    double fp = 0.0;
    split_float(val, &ip, &fp);
    printf("%.3f 拆分 -> 整数部分=%ld, 小数部分=%.3f\n", val, ip, fp);

    int *seq = create_seq(5);
    if (seq) {
        printf("堆区动态数组: ");
        for (int i = 0; i < 5; i++) printf("%d ", seq[i]);
        printf("\n");
        free(seq);
    }
    return 0;
}

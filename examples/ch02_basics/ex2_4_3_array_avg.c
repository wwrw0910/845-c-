/*
 * 《程序设计与计算思维（基于C语言）》例 2.4-3 / 2.4-4
 * 知识点：一维数组初始化、数组下标从 0 开始、循环遍历与正数过滤求平均值
 * 功能：从键盘读取 8 个实数（支持负数过滤，对应课后第 8 题拓展）
 */
#include <stdio.h>

#define N 8

int main(void) {
    double a[N] = {0};
    double sum = 0.0;
    int pos_count = 0;

    printf("请输入 %d 个实数: ", N);
    for (int i = 0; i < N; i++) {
        if (scanf("%lf", &a[i]) != 1) {
            printf("读取失败\n");
            return 1;
        }
        if (a[i] > 0) {
            sum += a[i];
            pos_count++;
        }
    }

    if (pos_count > 0) {
        printf("正数共有 %d 个，平均值 = %.2f\n", pos_count, sum / pos_count);
    } else {
        printf("没有输入正数\n");
    }
    return 0;
}

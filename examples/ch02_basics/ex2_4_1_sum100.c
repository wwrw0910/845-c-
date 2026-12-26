/*
 * 《程序设计与计算思维（基于C语言）》例 2.4-1
 * 知识点：for 循环控制结构、累加器初始化、循环终止条件边界 (i == 101)
 * 功能：计算 1 + 2 + ... + 100 的和
 */
#include <stdio.h>

int main(void) {
    int i, sum = 0;

    for (i = 1; i <= 100; i++) {
        sum += i;
    }

    printf("1 到 100 的累加和 sum = %d (循环结束时 i = %d)\n", sum, i);
    return 0;
}

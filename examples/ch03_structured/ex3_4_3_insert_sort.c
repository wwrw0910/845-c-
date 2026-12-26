/*
 * 《程序设计与计算思维（基于C语言）》例 3.4-3
 * 知识点：一维数组与插入排序算法（边读入/插入边保持有序，升序）
 */
#include <stdio.h>

#define N 8

int main(void) {
    int a[N];
    printf("请输入 %d 个整数进行插入排序: ", N);
    for (int i = 0; i < N; i++) {
        int key;
        if (scanf("%d", &key) != 1) {
            return 1;
        }
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }

    printf("升序排序结果: ");
    for (int i = 0; i < N; i++) {
        printf("%d%c", a[i], (i == N - 1) ? '\n' : ' ');
    }
    return 0;
}

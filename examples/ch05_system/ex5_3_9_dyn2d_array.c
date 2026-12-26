/*
 * 《程序设计与计算思维（基于C语言）》例 5.3-9
 * 知识点：动态二维数组的创建 (int **mat) 与逐行释放内存
 */
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows = 3, cols = 4;
    int **mat = (int **)malloc((size_t)rows * sizeof(int *));
    if (!mat) return 1;

    for (int i = 0; i < rows; i++) {
        mat[i] = (int *)malloc((size_t)cols * sizeof(int));
        if (!mat[i]) return 1;
        for (int j = 0; j < cols; j++) {
            mat[i][j] = (i + 1) * 10 + j;
        }
    }

    printf("动态 %dx%d 二维数组:\n", rows, cols);
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%4d", mat[i][j]);
        }
        printf("\n");
    }

    /* 必须先释放每一行，再释放指针数组本身 */
    for (int i = 0; i < rows; i++) {
        free(mat[i]);
    }
    free(mat);
    return 0;
}

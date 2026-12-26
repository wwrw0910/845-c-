/*
 * 《程序设计与计算思维（基于C语言）》例 3.4-5
 * 知识点：二维数组按行存储、三重循环实现矩阵乘法 C[M][P] = A[M][N] * B[N][P]
 */
#include <stdio.h>

#define M 2
#define N 3
#define P 2

int main(void) {
    int a[M][N] = {{1, 2, 3}, {4, 5, 6}};
    int b[N][P] = {{7, 8}, {9, 10}, {11, 12}};
    int c[M][P] = {0};

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < P; j++) {
            int sum = 0;
            for (int k = 0; k < N; k++) {
                sum += a[i][k] * b[k][j];
            }
            c[i][j] = sum;
        }
    }

    printf("矩阵乘积 C (%dx%d):\n", M, P);
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < P; j++) {
            printf("%4d", c[i][j]);
        }
        printf("\n");
    }
    return 0;
}

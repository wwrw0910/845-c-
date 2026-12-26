/*
 * 《程序设计与计算思维（基于C语言）》例 5.1-2 ~ 5.1-11
 * 知识点：指针基本运算、一维数组与指针、行指针 (*p)[N] vs 指针数组 *pname[N] vs 二级指针 **pp
 */
#include <stdio.h>

int main(void) {
    /* 1. 一维数组与指针遍历 */
    int a[5] = {10, 20, 30, 40, 50};
    int *pa = a;
    printf("一维数组指针遍历: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", *(pa + i));
    }
    printf("\n");

    /* 2. 二维数组与行指针 (数组指针) */
    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*row_ptr)[3] = mat; /* row_ptr 每次 +1 跨越 3 个 int */
    printf("行指针访问 mat[1][2] = %d\n", *(*(row_ptr + 1) + 2));

    /* 3. 指针数组与二级指针 */
    const char *months[] = {
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    };
    const char **pp = months; /* 指针数组名退化为二级指针 */
    int m = 3;
    printf("第 %d 月份(通过二级指针): %s\n", m, *(pp + m - 1));
    return 0;
}

/*
 * 《程序设计与计算思维（基于C语言）》例 4.2-1 ~ 4.2-4
 * 知识点：函数原型声明、素数判定 (sqrt 优化)、单向值传递 vs 数组首地址传递
 */
#include <stdio.h>
#include <math.h>

int is_prime(int n);
void try_swap_val(int a, int b);
void reverse_array(int arr[], int n);

int main(void) {
    int x = 10, y = 20;
    try_swap_val(x, y);
    printf("值传递调用后 main 中: x=%d, y=%d (未改变)\n", x, y);

    int arr[] = {1, 2, 3, 4, 5};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    reverse_array(arr, n);
    printf("数组地址传递逆序后: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    printf("100~200 之间的素数: ");
    for (int k = 100; k <= 200; k++) {
        if (is_prime(k)) printf("%d ", k);
    }
    printf("\n");
    return 0;
}

int is_prime(int n) {
    if (n < 2) return 0;
    if (n == 2) return 1;
    if (n % 2 == 0) return 0;
    int limit = (int)sqrt((double)n);
    for (int i = 3; i <= limit; i += 2) {
        if (n % i == 0) return 0;
    }
    return 1;
}

void try_swap_val(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp;
}

void reverse_array(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int tmp = arr[i];
        arr[i] = arr[n - 1 - i];
        arr[n - 1 - i] = tmp;
    }
}

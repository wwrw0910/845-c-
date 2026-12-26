/*
 * 《程序设计与计算思维（基于C语言）》例 4.4-1
 * 知识点：选择排序、冒泡排序与二分查找(折半查找) O(log n)
 */
#include <stdio.h>

void sort_select(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[min_idx]) min_idx = j;
        }
        if (min_idx != i) {
            int tmp = a[i];
            a[i] = a[min_idx];
            a[min_idx] = tmp;
        }
    }
}

void sort_bubble(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int search_binary(const int a[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {37, 13, 88, 5, 64, 19, 75, 21, 56, 80};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    int b[10];
    for (int i = 0; i < n; i++) b[i] = a[i];

    sort_select(a, n);
    sort_bubble(b, n);

    printf("选择排序结果: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n冒泡排序结果: ");
    for (int i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\n");

    int target = 64;
    printf("请输入要二分查找的目标整数: ");
    if (scanf("%d", &target) != 1) target = 64;
    int idx = search_binary(a, n, target);
    if (idx >= 0) {
        printf("找到 %d，有序数组下标 = %d\n", target, idx);
    } else {
        printf("未找到 %d\n", target);
    }
    return 0;
}

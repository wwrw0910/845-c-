/*
 * 《程序设计与计算思维（基于C语言）》例 5.2-12 ~ 5.2-16
 * 知识点：用指针手写 strlen / strcpy / strcat / strcmp + 指针数组快速排序文本行
 */
#include <stdio.h>
#include <stdlib.h>

size_t udf_strlen(const char *s) {
    const char *p = s;
    while (*p != '\0') p++;
    return (size_t)(p - s);
}

char *udf_strcpy(char *dest, const char *src) {
    char *ret = dest;
    while ((*dest++ = *src++) != '\0') {}
    return ret;
}

char *udf_strcat(char *dest, const char *src) {
    char *ret = dest;
    while (*dest != '\0') dest++;
    while ((*dest++ = *src++) != '\0') {}
    return ret;
}

int udf_strcmp(const char *s1, const char *s2) {
    while (*s1 && (*s1 == *s2)) {
        s1++;
        s2++;
    }
    return (unsigned char)*s1 - (unsigned char)*s2;
}

void swap_ptr(const char *v[], int i, int j) {
    const char *tmp = v[i];
    v[i] = v[j];
    v[j] = tmp;
}

void quicksort_str(const char *v[], int left, int right) {
    if (left >= right) return;
    swap_ptr(v, left, (left + right) / 2);
    int last = left;
    for (int i = left + 1; i <= right; i++) {
        if (udf_strcmp(v[i], v[left]) < 0) {
            swap_ptr(v, ++last, i);
        }
    }
    swap_ptr(v, left, last);
    quicksort_str(v, left, last - 1);
    quicksort_str(v, last + 1, right);
}

int main(void) {
    char buf[64] = "Hello, ";
    udf_strcat(buf, "USTC!");
    printf("拼接结果: \"%s\" (长度=%zu)\n", buf, udf_strlen(buf));

    char copy[64];
    udf_strcpy(copy, buf);
    printf("strcmp(buf, copy) = %d\n", udf_strcmp(buf, copy));

    const char *lines[] = {"pointer", "algorithm", "linkedlist", "array", "struct"};
    int n = (int)(sizeof(lines) / sizeof(lines[0]));
    quicksort_str(lines, 0, n - 1);
    printf("文本行字典序快排:\n");
    for (int i = 0; i < n; i++) {
        printf("  %s\n", lines[i]);
    }
    return 0;
}

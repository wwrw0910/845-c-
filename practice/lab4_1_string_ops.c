/*
 * 《计算机程序设计学习实践（基础版）》第4章 4.4.2 字符串运算器
 * 知识点：不依赖 <string.h>，用纯指针实现子串查找 (udf_strstr) 与删除指定字符
 */
#include <stdio.h>

const char *udf_strstr(const char *haystack, const char *needle) {
    if (*needle == '\0') return haystack;
    for (const char *h = haystack; *h != '\0'; h++) {
        const char *p = h;
        const char *q = needle;
        while (*p && *q && *p == *q) {
            p++;
            q++;
        }
        if (*q == '\0') return h;
    }
    return NULL;
}

void remove_char(char *str, char target) {
    char *read = str, *write = str;
    while (*read != '\0') {
        if (*read != target) {
            *write++ = *read;
        }
        read++;
    }
    *write = '\0';
}

int main(void) {
    char text[64] = "computer programming practice";
    const char *pos = udf_strstr(text, "program");
    if (pos) {
        printf("找到子串 \"program\"，偏移位置 = %td\n", pos - text);
    }
    remove_char(text, ' ');
    printf("删除空格后: \"%s\"\n", text);
    return 0;
}

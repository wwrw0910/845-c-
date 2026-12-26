/*
 * 《程序设计与计算思维（基于C语言）》例 3.1-4 ~ 3.1-6
 * 知识点：ASCII 字符大小写转换、宏定义(#define)的纯文本替换陷阱
 */
#include <stdio.h>

/* 正确宏定义必须给参数和整体加括号 */
#define SQR_BAD(x) x * x
#define SQR_GOOD(x) ((x) * (x))

int main(void) {
    int n = 3;
    printf("SQR_BAD(n+1)  = %d (展开为 3+1*3+1 = 7)\n", SQR_BAD(n + 1));
    printf("SQR_GOOD(n+1) = %d (展开为 ((3+1)*(3+1)) = 16)\n", SQR_GOOD(n + 1));

    printf("请输入一段字符（大写字母转小写，小写转大写，按回车结束）:\n");
    int ch;
    while ((ch = getchar()) != '\n' && ch != EOF) {
        if (ch >= 'a' && ch <= 'z') {
            putchar(ch - ('a' - 'A'));
        } else if (ch >= 'A' && ch <= 'Z') {
            putchar(ch + ('a' - 'A'));
        } else {
            putchar(ch);
        }
    }
    putchar('\n');
    return 0;
}

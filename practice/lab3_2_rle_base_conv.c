/*
 * 《计算机程序设计学习实践（基础版）》第3章 3.3.1 计算思维实训(2)
 * 知识点：游程编码 (RLE) 数据压缩思想、括号匹配计数器法
 */
#include <stdio.h>
#include <string.h>

void rle_encode(const char *s) {
    size_t len = strlen(s);
    printf("RLE 编码(\"%s\") -> ", s);
    size_t i = 0;
    while (i < len) {
        size_t j = i;
        while (j < len && s[j] == s[i] && (j - i) < 9) {
            j++;
        }
        printf("%zu%c", j - i, s[i]);
        i = j;
    }
    printf("\n");
}

int check_parens(const char *s) {
    int flag = 0;
    for (size_t i = 0; s[i] != '\0'; i++) {
        if (s[i] == '(') flag++;
        else if (s[i] == ')') {
            flag--;
            if (flag < 0) return 0; /* 右括号多于左括号 */
        }
    }
    return flag == 0;
}

int main(void) {
    rle_encode("AAAABBBCCCCCCCCCCCCD");
    const char *expr1 = "(a+b)*(c-(d/e))";
    const char *expr2 = "(a+b))*(";
    printf("\"%s\" 括号匹配: %s\n", expr1, check_parens(expr1) ? "合法" : "不匹配");
    printf("\"%s\" 括号匹配: %s\n", expr2, check_parens(expr2) ? "合法" : "不匹配");
    return 0;
}

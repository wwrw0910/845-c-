/*
 * 《计算机程序设计学习实践（基础版）》综合测试(3) 程序设计2 & 3 & 4
 * 知识点：
 *   1. 有限张数人民币最少纸币支付 (1元×3, 5元×3, 20元×5, 50元×4)
 *   2. 字符串子串全替换 replace(src, dest, sub, word)
 *   3. 学生成绩链表筛选优秀学生
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define N1 3
#define N5 3
#define N20 5
#define N50 4

void pay_bills(int price) {
    int left = price;
    int c50 = (left / 50 < N50) ? left / 50 : N50;
    left -= c50 * 50;
    int c20 = (left / 20 < N20) ? left / 20 : N20;
    left -= c20 * 20;
    int c5 = (left / 5 < N5) ? left / 5 : N5;
    left -= c5 * 5;
    int c1 = (left < N1) ? left : N1;
    left -= c1;

    if (left != 0) {
        printf("%d 元 -> 无法支付！\n", price);
    } else {
        printf("%d 元 -> 最少需要 %d 张 (50元%d张, 20元%d张, 5元%d张, 1元%d张)\n",
               price, c50 + c20 + c5 + c1, c50, c20, c5, c1);
    }
}

/* 将 src 中的所有子串 word 替换为 sub，存入 dest */
void replace_substr(const char *src, char dest[], const char *sub, const char *word) {
    size_t wlen = strlen(word);
    size_t slen = strlen(sub);
    const char *p = src;
    char *d = dest;
    while (*p != '\0') {
        if (wlen > 0 && strncmp(p, word, wlen) == 0) {
            memcpy(d, sub, slen);
            d += slen;
            p += wlen;
        } else {
            *d++ = *p++;
        }
    }
    *d = '\0';
}

int main(void) {
    pay_bills(70);
    pay_bills(84);

    char dest[128];
    replace_substr("fireworks workman work hard", dest, "fun", "work");
    printf("子串替换结果: %s\n", dest);
    return 0;
}

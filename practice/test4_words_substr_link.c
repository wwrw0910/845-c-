/*
 * 《计算机程序设计学习实践（基础版）》综合测试(4) 程序设计1 & 2 & 4
 * 知识点：
 *   1. 统计空格分隔的单词个数 (状态机 word=0/1)
 *   2. 子串首次出现位置 (1-based, 未找到返回0)
 *   3. 单链表头插法建表 + 不使用额外结点的三指针原地逆置 (reverselink)
 */
#include <stdio.h>
#include <stdlib.h>

int count_words_line(const char *str) {
    int num = 0, word = 0;
    for (int i = 0; str[i] != '\0'; i++) {
        if (str[i] == ' ' || str[i] == '\t' || str[i] == '\n') {
            word = 0;
        } else if (word == 0) {
            word = 1;
            num++;
        }
    }
    return num;
}

int find_substr_1based(const char *str1, const char *str2) {
    if (*str2 == '\0') return 1;
    for (int i = 0; str1[i] != '\0'; i++) {
        int j = 0;
        while (str1[i + j] && str2[j] && str1[i + j] == str2[j]) {
            j++;
        }
        if (str2[j] == '\0') return i + 1;
    }
    return 0;
}

typedef struct Link {
    char c;
    struct Link *next;
} link;

link *initlink_str(const char *chars) {
    link *head = NULL;
    for (int i = 0; chars[i] != '\0'; i++) {
        link *node = (link *)malloc(sizeof(link));
        node->c = chars[i];
        node->next = head; /* 头插法 */
        head = node;
    }
    return head;
}

/* 三指针原地逆置单链表 */
link *reverselink(link *h) {
    link *prev = NULL;
    link *curr = h;
    while (curr != NULL) {
        link *nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

void print_chars(const link *h) {
    for (const link *p = h; p != NULL; p = p->next) {
        printf("%c%s", p->c, p->next ? " -> " : "\n");
    }
}

int main(void) {
    const char *sentence = "  USTC   computer   science  review ";
    printf("单词数 = %d\n", count_words_line(sentence));
    printf("\"science\" 在句中的起始位置(1-based) = %d\n",
           find_substr_1based(sentence, "science"));

    link *h = initlink_str("ABCDE");
    printf("头插法建表后: ");
    print_chars(h);
    h = reverselink(h);
    printf("原地逆置后  : ");
    print_chars(h);

    while (h) {
        link *tmp = h;
        h = h->next;
        free(tmp);
    }
    return 0;
}

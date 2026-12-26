/*
 * 《计算机程序设计学习实践（基础版）》综合测试(1) 填空3 & 程序设计1
 * 知识点：
 *   1. 无符号整数按位规则移位编码 (0->1, 1->2, ..., 8->9, 9->0, 最高位若为9则保持不变)
 *   2. 字符串转单链表 (string_to_list) 与链表拼接 (concatenate_list)
 */
#include <stdio.h>
#include <stdlib.h>

unsigned int shift_encode(unsigned int n) {
    if (n == 0) return 1;
    unsigned int res = 0, base = 1;
    while (n > 0) {
        unsigned int d = n % 10;
        unsigned int mapped;
        if (n < 10 && d == 9) {
            mapped = 9; /* 最高位为 9 时保持不变 */
        } else {
            mapped = (d + 1) % 10;
        }
        res += mapped * base;
        base *= 10;
        n /= 10;
    }
    return res;
}

struct list {
    char data;
    struct list *next;
};

struct list *string_to_list(const char s[]) {
    struct list *head = NULL, *p = NULL;
    if (s[0] != '\0') {
        head = (struct list *)malloc(sizeof(struct list));
        head->data = s[0];
        p = head;
        for (int i = 1; s[i] != '\0'; i++) {
            p->next = (struct list *)malloc(sizeof(struct list));
            p = p->next;
            p->data = s[i];
        }
        p->next = NULL;
    }
    return head;
}

struct list *concatenate_list(struct list *a, struct list *b) {
    if (a == NULL) return b;
    struct list *p = a;
    while (p->next != NULL) {
        p = p->next;
    }
    p->next = b;
    return a;
}

void print_list(const struct list *head) {
    for (const struct list *p = head; p != NULL; p = p->next) {
        putchar(p->data);
    }
    putchar('\n');
}

void free_list(struct list *head) {
    while (head) {
        struct list *tmp = head;
        head = head->next;
        free(tmp);
    }
}

int main(void) {
    printf("shift_encode(9085) = %u\n", shift_encode(9085)); /* 9->9,0->1,8->9,5->6 => 9196 */
    struct list *h1 = string_to_list("zhang");
    struct list *h2 = string_to_list("san");
    h1 = concatenate_list(h1, h2);
    printf("链表拼接结果: ");
    print_list(h1);
    free_list(h1);
    return 0;
}

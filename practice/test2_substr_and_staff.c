/*
 * 《计算机程序设计学习实践（基础版）》综合测试(2) 程序设计2 & 3
 * 知识点：手写 udf_strlen / udf_strcmp 统计单词在文本中出现次数 + 职工信息尾插链表
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int udf_strlen(const char *s) {
    int len = 0;
    while (s[len] != '\0') len++;
    return len;
}

int udf_strcmp(const char *s1, const char *s2) {
    while (*s1 && *s1 == *s2) {
        s1++;
        s2++;
    }
    return (unsigned char)*s1 - (unsigned char)*s2;
}

int count_word(const char *text, const char *word) {
    int tlen = udf_strlen(text);
    int wlen = udf_strlen(word);
    if (wlen == 0 || tlen < wlen) return 0;

    int sum = 0;
    char temp[128];
    for (int i = 0; i <= tlen - wlen;) {
        strncpy(temp, text + i, (size_t)wlen);
        temp[wlen] = '\0';
        if (udf_strcmp(word, temp) == 0) {
            sum++;
            i += wlen;
        } else {
            i++;
        }
    }
    return sum;
}

struct person {
    int no;
    float salary;
    struct person *next;
};

struct person *create_list_rear(const int nos[], const float sals[], int n) {
    struct person *head = NULL, *rear = NULL;
    for (int i = 0; i < n; i++) {
        if (nos[i] == 0) break;
        struct person *p = (struct person *)malloc(sizeof(struct person));
        p->no = nos[i];
        p->salary = sals[i];
        p->next = NULL;
        if (!head) head = p;
        else rear->next = p;
        rear = p;
    }
    return head;
}

int main(void) {
    const char *txt = "work hard, fireworks workman work";
    const char *word = "work";
    printf("The word \"%s\" appears %d times.\n", word, count_word(txt, word));

    int nos[] = {1003, 1002, 1001, 0};
    float sals[] = {3864.78f, 3726.46f, 2567.89f, 0.0f};
    struct person *head = create_list_rear(nos, sals, 4);
    printf("职工链表:\n");
    for (struct person *p = head; p; p = p->next) {
        printf("  no=%d, salary=%.2f\n", p->no, p->salary);
    }
    while (head) {
        struct person *tmp = head;
        head = head->next;
        free(tmp);
    }
    return 0;
}

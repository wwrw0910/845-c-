/*
 * 《程序设计与计算思维（基于C语言）》例 5.3-10 ~ 5.3-15
 * 知识点：无头结点单链表完整操作——尾插法建表、遍历、有序插入、删除指定结点、整表释放
 */
#include <stdio.h>
#include <stdlib.h>

struct node {
    int num;
    struct node *next;
};

struct node *create_list_rear(const int arr[], int n) {
    struct node *head = NULL, *rear = NULL;
    for (int i = 0; i < n; i++) {
        struct node *p = (struct node *)malloc(sizeof(struct node));
        if (!p) return head;
        p->num = arr[i];
        p->next = NULL;
        if (!head) head = p;
        else rear->next = p;
        rear = p;
    }
    return head;
}

void print_list(const struct node *head) {
    const struct node *p = head;
    while (p != NULL) {
        printf("%d%s", p->num, p->next ? " -> " : " -> NULL\n");
        p = p->next;
    }
    if (!head) printf("NULL\n");
}

struct node *insert_sorted(struct node *head, int val) {
    struct node *q = (struct node *)malloc(sizeof(struct node));
    if (!q) return head;
    q->num = val;
    q->next = NULL;

    if (!head || head->num >= val) {
        q->next = head;
        return q;
    }
    struct node *p = head;
    while (p->next && p->next->num < val) {
        p = p->next;
    }
    q->next = p->next;
    p->next = q;
    return head;
}

struct node *delete_node(struct node *head, int val) {
    if (!head) return NULL;
    if (head->num == val) {
        struct node *tmp = head;
        head = head->next;
        free(tmp);
        return head;
    }
    struct node *p = head;
    while (p->next && p->next->num != val) {
        p = p->next;
    }
    if (p->next) {
        struct node *tmp = p->next;
        p->next = tmp->next;
        free(tmp);
    }
    return head;
}

void free_list(struct node *head) {
    while (head) {
        struct node *tmp = head;
        head = head->next;
        free(tmp);
    }
}

int main(void) {
    int init[] = {10, 20, 40, 50};
    struct node *head = create_list_rear(init, 4);
    printf("初始尾插法建表: ");
    print_list(head);

    head = insert_sorted(head, 30);
    head = insert_sorted(head, 5);
    printf("有序插入 30 与 5: ");
    print_list(head);

    head = delete_node(head, 5);
    head = delete_node(head, 40);
    printf("删除 5 与 40 后: ");
    print_list(head);

    free_list(head);
    return 0;
}

/*
 * 《程序设计与计算思维（基于C语言）》例 5.3-16
 * 知识点：双向循环链表应用——约瑟夫环 (Josephus Problem)
 * 样例：N=6, K=1, M=5 -> 出列序列: 5 4 6 2 3 1
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct DulNode {
    int data;
    struct DulNode *pre;
    struct DulNode *next;
} DulNode;

typedef struct {
    DulNode *head;
    DulNode *rear;
    int count;
} DulRing;

void create_dul_ring(DulRing *ring, int total) {
    ring->head = NULL;
    ring->rear = NULL;
    ring->count = 0;
    if (total <= 0) return;

    DulNode *first = (DulNode *)malloc(sizeof(DulNode));
    first->data = 1;
    first->pre = first;
    first->next = first;
    ring->head = ring->rear = first;
    ring->count = 1;

    for (int i = 2; i <= total; i++) {
        DulNode *node = (DulNode *)malloc(sizeof(DulNode));
        node->data = i;
        node->pre = ring->rear;
        node->next = ring->head;
        ring->rear->next = node;
        ring->head->pre = node;
        ring->rear = node;
        ring->count++;
    }
}

void delete_dul_node(DulRing *ring, DulNode *node) {
    if (ring->count == 1) {
        ring->head = ring->rear = NULL;
    } else if (node == ring->head) {
        ring->head = ring->head->next;
        ring->rear->next = ring->head;
        ring->head->pre = ring->rear;
    } else if (node == ring->rear) {
        ring->rear = ring->rear->pre;
        ring->rear->next = ring->head;
        ring->head->pre = ring->rear;
    } else {
        node->pre->next = node->next;
        node->next->pre = node->pre;
    }
    free(node);
    ring->count--;
}

int main(void) {
    int n = 6, k = 1, m = 5;
    printf("请输入总人数 N、起始编号 K、报数步长 M: ");
    if (scanf("%d %d %d", &n, &k, &m) != 3 || n <= 0 || k <= 0 || m <= 0) {
        n = 6; k = 1; m = 5;
    }

    DulRing ring;
    create_dul_ring(&ring, n);
    DulNode *cur = ring.head;
    for (int i = 1; i < k; i++) cur = cur->next;

    printf("出列次序: ");
    while (ring.count > 0) {
        for (int i = 1; i < m; i++) cur = cur->next;
        printf("%d ", cur->data);
        DulNode *nxt = cur->next;
        delete_dul_node(&ring, cur);
        cur = nxt;
    }
    printf("\n");
    return 0;
}

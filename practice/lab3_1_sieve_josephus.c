/*
 * 《计算机程序设计学习实践（基础版）》第3章 3.3.2 数组运算器（核心算法）
 * 知识点：埃拉托斯特尼筛法求素数 + 递归求解约瑟夫环幸存者编号 (0-indexed)
 */
#include <stdio.h>

void sieve_primes(int n) {
    if (n < 2) return;
    int is_prime[1001];
    if (n > 1000) n = 1000;
    for (int i = 0; i <= n; i++) is_prime[i] = 1;
    is_prime[0] = is_prime[1] = 0;

    for (int i = 2; i * i <= n; i++) {
        if (is_prime[i]) {
            for (int j = i * i; j <= n; j += i) {
                is_prime[j] = 0;
            }
        }
    }

    printf("2~%d 素数(筛法): ", n);
    for (int i = 2; i <= n; i++) {
        if (is_prime[i]) printf("%d ", i);
    }
    printf("\n");
}

/* 约瑟夫环递归公式: f(1, m) = 0; f(n, m) = (f(n - 1, m) + m) % n */
int josephus_rec(int n, int m) {
    if (n == 1) return 0;
    return (josephus_rec(n - 1, m) + m) % n;
}

int main(void) {
    sieve_primes(50);
    int n = 41, m = 3;
    printf("约瑟夫环 (N=%d, M=%d) 最后幸存者编号(1-based) = %d\n",
           n, m, josephus_rec(n, m) + 1);
    return 0;
}

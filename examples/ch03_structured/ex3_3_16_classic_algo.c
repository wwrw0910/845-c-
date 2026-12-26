/*
 * 《程序设计与计算思维（基于C语言）》例 3.3-16 ~ 3.3-20
 * 知识点：四大基础算法思想实战
 *   1. 枚举法 + 剪枝优化：百钱百鸡问题
 *   2. 递推法：斐波那契数列 (兔子繁殖问题)
 *   3. 累加/迭代法：级数逼近自然常数 e = 1 + 1/1! + 1/2! + ...
 *   4. 贪心法：最少纸币支付问题 (面额 100, 50, 20, 10, 5, 1)
 */
#include <stdio.h>

void hundred_chickens(void) {
    printf("【1. 百钱百鸡枚举解】\n");
    /* 100钱买100鸡：公鸡5钱，母鸡3钱，小鸡3只1钱 */
    for (int x = 0; x <= 20; x++) {
        for (int y = 0; y <= 33; y++) {
            int z = 100 - x - y;
            if (z >= 0 && z % 3 == 0 && 5 * x + 3 * y + z / 3 == 100) {
                printf("  公鸡=%2d, 母鸡=%2d, 小鸡=%2d\n", x, y, z);
            }
        }
    }
}

void fibonacci_seq(int n) {
    printf("【2. 斐波那契数列前 %d 项】\n  ", n);
    long long f1 = 1, f2 = 1;
    for (int i = 1; i <= n; i++) {
        if (i <= 2) {
            printf("1 ");
        } else {
            long long f3 = f1 + f2;
            printf("%lld ", f3);
            f1 = f2;
            f2 = f3;
        }
    }
    printf("\n");
}

double calc_e(double eps) {
    double e = 1.0, term = 1.0;
    int n = 1;
    while (term >= eps) {
        term /= n;
        e += term;
        n++;
    }
    return e;
}

void greedy_change(int amount) {
    int bills[] = {100, 50, 20, 10, 5, 1};
    int total = 0;
    printf("【4. 贪心法支付 %d 元】\n  ", amount);
    for (int i = 0; i < 6; i++) {
        int cnt = amount / bills[i];
        amount %= bills[i];
        total += cnt;
        if (cnt > 0) {
            printf("%d元×%d张 ", bills[i], cnt);
        }
    }
    printf("(共 %d 张)\n", total);
}

int main(void) {
    int amount = 286;
    printf("请输入待找零整数金额(如 286): ");
    if (scanf("%d", &amount) != 1 || amount < 0) {
        amount = 286;
    }

    hundred_chickens();
    fibonacci_seq(12);
    printf("【3. 自然常数 e 近似值】\n  e ≈ %.8f\n", calc_e(1e-7));
    greedy_change(amount);
    return 0;
}

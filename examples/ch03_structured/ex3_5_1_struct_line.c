/*
 * 《程序设计与计算思维（基于C语言）》例 3.5-1 & 例 3.5-2
 * 知识点：struct 结构体类型声明、结构体变量与成员访问 (.)、三点共线判定(避免除零用叉积)
 */
#include <stdio.h>
#include <math.h>

#define EPS 1e-6

struct point {
    double x;
    double y;
};

int main(void) {
    struct point p1, p2, p3;
    printf("请输入三个点的坐标 (x1 y1 x2 y2 x3 y3): ");
    if (scanf("%lf %lf %lf %lf %lf %lf",
              &p1.x, &p1.y, &p2.x, &p2.y, &p3.x, &p3.y) != 6) {
        return 1;
    }

    if (fabs(p2.x - p1.x) < EPS) {
        printf("p1-p2 直线垂直于 X 轴，斜率无穷大\n");
    } else {
        printf("p1-p2 直线斜率 k = %.4f\n", (p2.y - p1.y) / (p2.x - p1.x));
    }

    /* 使用向量叉积判断三点共线，天然避免斜率计算时的除零问题 */
    double cross = (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
    if (fabs(cross) < EPS) {
        printf("三点共线\n");
    } else {
        printf("三点不共线\n");
    }
    return 0;
}

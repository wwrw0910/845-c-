/*
 * 《程序设计与计算思维（基于C语言）》例 2.2-1 / 2.3-1
 * 知识点：基本输入输出 (scanf/printf)、浮点数运算、if-else 分支判断
 * 功能：输入身高(m)和体重(kg)，计算 BMI = weight / (height * height) 并判断体型
 */
#include <stdio.h>

int main(void) {
    double weight, height, bmi;

    printf("请输入体重(kg)和身高(m)，空格分隔: ");
    if (scanf("%lf %lf", &weight, &height) != 2 || height <= 0 || weight <= 0) {
        printf("输入数据无效！\n");
        return 1;
    }

    bmi = weight / (height * height);
    printf("BMI = %.2f\n", bmi);

    if (bmi < 18.5) {
        printf("体型偏瘦\n");
    } else if (bmi <= 24.9) {
        printf("体型正常\n");
    } else if (bmi <= 29.9) {
        printf("超重\n");
    } else {
        printf("肥胖\n");
    }
    return 0;
}

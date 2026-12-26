/*
 * 《程序设计与计算思维（基于C语言）》例 3.3-5
 * 知识点：switch 多路分支、case 穿透(fall-through)与 break 的作用
 * 功能：将百分制成绩转换为五分制等级 (A/B/C/D/E)
 */
#include <stdio.h>

int main(void) {
    int score;
    printf("请输入百分制成绩 (0~100): ");
    if (scanf("%d", &score) != 1 || score < 0 || score > 100) {
        printf("输入成绩非法！\n");
        return 1;
    }

    char grade;
    switch (score / 10) {
        case 10:
        case 9:
            grade = 'A';
            break;
        case 8:
            grade = 'B';
            break;
        case 7:
            grade = 'C';
            break;
        case 6:
            grade = 'D';
            break;
        default:
            grade = 'E';
            break;
    }

    printf("成绩 %d 对应等级为: %c\n", score, grade);
    return 0;
}

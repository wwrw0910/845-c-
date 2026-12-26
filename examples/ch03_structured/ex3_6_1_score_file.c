/*
 * 《程序设计与计算思维（基于C语言）》例 3.5-3 & 例 3.6-1
 * 知识点：结构体数组、文件打开/写入/读取/关闭 (fopen/fprintf/fscanf/fclose)、异常输入清理
 */
#include <stdio.h>

#define MAX_STU 3

struct student {
    int id;
    char name[20];
    double score;
};

int main(void) {
    struct student stus[MAX_STU];
    FILE *fp = fopen("scores_tmp.txt", "w");
    if (!fp) {
        printf("无法创建文件\n");
        return 1;
    }

    printf("请依次输入 %d 名学生的 学号 姓名 成绩:\n", MAX_STU);
    for (int i = 0; i < MAX_STU; i++) {
        while (scanf("%d %19s %lf", &stus[i].id, stus[i].name, &stus[i].score) != 3) {
            int ch;
            while ((ch = getchar()) != '\n' && ch != EOF) {}
            printf("格式有误，请重新输入第 %d 名学生信息: ", i + 1);
        }
        fprintf(fp, "%d %s %.2f\n", stus[i].id, stus[i].name, stus[i].score);
    }
    fclose(fp);

    fp = fopen("scores_tmp.txt", "r");
    if (!fp) {
        return 1;
    }
    printf("\n从文件读回的学生成绩单:\n");
    struct student tmp;
    while (fscanf(fp, "%d %19s %lf", &tmp.id, tmp.name, &tmp.score) == 3) {
        printf("  学号: %-6d 姓名: %-10s 成绩: %.2f\n", tmp.id, tmp.name, tmp.score);
    }
    fclose(fp);
    remove("scores_tmp.txt");
    return 0;
}

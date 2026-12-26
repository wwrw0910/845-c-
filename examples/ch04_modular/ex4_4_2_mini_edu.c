/*
 * 《程序设计与计算思维（基于C语言）》例 4.4-2 极简教务系统（核心架构精简演示）
 * 知识点：自顶向下模块化分解、结构体数组管理多表关系(用户/课程/选课)、角色权限分发
 */
#include <stdio.h>
#include <string.h>

#define MAX_COURSES 20
#define MAX_ENROLL 50

typedef enum { ROLE_ADMIN = 1, ROLE_TEACHER = 2, ROLE_STUDENT = 3 } Role;

typedef struct {
    int id;
    char title[32];
    char teacher[20];
} Course;

typedef struct {
    char stu_name[20];
    int course_id;
    int score;
} Enrollment;

static Course g_courses[MAX_COURSES];
static int g_course_cnt = 0;
static Enrollment g_enrolls[MAX_ENROLL];
static int g_enroll_cnt = 0;

int add_course(int id, const char *title, const char *teacher) {
    if (g_course_cnt >= MAX_COURSES) return 0;
    g_courses[g_course_cnt].id = id;
    strncpy(g_courses[g_course_cnt].title, title, 31);
    g_courses[g_course_cnt].title[31] = '\0';
    strncpy(g_courses[g_course_cnt].teacher, teacher, 19);
    g_courses[g_course_cnt].teacher[19] = '\0';
    g_course_cnt++;
    return 1;
}

int enroll_student(const char *stu_name, int course_id) {
    if (g_enroll_cnt >= MAX_ENROLL) return 0;
    for (int i = 0; i < g_course_cnt; i++) {
        if (g_courses[i].id == course_id) {
            strncpy(g_enrolls[g_enroll_cnt].stu_name, stu_name, 19);
            g_enrolls[g_enroll_cnt].stu_name[19] = '\0';
            g_enrolls[g_enroll_cnt].course_id = course_id;
            g_enrolls[g_enroll_cnt].score = -1; /* -1 表示尚未录入成绩 */
            g_enroll_cnt++;
            return 1;
        }
    }
    return 0;
}

void set_score(const char *stu_name, int course_id, int score) {
    for (int i = 0; i < g_enroll_cnt; i++) {
        if (g_enrolls[i].course_id == course_id &&
            strcmp(g_enrolls[i].stu_name, stu_name) == 0) {
            g_enrolls[i].score = score;
        }
    }
}

void print_student_transcript(const char *stu_name) {
    printf("学生 [%s] 成绩单:\n", stu_name);
    for (int i = 0; i < g_enroll_cnt; i++) {
        if (strcmp(g_enrolls[i].stu_name, stu_name) == 0) {
            for (int c = 0; c < g_course_cnt; c++) {
                if (g_courses[c].id == g_enrolls[i].course_id) {
                    printf("  课程 %d %-16s (教师:%s) -> 成绩: %d\n",
                           g_courses[c].id, g_courses[c].title,
                           g_courses[c].teacher, g_enrolls[i].score);
                }
            }
        }
    }
}

int main(void) {
    /* 1. 管理员新增课程 */
    add_course(101, "C_Programming", "Prof.Wang");
    add_course(102, "Data_Structures", "Prof.Li");

    /* 2. 学生选课 */
    enroll_student("ZhangSan", 101);
    enroll_student("ZhangSan", 102);

    /* 3. 教师录入成绩 */
    set_score("ZhangSan", 101, 95);
    set_score("ZhangSan", 102, 91);

    /* 4. 学生查询成绩 */
    print_student_transcript("ZhangSan");
    return 0;
}

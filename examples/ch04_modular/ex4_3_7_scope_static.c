/*
 * 《程序设计与计算思维（基于C语言）》例 4.3-7 ~ 4.3-9
 * 知识点：变量作用域与生存期、全局变量、static 静态局部变量、程序内存四区地址分布
 */
#include <stdio.h>

int g_var = 10; /* 全局区/静态存储区 */

void auto_vs_static(void) {
    int auto_var = 0;        /* 栈区：每次进入函数重新初始化 */
    static int st_var = 0;   /* 静态区：仅首次初始化，退出函数不销毁 */
    auto_var++;
    st_var++;
    printf("auto_var=%d, static st_var=%d (addr: auto=%p, static=%p)\n",
           auto_var, st_var, (void *)&auto_var, (void *)&st_var);
}

int main(void) {
    static int st_var = 100; /* 与 auto_vs_static 中的 st_var 同名但作用域隔离 */
    const char *lit = "USTC";
    char arr[] = "USTC";

    for (int i = 0; i < 3; i++) {
        auto_vs_static();
        printf("  main 中的 st_var=%d, 全局 g_var=%d\n", ++st_var, ++g_var);
    }

    printf("\n内存分区地址对比:\n");
    printf("  代码区(main)    : %p\n", (void *)main);
    printf("  常量区(\"USTC\")  : %p\n", (const void *)lit);
    printf("  全局区(g_var)   : %p\n", (void *)&g_var);
    printf("  静态区(st_var)  : %p\n", (void *)&st_var);
    printf("  栈区(arr[])     : %p\n", (void *)arr);
    return 0;
}

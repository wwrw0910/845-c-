/*
 * 《程序设计与计算思维（基于C语言）》例 5.3-4 ~ 5.3-8
 * 知识点：文本文件与二进制文件操作 (fopen/fread/fwrite/fgets/fputs/feof/ferror)
 */
#include <stdio.h>

typedef struct {
    int id;
    char name[16];
    float score;
} StuRecord;

int main(void) {
    StuRecord list[2] = {{1001, "Alice", 92.5f}, {1002, "Bob", 88.0f}};

    /* 1. 二进制写入与读取 */
    FILE *fb = fopen("stu_bin.dat", "wb");
    if (!fb) return 1;
    fwrite(list, sizeof(StuRecord), 2, fb);
    fclose(fb);

    StuRecord out[2];
    fb = fopen("stu_bin.dat", "rb");
    if (!fb) return 1;
    size_t cnt = fread(out, sizeof(StuRecord), 2, fb);
    fclose(fb);
    remove("stu_bin.dat");

    printf("二进制读出 %zu 条记录:\n", cnt);
    for (size_t i = 0; i < cnt; i++) {
        printf("  id=%d name=%s score=%.1f\n", out[i].id, out[i].name, out[i].score);
    }

    /* 2. 文本文件逐字符复制演示 */
    FILE *fsrc = fopen("src_tmp.txt", "w");
    FILE *fdst = fopen("dst_tmp.txt", "w");
    if (fsrc && fdst) {
        fputs("Line 1: C File IO\nLine 2: Binary & Text\n", fsrc);
        fclose(fsrc);
        fsrc = fopen("src_tmp.txt", "r");
        int ch;
        while ((ch = fgetc(fsrc)) != EOF) {
            fputc(ch, fdst);
        }
        if (feof(fsrc)) printf("文本复制完成 (EOF)\n");
        fclose(fsrc);
        fclose(fdst);
    }
    remove("src_tmp.txt");
    remove("dst_tmp.txt");
    return 0;
}

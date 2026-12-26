window.FUSHI_DATA = {
  "books": [
    {
      "id": "book1",
      "title": "程序设计与计算思维（基于C语言）",
      "authors": "王雷、白雪飞、王嵩、谭立湘 编著",
      "publisher": "电子工业出版社 (2022.08) · 280页",
      "role": "主教材：重概念关联、计算思维、模块化软件工程与系统级指针链表"
    },
    {
      "id": "book2",
      "title": "计算机程序设计学习实践（基础版）",
      "authors": "王雷、李玉虎、唐建 编著",
      "publisher": "中国科学技术大学出版社 (2024.07) · 295页",
      "role": "配套实验教材：重上机规范、易错要点、思维实训与 4 套综合测试真题"
    }
  ],
  "knowledge": [
    {
      "id": "kp-ch1-arch",
      "chapter": "第1章",
      "book": "《程序设计与计算思维（基于C语言）》",
      "title": "计算机体系结构、进制与编码基础",
      "tags": [
        "高频基础",
        "二进制",
        "IEEE754",
        "编译链接"
      ],
      "points": [
        "抽象与自动化是计算思维的两大核心特征；建模与算法设计是程序设计的核心内容。",
        "冯·诺依曼结构五大部件：运算器、控制器、存储器、输入设备、输出设备；所有程序（包括操作系统）必须加载到内存中才能运行。",
        "整数（定点数）在计算机中可以精确表示为二进制（补码存储）；小数（浮点数）采用 IEEE 754（IEC 60559）标准存储：单精度 float 占 4 字节（1位符号 + 8位指数 + 23位尾数），双精度 double 占 8 字节（1位符号 + 11位指数 + 52位尾数）。",
        "文本文件 vs 二进制文件：文本文件以字符编码（如 ASCII、UTF-8）逐字符存储；二进制文件按数值内存格式直接存储。扩展名仅是约定，可用记事本无乱码打开的一般为文本文件。",
        "C 程序生成可执行文件的三步流程：编写源代码 (.c) → 编译（预处理 + 编译生成目标文件 .o/.obj）→ 链接（链接库函数生成 .exe / 可执行文件）。"
      ],
      "pitfall": "十进制小数（如 0.1）转换为二进制时通常是无限循环小数，存在截断误差，因此浮点数不能直接用 == 或 != 判等。"
    },
    {
      "id": "kp-ch2-io",
      "chapter": "第2章",
      "book": "双书联动（教材第2章 & 实践第1~2章）",
      "title": "数据类型、格式化 I/O 与编码规范",
      "tags": [
        "scanf陷阱",
        "printf格式符",
        "C89/C99/C11"
      ],
      "points": [
        "变量声明即分配内存空间，空间大小由数据类型决定；数组下标从 0 开始，连续存储同类型元素。",
        "printf / scanf 转换说明必须与类型匹配：int 用 %d，unsigned int 用 %u，double 输入必须用 %lf（printf 中 %f 会自动将 float 提升为 double），%e/%E 为科学计数法，%g 自动选择较短格式。",
        "scanf 返回成功匹配并赋值的变量个数（遇到 EOF 返回 -1）；若输入类型不匹配，错误字符会残留在输入缓冲区中导致后续 scanf 死循环。",
        "流程描述工具：流程图（起止框、处理框、判断框、输入输出框）与伪代码（结构清晰、与具体语言无关）。",
        "实践教材规范建议：注意 ANSI C (C89/C90)、C99、C11 的差异（如 C89 要求变量定义集中在复合语句开头，注释与缩进统一）。"
      ],
      "pitfall": "用 scanf(\"%lf\", &x) 读 double，漏写 l（写成 %f）会导致内存解析错误；漏写取地址符 &x 会把 x 的当前值当成地址访问，引发段错误！"
    },
    {
      "id": "kp-ch3-expr",
      "chapter": "第3章",
      "book": "双书联动（教材3.1~3.2 & 实践2.1）",
      "title": "溢出、sizeof、隐式类型转换与表达式副作用",
      "tags": [
        "复试必考",
        "sizeof",
        "类型转换",
        "优先级"
      ],
      "points": [
        "sizeof() 是运算符而非函数，在【编译时】计算类型或表达式结果所占字节数，不会真正执行括号内的赋值或自增表达式（如 sizeof(a = a + 1) 后 a 值不变）。",
        "整数除法截断与求余：3 / 2 结果为 1（向零取整）；求余运算符 % 两端必须为整型，且余数正负与左操作数相同（如 -7 % 3 == -1）。",
        "隐式类型转换规则：char/short 参与运算时先整型提升为 int；不同类型混合运算时向表示范围更大、精度更高的方向对齐（int → unsigned → long → double）。",
        "有效数字位数与小数点位置无关：float 约 6~7 位有效数字，double 约 15~16 位；大浮点数与极小浮点数相加可能发生“大数吃小数”。",
        "表达式副作用与未定义行为：同一条语句/表达式中切勿对同一个变量多次使用 ++/--（如 (i++) + (++i)），求值顺序未定义；++(n*m) 非法，因为自增/自减只能作用于左值变量。"
      ],
      "pitfall": "关系表达式 10 < a < 15 在 C 中合法但语义错误！它会先算 (10 < a) 得到 0 或 1，再与 15 比较恒为真，正确写法是 a > 10 && a < 15。另外，逗号表达式 (a=++b, a+5, a/5) 从左到右依次求值，整个表达式的值为最右边子表达式的值。"
    },
    {
      "id": "kp-ch3-ctrl",
      "chapter": "第3章",
      "book": "双书联动（教材3.3~3.6 & 实践2.2~2.5）",
      "title": "分支循环、四大基础算法、数组与结构体文件",
      "tags": [
        "经典算法",
        "插入排序",
        "结构体",
        "文件读写"
      ],
      "points": [
        "switch(整型/字符表达式) 中每个 case 分支通常需要 break，否则会穿透执行后续 case；else 总是与同一作用域内最近未配对的 if 配对。",
        "while（先判断后执行）与 do-while（至少执行一次）；break 跳出当前层循环或 switch，continue 跳过本次剩余循环体直接进入下次判定。",
        "四大基础算法思想：枚举与剪枝（百钱百鸡）、递推迭代（斐波那契数列、辗转相除 GCD、级数逼近自然常数 e / π）、贪心法（最少纸币找零）、分治思想。",
        "数组核心操作：插入排序（边读边插或向前挪动空位）、二维数组按行存储与矩阵乘法 C[i][j] = Σ A[i][k]*B[k][j]、字符串以 '\\0' 结尾。",
        "struct 结构体声明不分配内存（注意末尾分号必不可少），定义结构体变量或数组后才分配空间；结合 fopen/fprintf/fscanf/fclose 实现数据持久化。"
      ],
      "pitfall": "char str[] = \"Xiaoli\" 在内存中占 7 字节而非 6 字节（末尾隐藏 '\\0'）；数组初始化 int a[5] = {1, 2, 3} 时未指定的元素自动补 0，但局部未初始化数组元素为随机垃圾值。"
    },
    {
      "id": "kp-ch4-mod",
      "chapter": "第4章",
      "book": "双书联动（教材第4章 & 实践第3章）",
      "title": "模块化设计、作用域/生存期、内存四区与递归",
      "tags": [
        "static",
        "内存分区",
        "递归",
        "二分查找"
      ],
      "points": [
        "模块化核心：自顶向下、层层分解、逐步求精；函数应功能单一、接口清晰（尽量通过参数和返回值传递数据，减少全局变量耦合）。",
        "参数传递机制：普通变量为【单向值传递】（形参修改不影响实参）；数组名作实参时退化为首元素地址，函数内可通过下标直接修改实参数组内容。",
        "变量作用域与生存期：动态局部变量（栈区，进入分配退出销毁）；全局变量与 static 静态局部变量（全局/静态区，仅初始化一次，生存期贯穿整个程序，但 static 局部变量作用域仍限本函数内部）。",
        "程序内存分区：代码区（函数入口地址 main）、常量区（字符串字面量 \"USTC\"，只读不可改）、全局/静态区、堆区（malloc 动态分配，向高地址生长）、栈区（局部变量与函数调用栈帧，向低地址生长）。",
        "递归两要素：递归边界（终止条件）与递归推进式；常见复试题型：阶乘、斐波那契、进制转换、高位拆位打印、约瑟夫环递归公式 f(n,m)=(f(n-1,m)+m)%n。"
      ],
      "pitfall": "函数不允许嵌套定义（C 标准中不可在函数体内部定义另一个函数），但允许嵌套调用与递归调用；return 语句在函数体内可出现 0 次或多次，但每次调用最多执行其中一条。"
    },
    {
      "id": "kp-ch4-algo",
      "chapter": "第4章",
      "book": "双书联动（教材4.4 & 实践3.3~3.4）",
      "title": "排序查找算法与软件工程实践（极简教务系统）",
      "tags": [
        "选择排序",
        "冒泡排序",
        "快速排序",
        "二分查找"
      ],
      "points": [
        "交换排序、选择排序（每轮仅交换 1 次，减少赋值次数）、冒泡排序（加 swapped 标志可提前结束）、插入排序时间复杂度均为 O(n²)。",
        "二分（折半）查找前提：数组必须【有序】！时间复杂度 O(log₂n)。注意写 mid = low + (high - low) / 2 防止 (low + high) 溢出，循环条件为 low <= high。",
        "埃拉托斯特尼筛法求素数：从 i=2 开始将 i*i, i*i+i, ... 标记为合数，大幅降低大范围素数筛选耗时。",
        "极简教务系统软件工程流程：需求分析（管理员/教师/学生三类角色）→ 数据抽象（结构体数组）→ 自顶向下模块分解与接口设计 → 编码与边界测试。"
      ],
      "pitfall": "二分查找若区间更新写成 low = mid 或 high = mid 而不是 mid+1 / mid-1，在目标不存在或边界情况下会陷入死循环！"
    },
    {
      "id": "kp-ch5-ptr",
      "chapter": "第5章",
      "book": "双书联动（教材5.1~5.2 & 实践4.1~4.2）",
      "title": "指针本质、数组指针 vs 指针数组、函数指针",
      "tags": [
        "指针必考",
        "行指针",
        "函数指针",
        "悬空指针"
      ],
      "points": [
        "指针即内存地址变量；基类型决定指针 +1 跨越的字节数（int* +1 跨 sizeof(int) 字节）以及解引用 *p 时读取多少字节。",
        "区分易混淆声明：int (*ptr)[10] 是【数组指针/行指针】（ptr 是指针，指向含 10 个 int 的一维数组）；int *ptr[10] 是【指针数组】（含 10 个 int* 元素的数组）。",
        "二维数组传参：实参 int a[3][4] 传给函数时，形参可写为 int array[][4] 或 int (*array)[4]，第一维长度可省，第二维列数不可省！",
        "指针作函数参数可实现“多返回值”（如 swap(&x, &y)、拆解整数与小数部分）；手写字符串操作（strlen/strcpy/strcat/strcmp）是复试机试高频题。",
        "函数指针：如 double (*f)(double)，可将 sin、cos 或自定义函数作为参数传递给通用数值积分函数 integral()，实现高阶抽象。"
      ],
      "pitfall": "严禁返回函数内部【非静态局部变量】的地址！函数返回后栈帧释放，该指针成为悬空指针/野指针；如需返回数组，应使用 malloc 动态分配在堆区（或 static 数组）并由调用者 free。"
    },
    {
      "id": "kp-ch5-struct-list-file",
      "chapter": "第5章",
      "book": "双书联动（教材5.3 & 实践4.3~4.4）",
      "title": "结构体指针、文件 I/O、动态内存与单链表/双链表",
      "tags": [
        "链表必考",
        "头插/尾插",
        "原地逆置",
        "约瑟夫环"
      ],
      "points": [
        "结构体指针访问成员用箭头运算符 p->member（等价于 (*p).member）；动态二维数组需先 malloc 行指针数组，再逐行 malloc，释放时顺序相反。",
        "无头结点单链表核心操作：头插法建表（新结点 next 指向原 head，数据顺序与输入相反）、尾插法建表（需维护 rear 尾指针，保持输入顺序）、有序插入（特判空表与插在表头）、删除结点（特判删头结点并 free 防止内存泄漏）。",
        "链表原地逆置（综合测试4真题）：使用 prev=NULL, curr=head, nxt 三个指针依次翻转 next 指向，空间复杂度 O(1)。",
        "双向循环链表求解约瑟夫环：每个结点含 pre 与 next 指针，尾结点的 next 指向头结点，头结点的 pre 指向尾结点。",
        "文件操作：文本模式 (\"r\"/\"w\") 与二进制模式 (\"rb\"/\"wb\")；fread/fwrite 按记录块读写结构体效率极高；用 feof(fp) 与 ferror(fp) 区分文件结束与读写错误。"
      ],
      "pitfall": "链表操作四大边界必须检查：① 空表 (head==NULL)；② 操作点在表头（需更新并返回新 head）；③ 操作点在表尾（尾结点 next 必须置 NULL）；④ 仅含 1 个结点的链表。且释放结点前必须先保存 curr->next！"
    },
    {
      "id": "kp-appendix",
      "chapter": "附录 A~H",
      "book": "《程序设计与计算思维（基于C语言）》附录",
      "title": "位运算、预处理宏、枚举/typedef 与多文件工程",
      "tags": [
        "位运算",
        "宏陷阱",
        "优先级",
        "多文件"
      ],
      "points": [
        "运算符优先级口诀：括号成员最高级 → 单目运算符（右结合：! ~ ++ -- * & sizeof）→ 算术 → 移位 → 关系 → 按位与/异或/或 → 逻辑与/或 → 条件 ?: → 赋值（右结合）→ 逗号最低。",
        "6 种位运算符：&（按位与：清零/取特定位/判奇偶 n&1）、|（按位或：特定位置1）、^（按位异或：翻转特定位/无临时变量交换）、~（按位取反）、<<（左移×2）、>>（右移÷2）；n & (n-1) 可消去最低位的 1。",
        "enum 枚举元素本质是整型常量（不可再对其赋值）；typedef 为已有类型起别名（区别于 #define 的纯文本替换）。",
        "带参宏定义（如 #define SQR(x) ((x)*(x))）必须在参数和整体外都加括号，且不要传入带 ++/-- 的参数以免多次求值副作用；头文件用 #pragma once 或 #ifndef 防止重复包含。",
        "多文件工程：.h 头文件放函数原型与 extern 变量声明，.c 源文件放实现，避免变量重复定义。"
      ],
      "pitfall": "#define PINT int* 在定义 PINT a, b; 时会被文本替换为 int* a, b; 导致 b 是 int 而非指针！而 typedef int* PINT; 则能正确将 a 和 b 都定义为指针。"
    }
  ],
  "examples": [
    {
      "id": "ex2_2_1_bmi",
      "file": "examples/ch02_basics/ex2_2_1_bmi.c",
      "book": "理论教材",
      "chapter": "第2章",
      "title": "例 2.2-1 / 2.3-1：BMI 体质指数计算与体型判断",
      "tags": [
        "scanf/printf",
        "if-else",
        "输入校验"
      ],
      "summary": "演示标准 IPO（输入-处理-输出）结构，结合输入合法性判断与多分支条件语句。",
      "sample_io": "输入: 68 1.75\n输出: BMI = 22.20\n体型正常",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 2.2-1 / 2.3-1\n * 知识点：基本输入输出 (scanf/printf)、浮点数运算、if-else 分支判断\n * 功能：输入身高(m)和体重(kg)，计算 BMI = weight / (height * height) 并判断体型\n */\n#include <stdio.h>\n\nint main(void) {\n    double weight, height, bmi;\n\n    printf(\"请输入体重(kg)和身高(m)，空格分隔: \");\n    if (scanf(\"%lf %lf\", &weight, &height) != 2 || height <= 0 || weight <= 0) {\n        printf(\"输入数据无效！\\n\");\n        return 1;\n    }\n\n    bmi = weight / (height * height);\n    printf(\"BMI = %.2f\\n\", bmi);\n\n    if (bmi < 18.5) {\n        printf(\"体型偏瘦\\n\");\n    } else if (bmi <= 24.9) {\n        printf(\"体型正常\\n\");\n    } else if (bmi <= 29.9) {\n        printf(\"超重\\n\");\n    } else {\n        printf(\"肥胖\\n\");\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex2_4_1_sum100",
      "file": "examples/ch02_basics/ex2_4_1_sum100.c",
      "book": "理论教材",
      "chapter": "第2章",
      "title": "例 2.4-1：for 循环累加 1~100",
      "tags": [
        "for循环",
        "累加器",
        "循环边界"
      ],
      "summary": "演示累加器初值设 0 的重要性，以及循环结束后循环变量 i 的终值为 101。",
      "sample_io": "输出: 1 到 100 的累加和 sum = 5050 (循环结束时 i = 101)",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 2.4-1\n * 知识点：for 循环控制结构、累加器初始化、循环终止条件边界 (i == 101)\n * 功能：计算 1 + 2 + ... + 100 的和\n */\n#include <stdio.h>\n\nint main(void) {\n    int i, sum = 0;\n\n    for (i = 1; i <= 100; i++) {\n        sum += i;\n    }\n\n    printf(\"1 到 100 的累加和 sum = %d (循环结束时 i = %d)\\n\", sum, i);\n    return 0;\n}\n"
    },
    {
      "id": "ex2_4_3_array_avg",
      "file": "examples/ch02_basics/ex2_4_3_array_avg.c",
      "book": "理论教材",
      "chapter": "第2章",
      "title": "例 2.4-3 / 2.4-4：数组输入与正数平均值统计",
      "tags": [
        "一维数组",
        "循环遍历",
        "条件过滤"
      ],
      "summary": "从键盘读取 8 个实数到数组并过滤正数求均值，包含除零保护。",
      "sample_io": "输入: 10 -2 20 30 -5 40 50 60\n输出: 正数共有 6 个，平均值 = 35.00",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 2.4-3 / 2.4-4\n * 知识点：一维数组初始化、数组下标从 0 开始、循环遍历与正数过滤求平均值\n * 功能：从键盘读取 8 个实数（支持负数过滤，对应课后第 8 题拓展）\n */\n#include <stdio.h>\n\n#define N 8\n\nint main(void) {\n    double a[N] = {0};\n    double sum = 0.0;\n    int pos_count = 0;\n\n    printf(\"请输入 %d 个实数: \", N);\n    for (int i = 0; i < N; i++) {\n        if (scanf(\"%lf\", &a[i]) != 1) {\n            printf(\"读取失败\\n\");\n            return 1;\n        }\n        if (a[i] > 0) {\n            sum += a[i];\n            pos_count++;\n        }\n    }\n\n    if (pos_count > 0) {\n        printf(\"正数共有 %d 个，平均值 = %.2f\\n\", pos_count, sum / pos_count);\n    } else {\n        printf(\"没有输入正数\\n\");\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex3_1_1_overflow_float",
      "file": "examples/ch03_structured/ex3_1_1_overflow_float.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.1-1 ~ 3.1-3：sizeof、整型溢出与浮点精度误差",
      "tags": [
        "sizeof",
        "溢出",
        "浮点精度"
      ],
      "summary": "验证 sizeof 编译期求值特性、无符号截断（-1 变 65535）及 fabs(d - 0.1) < 1e-9 浮点判等。",
      "sample_io": "输出: sizeof(int)=4, sizeof(a=a+1)=4, a=10\n(unsigned short)-1 = 65535\nf == 0.1 ? 0, fabs(d - 0.1) < 1e-9 ? 1",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.1-1 ~ 3.1-3\n * 知识点：sizeof 编译时求值、整数溢出、浮点数精度误差与 fabs 比较\n */\n#include <stdio.h>\n#include <limits.h>\n#include <math.h>\n\nint main(void) {\n    int a = 10;\n    /* sizeof 不会真正计算括号内的表达式，只在编译时推导类型大小 */\n    printf(\"sizeof(int)=%zu, sizeof(a=a+1)=%zu, a=%d\\n\",\n           sizeof(int), sizeof(a = a + 1), a);\n    printf(\"sizeof(a+3.0)=%zu (隐式转换为 double)\\n\", sizeof(a + 3.0));\n\n    /* 有符号整型溢出与无符号截断 */\n    int max_i = INT_MAX;\n    unsigned short us = (unsigned short)-1;\n    printf(\"INT_MAX = %d, INT_MAX + 1u = %u, (unsigned short)-1 = %u\\n\",\n           max_i, (unsigned int)max_i + 1u, us);\n\n    /* 浮点数精度误差：不能直接用 == 比较两个浮点数 */\n    float f = 0.1f;\n    double d = 0.1;\n    printf(\"float 0.1 = %.10f, double 0.1 = %.17f\\n\", f, d);\n    printf(\"f == 0.1 ? %d, fabs(d - 0.1) < 1e-9 ? %d\\n\",\n           (f == 0.1), (fabs(d - 0.1) < 1e-9));\n    return 0;\n}\n"
    },
    {
      "id": "ex3_1_4_char_macro",
      "file": "examples/ch03_structured/ex3_1_4_char_macro.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.1-4 ~ 3.1-6：ASCII 大小写互转与宏定义括号陷阱",
      "tags": [
        "ASCII",
        "宏定义",
        "getchar/putchar"
      ],
      "summary": "对比不加括号的宏 SQR_BAD(3+1)=7 与加括号宏 SQR_GOOD(3+1)=16，并用流式读取转换字母大小写。",
      "sample_io": "输入: Hello USTC 2026!\n输出: SQR_BAD=7, SQR_GOOD=16 -> hELLO ustc 2026!",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.1-4 ~ 3.1-6\n * 知识点：ASCII 字符大小写转换、宏定义(#define)的纯文本替换陷阱\n */\n#include <stdio.h>\n\n/* 正确宏定义必须给参数和整体加括号 */\n#define SQR_BAD(x) x * x\n#define SQR_GOOD(x) ((x) * (x))\n\nint main(void) {\n    int n = 3;\n    printf(\"SQR_BAD(n+1)  = %d (展开为 3+1*3+1 = 7)\\n\", SQR_BAD(n + 1));\n    printf(\"SQR_GOOD(n+1) = %d (展开为 ((3+1)*(3+1)) = 16)\\n\", SQR_GOOD(n + 1));\n\n    printf(\"请输入一段字符（大写字母转小写，小写转大写，按回车结束）:\\n\");\n    int ch;\n    while ((ch = getchar()) != '\\n' && ch != EOF) {\n        if (ch >= 'a' && ch <= 'z') {\n            putchar(ch - ('a' - 'A'));\n        } else if (ch >= 'A' && ch <= 'Z') {\n            putchar(ch + ('a' - 'A'));\n        } else {\n            putchar(ch);\n        }\n    }\n    putchar('\\n');\n    return 0;\n}\n"
    },
    {
      "id": "ex3_3_4_quadratic",
      "file": "examples/ch03_structured/ex3_3_4_quadratic.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.3-4：一元二次方程求根（含实根与复根）",
      "tags": [
        "多分支",
        "math.h",
        "浮点判零"
      ],
      "summary": "完整处理 a≈0 退化为一次方程、判别式 >0/=0/<0 三种情况。",
      "sample_io": "输入: 1 -5 6\n输出: 两个不等实根: x1 = 3.0000, x2 = 2.0000",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.3-4\n * 知识点：多分支 if-else、浮点零值判断 (fabs(x) < eps)、求根公式与复数根处理\n * 功能：求解一元二次方程 ax^2 + bx + c = 0\n */\n#include <stdio.h>\n#include <math.h>\n\n#define EPS 1e-6\n\nint main(void) {\n    double a, b, c;\n    printf(\"请输入一元二次方程系数 a b c: \");\n    if (scanf(\"%lf %lf %lf\", &a, &b, &c) != 3) {\n        return 1;\n    }\n\n    if (fabs(a) < EPS) {\n        if (fabs(b) < EPS) {\n            printf(\"非有效方程\\n\");\n        } else {\n            printf(\"退化为一元一次方程，解 x = %.4f\\n\", -c / b);\n        }\n    } else {\n        double disc = b * b - 4.0 * a * c;\n        if (disc > EPS) {\n            double x1 = (-b + sqrt(disc)) / (2.0 * a);\n            double x2 = (-b - sqrt(disc)) / (2.0 * a);\n            printf(\"两个不等实根: x1 = %.4f, x2 = %.4f\\n\", x1, x2);\n        } else if (fabs(disc) <= EPS) {\n            printf(\"两个相等实根: x1 = x2 = %.4f\\n\", -b / (2.0 * a));\n        } else {\n            double real = -b / (2.0 * a);\n            double imag = sqrt(-disc) / (2.0 * a);\n            printf(\"两个共轭复根: %.4f + %.4fi, %.4f - %.4fi\\n\", real, imag, real, imag);\n        }\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex3_3_5_switch_grade",
      "file": "examples/ch03_structured/ex3_3_5_switch_grade.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.3-5：switch 语句实现成绩五分制分级",
      "tags": [
        "switch",
        "case穿透",
        "break"
      ],
      "summary": "利用 score / 10 将连续区间映射为离散整型分支，演示 case 10 与 case 9 合并穿透。",
      "sample_io": "输入: 88\n输出: 成绩 88 对应等级为: B",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.3-5\n * 知识点：switch 多路分支、case 穿透(fall-through)与 break 的作用\n * 功能：将百分制成绩转换为五分制等级 (A/B/C/D/E)\n */\n#include <stdio.h>\n\nint main(void) {\n    int score;\n    printf(\"请输入百分制成绩 (0~100): \");\n    if (scanf(\"%d\", &score) != 1 || score < 0 || score > 100) {\n        printf(\"输入成绩非法！\\n\");\n        return 1;\n    }\n\n    char grade;\n    switch (score / 10) {\n        case 10:\n        case 9:\n            grade = 'A';\n            break;\n        case 8:\n            grade = 'B';\n            break;\n        case 7:\n            grade = 'C';\n            break;\n        case 6:\n            grade = 'D';\n            break;\n        default:\n            grade = 'E';\n            break;\n    }\n\n    printf(\"成绩 %d 对应等级为: %c\\n\", score, grade);\n    return 0;\n}\n"
    },
    {
      "id": "ex3_3_7_gcd_reverse",
      "file": "examples/ch03_structured/ex3_3_7_gcd_reverse.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.3-7 & 3.3-8：辗转相除法求 GCD 与整数按位逆序",
      "tags": [
        "欧几里得算法",
        "do-while",
        "拆位取余"
      ],
      "summary": "使用 while 实现辗转相除法求最大公约数，并用 do-while 逆序输出正负整数。",
      "sample_io": "输入: 48 18 -12345\n输出: gcd(48, 18) = 6\nreverse(-12345) = -54321",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.3-7 & 例 3.3-8\n * 知识点：while 与 do-while 循环、辗转相除法(欧几里得算法)、整数按位拆解逆序\n */\n#include <stdio.h>\n\nint gcd(int a, int b) {\n    if (a < 0) a = -a;\n    if (b < 0) b = -b;\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint reverse_int(int n) {\n    int sign = (n < 0) ? -1 : 1;\n    unsigned int un = (n < 0) ? (unsigned int)(-(long long)n) : (unsigned int)n;\n    int rev = 0;\n    do {\n        rev = rev * 10 + (int)(un % 10);\n        un /= 10;\n    } while (un != 0);\n    return sign * rev;\n}\n\nint main(void) {\n    int a, b, num;\n    printf(\"请输入两个正整数求最大公约数，以及一个待逆序整数: \");\n    if (scanf(\"%d %d %d\", &a, &b, &num) != 3) {\n        return 1;\n    }\n    printf(\"gcd(%d, %d) = %d\\n\", a, b, gcd(a, b));\n    printf(\"reverse(%d) = %d\\n\", num, reverse_int(num));\n    return 0;\n}\n"
    },
    {
      "id": "ex3_3_16_classic_algo",
      "file": "examples/ch03_structured/ex3_3_16_classic_algo.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.3-16 ~ 3.3-20：四大基础算法（百钱百鸡/斐波那契/e/贪心找零）",
      "tags": [
        "枚举法",
        "递推",
        "级数逼近",
        "贪心算法"
      ],
      "summary": "一题汇总第3章最核心的四种算法思维与代码模板。",
      "sample_io": "输入: 286\n输出: 百钱百鸡4组解、Fibonacci前12项、e≈2.71828183、286元共7张",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.3-16 ~ 3.3-20\n * 知识点：四大基础算法思想实战\n *   1. 枚举法 + 剪枝优化：百钱百鸡问题\n *   2. 递推法：斐波那契数列 (兔子繁殖问题)\n *   3. 累加/迭代法：级数逼近自然常数 e = 1 + 1/1! + 1/2! + ...\n *   4. 贪心法：最少纸币支付问题 (面额 100, 50, 20, 10, 5, 1)\n */\n#include <stdio.h>\n\nvoid hundred_chickens(void) {\n    printf(\"【1. 百钱百鸡枚举解】\\n\");\n    /* 100钱买100鸡：公鸡5钱，母鸡3钱，小鸡3只1钱 */\n    for (int x = 0; x <= 20; x++) {\n        for (int y = 0; y <= 33; y++) {\n            int z = 100 - x - y;\n            if (z >= 0 && z % 3 == 0 && 5 * x + 3 * y + z / 3 == 100) {\n                printf(\"  公鸡=%2d, 母鸡=%2d, 小鸡=%2d\\n\", x, y, z);\n            }\n        }\n    }\n}\n\nvoid fibonacci_seq(int n) {\n    printf(\"【2. 斐波那契数列前 %d 项】\\n  \", n);\n    long long f1 = 1, f2 = 1;\n    for (int i = 1; i <= n; i++) {\n        if (i <= 2) {\n            printf(\"1 \");\n        } else {\n            long long f3 = f1 + f2;\n            printf(\"%lld \", f3);\n            f1 = f2;\n            f2 = f3;\n        }\n    }\n    printf(\"\\n\");\n}\n\ndouble calc_e(double eps) {\n    double e = 1.0, term = 1.0;\n    int n = 1;\n    while (term >= eps) {\n        term /= n;\n        e += term;\n        n++;\n    }\n    return e;\n}\n\nvoid greedy_change(int amount) {\n    int bills[] = {100, 50, 20, 10, 5, 1};\n    int total = 0;\n    printf(\"【4. 贪心法支付 %d 元】\\n  \", amount);\n    for (int i = 0; i < 6; i++) {\n        int cnt = amount / bills[i];\n        amount %= bills[i];\n        total += cnt;\n        if (cnt > 0) {\n            printf(\"%d元×%d张 \", bills[i], cnt);\n        }\n    }\n    printf(\"(共 %d 张)\\n\", total);\n}\n\nint main(void) {\n    int amount = 286;\n    printf(\"请输入待找零整数金额(如 286): \");\n    if (scanf(\"%d\", &amount) != 1 || amount < 0) {\n        amount = 286;\n    }\n\n    hundred_chickens();\n    fibonacci_seq(12);\n    printf(\"【3. 自然常数 e 近似值】\\n  e ≈ %.8f\\n\", calc_e(1e-7));\n    greedy_change(amount);\n    return 0;\n}\n"
    },
    {
      "id": "ex3_4_3_insert_sort",
      "file": "examples/ch03_structured/ex3_4_3_insert_sort.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.4-3：一维数组插入排序（升序）",
      "tags": [
        "插入排序",
        "数组移位"
      ],
      "summary": "每读入一个数据即在已排序区间从后向前比较并后移元素，插入到正确位置。",
      "sample_io": "输入: 34 12 89 5 23 67 1 45\n输出: 升序排序结果: 1 5 12 23 34 45 67 89",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.4-3\n * 知识点：一维数组与插入排序算法（边读入/插入边保持有序，升序）\n */\n#include <stdio.h>\n\n#define N 8\n\nint main(void) {\n    int a[N];\n    printf(\"请输入 %d 个整数进行插入排序: \", N);\n    for (int i = 0; i < N; i++) {\n        int key;\n        if (scanf(\"%d\", &key) != 1) {\n            return 1;\n        }\n        int j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j];\n            j--;\n        }\n        a[j + 1] = key;\n    }\n\n    printf(\"升序排序结果: \");\n    for (int i = 0; i < N; i++) {\n        printf(\"%d%c\", a[i], (i == N - 1) ? '\\n' : ' ');\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex3_4_5_matrix_mul",
      "file": "examples/ch03_structured/ex3_4_5_matrix_mul.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.4-5：二维数组矩阵乘法",
      "tags": [
        "二维数组",
        "三重循环",
        "矩阵运算"
      ],
      "summary": "实现 A[2][3] × B[3][2] = C[2][2]，演示多维数组初始化与行优先存储。",
      "sample_io": "输出:\n  58  64\n 139 154",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.4-5\n * 知识点：二维数组按行存储、三重循环实现矩阵乘法 C[M][P] = A[M][N] * B[N][P]\n */\n#include <stdio.h>\n\n#define M 2\n#define N 3\n#define P 2\n\nint main(void) {\n    int a[M][N] = {{1, 2, 3}, {4, 5, 6}};\n    int b[N][P] = {{7, 8}, {9, 10}, {11, 12}};\n    int c[M][P] = {0};\n\n    for (int i = 0; i < M; i++) {\n        for (int j = 0; j < P; j++) {\n            int sum = 0;\n            for (int k = 0; k < N; k++) {\n                sum += a[i][k] * b[k][j];\n            }\n            c[i][j] = sum;\n        }\n    }\n\n    printf(\"矩阵乘积 C (%dx%d):\\n\", M, P);\n    for (int i = 0; i < M; i++) {\n        for (int j = 0; j < P; j++) {\n            printf(\"%4d\", c[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex3_5_1_struct_line",
      "file": "examples/ch03_structured/ex3_5_1_struct_line.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.5-1 & 3.5-2：结构体坐标、斜率计算与三点共线判定",
      "tags": [
        "struct",
        "几何计算",
        "防除零"
      ],
      "summary": "使用向量叉积代替斜率比较判断三点共线，避免垂直于 X 轴时的除零异常。",
      "sample_io": "输入: 0 0 1 2 2 4\n输出: p1-p2 直线斜率 k = 2.0000\n三点共线",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.5-1 & 例 3.5-2\n * 知识点：struct 结构体类型声明、结构体变量与成员访问 (.)、三点共线判定(避免除零用叉积)\n */\n#include <stdio.h>\n#include <math.h>\n\n#define EPS 1e-6\n\nstruct point {\n    double x;\n    double y;\n};\n\nint main(void) {\n    struct point p1, p2, p3;\n    printf(\"请输入三个点的坐标 (x1 y1 x2 y2 x3 y3): \");\n    if (scanf(\"%lf %lf %lf %lf %lf %lf\",\n              &p1.x, &p1.y, &p2.x, &p2.y, &p3.x, &p3.y) != 6) {\n        return 1;\n    }\n\n    if (fabs(p2.x - p1.x) < EPS) {\n        printf(\"p1-p2 直线垂直于 X 轴，斜率无穷大\\n\");\n    } else {\n        printf(\"p1-p2 直线斜率 k = %.4f\\n\", (p2.y - p1.y) / (p2.x - p1.x));\n    }\n\n    /* 使用向量叉积判断三点共线，天然避免斜率计算时的除零问题 */\n    double cross = (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);\n    if (fabs(cross) < EPS) {\n        printf(\"三点共线\\n\");\n    } else {\n        printf(\"三点不共线\\n\");\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex3_6_1_score_file",
      "file": "examples/ch03_structured/ex3_6_1_score_file.c",
      "book": "理论教材",
      "chapter": "第3章",
      "title": "例 3.5-3 & 3.6-1：结构体数组与文件写入/读取成绩单",
      "tags": [
        "结构体数组",
        "fopen/fprintf/fscanf",
        "缓冲区清理"
      ],
      "summary": "输入学生信息写入磁盘文件再读回验证，含 scanf 失败后的输入缓冲区清空处理。",
      "sample_io": "输入: 3名学生信息 -> 写入并回显:\n101 Zhang 95.50 / 102 Li 88.00 / 103 Wang 91.50",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 3.5-3 & 例 3.6-1\n * 知识点：结构体数组、文件打开/写入/读取/关闭 (fopen/fprintf/fscanf/fclose)、异常输入清理\n */\n#include <stdio.h>\n\n#define MAX_STU 3\n\nstruct student {\n    int id;\n    char name[20];\n    double score;\n};\n\nint main(void) {\n    struct student stus[MAX_STU];\n    FILE *fp = fopen(\"scores_tmp.txt\", \"w\");\n    if (!fp) {\n        printf(\"无法创建文件\\n\");\n        return 1;\n    }\n\n    printf(\"请依次输入 %d 名学生的 学号 姓名 成绩:\\n\", MAX_STU);\n    for (int i = 0; i < MAX_STU; i++) {\n        while (scanf(\"%d %19s %lf\", &stus[i].id, stus[i].name, &stus[i].score) != 3) {\n            int ch;\n            while ((ch = getchar()) != '\\n' && ch != EOF) {}\n            printf(\"格式有误，请重新输入第 %d 名学生信息: \", i + 1);\n        }\n        fprintf(fp, \"%d %s %.2f\\n\", stus[i].id, stus[i].name, stus[i].score);\n    }\n    fclose(fp);\n\n    fp = fopen(\"scores_tmp.txt\", \"r\");\n    if (!fp) {\n        return 1;\n    }\n    printf(\"\\n从文件读回的学生成绩单:\\n\");\n    struct student tmp;\n    while (fscanf(fp, \"%d %19s %lf\", &tmp.id, tmp.name, &tmp.score) == 3) {\n        printf(\"  学号: %-6d 姓名: %-10s 成绩: %.2f\\n\", tmp.id, tmp.name, tmp.score);\n    }\n    fclose(fp);\n    remove(\"scores_tmp.txt\");\n    return 0;\n}\n"
    },
    {
      "id": "ex4_2_1_prime_and_pass",
      "file": "examples/ch04_modular/ex4_2_1_prime_and_pass.c",
      "book": "理论教材",
      "chapter": "第4章",
      "title": "例 4.2-1 ~ 4.2-4：素数判定与值传递 vs 数组地址传递",
      "tags": [
        "函数原型",
        "值传递",
        "数组传参",
        "素数"
      ],
      "summary": "对比普通整型参数单向值传递无效与数组首地址传递可直接逆序原数组。",
      "sample_io": "输出: 值传递 x=10, y=20 (未改变)\n数组逆序: 5 4 3 2 1\n100~200素数共21个",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 4.2-1 ~ 4.2-4\n * 知识点：函数原型声明、素数判定 (sqrt 优化)、单向值传递 vs 数组首地址传递\n */\n#include <stdio.h>\n#include <math.h>\n\nint is_prime(int n);\nvoid try_swap_val(int a, int b);\nvoid reverse_array(int arr[], int n);\n\nint main(void) {\n    int x = 10, y = 20;\n    try_swap_val(x, y);\n    printf(\"值传递调用后 main 中: x=%d, y=%d (未改变)\\n\", x, y);\n\n    int arr[] = {1, 2, 3, 4, 5};\n    int n = (int)(sizeof(arr) / sizeof(arr[0]));\n    reverse_array(arr, n);\n    printf(\"数组地址传递逆序后: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", arr[i]);\n    printf(\"\\n\");\n\n    printf(\"100~200 之间的素数: \");\n    for (int k = 100; k <= 200; k++) {\n        if (is_prime(k)) printf(\"%d \", k);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n\nint is_prime(int n) {\n    if (n < 2) return 0;\n    if (n == 2) return 1;\n    if (n % 2 == 0) return 0;\n    int limit = (int)sqrt((double)n);\n    for (int i = 3; i <= limit; i += 2) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}\n\nvoid try_swap_val(int a, int b) {\n    int tmp = a;\n    a = b;\n    b = tmp;\n}\n\nvoid reverse_array(int arr[], int n) {\n    for (int i = 0; i < n / 2; i++) {\n        int tmp = arr[i];\n        arr[i] = arr[n - 1 - i];\n        arr[n - 1 - i] = tmp;\n    }\n}\n"
    },
    {
      "id": "ex4_3_7_scope_static",
      "file": "examples/ch04_modular/ex4_3_7_scope_static.c",
      "book": "理论教材",
      "chapter": "第4章",
      "title": "例 4.3-7 ~ 4.3-9：static 静态局部变量与程序内存四区地址",
      "tags": [
        "static",
        "作用域与生存期",
        "内存分区"
      ],
      "summary": "打印代码区、常量区、全局区、静态区、栈区的真实十六进制地址，直观理解存储类型。",
      "sample_io": "输出: auto_var 每次均为 1；static st_var 递增为 1, 2, 3；附各内存区地址对比",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 4.3-7 ~ 4.3-9\n * 知识点：变量作用域与生存期、全局变量、static 静态局部变量、程序内存四区地址分布\n */\n#include <stdio.h>\n\nint g_var = 10; /* 全局区/静态存储区 */\n\nvoid auto_vs_static(void) {\n    int auto_var = 0;        /* 栈区：每次进入函数重新初始化 */\n    static int st_var = 0;   /* 静态区：仅首次初始化，退出函数不销毁 */\n    auto_var++;\n    st_var++;\n    printf(\"auto_var=%d, static st_var=%d (addr: auto=%p, static=%p)\\n\",\n           auto_var, st_var, (void *)&auto_var, (void *)&st_var);\n}\n\nint main(void) {\n    static int st_var = 100; /* 与 auto_vs_static 中的 st_var 同名但作用域隔离 */\n    const char *lit = \"USTC\";\n    char arr[] = \"USTC\";\n\n    for (int i = 0; i < 3; i++) {\n        auto_vs_static();\n        printf(\"  main 中的 st_var=%d, 全局 g_var=%d\\n\", ++st_var, ++g_var);\n    }\n\n    printf(\"\\n内存分区地址对比:\\n\");\n    printf(\"  代码区(main)    : %p\\n\", (void *)main);\n    printf(\"  常量区(\\\"USTC\\\")  : %p\\n\", (const void *)lit);\n    printf(\"  全局区(g_var)   : %p\\n\", (void *)&g_var);\n    printf(\"  静态区(st_var)  : %p\\n\", (void *)&st_var);\n    printf(\"  栈区(arr[])     : %p\\n\", (void *)arr);\n    return 0;\n}\n"
    },
    {
      "id": "ex4_3_15_recursion",
      "file": "examples/ch04_modular/ex4_3_15_recursion.c",
      "book": "理论教材",
      "chapter": "第4章",
      "title": "例 4.3-15：递归求阶乘、任意进制转换与整数按位拆分",
      "tags": [
        "递归",
        "进制转换",
        "整数拆位"
      ],
      "summary": "利用递归调用栈“先深入再回溯打印”的特性，优雅实现十进制转十六进制与正序拆位输出。",
      "sample_io": "输入: 10 255\n输出: 10! = 3628800\n255 的十六进制: FF\n255 按位拆分: 2 5 5",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 4.3-15 & 实践第3章递归专题\n * 知识点：函数递归调用栈、递归终止条件、阶乘 / 十进制转任意进制 / 从高位到低位打印整数各位\n */\n#include <stdio.h>\n\nunsigned long long fact(int n) {\n    if (n <= 1) return 1ULL;\n    return (unsigned long long)n * fact(n - 1);\n}\n\n/* 递归将十进制非负整数转为 base (2~16) 进制输出 */\nvoid print_base(unsigned int n, int base) {\n    if (n >= (unsigned int)base) {\n        print_base(n / (unsigned int)base, base);\n    }\n    int r = (int)(n % (unsigned int)base);\n    putchar(r < 10 ? ('0' + r) : ('A' + r - 10));\n}\n\n/* 递归按高位到低位拆分打印整数各位数字 */\nvoid print_digits(int n) {\n    if (n < 0) {\n        putchar('-');\n        /* 防止 INT_MIN 取反溢出 */\n        unsigned int un = (unsigned int)(-(long long)n);\n        if (un >= 10) print_digits((int)(un / 10));\n        printf(\"%u \", un % 10);\n        return;\n    }\n    if (n >= 10) {\n        print_digits(n / 10);\n    }\n    printf(\"%d \", n % 10);\n}\n\nint main(void) {\n    int n = 10, val = 255;\n    printf(\"请输入两个整数(n用于求阶乘, val用于进制和拆位演示): \");\n    if (scanf(\"%d %d\", &n, &val) != 2) {\n        n = 10;\n        val = 255;\n    }\n    printf(\"%d! = %llu\\n\", n, fact(n));\n    printf(\"%d 的十六进制: \", val);\n    print_base((unsigned int)(val < 0 ? -val : val), 16);\n    printf(\"\\n%d 按位拆分: \", val);\n    print_digits(val);\n    printf(\"\\n\");\n    return 0;\n}\n"
    },
    {
      "id": "ex4_4_1_sort_search",
      "file": "examples/ch04_modular/ex4_4_1_sort_search.c",
      "book": "理论教材",
      "chapter": "第4章",
      "title": "例 4.4-1：选择排序、冒泡排序与二分查找",
      "tags": [
        "选择排序",
        "冒泡排序",
        "二分查找"
      ],
      "summary": "对比选择排序与带提前终止优化的冒泡排序，再在有序数组上执行 O(log n) 二分查找。",
      "sample_io": "输入: 64\n输出: 排序后数组 5..88，找到 64，下标 = 6",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 4.4-1\n * 知识点：选择排序、冒泡排序与二分查找(折半查找) O(log n)\n */\n#include <stdio.h>\n\nvoid sort_select(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[min_idx]) min_idx = j;\n        }\n        if (min_idx != i) {\n            int tmp = a[i];\n            a[i] = a[min_idx];\n            a[min_idx] = tmp;\n        }\n    }\n}\n\nvoid sort_bubble(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = tmp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint search_binary(const int a[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main(void) {\n    int a[] = {37, 13, 88, 5, 64, 19, 75, 21, 56, 80};\n    int n = (int)(sizeof(a) / sizeof(a[0]));\n    int b[10];\n    for (int i = 0; i < n; i++) b[i] = a[i];\n\n    sort_select(a, n);\n    sort_bubble(b, n);\n\n    printf(\"选择排序结果: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n冒泡排序结果: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", b[i]);\n    printf(\"\\n\");\n\n    int target = 64;\n    printf(\"请输入要二分查找的目标整数: \");\n    if (scanf(\"%d\", &target) != 1) target = 64;\n    int idx = search_binary(a, n, target);\n    if (idx >= 0) {\n        printf(\"找到 %d，有序数组下标 = %d\\n\", target, idx);\n    } else {\n        printf(\"未找到 %d\\n\", target);\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex4_4_2_mini_edu",
      "file": "examples/ch04_modular/ex4_4_2_mini_edu.c",
      "book": "理论教材",
      "chapter": "第4章",
      "title": "例 4.4-2：极简教务系统核心模块设计",
      "tags": [
        "软件工程",
        "enum",
        "结构体关系建模"
      ],
      "summary": "基于教材 4.4.3 节极简教务系统需求分析，演示管理员增课、学生选课、教师录分与成绩单查询模块。",
      "sample_io": "输出: 学生 [ZhangSan] 成绩单: 101 C_Programming (95), 102 Data_Structures (91)",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 4.4-2 极简教务系统（核心架构精简演示）\n * 知识点：自顶向下模块化分解、结构体数组管理多表关系(用户/课程/选课)、角色权限分发\n */\n#include <stdio.h>\n#include <string.h>\n\n#define MAX_COURSES 20\n#define MAX_ENROLL 50\n\ntypedef enum { ROLE_ADMIN = 1, ROLE_TEACHER = 2, ROLE_STUDENT = 3 } Role;\n\ntypedef struct {\n    int id;\n    char title[32];\n    char teacher[20];\n} Course;\n\ntypedef struct {\n    char stu_name[20];\n    int course_id;\n    int score;\n} Enrollment;\n\nstatic Course g_courses[MAX_COURSES];\nstatic int g_course_cnt = 0;\nstatic Enrollment g_enrolls[MAX_ENROLL];\nstatic int g_enroll_cnt = 0;\n\nint add_course(int id, const char *title, const char *teacher) {\n    if (g_course_cnt >= MAX_COURSES) return 0;\n    g_courses[g_course_cnt].id = id;\n    strncpy(g_courses[g_course_cnt].title, title, 31);\n    g_courses[g_course_cnt].title[31] = '\\0';\n    strncpy(g_courses[g_course_cnt].teacher, teacher, 19);\n    g_courses[g_course_cnt].teacher[19] = '\\0';\n    g_course_cnt++;\n    return 1;\n}\n\nint enroll_student(const char *stu_name, int course_id) {\n    if (g_enroll_cnt >= MAX_ENROLL) return 0;\n    for (int i = 0; i < g_course_cnt; i++) {\n        if (g_courses[i].id == course_id) {\n            strncpy(g_enrolls[g_enroll_cnt].stu_name, stu_name, 19);\n            g_enrolls[g_enroll_cnt].stu_name[19] = '\\0';\n            g_enrolls[g_enroll_cnt].course_id = course_id;\n            g_enrolls[g_enroll_cnt].score = -1; /* -1 表示尚未录入成绩 */\n            g_enroll_cnt++;\n            return 1;\n        }\n    }\n    return 0;\n}\n\nvoid set_score(const char *stu_name, int course_id, int score) {\n    for (int i = 0; i < g_enroll_cnt; i++) {\n        if (g_enrolls[i].course_id == course_id &&\n            strcmp(g_enrolls[i].stu_name, stu_name) == 0) {\n            g_enrolls[i].score = score;\n        }\n    }\n}\n\nvoid print_student_transcript(const char *stu_name) {\n    printf(\"学生 [%s] 成绩单:\\n\", stu_name);\n    for (int i = 0; i < g_enroll_cnt; i++) {\n        if (strcmp(g_enrolls[i].stu_name, stu_name) == 0) {\n            for (int c = 0; c < g_course_cnt; c++) {\n                if (g_courses[c].id == g_enrolls[i].course_id) {\n                    printf(\"  课程 %d %-16s (教师:%s) -> 成绩: %d\\n\",\n                           g_courses[c].id, g_courses[c].title,\n                           g_courses[c].teacher, g_enrolls[i].score);\n                }\n            }\n        }\n    }\n}\n\nint main(void) {\n    /* 1. 管理员新增课程 */\n    add_course(101, \"C_Programming\", \"Prof.Wang\");\n    add_course(102, \"Data_Structures\", \"Prof.Li\");\n\n    /* 2. 学生选课 */\n    enroll_student(\"ZhangSan\", 101);\n    enroll_student(\"ZhangSan\", 102);\n\n    /* 3. 教师录入成绩 */\n    set_score(\"ZhangSan\", 101, 95);\n    set_score(\"ZhangSan\", 102, 91);\n\n    /* 4. 学生查询成绩 */\n    print_student_transcript(\"ZhangSan\");\n    return 0;\n}\n"
    },
    {
      "id": "ex5_1_2_pointer_array",
      "file": "examples/ch05_system/ex5_1_2_pointer_array.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.1-2 ~ 5.1-11：一维指针、行指针 (*p)[N]、指针数组与二级指针",
      "tags": [
        "行指针",
        "指针数组",
        "二级指针"
      ],
      "summary": "一网打尽第5章最易混淆的三大指针类型及其解引用访问写法。",
      "sample_io": "输出: 一维遍历 10..50，行指针 mat[1][2] = 6，二级指针第3月 March",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.1-2 ~ 5.1-11\n * 知识点：指针基本运算、一维数组与指针、行指针 (*p)[N] vs 指针数组 *pname[N] vs 二级指针 **pp\n */\n#include <stdio.h>\n\nint main(void) {\n    /* 1. 一维数组与指针遍历 */\n    int a[5] = {10, 20, 30, 40, 50};\n    int *pa = a;\n    printf(\"一维数组指针遍历: \");\n    for (int i = 0; i < 5; i++) {\n        printf(\"%d \", *(pa + i));\n    }\n    printf(\"\\n\");\n\n    /* 2. 二维数组与行指针 (数组指针) */\n    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int (*row_ptr)[3] = mat; /* row_ptr 每次 +1 跨越 3 个 int */\n    printf(\"行指针访问 mat[1][2] = %d\\n\", *(*(row_ptr + 1) + 2));\n\n    /* 3. 指针数组与二级指针 */\n    const char *months[] = {\n        \"January\", \"February\", \"March\", \"April\",\n        \"May\", \"June\", \"July\", \"August\",\n        \"September\", \"October\", \"November\", \"December\"\n    };\n    const char **pp = months; /* 指针数组名退化为二级指针 */\n    int m = 3;\n    printf(\"第 %d 月份(通过二级指针): %s\\n\", m, *(pp + m - 1));\n    return 0;\n}\n"
    },
    {
      "id": "ex5_2_1_swap_modf",
      "file": "examples/ch05_system/ex5_2_1_swap_modf.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.2-1 / 5.2-2 / 5.2-8：指针多返回值与堆区动态返回",
      "tags": [
        "指针参数",
        "malloc/free",
        "多返回值"
      ],
      "summary": "通过指针形参实现 swap 与浮点数拆分；在堆区 malloc 数组并返回指针（避开局部变量悬空指针错误）。",
      "sample_io": "输出: 交换后 x=7, y=3；123.456 -> 123 + 0.456；堆区数组 10 20 30 40 50",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.2-1 & 例 5.2-2 & 例 5.2-8\n * 知识点：指针作函数参数实现“多返回值”（交换两数、拆解浮点数整数与小数部分）、动态内存返回指针\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap_int(int *p, int *q) {\n    int tmp = *p;\n    *p = *q;\n    *q = tmp;\n}\n\nvoid split_float(double x, long *int_part, double *frac_part) {\n    *int_part = (long)x;\n    *frac_part = x - (double)(*int_part);\n}\n\nint *create_seq(int n) {\n    int *buf = (int *)malloc((size_t)n * sizeof(int));\n    if (!buf) return NULL;\n    for (int i = 0; i < n; i++) {\n        buf[i] = (i + 1) * 10;\n    }\n    return buf; /* 动态分配在堆区，函数返回后依然有效；切勿返回局部变量地址！ */\n}\n\nint main(void) {\n    int x = 3, y = 7;\n    swap_int(&x, &y);\n    printf(\"交换后: x=%d, y=%d\\n\", x, y);\n\n    double val = 123.456;\n    long ip = 0;\n    double fp = 0.0;\n    split_float(val, &ip, &fp);\n    printf(\"%.3f 拆分 -> 整数部分=%ld, 小数部分=%.3f\\n\", val, ip, fp);\n\n    int *seq = create_seq(5);\n    if (seq) {\n        printf(\"堆区动态数组: \");\n        for (int i = 0; i < 5; i++) printf(\"%d \", seq[i]);\n        printf(\"\\n\");\n        free(seq);\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex5_2_12_udf_strings",
      "file": "examples/ch05_system/ex5_2_12_udf_strings.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.2-12 ~ 5.2-16：指针手写四大字符串函数与文本行快排",
      "tags": [
        "手写string函数",
        "指针数组",
        "快速排序"
      ],
      "summary": "纯指针实现 udf_strlen / udf_strcpy / udf_strcat / udf_strcmp，并用指针数组配合快速排序按字典序排列字符串。",
      "sample_io": "输出: \"Hello, USTC!\" (长度=12)，字典序快排: algorithm, array, linkedlist, pointer, struct",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.2-12 ~ 5.2-16\n * 知识点：用指针手写 strlen / strcpy / strcat / strcmp + 指针数组快速排序文本行\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nsize_t udf_strlen(const char *s) {\n    const char *p = s;\n    while (*p != '\\0') p++;\n    return (size_t)(p - s);\n}\n\nchar *udf_strcpy(char *dest, const char *src) {\n    char *ret = dest;\n    while ((*dest++ = *src++) != '\\0') {}\n    return ret;\n}\n\nchar *udf_strcat(char *dest, const char *src) {\n    char *ret = dest;\n    while (*dest != '\\0') dest++;\n    while ((*dest++ = *src++) != '\\0') {}\n    return ret;\n}\n\nint udf_strcmp(const char *s1, const char *s2) {\n    while (*s1 && (*s1 == *s2)) {\n        s1++;\n        s2++;\n    }\n    return (unsigned char)*s1 - (unsigned char)*s2;\n}\n\nvoid swap_ptr(const char *v[], int i, int j) {\n    const char *tmp = v[i];\n    v[i] = v[j];\n    v[j] = tmp;\n}\n\nvoid quicksort_str(const char *v[], int left, int right) {\n    if (left >= right) return;\n    swap_ptr(v, left, (left + right) / 2);\n    int last = left;\n    for (int i = left + 1; i <= right; i++) {\n        if (udf_strcmp(v[i], v[left]) < 0) {\n            swap_ptr(v, ++last, i);\n        }\n    }\n    swap_ptr(v, left, last);\n    quicksort_str(v, left, last - 1);\n    quicksort_str(v, last + 1, right);\n}\n\nint main(void) {\n    char buf[64] = \"Hello, \";\n    udf_strcat(buf, \"USTC!\");\n    printf(\"拼接结果: \\\"%s\\\" (长度=%zu)\\n\", buf, udf_strlen(buf));\n\n    char copy[64];\n    udf_strcpy(copy, buf);\n    printf(\"strcmp(buf, copy) = %d\\n\", udf_strcmp(buf, copy));\n\n    const char *lines[] = {\"pointer\", \"algorithm\", \"linkedlist\", \"array\", \"struct\"};\n    int n = (int)(sizeof(lines) / sizeof(lines[0]));\n    quicksort_str(lines, 0, n - 1);\n    printf(\"文本行字典序快排:\\n\");\n    for (int i = 0; i < n; i++) {\n        printf(\"  %s\\n\", lines[i]);\n    }\n    return 0;\n}\n"
    },
    {
      "id": "ex5_2_19_func_ptr_integral",
      "file": "examples/ch05_system/ex5_2_19_func_ptr_integral.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.2-18 & 5.2-19：函数指针与梯形法数值积分",
      "tags": [
        "函数指针",
        "数值积分",
        "高阶回调"
      ],
      "summary": "定义接收函数指针 double (*f)(double) 的通用定积分函数，依次对 sin、cos、exp 与 x² 积分求解。",
      "sample_io": "输出: ∫[0,1] sin(x)dx ≈ 0.459698, ∫[0,3] x^2 dx ≈ 9.000005",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.2-18 & 例 5.2-19\n * 知识点：函数指针 (double (*f)(double)) 作参数、一元函数定积分的梯形法数值求解\n */\n#include <stdio.h>\n#include <math.h>\n\ndouble integral(double (*f)(double), double a, double b) {\n    int n = 1000;\n    double h = (b - a) / n;\n    double s = (f(a) + f(b)) / 2.0;\n    for (int i = 1; i < n; i++) {\n        s += f(a + i * h);\n    }\n    return s * h;\n}\n\ndouble square_fn(double x) {\n    return x * x;\n}\n\nint main(void) {\n    double y1 = integral(sin, 0.0, 1.0);\n    double y2 = integral(cos, 0.0, 2.0);\n    double y3 = integral(exp, 0.0, 3.5);\n    double y4 = integral(square_fn, 0.0, 3.0); /* 理论值 = 9.0 */\n\n    printf(\"∫[0,1] sin(x)dx ≈ %.6f\\n\", y1);\n    printf(\"∫[0,2] cos(x)dx ≈ %.6f\\n\", y2);\n    printf(\"∫[0,3.5] exp(x)dx ≈ %.6f\\n\", y3);\n    printf(\"∫[0,3] x^2 dx ≈ %.6f (理论值 9.0)\\n\", y4);\n    return 0;\n}\n"
    },
    {
      "id": "ex5_3_4_file_copy_bin",
      "file": "examples/ch05_system/ex5_3_4_file_copy_bin.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.3-4 ~ 5.3-8：二进制块读写 (fread/fwrite) 与文本复制",
      "tags": [
        "二进制文件",
        "fread/fwrite",
        "feof"
      ],
      "summary": "对比结构体数组的二进制块写入/读取与文本逐字符复制及 EOF 状态检测。",
      "sample_io": "输出: 二进制读出 2 条记录 (Alice, Bob)，文本复制完成 (EOF)",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.3-4 ~ 5.3-8\n * 知识点：文本文件与二进制文件操作 (fopen/fread/fwrite/fgets/fputs/feof/ferror)\n */\n#include <stdio.h>\n\ntypedef struct {\n    int id;\n    char name[16];\n    float score;\n} StuRecord;\n\nint main(void) {\n    StuRecord list[2] = {{1001, \"Alice\", 92.5f}, {1002, \"Bob\", 88.0f}};\n\n    /* 1. 二进制写入与读取 */\n    FILE *fb = fopen(\"stu_bin.dat\", \"wb\");\n    if (!fb) return 1;\n    fwrite(list, sizeof(StuRecord), 2, fb);\n    fclose(fb);\n\n    StuRecord out[2];\n    fb = fopen(\"stu_bin.dat\", \"rb\");\n    if (!fb) return 1;\n    size_t cnt = fread(out, sizeof(StuRecord), 2, fb);\n    fclose(fb);\n    remove(\"stu_bin.dat\");\n\n    printf(\"二进制读出 %zu 条记录:\\n\", cnt);\n    for (size_t i = 0; i < cnt; i++) {\n        printf(\"  id=%d name=%s score=%.1f\\n\", out[i].id, out[i].name, out[i].score);\n    }\n\n    /* 2. 文本文件逐字符复制演示 */\n    FILE *fsrc = fopen(\"src_tmp.txt\", \"w\");\n    FILE *fdst = fopen(\"dst_tmp.txt\", \"w\");\n    if (fsrc && fdst) {\n        fputs(\"Line 1: C File IO\\nLine 2: Binary & Text\\n\", fsrc);\n        fclose(fsrc);\n        fsrc = fopen(\"src_tmp.txt\", \"r\");\n        int ch;\n        while ((ch = fgetc(fsrc)) != EOF) {\n            fputc(ch, fdst);\n        }\n        if (feof(fsrc)) printf(\"文本复制完成 (EOF)\\n\");\n        fclose(fsrc);\n        fclose(fdst);\n    }\n    remove(\"src_tmp.txt\");\n    remove(\"dst_tmp.txt\");\n    return 0;\n}\n"
    },
    {
      "id": "ex5_3_9_dyn2d_array",
      "file": "examples/ch05_system/ex5_3_9_dyn2d_array.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.3-9：动态二维数组分配与逆序释放",
      "tags": [
        "二级指针",
        "malloc/free",
        "动态二维数组"
      ],
      "summary": "动态申请 rows×cols 矩阵，强调先释放每一行再释放外层指针数组的正确释放顺序。",
      "sample_io": "输出: 3x4 动态矩阵 (10..33)",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.3-9\n * 知识点：动态二维数组的创建 (int **mat) 与逐行释放内存\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int rows = 3, cols = 4;\n    int **mat = (int **)malloc((size_t)rows * sizeof(int *));\n    if (!mat) return 1;\n\n    for (int i = 0; i < rows; i++) {\n        mat[i] = (int *)malloc((size_t)cols * sizeof(int));\n        if (!mat[i]) return 1;\n        for (int j = 0; j < cols; j++) {\n            mat[i][j] = (i + 1) * 10 + j;\n        }\n    }\n\n    printf(\"动态 %dx%d 二维数组:\\n\", rows, cols);\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < cols; j++) {\n            printf(\"%4d\", mat[i][j]);\n        }\n        printf(\"\\n\");\n    }\n\n    /* 必须先释放每一行，再释放指针数组本身 */\n    for (int i = 0; i < rows; i++) {\n        free(mat[i]);\n    }\n    free(mat);\n    return 0;\n}\n"
    },
    {
      "id": "ex5_3_11_linked_list",
      "file": "examples/ch05_system/ex5_3_11_linked_list.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.3-10 ~ 5.3-15：无头结点单链表全套操作",
      "tags": [
        "单链表",
        "尾插法",
        "有序插入",
        "结点删除"
      ],
      "summary": "一站式覆盖尾插法建表、遍历、有序插入（含表头插入特判）、按值删除与整表释放。",
      "sample_io": "输出: 10->20->40->50 -> 插入5和30 -> 删除5和40 -> 10->20->30->50->NULL",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.3-10 ~ 5.3-15\n * 知识点：无头结点单链表完整操作——尾插法建表、遍历、有序插入、删除指定结点、整表释放\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nstruct node {\n    int num;\n    struct node *next;\n};\n\nstruct node *create_list_rear(const int arr[], int n) {\n    struct node *head = NULL, *rear = NULL;\n    for (int i = 0; i < n; i++) {\n        struct node *p = (struct node *)malloc(sizeof(struct node));\n        if (!p) return head;\n        p->num = arr[i];\n        p->next = NULL;\n        if (!head) head = p;\n        else rear->next = p;\n        rear = p;\n    }\n    return head;\n}\n\nvoid print_list(const struct node *head) {\n    const struct node *p = head;\n    while (p != NULL) {\n        printf(\"%d%s\", p->num, p->next ? \" -> \" : \" -> NULL\\n\");\n        p = p->next;\n    }\n    if (!head) printf(\"NULL\\n\");\n}\n\nstruct node *insert_sorted(struct node *head, int val) {\n    struct node *q = (struct node *)malloc(sizeof(struct node));\n    if (!q) return head;\n    q->num = val;\n    q->next = NULL;\n\n    if (!head || head->num >= val) {\n        q->next = head;\n        return q;\n    }\n    struct node *p = head;\n    while (p->next && p->next->num < val) {\n        p = p->next;\n    }\n    q->next = p->next;\n    p->next = q;\n    return head;\n}\n\nstruct node *delete_node(struct node *head, int val) {\n    if (!head) return NULL;\n    if (head->num == val) {\n        struct node *tmp = head;\n        head = head->next;\n        free(tmp);\n        return head;\n    }\n    struct node *p = head;\n    while (p->next && p->next->num != val) {\n        p = p->next;\n    }\n    if (p->next) {\n        struct node *tmp = p->next;\n        p->next = tmp->next;\n        free(tmp);\n    }\n    return head;\n}\n\nvoid free_list(struct node *head) {\n    while (head) {\n        struct node *tmp = head;\n        head = head->next;\n        free(tmp);\n    }\n}\n\nint main(void) {\n    int init[] = {10, 20, 40, 50};\n    struct node *head = create_list_rear(init, 4);\n    printf(\"初始尾插法建表: \");\n    print_list(head);\n\n    head = insert_sorted(head, 30);\n    head = insert_sorted(head, 5);\n    printf(\"有序插入 30 与 5: \");\n    print_list(head);\n\n    head = delete_node(head, 5);\n    head = delete_node(head, 40);\n    printf(\"删除 5 与 40 后: \");\n    print_list(head);\n\n    free_list(head);\n    return 0;\n}\n"
    },
    {
      "id": "ex5_3_16_josephus_dlist",
      "file": "examples/ch05_system/ex5_3_16_josephus_dlist.c",
      "book": "理论教材",
      "chapter": "第5章",
      "title": "例 5.3-16：双向循环链表求解约瑟夫环",
      "tags": [
        "双向循环链表",
        "约瑟夫环",
        "链表删点"
      ],
      "summary": "严格对应教材例 5.3-16，将非标准头文件替换为标准 C11 <stdlib.h>，用 N=6, K=1, M=5 验证出列次序。",
      "sample_io": "输入: 6 1 5\n输出: 出列次序: 5 4 6 2 3 1",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》例 5.3-16\n * 知识点：双向循环链表应用——约瑟夫环 (Josephus Problem)\n * 样例：N=6, K=1, M=5 -> 出列序列: 5 4 6 2 3 1\n */\n#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct DulNode {\n    int data;\n    struct DulNode *pre;\n    struct DulNode *next;\n} DulNode;\n\ntypedef struct {\n    DulNode *head;\n    DulNode *rear;\n    int count;\n} DulRing;\n\nvoid create_dul_ring(DulRing *ring, int total) {\n    ring->head = NULL;\n    ring->rear = NULL;\n    ring->count = 0;\n    if (total <= 0) return;\n\n    DulNode *first = (DulNode *)malloc(sizeof(DulNode));\n    first->data = 1;\n    first->pre = first;\n    first->next = first;\n    ring->head = ring->rear = first;\n    ring->count = 1;\n\n    for (int i = 2; i <= total; i++) {\n        DulNode *node = (DulNode *)malloc(sizeof(DulNode));\n        node->data = i;\n        node->pre = ring->rear;\n        node->next = ring->head;\n        ring->rear->next = node;\n        ring->head->pre = node;\n        ring->rear = node;\n        ring->count++;\n    }\n}\n\nvoid delete_dul_node(DulRing *ring, DulNode *node) {\n    if (ring->count == 1) {\n        ring->head = ring->rear = NULL;\n    } else if (node == ring->head) {\n        ring->head = ring->head->next;\n        ring->rear->next = ring->head;\n        ring->head->pre = ring->rear;\n    } else if (node == ring->rear) {\n        ring->rear = ring->rear->pre;\n        ring->rear->next = ring->head;\n        ring->head->pre = ring->rear;\n    } else {\n        node->pre->next = node->next;\n        node->next->pre = node->pre;\n    }\n    free(node);\n    ring->count--;\n}\n\nint main(void) {\n    int n = 6, k = 1, m = 5;\n    printf(\"请输入总人数 N、起始编号 K、报数步长 M: \");\n    if (scanf(\"%d %d %d\", &n, &k, &m) != 3 || n <= 0 || k <= 0 || m <= 0) {\n        n = 6; k = 1; m = 5;\n    }\n\n    DulRing ring;\n    create_dul_ring(&ring, n);\n    DulNode *cur = ring.head;\n    for (int i = 1; i < k; i++) cur = cur->next;\n\n    printf(\"出列次序: \");\n    while (ring.count > 0) {\n        for (int i = 1; i < m; i++) cur = cur->next;\n        printf(\"%d \", cur->data);\n        DulNode *nxt = cur->next;\n        delete_dul_node(&ring, cur);\n        cur = nxt;\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
    },
    {
      "id": "app_d_e_bit_macro",
      "file": "examples/appendix/app_d_e_bit_macro.c",
      "book": "理论教材",
      "chapter": "附录 B/D/E",
      "title": "附录 B/D/E：枚举类型、6种位运算与二进制位操作技巧",
      "tags": [
        "位运算",
        "enum",
        "n&(n-1)",
        "异或交换"
      ],
      "summary": "汇总复试高频位操作：判奇偶、无临时变量交换、取低位、置1/清0、判断 2 的幂。",
      "sample_io": "输出: 今天=7, 明天=1；x二进制=10101100；16是否为2的幂: 是",
      "code": "/*\n * 《程序设计与计算思维（基于C语言）》附录 B/D/E\n * 知识点：枚举 enum、typedef 自定义类型、6种位运算符 (& | ^ ~ << >>) 实战技巧\n */\n#include <stdio.h>\n\ntypedef enum { MON = 1, TUE, WED, THU, FRI, SAT, SUN } Weekday;\n\nWeekday next_day(Weekday d) {\n    return (Weekday)((d % 7) + 1);\n}\n\nvoid print_binary_8(unsigned char v) {\n    for (int i = 7; i >= 0; i--) {\n        putchar(((v >> i) & 1) ? '1' : '0');\n    }\n}\n\nint main(void) {\n    Weekday today = SUN;\n    printf(\"今天=%d, 明天=%d\\n\", today, next_day(today));\n\n    /* 位运算高频考点 */\n    unsigned int x = 0xAC; /* 1010 1100 */\n    printf(\"x 的二进制: \");\n    print_binary_8((unsigned char)x);\n    printf(\"\\n\");\n\n    /* 1. 判断奇偶: (n & 1) */\n    printf(\"17 & 1 = %u (1为奇, 0为偶)\\n\", 17u & 1u);\n    /* 2. 异或无临时变量交换 */\n    int a = 15, b = 27;\n    a ^= b; b ^= a; a ^= b;\n    printf(\"异或交换后: a=%d, b=%d\\n\", a, b);\n    /* 3. 取低4位、将第2位置1、将第3位清0 */\n    printf(\"低4位 = 0x%X\\n\", x & 0x0F);\n    printf(\"第0位置1 = 0x%X\\n\", x | (1u << 0));\n    printf(\"第2位清0 = 0x%X\\n\", x & ~(1u << 2));\n    /* 4. 消去二进制最低位的1: n & (n - 1)，常用于判断 2 的幂或统计1的个数 */\n    unsigned int n = 16;\n    printf(\"%u 是否为2的幂: %s\\n\", n, (n > 0 && (n & (n - 1)) == 0) ? \"是\" : \"否\");\n    return 0;\n}\n"
    },
    {
      "id": "lab2_1_pi_approx",
      "file": "practice/lab2_1_pi_approx.c",
      "book": "实践教材",
      "chapter": "第2章",
      "title": "实践 2.2.1：莱布尼茨级数求 π 近似值",
      "tags": [
        "循环逼近",
        "整数除法陷阱",
        "fabs"
      ],
      "summary": "经典级数逼近练习，重点演示 sign * 1.0 / denom 避免 1/denom 整除为 0 的常见错误。",
      "sample_io": "输出: 当精度 eps = 1e-006 时，pi ≈ 3.141591 (共累加 500001 项)",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》第2章 2.2.1 例1：求 π 的近似值\n * 知识点：莱布尼茨级数 π/4 = 1 - 1/3 + 1/5 - 1/7 + ...，整数除法 1/n 与浮点除法 1.0/n 陷阱\n */\n#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double eps = 1e-6;\n    double sum = 0.0, term = 1.0;\n    int sign = 1;\n    long denom = 1;\n\n    while (fabs(term) >= eps) {\n        sum += term;\n        sign = -sign;\n        denom += 2;\n        term = sign * 1.0 / denom; /* 注意必须用 1.0，避免整数除法截断为 0 */\n    }\n\n    printf(\"当精度 eps = %.0e 时，pi ≈ %.6f (共累加 %ld 项)\\n\",\n           eps, 4.0 * sum, (denom + 1) / 2);\n    return 0;\n}\n"
    },
    {
      "id": "lab3_1_sieve_josephus",
      "file": "practice/lab3_1_sieve_josephus.c",
      "book": "实践教材",
      "chapter": "第3章",
      "title": "实践 3.3.2：数组运算器（埃氏筛法求素数 + 递归约瑟夫环）",
      "tags": [
        "埃氏筛法",
        "约瑟夫递归",
        "数组标记"
      ],
      "summary": "对应实践教材数组运算器综合题，演示 O(n log log n) 筛法与 O(n) 递归求解幸存者编号。",
      "sample_io": "输出: 2~50 素数共 15 个；约瑟夫环 (N=41, M=3) 最后幸存者 = 31",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》第3章 3.3.2 数组运算器（核心算法）\n * 知识点：埃拉托斯特尼筛法求素数 + 递归求解约瑟夫环幸存者编号 (0-indexed)\n */\n#include <stdio.h>\n\nvoid sieve_primes(int n) {\n    if (n < 2) return;\n    int is_prime[1001];\n    if (n > 1000) n = 1000;\n    for (int i = 0; i <= n; i++) is_prime[i] = 1;\n    is_prime[0] = is_prime[1] = 0;\n\n    for (int i = 2; i * i <= n; i++) {\n        if (is_prime[i]) {\n            for (int j = i * i; j <= n; j += i) {\n                is_prime[j] = 0;\n            }\n        }\n    }\n\n    printf(\"2~%d 素数(筛法): \", n);\n    for (int i = 2; i <= n; i++) {\n        if (is_prime[i]) printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n}\n\n/* 约瑟夫环递归公式: f(1, m) = 0; f(n, m) = (f(n - 1, m) + m) % n */\nint josephus_rec(int n, int m) {\n    if (n == 1) return 0;\n    return (josephus_rec(n - 1, m) + m) % n;\n}\n\nint main(void) {\n    sieve_primes(50);\n    int n = 41, m = 3;\n    printf(\"约瑟夫环 (N=%d, M=%d) 最后幸存者编号(1-based) = %d\\n\",\n           n, m, josephus_rec(n, m) + 1);\n    return 0;\n}\n"
    },
    {
      "id": "lab3_2_rle_base_conv",
      "file": "practice/lab3_2_rle_base_conv.c",
      "book": "实践教材",
      "chapter": "第3章",
      "title": "实践 3.3.1 计算思维实训：游程编码 (RLE) 与括号匹配",
      "tags": [
        "游程编码",
        "计数器法",
        "字符串处理"
      ],
      "summary": "实现超9字符分段压缩的 RLE 编码及标志位法圆括号合法性检查。",
      "sample_io": "输出: RLE(\"AAAABBBCCCCCCCCCCCCD\") -> 4A3B9C3C1D；括号匹配合法/不匹配",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》第3章 3.3.1 计算思维实训(2)\n * 知识点：游程编码 (RLE) 数据压缩思想、括号匹配计数器法\n */\n#include <stdio.h>\n#include <string.h>\n\nvoid rle_encode(const char *s) {\n    size_t len = strlen(s);\n    printf(\"RLE 编码(\\\"%s\\\") -> \", s);\n    size_t i = 0;\n    while (i < len) {\n        size_t j = i;\n        while (j < len && s[j] == s[i] && (j - i) < 9) {\n            j++;\n        }\n        printf(\"%zu%c\", j - i, s[i]);\n        i = j;\n    }\n    printf(\"\\n\");\n}\n\nint check_parens(const char *s) {\n    int flag = 0;\n    for (size_t i = 0; s[i] != '\\0'; i++) {\n        if (s[i] == '(') flag++;\n        else if (s[i] == ')') {\n            flag--;\n            if (flag < 0) return 0; /* 右括号多于左括号 */\n        }\n    }\n    return flag == 0;\n}\n\nint main(void) {\n    rle_encode(\"AAAABBBCCCCCCCCCCCCD\");\n    const char *expr1 = \"(a+b)*(c-(d/e))\";\n    const char *expr2 = \"(a+b))*(\";\n    printf(\"\\\"%s\\\" 括号匹配: %s\\n\", expr1, check_parens(expr1) ? \"合法\" : \"不匹配\");\n    printf(\"\\\"%s\\\" 括号匹配: %s\\n\", expr2, check_parens(expr2) ? \"合法\" : \"不匹配\");\n    return 0;\n}\n"
    },
    {
      "id": "lab4_1_string_ops",
      "file": "practice/lab4_1_string_ops.c",
      "book": "实践教材",
      "chapter": "第4章",
      "title": "实践 4.4.2：字符串运算器（纯指针子串查找与字符删除）",
      "tags": [
        "纯指针",
        "strstr实现",
        "双指针删除"
      ],
      "summary": "禁止调用 string.h，用双指针原地删除指定字符（O(n) 时间 O(1) 空间）并定位子串。",
      "sample_io": "输出: 找到子串 \"program\"，偏移位置 = 9；删除空格后: \"computerprogrammingpractice\"",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》第4章 4.4.2 字符串运算器\n * 知识点：不依赖 <string.h>，用纯指针实现子串查找 (udf_strstr) 与删除指定字符\n */\n#include <stdio.h>\n\nconst char *udf_strstr(const char *haystack, const char *needle) {\n    if (*needle == '\\0') return haystack;\n    for (const char *h = haystack; *h != '\\0'; h++) {\n        const char *p = h;\n        const char *q = needle;\n        while (*p && *q && *p == *q) {\n            p++;\n            q++;\n        }\n        if (*q == '\\0') return h;\n    }\n    return NULL;\n}\n\nvoid remove_char(char *str, char target) {\n    char *read = str, *write = str;\n    while (*read != '\\0') {\n        if (*read != target) {\n            *write++ = *read;\n        }\n        read++;\n    }\n    *write = '\\0';\n}\n\nint main(void) {\n    char text[64] = \"computer programming practice\";\n    const char *pos = udf_strstr(text, \"program\");\n    if (pos) {\n        printf(\"找到子串 \\\"program\\\"，偏移位置 = %td\\n\", pos - text);\n    }\n    remove_char(text, ' ');\n    printf(\"删除空格后: \\\"%s\\\"\\n\", text);\n    return 0;\n}\n"
    },
    {
      "id": "test1_shift_and_list",
      "file": "practice/test1_shift_and_list.c",
      "book": "综合测试",
      "chapter": "综合测试(1)",
      "title": "综合测试(1)：整数移位编码 + 字符串转链表及拼接",
      "tags": [
        "真题大题",
        "链表拼接",
        "按位编码"
      ],
      "summary": "实现规则移位编码（最高位为9保留，其余+1 mod 10）与 string_to_list / concatenate_list。",
      "sample_io": "输出: shift_encode(9085) = 9196；链表拼接结果: zhangsan",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》综合测试(1) 填空3 & 程序设计1\n * 知识点：\n *   1. 无符号整数按位规则移位编码 (0->1, 1->2, ..., 8->9, 9->0, 最高位若为9则保持不变)\n *   2. 字符串转单链表 (string_to_list) 与链表拼接 (concatenate_list)\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nunsigned int shift_encode(unsigned int n) {\n    if (n == 0) return 1;\n    unsigned int res = 0, base = 1;\n    while (n > 0) {\n        unsigned int d = n % 10;\n        unsigned int mapped;\n        if (n < 10 && d == 9) {\n            mapped = 9; /* 最高位为 9 时保持不变 */\n        } else {\n            mapped = (d + 1) % 10;\n        }\n        res += mapped * base;\n        base *= 10;\n        n /= 10;\n    }\n    return res;\n}\n\nstruct list {\n    char data;\n    struct list *next;\n};\n\nstruct list *string_to_list(const char s[]) {\n    struct list *head = NULL, *p = NULL;\n    if (s[0] != '\\0') {\n        head = (struct list *)malloc(sizeof(struct list));\n        head->data = s[0];\n        p = head;\n        for (int i = 1; s[i] != '\\0'; i++) {\n            p->next = (struct list *)malloc(sizeof(struct list));\n            p = p->next;\n            p->data = s[i];\n        }\n        p->next = NULL;\n    }\n    return head;\n}\n\nstruct list *concatenate_list(struct list *a, struct list *b) {\n    if (a == NULL) return b;\n    struct list *p = a;\n    while (p->next != NULL) {\n        p = p->next;\n    }\n    p->next = b;\n    return a;\n}\n\nvoid print_list(const struct list *head) {\n    for (const struct list *p = head; p != NULL; p = p->next) {\n        putchar(p->data);\n    }\n    putchar('\\n');\n}\n\nvoid free_list(struct list *head) {\n    while (head) {\n        struct list *tmp = head;\n        head = head->next;\n        free(tmp);\n    }\n}\n\nint main(void) {\n    printf(\"shift_encode(9085) = %u\\n\", shift_encode(9085)); /* 9->9,0->1,8->9,5->6 => 9196 */\n    struct list *h1 = string_to_list(\"zhang\");\n    struct list *h2 = string_to_list(\"san\");\n    h1 = concatenate_list(h1, h2);\n    printf(\"链表拼接结果: \");\n    print_list(h1);\n    free_list(h1);\n    return 0;\n}\n"
    },
    {
      "id": "test2_substr_and_staff",
      "file": "practice/test2_substr_and_staff.c",
      "book": "综合测试",
      "chapter": "综合测试(2)",
      "title": "综合测试(2)：手写子串计数 + 职工信息尾插链表",
      "tags": [
        "真题大题",
        "手写strcmp",
        "尾插链表"
      ],
      "summary": "不调用库函数实现 udf_strlen / udf_strcmp 完成子串频次统计，并用尾插法构建职工链表。",
      "sample_io": "输出: The word \"work\" appears 4 times. + 职工链表 1003, 1002, 1001",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》综合测试(2) 程序设计2 & 3\n * 知识点：手写 udf_strlen / udf_strcmp 统计单词在文本中出现次数 + 职工信息尾插链表\n */\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint udf_strlen(const char *s) {\n    int len = 0;\n    while (s[len] != '\\0') len++;\n    return len;\n}\n\nint udf_strcmp(const char *s1, const char *s2) {\n    while (*s1 && *s1 == *s2) {\n        s1++;\n        s2++;\n    }\n    return (unsigned char)*s1 - (unsigned char)*s2;\n}\n\nint count_word(const char *text, const char *word) {\n    int tlen = udf_strlen(text);\n    int wlen = udf_strlen(word);\n    if (wlen == 0 || tlen < wlen) return 0;\n\n    int sum = 0;\n    char temp[128];\n    for (int i = 0; i <= tlen - wlen;) {\n        strncpy(temp, text + i, (size_t)wlen);\n        temp[wlen] = '\\0';\n        if (udf_strcmp(word, temp) == 0) {\n            sum++;\n            i += wlen;\n        } else {\n            i++;\n        }\n    }\n    return sum;\n}\n\nstruct person {\n    int no;\n    float salary;\n    struct person *next;\n};\n\nstruct person *create_list_rear(const int nos[], const float sals[], int n) {\n    struct person *head = NULL, *rear = NULL;\n    for (int i = 0; i < n; i++) {\n        if (nos[i] == 0) break;\n        struct person *p = (struct person *)malloc(sizeof(struct person));\n        p->no = nos[i];\n        p->salary = sals[i];\n        p->next = NULL;\n        if (!head) head = p;\n        else rear->next = p;\n        rear = p;\n    }\n    return head;\n}\n\nint main(void) {\n    const char *txt = \"work hard, fireworks workman work\";\n    const char *word = \"work\";\n    printf(\"The word \\\"%s\\\" appears %d times.\\n\", word, count_word(txt, word));\n\n    int nos[] = {1003, 1002, 1001, 0};\n    float sals[] = {3864.78f, 3726.46f, 2567.89f, 0.0f};\n    struct person *head = create_list_rear(nos, sals, 4);\n    printf(\"职工链表:\\n\");\n    for (struct person *p = head; p; p = p->next) {\n        printf(\"  no=%d, salary=%.2f\\n\", p->no, p->salary);\n    }\n    while (head) {\n        struct person *tmp = head;\n        head = head->next;\n        free(tmp);\n    }\n    return 0;\n}\n"
    },
    {
      "id": "test3_greedy_replace_stu",
      "file": "practice/test3_greedy_replace_stu.c",
      "book": "综合测试",
      "chapter": "综合测试(3)",
      "title": "综合测试(3)：有限张数最少纸币支付 + 子串全替换",
      "tags": [
        "真题大题",
        "有约束贪心",
        "字符串替换"
      ],
      "summary": "在给定各面值剩余张数约束下求解最少纸币组合，以及用 sub 替换 src 中所有 word。",
      "sample_io": "输出: 70元->2张(50×1, 20×1)；84元->无法支付！；firefuns funman fun hard",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》综合测试(3) 程序设计2 & 3 & 4\n * 知识点：\n *   1. 有限张数人民币最少纸币支付 (1元×3, 5元×3, 20元×5, 50元×4)\n *   2. 字符串子串全替换 replace(src, dest, sub, word)\n *   3. 学生成绩链表筛选优秀学生\n */\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n#define N1 3\n#define N5 3\n#define N20 5\n#define N50 4\n\nvoid pay_bills(int price) {\n    int left = price;\n    int c50 = (left / 50 < N50) ? left / 50 : N50;\n    left -= c50 * 50;\n    int c20 = (left / 20 < N20) ? left / 20 : N20;\n    left -= c20 * 20;\n    int c5 = (left / 5 < N5) ? left / 5 : N5;\n    left -= c5 * 5;\n    int c1 = (left < N1) ? left : N1;\n    left -= c1;\n\n    if (left != 0) {\n        printf(\"%d 元 -> 无法支付！\\n\", price);\n    } else {\n        printf(\"%d 元 -> 最少需要 %d 张 (50元%d张, 20元%d张, 5元%d张, 1元%d张)\\n\",\n               price, c50 + c20 + c5 + c1, c50, c20, c5, c1);\n    }\n}\n\n/* 将 src 中的所有子串 word 替换为 sub，存入 dest */\nvoid replace_substr(const char *src, char dest[], const char *sub, const char *word) {\n    size_t wlen = strlen(word);\n    size_t slen = strlen(sub);\n    const char *p = src;\n    char *d = dest;\n    while (*p != '\\0') {\n        if (wlen > 0 && strncmp(p, word, wlen) == 0) {\n            memcpy(d, sub, slen);\n            d += slen;\n            p += wlen;\n        } else {\n            *d++ = *p++;\n        }\n    }\n    *d = '\\0';\n}\n\nint main(void) {\n    pay_bills(70);\n    pay_bills(84);\n\n    char dest[128];\n    replace_substr(\"fireworks workman work hard\", dest, \"fun\", \"work\");\n    printf(\"子串替换结果: %s\\n\", dest);\n    return 0;\n}\n"
    },
    {
      "id": "test4_words_substr_link",
      "file": "practice/test4_words_substr_link.c",
      "book": "综合测试",
      "chapter": "综合测试(4)",
      "title": "综合测试(4)：单词统计、子串定位与单链表原地逆置",
      "tags": [
        "真题大题",
        "状态机",
        "链表原地逆置"
      ],
      "summary": "实现空格分隔单词计数、1-based 子串位置查找，以及三指针 O(1) 额外空间单链表原地逆置。",
      "sample_io": "输出: 单词数 = 4；头插法: E->D->C->B->A；原地逆置后: A->B->C->D->E",
      "code": "/*\n * 《计算机程序设计学习实践（基础版）》综合测试(4) 程序设计1 & 2 & 4\n * 知识点：\n *   1. 统计空格分隔的单词个数 (状态机 word=0/1)\n *   2. 子串首次出现位置 (1-based, 未找到返回0)\n *   3. 单链表头插法建表 + 不使用额外结点的三指针原地逆置 (reverselink)\n */\n#include <stdio.h>\n#include <stdlib.h>\n\nint count_words_line(const char *str) {\n    int num = 0, word = 0;\n    for (int i = 0; str[i] != '\\0'; i++) {\n        if (str[i] == ' ' || str[i] == '\\t' || str[i] == '\\n') {\n            word = 0;\n        } else if (word == 0) {\n            word = 1;\n            num++;\n        }\n    }\n    return num;\n}\n\nint find_substr_1based(const char *str1, const char *str2) {\n    if (*str2 == '\\0') return 1;\n    for (int i = 0; str1[i] != '\\0'; i++) {\n        int j = 0;\n        while (str1[i + j] && str2[j] && str1[i + j] == str2[j]) {\n            j++;\n        }\n        if (str2[j] == '\\0') return i + 1;\n    }\n    return 0;\n}\n\ntypedef struct Link {\n    char c;\n    struct Link *next;\n} link;\n\nlink *initlink_str(const char *chars) {\n    link *head = NULL;\n    for (int i = 0; chars[i] != '\\0'; i++) {\n        link *node = (link *)malloc(sizeof(link));\n        node->c = chars[i];\n        node->next = head; /* 头插法 */\n        head = node;\n    }\n    return head;\n}\n\n/* 三指针原地逆置单链表 */\nlink *reverselink(link *h) {\n    link *prev = NULL;\n    link *curr = h;\n    while (curr != NULL) {\n        link *nxt = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;\n}\n\nvoid print_chars(const link *h) {\n    for (const link *p = h; p != NULL; p = p->next) {\n        printf(\"%c%s\", p->c, p->next ? \" -> \" : \"\\n\");\n    }\n}\n\nint main(void) {\n    const char *sentence = \"  USTC   computer   science  review \";\n    printf(\"单词数 = %d\\n\", count_words_line(sentence));\n    printf(\"\\\"science\\\" 在句中的起始位置(1-based) = %d\\n\",\n           find_substr_1based(sentence, \"science\"));\n\n    link *h = initlink_str(\"ABCDE\");\n    printf(\"头插法建表后: \");\n    print_chars(h);\n    h = reverselink(h);\n    printf(\"原地逆置后  : \");\n    print_chars(h);\n\n    while (h) {\n        link *tmp = h;\n        h = h->next;\n        free(tmp);\n    }\n    return 0;\n}\n"
    }
  ],
  "mockTests": [
    {
      "id": "t1-q1",
      "set": "综合测试(1)",
      "type": "单选高频陷阱",
      "question": "在以下表达式与语句中，选出正确的一项或指出错误原因：\n1) 表达数学关系 10 < a < 15 的正确 C 表达式？\n2) double x; scanf(\"%f\", &x); 有何问题？\n3) char str[] = \"Xiaoli\"; sizeof(str) 的值是多少？",
      "answer": "1) 必须写为 a > 10 && a < 15。写成 10 < a < 15 会先算 (10 < a) 得 0 或 1，再与 15 比较恒为真。\n2) 错！double 输入格式符必须为 %lf。\n3) 7 字节，字符串末尾包含隐藏结束符 '\\0'。"
    },
    {
      "id": "t1-q2",
      "set": "综合测试(1)",
      "type": "指针与逗号表达式",
      "question": "1) 若 int (*ptr)[10]; 则 ptr 是什么类型？\n2) 若 int a[10] = {1,2,3,4,5,6,7,8,9,10}, *p = a; 下列哪个表达式的值为 3？\nA. p+=2, *(p++)   B. p+=2, *++p   C. p+=3, *p++   D. p+=2, ++*p",
      "answer": "1) ptr 是一个指向“包含 10 个整型元素的一维数组”的指针（数组指针 / 行指针），因为 () 优先级高于 []。\n2) 选 A！逗号表达式从左到右依次求值并取最右值：p+=2 使 p 指向 a[2](值为3)，随后 *(p++) 先解引用得 3 再让 p 自增。"
    },
    {
      "id": "t1-q3",
      "set": "综合测试(1)",
      "type": "程序设计大题",
      "question": "编写 string_to_list(char s[]) 将字符串转为单链表，concatenate_list(a, b) 将链表 b 连接到链表 a 尾部，输出 \"zhangsan\"。",
      "answer": "关键点：concatenate_list 需先判 if (a == NULL) return b; 否则循环 while (p->next != NULL) p = p->next; 后令 p->next = b; 返回 a。完整可运行代码见【例题与源码库 -> test1_shift_and_list.c】。"
    },
    {
      "id": "t2-q1",
      "set": "综合测试(2)",
      "type": "表达式合法性与优先级",
      "question": "1) 若 n=4, m=5，表达式 ++(n*m) 的值是 21 吗？为什么？\n2) 表达式 (x = ++y, x+5, x/5) 在 x=3, y=4 时的值是多少？",
      "answer": "1) 不是，表达式非法编译报错！自增/自减运算符 ++/-- 只能作用于可修改的左值变量，不能作用于 (n*m) 这种算术右值表达式。\n2) y 先自增为 5 赋给 x=5；x+5 为 10 但不改变 x；最终取最右子表达式 x/5 = 5/5 = 1（整除）。"
    },
    {
      "id": "t2-q2",
      "set": "综合测试(2)",
      "type": "程序设计大题",
      "question": "1) 不用库函数 gets() / strlen() / strcmp()，手写 udf_gets、udf_strlen、udf_strcmp 统计指定单词在文本中的出现次数。\n2) 用尾插法建立职工信息链表 (no, salary) 并写入文件 person_list.txt。",
      "answer": "udf_gets 用循环 getchar() 读取直到 '\\n' 或 EOF，若为空串返回 NULL；尾插法需同时维护 head 和 rear 指针，首结点插入时 head = rear = p，后续结点 rear->next = p; rear = p;。完整代码见【test2_substr_and_staff.c】。"
    },
    {
      "id": "t3-q1",
      "set": "综合测试(3)",
      "type": "程序改错",
      "question": "以下计算 GPA 的函数有 3 处错误，请指出行号并改正：\n(1) void GPA(double gp[], int credit[], int n) {\n(2)   double s;\n(3)   int i=0, c=0;\n(4)   while (i<n) {\n(5)     s += gp[i]*credit[i];\n(6)     c += credit[++i];\n(7)   }\n(8)   return (s/c);\n(9) }",
      "answer": "三处错误：\n① 第(1)行：返回值应为 double 而非 void（第8行有 return s/c）；\n② 第(2)行：累加器 s 未初始化，应写为 double s = 0;\n③ 第(6)行：credit[++i] 先自增导致跳过第 0 门课且最后一次越界访问 credit[n]，应改为 c += credit[i++];"
    },
    {
      "id": "t3-q2",
      "set": "综合测试(3)",
      "type": "程序设计大题",
      "question": "1) 已知 1元(3张)、5元(3张)、20元(5张)、50元(4张)，输入价格 0~300，求最少张数或打印“无法支付！”。\n2) 实现 replace(src, dest, sub, word) 将 src 中所有 word 替换为 sub。\n3) 建立学生链表并筛选高于平均分的优秀学生。",
      "answer": "有张数限制的贪心：从大面额到小面额依次取 min(剩余金额/面额, 可用张数)，最后检查剩余金额是否为 0。完整验证代码见【test3_greedy_replace_stu.c】。"
    },
    {
      "id": "t4-q1",
      "set": "综合测试(4)",
      "type": "程序填空与指针",
      "question": "1) 有序数组插入新数 m（数组声明 int a[N+1]）：如何确定插入位置与后移元素？\n2) 二分查找函数 binary_search 中，当 key > a[mid] 和 key < a[mid] 时如何收缩边界？",
      "answer": "1) 找到首个满足 m < a[j] 的下标 j 后，从后向前循环 for(i=N; i>j; i--) a[i] = a[i-1]; 再赋值 a[j] = m;\n2) key > a[mid] 时 low = mid + 1; key < a[mid] 时 high = mid - 1; 未找到返回 -1。"
    },
    {
      "id": "t4-q2",
      "set": "综合测试(4)",
      "type": "程序设计大题（链表原地逆置）",
      "question": "1) 统计空格分隔的单词个数（使用 num 和 word=0/1 状态标志）。\n2) 实现 initlink(n) 用头插法建表，并实现 reverselink(h) 不使用额外链表节点完成单链表原地逆置。",
      "answer": "原地逆置核心三指针：prev = NULL, curr = h; 循环 while (curr) { nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; } 返回 prev。完整验证代码见【test4_words_substr_link.c】。"
    }
  ],
  "mapping": [
    {
      "topic": "计算机基础与入门",
      "book1": "第1章 预备知识 + 第2章 程序设计入门 (BMI/1~100求和/数组均值)",
      "book2": "第1章 基础练习 (1.3 例题复现与编程规范)"
    },
    {
      "topic": "数据类型与表达式",
      "book1": "3.1~3.2 基本类型、溢出、浮点精度、隐式转换与副作用",
      "book2": "2.1 数据类型与表达式 (程序填空 + 自主编程)"
    },
    {
      "topic": "分支循环与基础算法",
      "book1": "3.3~3.6 控制语句、GCD/百钱百鸡/Fibonacci/e/贪心/插入排序/矩阵/结构体文件",
      "book2": "2.2~2.5 控制语句、数组、结构体、计算思维实训(1)、简易通讯录"
    },
    {
      "topic": "函数、作用域与排序查找",
      "book1": "第4章 模块化程序设计 (值传递/static/内存四区/递归/排序查找/极简教务系统)",
      "book2": "第3章 模块化编程练习 (程序改错/筛法/RLE/极简教务系统)"
    },
    {
      "topic": "指针、字符串、文件与链表",
      "book1": "第5章 系统级编程初探 (行指针/函数指针梯形积分/手写string/二进制文件/单链表/约瑟夫环)",
      "book2": "第4章 系统级编程练习 (图书管理/字符串运算器/链表版学生管理)"
    },
    {
      "topic": "考前模拟与综合冲刺",
      "book1": "附录 A~H (ASCII/enum/typedef/运算符表/位运算/预处理/多文件)",
      "book2": "第5章 综合测试(1)~(4) + 附录 A 参考答案"
    }
  ]
};

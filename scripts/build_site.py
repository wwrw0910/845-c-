import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

KNOWLEDGE_POINTS = [
    {
        "id": "kp-ch1-arch",
        "chapter": "第1章",
        "book": "《程序设计与计算思维（基于C语言）》",
        "title": "计算机体系结构、进制与编码基础",
        "tags": ["高频基础", "二进制", "IEEE754", "编译链接"],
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
        "tags": ["scanf陷阱", "printf格式符", "C89/C99/C11"],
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
        "tags": ["复试必考", "sizeof", "类型转换", "优先级"],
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
        "tags": ["经典算法", "插入排序", "结构体", "文件读写"],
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
        "tags": ["static", "内存分区", "递归", "二分查找"],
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
        "tags": ["选择排序", "冒泡排序", "快速排序", "二分查找"],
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
        "tags": ["指针必考", "行指针", "函数指针", "悬空指针"],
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
        "tags": ["链表必考", "头插/尾插", "原地逆置", "约瑟夫环"],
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
        "tags": ["位运算", "宏陷阱", "优先级", "多文件"],
        "points": [
            "运算符优先级口诀：括号成员最高级 → 单目运算符（右结合：! ~ ++ -- * & sizeof）→ 算术 → 移位 → 关系 → 按位与/异或/或 → 逻辑与/或 → 条件 ?: → 赋值（右结合）→ 逗号最低。",
            "6 种位运算符：&（按位与：清零/取特定位/判奇偶 n&1）、|（按位或：特定位置1）、^（按位异或：翻转特定位/无临时变量交换）、~（按位取反）、<<（左移×2）、>>（右移÷2）；n & (n-1) 可消去最低位的 1。",
            "enum 枚举元素本质是整型常量（不可再对其赋值）；typedef 为已有类型起别名（区别于 #define 的纯文本替换）。",
            "带参宏定义（如 #define SQR(x) ((x)*(x))）必须在参数和整体外都加括号，且不要传入带 ++/-- 的参数以免多次求值副作用；头文件用 #pragma once 或 #ifndef 防止重复包含。",
            "多文件工程：.h 头文件放函数原型与 extern 变量声明，.c 源文件放实现，避免变量重复定义。"
        ],
        "pitfall": "#define PINT int* 在定义 PINT a, b; 时会被文本替换为 int* a, b; 导致 b 是 int 而非指针！而 typedef int* PINT; 则能正确将 a 和 b 都定义为指针。"
    }
]

EXAMPLES_META = [
    {
        "id": "ex2_2_1_bmi",
        "file": "examples/ch02_basics/ex2_2_1_bmi.c",
        "book": "理论教材",
        "chapter": "第2章",
        "title": "例 2.2-1 / 2.3-1：BMI 体质指数计算与体型判断",
        "tags": ["scanf/printf", "if-else", "输入校验"],
        "summary": "演示标准 IPO（输入-处理-输出）结构，结合输入合法性判断与多分支条件语句。",
        "sample_io": "输入: 68 1.75\n输出: BMI = 22.20\n体型正常"
    },
    {
        "id": "ex2_4_1_sum100",
        "file": "examples/ch02_basics/ex2_4_1_sum100.c",
        "book": "理论教材",
        "chapter": "第2章",
        "title": "例 2.4-1：for 循环累加 1~100",
        "tags": ["for循环", "累加器", "循环边界"],
        "summary": "演示累加器初值设 0 的重要性，以及循环结束后循环变量 i 的终值为 101。",
        "sample_io": "输出: 1 到 100 的累加和 sum = 5050 (循环结束时 i = 101)"
    },
    {
        "id": "ex2_4_3_array_avg",
        "file": "examples/ch02_basics/ex2_4_3_array_avg.c",
        "book": "理论教材",
        "chapter": "第2章",
        "title": "例 2.4-3 / 2.4-4：数组输入与正数平均值统计",
        "tags": ["一维数组", "循环遍历", "条件过滤"],
        "summary": "从键盘读取 8 个实数到数组并过滤正数求均值，包含除零保护。",
        "sample_io": "输入: 10 -2 20 30 -5 40 50 60\n输出: 正数共有 6 个，平均值 = 35.00"
    },
    {
        "id": "ex3_1_1_overflow_float",
        "file": "examples/ch03_structured/ex3_1_1_overflow_float.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.1-1 ~ 3.1-3：sizeof、整型溢出与浮点精度误差",
        "tags": ["sizeof", "溢出", "浮点精度"],
        "summary": "验证 sizeof 编译期求值特性、无符号截断（-1 变 65535）及 fabs(d - 0.1) < 1e-9 浮点判等。",
        "sample_io": "输出: sizeof(int)=4, sizeof(a=a+1)=4, a=10\n(unsigned short)-1 = 65535\nf == 0.1 ? 0, fabs(d - 0.1) < 1e-9 ? 1"
    },
    {
        "id": "ex3_1_4_char_macro",
        "file": "examples/ch03_structured/ex3_1_4_char_macro.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.1-4 ~ 3.1-6：ASCII 大小写互转与宏定义括号陷阱",
        "tags": ["ASCII", "宏定义", "getchar/putchar"],
        "summary": "对比不加括号的宏 SQR_BAD(3+1)=7 与加括号宏 SQR_GOOD(3+1)=16，并用流式读取转换字母大小写。",
        "sample_io": "输入: Hello USTC 2026!\n输出: SQR_BAD=7, SQR_GOOD=16 -> hELLO ustc 2026!"
    },
    {
        "id": "ex3_3_4_quadratic",
        "file": "examples/ch03_structured/ex3_3_4_quadratic.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.3-4：一元二次方程求根（含实根与复根）",
        "tags": ["多分支", "math.h", "浮点判零"],
        "summary": "完整处理 a≈0 退化为一次方程、判别式 >0/=0/<0 三种情况。",
        "sample_io": "输入: 1 -5 6\n输出: 两个不等实根: x1 = 3.0000, x2 = 2.0000"
    },
    {
        "id": "ex3_3_5_switch_grade",
        "file": "examples/ch03_structured/ex3_3_5_switch_grade.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.3-5：switch 语句实现成绩五分制分级",
        "tags": ["switch", "case穿透", "break"],
        "summary": "利用 score / 10 将连续区间映射为离散整型分支，演示 case 10 与 case 9 合并穿透。",
        "sample_io": "输入: 88\n输出: 成绩 88 对应等级为: B"
    },
    {
        "id": "ex3_3_7_gcd_reverse",
        "file": "examples/ch03_structured/ex3_3_7_gcd_reverse.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.3-7 & 3.3-8：辗转相除法求 GCD 与整数按位逆序",
        "tags": ["欧几里得算法", "do-while", "拆位取余"],
        "summary": "使用 while 实现辗转相除法求最大公约数，并用 do-while 逆序输出正负整数。",
        "sample_io": "输入: 48 18 -12345\n输出: gcd(48, 18) = 6\nreverse(-12345) = -54321"
    },
    {
        "id": "ex3_3_16_classic_algo",
        "file": "examples/ch03_structured/ex3_3_16_classic_algo.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.3-16 ~ 3.3-20：四大基础算法（百钱百鸡/斐波那契/e/贪心找零）",
        "tags": ["枚举法", "递推", "级数逼近", "贪心算法"],
        "summary": "一题汇总第3章最核心的四种算法思维与代码模板。",
        "sample_io": "输入: 286\n输出: 百钱百鸡4组解、Fibonacci前12项、e≈2.71828183、286元共7张"
    },
    {
        "id": "ex3_4_3_insert_sort",
        "file": "examples/ch03_structured/ex3_4_3_insert_sort.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.4-3：一维数组插入排序（升序）",
        "tags": ["插入排序", "数组移位"],
        "summary": "每读入一个数据即在已排序区间从后向前比较并后移元素，插入到正确位置。",
        "sample_io": "输入: 34 12 89 5 23 67 1 45\n输出: 升序排序结果: 1 5 12 23 34 45 67 89"
    },
    {
        "id": "ex3_4_5_matrix_mul",
        "file": "examples/ch03_structured/ex3_4_5_matrix_mul.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.4-5：二维数组矩阵乘法",
        "tags": ["二维数组", "三重循环", "矩阵运算"],
        "summary": "实现 A[2][3] × B[3][2] = C[2][2]，演示多维数组初始化与行优先存储。",
        "sample_io": "输出:\n  58  64\n 139 154"
    },
    {
        "id": "ex3_5_1_struct_line",
        "file": "examples/ch03_structured/ex3_5_1_struct_line.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.5-1 & 3.5-2：结构体坐标、斜率计算与三点共线判定",
        "tags": ["struct", "几何计算", "防除零"],
        "summary": "使用向量叉积代替斜率比较判断三点共线，避免垂直于 X 轴时的除零异常。",
        "sample_io": "输入: 0 0 1 2 2 4\n输出: p1-p2 直线斜率 k = 2.0000\n三点共线"
    },
    {
        "id": "ex3_6_1_score_file",
        "file": "examples/ch03_structured/ex3_6_1_score_file.c",
        "book": "理论教材",
        "chapter": "第3章",
        "title": "例 3.5-3 & 3.6-1：结构体数组与文件写入/读取成绩单",
        "tags": ["结构体数组", "fopen/fprintf/fscanf", "缓冲区清理"],
        "summary": "输入学生信息写入磁盘文件再读回验证，含 scanf 失败后的输入缓冲区清空处理。",
        "sample_io": "输入: 3名学生信息 -> 写入并回显:\n101 Zhang 95.50 / 102 Li 88.00 / 103 Wang 91.50"
    },
    {
        "id": "ex4_2_1_prime_and_pass",
        "file": "examples/ch04_modular/ex4_2_1_prime_and_pass.c",
        "book": "理论教材",
        "chapter": "第4章",
        "title": "例 4.2-1 ~ 4.2-4：素数判定与值传递 vs 数组地址传递",
        "tags": ["函数原型", "值传递", "数组传参", "素数"],
        "summary": "对比普通整型参数单向值传递无效与数组首地址传递可直接逆序原数组。",
        "sample_io": "输出: 值传递 x=10, y=20 (未改变)\n数组逆序: 5 4 3 2 1\n100~200素数共21个"
    },
    {
        "id": "ex4_3_7_scope_static",
        "file": "examples/ch04_modular/ex4_3_7_scope_static.c",
        "book": "理论教材",
        "chapter": "第4章",
        "title": "例 4.3-7 ~ 4.3-9：static 静态局部变量与程序内存四区地址",
        "tags": ["static", "作用域与生存期", "内存分区"],
        "summary": "打印代码区、常量区、全局区、静态区、栈区的真实十六进制地址，直观理解存储类型。",
        "sample_io": "输出: auto_var 每次均为 1；static st_var 递增为 1, 2, 3；附各内存区地址对比"
    },
    {
        "id": "ex4_3_15_recursion",
        "file": "examples/ch04_modular/ex4_3_15_recursion.c",
        "book": "理论教材",
        "chapter": "第4章",
        "title": "例 4.3-15：递归求阶乘、任意进制转换与整数按位拆分",
        "tags": ["递归", "进制转换", "整数拆位"],
        "summary": "利用递归调用栈“先深入再回溯打印”的特性，优雅实现十进制转十六进制与正序拆位输出。",
        "sample_io": "输入: 10 255\n输出: 10! = 3628800\n255 的十六进制: FF\n255 按位拆分: 2 5 5"
    },
    {
        "id": "ex4_4_1_sort_search",
        "file": "examples/ch04_modular/ex4_4_1_sort_search.c",
        "book": "理论教材",
        "chapter": "第4章",
        "title": "例 4.4-1：选择排序、冒泡排序与二分查找",
        "tags": ["选择排序", "冒泡排序", "二分查找"],
        "summary": "对比选择排序与带提前终止优化的冒泡排序，再在有序数组上执行 O(log n) 二分查找。",
        "sample_io": "输入: 64\n输出: 排序后数组 5..88，找到 64，下标 = 6"
    },
    {
        "id": "ex4_4_2_mini_edu",
        "file": "examples/ch04_modular/ex4_4_2_mini_edu.c",
        "book": "理论教材",
        "chapter": "第4章",
        "title": "例 4.4-2：极简教务系统核心模块设计",
        "tags": ["软件工程", "enum", "结构体关系建模"],
        "summary": "基于教材 4.4.3 节极简教务系统需求分析，演示管理员增课、学生选课、教师录分与成绩单查询模块。",
        "sample_io": "输出: 学生 [ZhangSan] 成绩单: 101 C_Programming (95), 102 Data_Structures (91)"
    },
    {
        "id": "ex5_1_2_pointer_array",
        "file": "examples/ch05_system/ex5_1_2_pointer_array.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.1-2 ~ 5.1-11：一维指针、行指针 (*p)[N]、指针数组与二级指针",
        "tags": ["行指针", "指针数组", "二级指针"],
        "summary": "一网打尽第5章最易混淆的三大指针类型及其解引用访问写法。",
        "sample_io": "输出: 一维遍历 10..50，行指针 mat[1][2] = 6，二级指针第3月 March"
    },
    {
        "id": "ex5_2_1_swap_modf",
        "file": "examples/ch05_system/ex5_2_1_swap_modf.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.2-1 / 5.2-2 / 5.2-8：指针多返回值与堆区动态返回",
        "tags": ["指针参数", "malloc/free", "多返回值"],
        "summary": "通过指针形参实现 swap 与浮点数拆分；在堆区 malloc 数组并返回指针（避开局部变量悬空指针错误）。",
        "sample_io": "输出: 交换后 x=7, y=3；123.456 -> 123 + 0.456；堆区数组 10 20 30 40 50"
    },
    {
        "id": "ex5_2_12_udf_strings",
        "file": "examples/ch05_system/ex5_2_12_udf_strings.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.2-12 ~ 5.2-16：指针手写四大字符串函数与文本行快排",
        "tags": ["手写string函数", "指针数组", "快速排序"],
        "summary": "纯指针实现 udf_strlen / udf_strcpy / udf_strcat / udf_strcmp，并用指针数组配合快速排序按字典序排列字符串。",
        "sample_io": "输出: \"Hello, USTC!\" (长度=12)，字典序快排: algorithm, array, linkedlist, pointer, struct"
    },
    {
        "id": "ex5_2_19_func_ptr_integral",
        "file": "examples/ch05_system/ex5_2_19_func_ptr_integral.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.2-18 & 5.2-19：函数指针与梯形法数值积分",
        "tags": ["函数指针", "数值积分", "高阶回调"],
        "summary": "定义接收函数指针 double (*f)(double) 的通用定积分函数，依次对 sin、cos、exp 与 x² 积分求解。",
        "sample_io": "输出: ∫[0,1] sin(x)dx ≈ 0.459698, ∫[0,3] x^2 dx ≈ 9.000005"
    },
    {
        "id": "ex5_3_4_file_copy_bin",
        "file": "examples/ch05_system/ex5_3_4_file_copy_bin.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.3-4 ~ 5.3-8：二进制块读写 (fread/fwrite) 与文本复制",
        "tags": ["二进制文件", "fread/fwrite", "feof"],
        "summary": "对比结构体数组的二进制块写入/读取与文本逐字符复制及 EOF 状态检测。",
        "sample_io": "输出: 二进制读出 2 条记录 (Alice, Bob)，文本复制完成 (EOF)"
    },
    {
        "id": "ex5_3_9_dyn2d_array",
        "file": "examples/ch05_system/ex5_3_9_dyn2d_array.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.3-9：动态二维数组分配与逆序释放",
        "tags": ["二级指针", "malloc/free", "动态二维数组"],
        "summary": "动态申请 rows×cols 矩阵，强调先释放每一行再释放外层指针数组的正确释放顺序。",
        "sample_io": "输出: 3x4 动态矩阵 (10..33)"
    },
    {
        "id": "ex5_3_11_linked_list",
        "file": "examples/ch05_system/ex5_3_11_linked_list.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.3-10 ~ 5.3-15：无头结点单链表全套操作",
        "tags": ["单链表", "尾插法", "有序插入", "结点删除"],
        "summary": "一站式覆盖尾插法建表、遍历、有序插入（含表头插入特判）、按值删除与整表释放。",
        "sample_io": "输出: 10->20->40->50 -> 插入5和30 -> 删除5和40 -> 10->20->30->50->NULL"
    },
    {
        "id": "ex5_3_16_josephus_dlist",
        "file": "examples/ch05_system/ex5_3_16_josephus_dlist.c",
        "book": "理论教材",
        "chapter": "第5章",
        "title": "例 5.3-16：双向循环链表求解约瑟夫环",
        "tags": ["双向循环链表", "约瑟夫环", "链表删点"],
        "summary": "严格对应教材例 5.3-16，将非标准头文件替换为标准 C11 <stdlib.h>，用 N=6, K=1, M=5 验证出列次序。",
        "sample_io": "输入: 6 1 5\n输出: 出列次序: 5 4 6 2 3 1"
    },
    {
        "id": "app_d_e_bit_macro",
        "file": "examples/appendix/app_d_e_bit_macro.c",
        "book": "理论教材",
        "chapter": "附录 B/D/E",
        "title": "附录 B/D/E：枚举类型、6种位运算与二进制位操作技巧",
        "tags": ["位运算", "enum", "n&(n-1)", "异或交换"],
        "summary": "汇总复试高频位操作：判奇偶、无临时变量交换、取低位、置1/清0、判断 2 的幂。",
        "sample_io": "输出: 今天=7, 明天=1；x二进制=10101100；16是否为2的幂: 是"
    },
    {
        "id": "lab2_1_pi_approx",
        "file": "practice/lab2_1_pi_approx.c",
        "book": "实践教材",
        "chapter": "第2章",
        "title": "实践 2.2.1：莱布尼茨级数求 π 近似值",
        "tags": ["循环逼近", "整数除法陷阱", "fabs"],
        "summary": "经典级数逼近练习，重点演示 sign * 1.0 / denom 避免 1/denom 整除为 0 的常见错误。",
        "sample_io": "输出: 当精度 eps = 1e-006 时，pi ≈ 3.141591 (共累加 500001 项)"
    },
    {
        "id": "lab3_1_sieve_josephus",
        "file": "practice/lab3_1_sieve_josephus.c",
        "book": "实践教材",
        "chapter": "第3章",
        "title": "实践 3.3.2：数组运算器（埃氏筛法求素数 + 递归约瑟夫环）",
        "tags": ["埃氏筛法", "约瑟夫递归", "数组标记"],
        "summary": "对应实践教材数组运算器综合题，演示 O(n log log n) 筛法与 O(n) 递归求解幸存者编号。",
        "sample_io": "输出: 2~50 素数共 15 个；约瑟夫环 (N=41, M=3) 最后幸存者 = 31"
    },
    {
        "id": "lab3_2_rle_base_conv",
        "file": "practice/lab3_2_rle_base_conv.c",
        "book": "实践教材",
        "chapter": "第3章",
        "title": "实践 3.3.1 计算思维实训：游程编码 (RLE) 与括号匹配",
        "tags": ["游程编码", "计数器法", "字符串处理"],
        "summary": "实现超9字符分段压缩的 RLE 编码及标志位法圆括号合法性检查。",
        "sample_io": "输出: RLE(\"AAAABBBCCCCCCCCCCCCD\") -> 4A3B9C3C1D；括号匹配合法/不匹配"
    },
    {
        "id": "lab4_1_string_ops",
        "file": "practice/lab4_1_string_ops.c",
        "book": "实践教材",
        "chapter": "第4章",
        "title": "实践 4.4.2：字符串运算器（纯指针子串查找与字符删除）",
        "tags": ["纯指针", "strstr实现", "双指针删除"],
        "summary": "禁止调用 string.h，用双指针原地删除指定字符（O(n) 时间 O(1) 空间）并定位子串。",
        "sample_io": "输出: 找到子串 \"program\"，偏移位置 = 9；删除空格后: \"computerprogrammingpractice\""
    },
    {
        "id": "test1_shift_and_list",
        "file": "practice/test1_shift_and_list.c",
        "book": "综合测试",
        "chapter": "综合测试(1)",
        "title": "综合测试(1)：整数移位编码 + 字符串转链表及拼接",
        "tags": ["真题大题", "链表拼接", "按位编码"],
        "summary": "实现规则移位编码（最高位为9保留，其余+1 mod 10）与 string_to_list / concatenate_list。",
        "sample_io": "输出: shift_encode(9085) = 9196；链表拼接结果: zhangsan"
    },
    {
        "id": "test2_substr_and_staff",
        "file": "practice/test2_substr_and_staff.c",
        "book": "综合测试",
        "chapter": "综合测试(2)",
        "title": "综合测试(2)：手写子串计数 + 职工信息尾插链表",
        "tags": ["真题大题", "手写strcmp", "尾插链表"],
        "summary": "不调用库函数实现 udf_strlen / udf_strcmp 完成子串频次统计，并用尾插法构建职工链表。",
        "sample_io": "输出: The word \"work\" appears 4 times. + 职工链表 1003, 1002, 1001"
    },
    {
        "id": "test3_greedy_replace_stu",
        "file": "practice/test3_greedy_replace_stu.c",
        "book": "综合测试",
        "chapter": "综合测试(3)",
        "title": "综合测试(3)：有限张数最少纸币支付 + 子串全替换",
        "tags": ["真题大题", "有约束贪心", "字符串替换"],
        "summary": "在给定各面值剩余张数约束下求解最少纸币组合，以及用 sub 替换 src 中所有 word。",
        "sample_io": "输出: 70元->2张(50×1, 20×1)；84元->无法支付！；firefuns funman fun hard"
    },
    {
        "id": "test4_words_substr_link",
        "file": "practice/test4_words_substr_link.c",
        "book": "综合测试",
        "chapter": "综合测试(4)",
        "title": "综合测试(4)：单词统计、子串定位与单链表原地逆置",
        "tags": ["真题大题", "状态机", "链表原地逆置"],
        "summary": "实现空格分隔单词计数、1-based 子串位置查找，以及三指针 O(1) 额外空间单链表原地逆置。",
        "sample_io": "输出: 单词数 = 4；头插法: E->D->C->B->A；原地逆置后: A->B->C->D->E"
    }
]

MOCK_TESTS = [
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
]

BOOK_MAPPING = [
    {"topic": "计算机基础与入门", "book1": "第1章 预备知识 + 第2章 程序设计入门 (BMI/1~100求和/数组均值)", "book2": "第1章 基础练习 (1.3 例题复现与编程规范)"},
    {"topic": "数据类型与表达式", "book1": "3.1~3.2 基本类型、溢出、浮点精度、隐式转换与副作用", "book2": "2.1 数据类型与表达式 (程序填空 + 自主编程)"},
    {"topic": "分支循环与基础算法", "book1": "3.3~3.6 控制语句、GCD/百钱百鸡/Fibonacci/e/贪心/插入排序/矩阵/结构体文件", "book2": "2.2~2.5 控制语句、数组、结构体、计算思维实训(1)、简易通讯录"},
    {"topic": "函数、作用域与排序查找", "book1": "第4章 模块化程序设计 (值传递/static/内存四区/递归/排序查找/极简教务系统)", "book2": "第3章 模块化编程练习 (程序改错/筛法/RLE/极简教务系统)"},
    {"topic": "指针、字符串、文件与链表", "book1": "第5章 系统级编程初探 (行指针/函数指针梯形积分/手写string/二进制文件/单链表/约瑟夫环)", "book2": "第4章 系统级编程练习 (图书管理/字符串运算器/链表版学生管理)"},
    {"topic": "考前模拟与综合冲刺", "book1": "附录 A~H (ASCII/enum/typedef/运算符表/位运算/预处理/多文件)", "book2": "第5章 综合测试(1)~(4) + 附录 A 参考答案"}
]


def main():
    examples_out = []
    for item in EXAMPLES_META:
        fpath = ROOT / item["file"]
        code = fpath.read_text(encoding="utf-8")
        examples_out.append({**item, "code": code})

    payload = {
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
        "knowledge": KNOWLEDGE_POINTS,
        "examples": examples_out,
        "mockTests": MOCK_TESTS,
        "mapping": BOOK_MAPPING
    }

    out_path = ROOT / "site" / "data.js"
    js = "window.FUSHI_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    out_path.write_text(js, encoding="utf-8")
    print(f"Generated {out_path} with {len(KNOWLEDGE_POINTS)} knowledge cards, {len(examples_out)} C files, {len(MOCK_TESTS)} test items.")


if __name__ == "__main__":
    main()

# C语言复试参考书知识库 & 例题代码预览

本项目整理自当前目录下的两本 C 语言复试参考书：

1. **《程序设计与计算思维（基于C语言）》**（王雷、白雪飞、王嵩、谭立湘 编著，电子工业出版社，2022.08）
2. **《计算机程序设计学习实践（基础版）》**（王雷、李玉虎、唐建 编著，中国科学技术大学出版社，2024.07）

> 注意：`.gitignore` 已忽略大体积的扫描版 `*.pdf` 文件，仅将整理的知识点、可编译运行的 C11 示例代码、本地网页预览源码与 GitHub Actions 工作流托管至 GitHub。

## 目录结构

```text
├── .github/workflows/deploy-pages.yml  # GitHub Actions: GCC 编译测试 + 自动部署 Pages 实时预览
├── examples/                           # 《程序设计与计算思维（基于C语言）》各章核心例题
│   ├── ch02_basics/                    # 第2章：BMI、1~100累加、数组均值
│   ├── ch03_structured/                # 第3章：溢出/浮点精度、宏陷阱、求根、GCD、四大算法、插排、矩阵乘法、结构体文件
│   ├── ch04_modular/                   # 第4章：素数与传参、static与内存四区、递归、排序二分、极简教务系统
│   ├── ch05_system/                    # 第5章：行指针/指针数组、手写string、函数指针积分、文件、动态矩阵、单链表、约瑟夫环
│   └── appendix/                       # 附录 B/D/E：枚举、位运算技巧
├── practice/                           # 《计算机程序设计学习实践（基础版）》实验与 4 套综合测试大题
├── scripts/
│   ├── build_site.py                   # 从 C 源码与知识点生成 site/data.js
│   ├── test_c.ps1                      # Windows 一键 GCC 编译运行测试脚本
│   └── test_c.sh                       # Linux / GitHub Actions CI 编译运行测试脚本
└── site/                               # 零依赖静态 Web 知识库与代码实时预览站
```

## 本地验证与预览

### 1. 编译运行全部 35 个 C11 示例（需要 gcc）

Windows PowerShell：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\test_c.ps1
```

Linux / macOS：

```bash
bash scripts/test_c.sh
```

### 2. 重新生成网页数据并本地预览

```bash
python scripts/build_site.py
python -m http.server 8080 --directory site
```

浏览器访问 `http://localhost:8080` 即可预览。

## GitHub Actions 实时预览开启方式

1. 将代码推送到 GitHub 仓库的 `main`（或 `master`）分支。
2. 在 GitHub 仓库中打开 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 每次 `git push` 后，Workflow 会先在 Ubuntu 上用 `gcc -std=c11 -Wall -Wextra -Werror` 编译运行全部 35 个 C 程序，再自动部署到 `https://<你的用户名>.github.io/<仓库名>/`。

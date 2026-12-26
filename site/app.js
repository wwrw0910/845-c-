(function () {
  const DATA = window.FUSHI_DATA;
  const STORAGE_THEME = "fushi_theme";
  const STORAGE_MASTERED = "fushi_mastered";

  let state = {
    tab: "knowledge",
    search: "",
    kpChapter: "全部",
    exChapter: "全部",
    exBook: "全部",
    selectedExId: DATA.examples[0] ? DATA.examples[0].id : null,
    testSet: "全部",
    mastered: new Set(JSON.parse(localStorage.getItem(STORAGE_MASTERED) || "[]"))
  };

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // 轻量级 C 语言语法高亮（单遍正则避免标签二次替换）
  function highlightC(code) {
    const escaped = escapeHtml(code);
    const pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(^|\n)(\s*#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(auto|break|case|const|continue|default|do|else|enum|extern|for|goto|if|inline|register|restrict|return|sizeof|static|struct|switch|typedef|union|volatile|while)\b|\b(void|char|short|int|long|float|double|signed|unsigned|size_t|FILE|NULL|bool|_Bool)\b|\b(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[uUlLfF]*|0x[0-9a-fA-F]+[uUlL]*)\b/g;

    return escaped.replace(pattern, function (m, cmt, nl, prep, str, kw, tp, num) {
      if (cmt) return '<span class="tok-cmt">' + cmt + "</span>";
      if (prep) return (nl || "") + '<span class="tok-prep">' + prep + "</span>";
      if (str) return '<span class="tok-str">' + str + "</span>";
      if (kw) return '<span class="tok-kw">' + kw + "</span>";
      if (tp) return '<span class="tok-type">' + tp + "</span>";
      if (num) return '<span class="tok-num">' + num + "</span>";
      return m;
    });
  }

  function saveMastered() {
    localStorage.setItem(STORAGE_MASTERED, JSON.stringify(Array.from(state.mastered)));
    updateProgress();
  }

  function toggleMastered(id) {
    if (state.mastered.has(id)) state.mastered.delete(id);
    else state.mastered.add(id);
    saveMastered();
    renderAll();
  }

  function updateProgress() {
    const total = DATA.knowledge.length + DATA.examples.length;
    document.getElementById("masteredCount").textContent = state.mastered.size;
    document.getElementById("totalCount").textContent = total;
  }

  function renderHero() {
    const el = document.getElementById("heroStats");
    el.innerHTML = `
      <div class="stat-card">
        <div class="label">参考书 1（主教材）</div>
        <div class="value" style="font-size:15px;">${DATA.books[0].title}</div>
        <div class="desc">${DATA.books[0].authors} · ${DATA.books[0].publisher}</div>
      </div>
      <div class="stat-card">
        <div class="label">参考书 2（实践教材）</div>
        <div class="value" style="font-size:15px;">${DATA.books[1].title}</div>
        <div class="desc">${DATA.books[1].authors} · ${DATA.books[1].publisher}</div>
      </div>
      <div class="stat-card">
        <div class="label">核心知识专题</div>
        <div class="value">${DATA.knowledge.length} 组</div>
        <div class="desc">覆盖第1~5章、附录 A~H 及实验易错点</div>
      </div>
      <div class="stat-card">
        <div class="label">GCC 验证 C11 源码</div>
        <div class="value">${DATA.examples.length} 题</div>
        <div class="desc">含例题代码 + 4套综合测试大题</div>
      </div>
    `;
  }

  function matchesSearch(text) {
    if (!state.search) return true;
    return text.toLowerCase().includes(state.search.toLowerCase());
  }

  function renderKnowledge() {
    const chapters = ["全部", ...new Set(DATA.knowledge.map((k) => k.chapter))];
    const filterEl = document.getElementById("knowledgeFilters");
    filterEl.innerHTML = chapters
      .map(
        (ch) =>
          `<button class="chip ${state.kpChapter === ch ? "active" : ""}" data-kp-ch="${ch}">${ch}</button>`
      )
      .join("");

    filterEl.querySelectorAll("[data-kp-ch]").forEach((btn) => {
      btn.onclick = () => {
        state.kpChapter = btn.dataset.kpCh;
        renderKnowledge();
      };
    });

    const listEl = document.getElementById("knowledgeList");
    const filtered = DATA.knowledge.filter((k) => {
      if (state.kpChapter !== "全部" && k.chapter !== state.kpChapter) return false;
      const hay = [k.title, k.chapter, k.book, k.pitfall, ...k.tags, ...k.points].join(" ");
      return matchesSearch(hay);
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div class="card">没有匹配的知识点，请更换搜索关键词。</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map((k) => {
        const done = state.mastered.has(k.id);
        return `
        <article class="card">
          <div class="card-head">
            <div>
              <div style="font-size:12px;color:var(--text-muted);">${k.chapter} · ${k.book}</div>
              <h3 class="card-title">${escapeHtml(k.title)}</h3>
            </div>
            <button class="master-btn ${done ? "done" : ""}" data-master="${k.id}">
              ${done ? "✓ 已掌握" : "标记掌握"}
            </button>
          </div>
          <div class="tags">
            ${k.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <ul class="point-ul">
            ${k.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
          <div class="pitfall-box">
            <strong>⚠️ 复试高频易错点：</strong>${escapeHtml(k.pitfall)}
          </div>
        </article>`;
      })
      .join("");

    listEl.querySelectorAll("[data-master]").forEach((btn) => {
      btn.onclick = () => toggleMastered(btn.dataset.master);
    });
  }

  function renderExamples() {
    const books = ["全部", "理论教材", "实践教材", "综合测试"];
    const chapters = ["全部", ...new Set(DATA.examples.map((e) => e.chapter))];
    const filterEl = document.getElementById("exampleFilters");

    filterEl.innerHTML =
      books
        .map(
          (b) =>
            `<button class="chip ${state.exBook === b ? "active" : ""}" data-ex-book="${b}">${b}</button>`
        )
        .join("") +
      '<span style="width:1px;background:var(--border);margin:0 4px;"></span>' +
      chapters
        .map(
          (c) =>
            `<button class="chip ${state.exChapter === c ? "active" : ""}" data-ex-ch="${c}">${c}</button>`
        )
        .join("");

    filterEl.querySelectorAll("[data-ex-book]").forEach((btn) => {
      btn.onclick = () => {
        state.exBook = btn.dataset.exBook;
        renderExamples();
      };
    });
    filterEl.querySelectorAll("[data-ex-ch]").forEach((btn) => {
      btn.onclick = () => {
        state.exChapter = btn.dataset.exCh;
        renderExamples();
      };
    });

    const filtered = DATA.examples.filter((e) => {
      if (state.exBook !== "全部" && e.book !== state.exBook) return false;
      if (state.exChapter !== "全部" && e.chapter !== state.exChapter) return false;
      const hay = [e.title, e.chapter, e.book, e.summary, e.code, ...e.tags].join(" ");
      return matchesSearch(hay);
    });

    const sidebar = document.getElementById("exampleSidebar");
    const detail = document.getElementById("exampleDetail");

    if (!filtered.length) {
      sidebar.innerHTML = '<div style="padding:12px;color:var(--text-muted);">无匹配例题</div>';
      detail.innerHTML = '<p style="color:var(--text-muted);">请调整筛选条件或搜索词。</p>';
      return;
    }

    if (!filtered.some((e) => e.id === state.selectedExId)) {
      state.selectedExId = filtered[0].id;
    }

    sidebar.innerHTML = filtered
      .map((e) => {
        const active = e.id === state.selectedExId ? "active" : "";
        const done = state.mastered.has(e.id) ? "✓ " : "";
        return `
          <button class="ex-nav-item ${active}" data-ex-id="${e.id}">
            <div style="font-size:13.5px;font-weight:600;">${done}${escapeHtml(e.title)}</div>
            <div class="ex-sub">
              <span>${escapeHtml(e.book)} · ${escapeHtml(e.chapter)}</span>
              <span>${e.tags[0] || ""}</span>
            </div>
          </button>`;
      })
      .join("");

    sidebar.querySelectorAll("[data-ex-id]").forEach((btn) => {
      btn.onclick = () => {
        state.selectedExId = btn.dataset.exId;
        renderExamples();
      };
    });

    const cur = filtered.find((e) => e.id === state.selectedExId) || filtered[0];
    const done = state.mastered.has(cur.id);

    detail.innerHTML = `
      <div class="card-head">
        <div>
          <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(cur.book)} · ${escapeHtml(cur.chapter)} · <code>${escapeHtml(cur.file)}</code></div>
          <h2 style="margin:4px 0 6px;font-size:19px;">${escapeHtml(cur.title)}</h2>
        </div>
        <button class="master-btn ${done ? "done" : ""}" id="exMasterBtn">
          ${done ? "✓ 已掌握" : "标记掌握"}
        </button>
      </div>
      <div class="tags">
        <span class="tag ok">GCC C11 编译运行通过</span>
        ${cur.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <p style="margin:10px 0 14px;">${escapeHtml(cur.summary)}</p>

      <div class="code-header">
        <span>${escapeHtml(cur.file)}</span>
        <button class="copy-btn" id="copyCodeBtn">复制代码</button>
      </div>
      <pre class="code-block"><code>${highlightC(cur.code)}</code></pre>

      <div class="io-box"><strong>运行样例：</strong>\n${escapeHtml(cur.sample_io)}</div>
    `;

    document.getElementById("exMasterBtn").onclick = () => toggleMastered(cur.id);
    document.getElementById("copyCodeBtn").onclick = async () => {
      try {
        await navigator.clipboard.writeText(cur.code);
        document.getElementById("copyCodeBtn").textContent = "已复制 ✓";
        setTimeout(() => {
          const b = document.getElementById("copyCodeBtn");
          if (b) b.textContent = "复制代码";
        }, 1500);
      } catch (_) {}
    };
  }

  function renderTests() {
    const sets = ["全部", ...new Set(DATA.mockTests.map((t) => t.set))];
    const filterEl = document.getElementById("testFilters");
    filterEl.innerHTML = sets
      .map(
        (s) =>
          `<button class="chip ${state.testSet === s ? "active" : ""}" data-test-set="${s}">${s}</button>`
      )
      .join("");

    filterEl.querySelectorAll("[data-test-set]").forEach((btn) => {
      btn.onclick = () => {
        state.testSet = btn.dataset.testSet;
        renderTests();
      };
    });

    const listEl = document.getElementById("testsList");
    const filtered = DATA.mockTests.filter((t) => {
      if (state.testSet !== "全部" && t.set !== state.testSet) return false;
      return matchesSearch([t.set, t.type, t.question, t.answer].join(" "));
    });

    listEl.innerHTML = filtered
      .map(
        (t) => `
      <article class="card">
        <div class="tags" style="margin-top:0;">
          <span class="tag">${escapeHtml(t.set)}</span>
          <span class="tag warn">${escapeHtml(t.type)}</span>
        </div>
        <div style="white-space:pre-wrap;font-size:14.5px;margin:8px 0;">${escapeHtml(t.question)}</div>
        <button class="answer-toggle" data-ans="${t.id}">显示 / 隐藏参考答案与解析</button>
        <div class="answer-box" id="ans-${t.id}" style="white-space:pre-wrap;">${escapeHtml(t.answer)}</div>
      </article>`
      )
      .join("");

    listEl.querySelectorAll("[data-ans]").forEach((btn) => {
      btn.onclick = () => {
        const box = document.getElementById("ans-" + btn.dataset.ans);
        if (box) box.classList.toggle("open");
      };
    });
  }

  function renderChecklist() {
    const sprintItems = [
      "1. 手写 string 四件套：udf_strlen / udf_strcpy / udf_strcat / udf_strcmp（不用 string.h）",
      "2. 单链表完整操作：头插法、尾插法（含 rear 指针）、有序插入、删除节点、三指针原地逆置",
      "3. 双向循环链表或递归实现约瑟夫环",
      "4. 经典排序（插入、选择、冒泡、快速排序）与有序数组二分查找（注意 low<=high 与防溢出）",
      "5. 递归模板：阶乘、十进制转任意进制、高位拆分输出各位数字、斐波那契",
      "6. 文件操作：文本文件 fprintf/fscanf 与二进制 fread/fwrite 读写结构体数组",
      "7. 指针进阶辨析：int (*p)[N] 行指针 vs int *p[N] 指针数组 vs double (*f)(double) 函数指针",
      "8. 易错概念口述：sizeof 编译期求值、static 与内存四区、宏定义括号陷阱、浮点判等 fabs(a-b)<1e-6"
    ];

    document.getElementById("checklistView").innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">📖 两本复试参考书章节对照表</h3>
        <table class="map-table">
          <thead>
            <tr>
              <th>复习专题</th>
              <th>《程序设计与计算思维（基于C语言）》</th>
              <th>《计算机程序设计学习实践（基础版）》</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.mapping
              .map(
                (m) => `
              <tr>
                <td><strong>${escapeHtml(m.topic)}</strong></td>
                <td>${escapeHtml(m.book1)}</td>
                <td>${escapeHtml(m.book2)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="card-title">🎯 复试上机 & 面试高频手撕代码清单</h3>
        <ul class="point-ul" style="margin-top:12px;">
          ${sprintItems.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderAll() {
    updateProgress();
    renderHero();
    renderKnowledge();
    renderExamples();
    renderTests();
    renderChecklist();
  }

  // Tab 切换
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + state.tab).classList.add("active");
    };
  });

  // 搜索与快捷键 Ctrl+K
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    renderKnowledge();
    renderExamples();
    renderTests();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // 主题切换
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggle").onclick = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME, next);
  };

  renderAll();
})();

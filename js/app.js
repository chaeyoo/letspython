/**
 * Let's Python — 메인 앱 (해시 라우터 + 페이지 렌더링)
 * 라우트: #/ (홈) · #/lesson/{id} (챕터) · #/playground (자유 실습)
 */
(function () {
  const app = document.getElementById("app");
  const LESSONS = window.LESSONS;

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    const done = window.Store.completedCount();
    const pct = Math.round((done / LESSONS.length) * 100);

    app.innerHTML = `
      <section class="hero">
        <h1>원리부터 배우는 파이썬 🐍</h1>
        <p>읽고, 실행하고, <b>직접 타이핑</b>하고, 퀴즈로 확인하세요.
        모든 코드는 설치 없이 브라우저에서 바로 실행됩니다.</p>
        <div class="progress-summary">
          <span>진도 ${done}/${LESSONS.length} 챕터</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>
      </section>
      <div class="lesson-grid"></div>
    `;

    const grid = app.querySelector(".lesson-grid");
    LESSONS.forEach((l, i) => {
      const prog = window.Store.lesson(l.id);
      const card = document.createElement("a");
      card.className = "lesson-card";
      card.href = `#/lesson/${l.id}`;
      card.innerHTML = `
        <span class="emoji">${l.emoji}</span>
        ${prog.done ? '<span class="badge-done">완료 ✓</span>' : ""}
        <h3>${String(i + 1).padStart(2, "0")}. ${escapeHtml(l.title)}</h3>
        <p>${escapeHtml(l.subtitle)}</p>
        <div class="card-meta">
          <span>개념 ${l.sections.length}</span>
          <span>타이핑 ${l.typing.length}</span>
          <span>퀴즈 ${l.quiz.length}</span>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* ---------- 레슨 ---------- */
  function renderLesson(id) {
    const idx = LESSONS.findIndex((l) => l.id === id);
    if (idx === -1) return renderHome();
    const lesson = LESSONS[idx];
    const prog = window.Store.lesson(id);

    const typingAllDone = lesson.typing.every((_, i) => prog.typing[i]);

    app.innerHTML = `
      <div class="lesson-header">
        <div class="crumb"><a href="#/">커리큘럼</a> / Chapter ${idx + 1}</div>
        <h1>${lesson.emoji} ${escapeHtml(lesson.title)}</h1>
        <p class="subtitle">${escapeHtml(lesson.subtitle)}</p>
      </div>
      <div class="lesson-tabs">
        <button data-tab="learn" class="active">📖 개념 &amp; 원리</button>
        <button data-tab="typing">⌨️ 타이핑 연습${typingAllDone ? '<span class="tab-check">✓</span>' : ""}</button>
        <button data-tab="quiz">📝 퀴즈${prog.quizBest >= 80 ? '<span class="tab-check">✓</span>' : ""}</button>
      </div>
      <div class="tab-panels">
        <div data-panel="learn"></div>
        <div data-panel="typing" hidden></div>
        <div data-panel="quiz" hidden></div>
      </div>
      <div class="lesson-nav">
        ${idx > 0
          ? `<a href="#/lesson/${LESSONS[idx - 1].id}"><span class="dir">← 이전 챕터</span>${escapeHtml(LESSONS[idx - 1].title)}</a>`
          : '<span class="empty-slot"></span>'}
        ${idx < LESSONS.length - 1
          ? `<a class="next" href="#/lesson/${LESSONS[idx + 1].id}"><span class="dir">다음 챕터 →</span>${escapeHtml(LESSONS[idx + 1].title)}</a>`
          : '<span class="empty-slot"></span>'}
      </div>
    `;

    // 탭 전환
    const tabs = app.querySelectorAll(".lesson-tabs button");
    const panels = app.querySelectorAll("[data-panel]");
    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.classList.toggle("active", x === t));
        panels.forEach((p) => (p.hidden = p.dataset.panel !== t.dataset.tab));
      });
    });

    renderLearnPanel(app.querySelector('[data-panel="learn"]'), lesson);
    renderTypingPanel(app.querySelector('[data-panel="typing"]'), lesson, prog);
    renderQuizPanel(app.querySelector('[data-panel="quiz"]'), lesson, prog);
  }

  function makeCodeBlock(code, runnable) {
    const block = document.createElement("div");
    block.className = "code-block";
    block.innerHTML = `
      <div class="code-head"><span>python</span></div>
      <pre>${escapeHtml(code)}</pre>
    `;
    // 읽기 전용 코드 블록에만 구문 강조 적용 (편집·타이핑 영역은 절대 건드리지 않음)
    if (window.PyHighlight) {
      window.PyHighlight.highlightElement(block.querySelector("pre"));
    }
    if (runnable !== false) window.PyRunner.attachRunUI(block, code);
    return block;
  }

  function renderLearnPanel(panel, lesson) {
    lesson.sections.forEach((sec) => {
      const card = document.createElement("div");
      card.className = "section-card";
      card.innerHTML = `<h2>${sec.title}</h2>${sec.html}`;
      if (sec.code) card.appendChild(makeCodeBlock(sec.code));
      panel.appendChild(card);
    });
    const cta = document.createElement("div");
    cta.className = "section-card";
    cta.innerHTML = `<h2>다 읽었다면 👉</h2><p>이제 <b>⌨️ 타이핑 연습</b> 탭에서 직접 코드를 쳐 보세요. 눈으로 읽는 것과 손으로 치는 건 완전히 달라요!</p>`;
    panel.appendChild(cta);
  }

  function renderTypingPanel(panel, lesson, prog) {
    const intro = document.createElement("div");
    intro.className = "section-card";
    intro.innerHTML = `<h2>⌨️ 타이핑 연습</h2>
      <p>아래 코드를 <b>한 글자도 틀리지 않게</b> 따라 입력하세요.
      맞은 글자는 <span style="color:var(--green);font-weight:700">초록색</span>,
      틀린 글자는 <span style="color:var(--red);font-weight:700">빨간색</span>으로 표시돼요.
      완성하면 직접 실행도 해볼 수 있어요.</p>`;
    panel.appendChild(intro);

    lesson.typing.forEach((ex, i) => {
      const card = document.createElement("div");
      card.className = "section-card";
      card.innerHTML = `<h2>연습 ${i + 1}. ${escapeHtml(ex.title)}</h2><p>${ex.description}</p>`;
      panel.appendChild(card);
      window.TypingWidget.create(
        card,
        ex,
        () => {
          window.Store.markTyping(lesson.id, i);
        },
        !!prog.typing[i]
      );
    });
  }

  function renderQuizPanel(panel, lesson, prog) {
    const card = document.createElement("div");
    card.className = "section-card";
    card.innerHTML = `<h2>📝 확인 퀴즈</h2>
      <p>이번 챕터를 얼마나 이해했는지 확인해 보세요. <b>80점 이상</b>이면 챕터 완료!</p>`;
    panel.appendChild(card);
    window.QuizWidget.create(
      card,
      lesson.quiz,
      (score) => {
        window.Store.recordQuiz(lesson.id, score);
      },
      prog.quizBest
    );
  }

  /* ---------- 플레이그라운드 ---------- */
  const SNIPPETS = [
    { label: "Hello, World!", code: 'print("Hello, World!")\nprint("파이썬 공부 시작!")' },
    { label: "구구단", code: "dan = 7\nfor i in range(1, 10):\n    print(f\"{dan} x {i} = {dan * i}\")" },
    { label: "리스트 다루기", code: 'fruits = ["사과", "바나나", "딸기"]\nfruits.append("포도")\nfor i, f in enumerate(fruits, start=1):\n    print(i, f)' },
    { label: "함수 만들기", code: 'def greet(name):\n    return f"안녕하세요, {name}님!"\n\nprint(greet("파이썬"))' },
    { label: "별 찍기", code: "for i in range(1, 6):\n    print(\"⭐\" * i)" },
  ];

  function renderPlayground() {
    app.innerHTML = `
      <div class="lesson-header">
        <h1>🧪 플레이그라운드</h1>
        <p class="subtitle">아무 파이썬 코드나 자유롭게 실험해 보세요. 브라우저 안에서 안전하게 실행됩니다.</p>
      </div>
      <div class="section-card playground">
        <div class="pg-snippets"></div>
        <textarea spellcheck="false" autocomplete="off"># 여기에 파이썬 코드를 입력하세요
print("Hello, Python!")</textarea>
        <div class="pg-actions">
          <button class="btn pg-run">▶ 실행 (Ctrl+Enter)</button>
          <span class="pg-hint">처음 실행할 때는 파이썬 엔진을 내려받느라 몇 초 걸려요.</span>
        </div>
        <div class="run-output" style="border-radius:10px; display:none"></div>
      </div>
    `;

    const ta = app.querySelector("textarea");
    const runBtn = app.querySelector(".pg-run");
    const outEl = app.querySelector(".run-output");
    const snippetsEl = app.querySelector(".pg-snippets");

    SNIPPETS.forEach((s) => {
      const b = document.createElement("button");
      b.textContent = s.label;
      b.addEventListener("click", () => {
        ta.value = s.code;
        ta.focus();
      });
      snippetsEl.appendChild(b);
    });

    async function doRun() {
      runBtn.disabled = true;
      runBtn.textContent = "실행 중...";
      outEl.style.display = "";
      outEl.classList.remove("error");
      outEl.innerHTML = window.PyRunner.loadingIndicatorHTML();
      const res = await window.PyRunner.run(ta.value);
      outEl.textContent = res.output;
      outEl.classList.toggle("error", !res.ok);
      runBtn.disabled = false;
      runBtn.textContent = "▶ 실행 (Ctrl+Enter)";
    }

    runBtn.addEventListener("click", doRun);
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: eEnd, value } = ta;
        ta.value = value.slice(0, s) + "    " + value.slice(eEnd);
        ta.selectionStart = ta.selectionEnd = s + 4;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        doRun();
      }
    });
  }

  /* ---------- 다크 모드 ---------- */
  const THEME_KEY = "letspython.theme";

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      const dark = theme === "dark";
      btn.textContent = dark ? "☀️" : "🌙";
      const label = dark ? "라이트 모드 전환" : "다크 모드 전환";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function initTheme() {
    // 첫 페인트 전 인라인 스크립트가 이미 data-theme를 설정함 → 여기선 아이콘 동기화 + 토글 연결
    applyTheme(currentTheme());
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = currentTheme() === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {
          /* 저장 불가여도 세션 내 전환은 동작 */
        }
        applyTheme(next);
      });
    }
  }

  /* ---------- 라우터 ---------- */
  function route() {
    const hash = location.hash || "#/";
    const navLinks = document.querySelectorAll("[data-nav]");
    navLinks.forEach((a) => a.classList.remove("active"));

    const lessonMatch = hash.match(/^#\/lesson\/(.+)$/);
    if (lessonMatch) {
      renderLesson(lessonMatch[1]);
    } else if (hash === "#/playground") {
      document.querySelector('[data-nav="playground"]').classList.add("active");
      renderPlayground();
    } else {
      document.querySelector('[data-nav="home"]').classList.add("active");
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  initTheme();
  window.addEventListener("hashchange", route);
  route();
})();

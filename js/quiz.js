/**
 * 퀴즈 위젯 — 객관식 문제, 즉시 채점 + 해설, 최종 점수 기록.
 */
(function () {
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /** 읽기 전용 <pre> 코드 블록에 구문 강조 적용 (있을 때만) */
  function highlightPres(root) {
    if (!window.PyHighlight || !root) return;
    root.querySelectorAll("pre").forEach((pre) => window.PyHighlight.highlightElement(pre));
  }

  /** 문제 텍스트에서 ```코드``` 블록을 <pre>로 변환, `인라인 코드`는 <code>로 */
  function renderQText(text) {
    const parts = text.split(/```/);
    let html = "";
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) {
        html += `<pre>${escapeHtml(parts[i].replace(/^\n/, "").trimEnd())}</pre>`;
      } else {
        html += escapeHtml(parts[i]).replace(/`([^`]+)`/g, "<code>$1</code>");
      }
    }
    return html;
  }

  /**
   * @param {HTMLElement} container
   * @param {Array} questions [{ q, options, answer, explain }]
   * @param {function} onFinish (score0to100) => void
   * @param {number} best 지금까지 최고 점수
   */
  function create(container, questions, onFinish, best) {
    const wrap = document.createElement("div");
    container.appendChild(wrap);

    let answered = 0;
    let correct = 0;

    if (best > 0) {
      const bestEl = document.createElement("p");
      bestEl.innerHTML = `지금까지 최고 점수: <b>${best}점</b> ${best >= 80 ? "🏅" : "(80점 이상이면 챕터 완료!)"}`;
      bestEl.style.color = "var(--text-dim)";
      wrap.appendChild(bestEl);
    }

    questions.forEach((item, qi) => {
      const qEl = document.createElement("div");
      qEl.className = "quiz-item";
      qEl.innerHTML = `<div class="quiz-q"><span class="q-num">Q${qi + 1}</span>${renderQText(item.q)}</div>`;
      highlightPres(qEl);

      // 보기 순서 섞기 (정답 인덱스 추적)
      const order = item.options.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }

      const buttons = [];
      order.forEach((optIdx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.innerHTML = renderQText(item.options[optIdx]);
        highlightPres(btn);
        btn.addEventListener("click", () => {
          buttons.forEach((b) => (b.disabled = true));
          const isCorrect = optIdx === item.answer;
          if (isCorrect) {
            btn.classList.add("correct");
            correct++;
          } else {
            btn.classList.add("wrong");
            const rightBtn = buttons[order.indexOf(item.answer)];
            rightBtn.classList.add("correct");
          }
          const ex = document.createElement("div");
          ex.className = "quiz-explain";
          ex.innerHTML = `<b>${isCorrect ? "정답! 🎯" : "아쉬워요 😅"}</b> ${renderQText(item.explain)}`;
          highlightPres(ex);
          qEl.appendChild(ex);

          answered++;
          if (answered === questions.length) showResult();
        });
        buttons.push(btn);
        qEl.appendChild(btn);
      });

      wrap.appendChild(qEl);
    });

    function showResult() {
      const score = Math.round((correct / questions.length) * 100);
      const pass = score >= 80;
      const el = document.createElement("div");
      el.className = "quiz-result " + (pass ? "pass" : "fail");
      el.innerHTML = `
        <span class="big">${pass ? "🎉" : "💪"} ${score}점 (${correct}/${questions.length})</span>
        ${pass ? "챕터 완료 조건 달성! 다음 챕터로 가볼까요?" : "80점 이상이면 챕터 완료예요. 개념을 다시 읽고 도전해 보세요!"}
        <div style="margin-top:0.8rem"><button class="btn ghost small q-retry">다시 풀기</button></div>
      `;
      wrap.appendChild(el);
      el.querySelector(".q-retry").addEventListener("click", () => {
        wrap.remove();
        create(container, questions, onFinish, Math.max(best, score));
      });
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      onFinish && onFinish(score);
    }
  }

  window.QuizWidget = { create };
})();

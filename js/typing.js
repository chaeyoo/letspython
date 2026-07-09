/**
 * 타이핑 연습 위젯 — 목표 코드를 그대로 따라 치면서 문법을 손에 익힌다.
 * 글자 단위로 맞았는지 실시간 피드백, 완료 시 정확도/시간 표시 + 진도 저장.
 */
(function () {
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /**
   * @param {HTMLElement} container 위젯을 넣을 요소
   * @param {object} exercise { title, description, code }
   * @param {function} onComplete 완료 콜백
   * @param {boolean} alreadyDone 이미 완료한 연습인지
   */
  function create(container, exercise, onComplete, alreadyDone) {
    const target = exercise.code.replace(/\r\n/g, "\n").trimEnd();

    const wrap = document.createElement("div");
    wrap.className = "typing-widget";
    wrap.innerHTML = `
      <div class="typing-target" aria-label="따라 칠 코드"></div>
      <textarea class="typing-input" spellcheck="false" autocomplete="off"
        placeholder="위 코드를 여기에 똑같이 입력해 보세요. Tab 키는 공백 4칸이 돼요."></textarea>
      <div class="typing-stats">
        <span class="stat">진행률 <b class="s-progress">0%</b></span>
        <span class="stat">정확도 <b class="s-acc">100%</b></span>
        <span class="stat">오타 <b class="s-err">0</b>번</span>
        <button class="btn ghost small s-reset">다시 하기</button>
        <button class="btn small s-run" style="display:none">▶ 내가 친 코드 실행</button>
      </div>
      <div class="typing-done-slot"></div>
    `;
    container.appendChild(wrap);

    const targetEl = wrap.querySelector(".typing-target");
    const input = wrap.querySelector(".typing-input");
    const sProgress = wrap.querySelector(".s-progress");
    const sAcc = wrap.querySelector(".s-acc");
    const sErr = wrap.querySelector(".s-err");
    const resetBtn = wrap.querySelector(".s-reset");
    const runBtn = wrap.querySelector(".s-run");
    const doneSlot = wrap.querySelector(".typing-done-slot");

    let errorCount = 0;
    let totalKeystrokes = 0;
    let prevLen = 0;
    let startTime = null;
    let finished = false;

    if (alreadyDone) {
      doneSlot.innerHTML = '<div class="typing-done-banner">✅ 이미 완료한 연습이에요. 복습도 언제든 환영!</div>';
    }

    function render() {
      const typed = input.value;
      let html = "";
      for (let i = 0; i < target.length; i++) {
        const ch = escapeHtml(target[i]) || " ";
        const shown = target[i] === "\n" ? "⏎\n" : ch;
        if (i < typed.length) {
          html += typed[i] === target[i]
            ? `<span class="t-ok">${shown}</span>`
            : `<span class="t-bad">${shown}</span>`;
        } else if (i === typed.length) {
          html += `<span class="t-cursor">${target[i] === "\n" ? "⏎" : ch}</span>${target[i] === "\n" ? "\n" : ""}`;
        } else {
          html += shown;
        }
      }
      targetEl.innerHTML = html;

      const correct = countCorrectPrefixChars(typed);
      sProgress.textContent = Math.floor((correct / target.length) * 100) + "%";
      const acc = totalKeystrokes === 0 ? 100 : Math.max(0, Math.round(((totalKeystrokes - errorCount) / totalKeystrokes) * 100));
      sAcc.textContent = acc + "%";
      sErr.textContent = String(errorCount);

      if (!finished && typed === target) {
        finished = true;
        const secs = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;
        doneSlot.innerHTML = `<div class="typing-done-banner">🎉 완벽해요! ${secs}초 · 정확도 ${acc}% — 코드가 손에 익고 있어요.</div>`;
        runBtn.style.display = "";
        input.blur();
        onComplete && onComplete();
      }
    }

    function countCorrectPrefixChars(typed) {
      let n = 0;
      for (let i = 0; i < typed.length && i < target.length; i++) {
        if (typed[i] === target[i]) n++;
      }
      return Math.min(n, target.length);
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: eEnd, value } = input;
        input.value = value.slice(0, s) + "    " + value.slice(eEnd);
        input.selectionStart = input.selectionEnd = s + 4;
        input.dispatchEvent(new Event("input"));
      }
    });

    input.addEventListener("input", () => {
      if (!startTime) startTime = Date.now();
      const typed = input.value;
      if (typed.length > prevLen) {
        totalKeystrokes += typed.length - prevLen;
        // 방금 입력한 글자가 틀렸으면 오타로 집계
        const lastIdx = typed.length - 1;
        if (lastIdx < target.length && typed[lastIdx] !== target[lastIdx]) {
          errorCount++;
        }
      }
      prevLen = typed.length;
      render();
    });

    resetBtn.addEventListener("click", () => {
      input.value = "";
      errorCount = 0;
      totalKeystrokes = 0;
      prevLen = 0;
      startTime = null;
      finished = false;
      runBtn.style.display = "none";
      doneSlot.innerHTML = alreadyDone
        ? '<div class="typing-done-banner">✅ 이미 완료한 연습이에요. 복습도 언제든 환영!</div>'
        : "";
      render();
      input.focus();
    });

    runBtn.addEventListener("click", async () => {
      runBtn.disabled = true;
      runBtn.textContent = "실행 중...";
      let outEl = wrap.querySelector(".run-output");
      if (!outEl) {
        outEl = document.createElement("div");
        outEl.className = "run-output";
        outEl.style.borderRadius = "10px";
        outEl.style.marginTop = "0.6rem";
        doneSlot.after(outEl);
      }
      const res = await window.PyRunner.run(input.value);
      outEl.textContent = res.output;
      outEl.classList.toggle("error", !res.ok);
      runBtn.disabled = false;
      runBtn.textContent = "▶ 내가 친 코드 실행";
    });

    render();
  }

  window.TypingWidget = { create };
})();

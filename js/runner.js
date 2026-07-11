/**
 * Pyodide 실행기 — 브라우저에서 파이썬 코드를 실행한다.
 * 첫 실행 시에만 CDN에서 Pyodide를 로드한다(지연 로딩).
 */
(function () {
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
  let pyodidePromise = null;
  let ready = false; // Pyodide 로딩(최초 WASM 다운로드)이 끝났는지

  /** Pyodide가 이미 준비됐는지 여부 — UI가 로딩 안내를 보여줄지 결정할 때 사용 */
  function isReady() {
    return ready;
  }

  /**
   * 로딩 상태 표시 HTML을 돌려준다.
   * Pyodide가 아직 준비되지 않았으면 스피너 + 최초 다운로드 안내를,
   * 준비됐으면 간단한 "실행 중" 표시를 보여준다.
   */
  function loadingIndicatorHTML() {
    if (ready) {
      return '<div class="py-loading"><span class="py-spinner"></span><span class="py-loading-text">코드를 실행하는 중…</span></div>';
    }
    return (
      '<div class="py-loading"><span class="py-spinner"></span>' +
      '<span class="py-loading-text">파이썬 실행 환경을 준비하는 중…' +
      "<small>최초 1회만, 수십 MB를 내려받아요. 잠시만 기다려 주세요.</small></span></div>"
    );
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Pyodide 스크립트 로드 실패"));
      document.head.appendChild(s);
    });
  }

  function ensurePyodide() {
    if (!pyodidePromise) {
      pyodidePromise = (async () => {
        await loadScript(PYODIDE_URL);
        const py = await window.loadPyodide();
        py.setStdin({
          stdin: () => {
            throw new Error("이 환경에서는 input()을 사용할 수 없어요. 변수에 값을 직접 넣어보세요!");
          },
        });
        ready = true;
        return py;
      })();
    }
    return pyodidePromise;
  }

  /**
   * 파이썬 코드를 실행하고 { ok, output } 을 반환.
   * print 출력과 마지막 표현식 값(있다면)을 함께 보여준다.
   */
  async function run(code) {
    const py = await ensurePyodide();
    let out = "";
    py.setStdout({ batched: (s) => (out += s + "\n") });
    py.setStderr({ batched: (s) => (out += s + "\n") });
    try {
      const result = await py.runPythonAsync(code);
      if (result !== undefined && result !== null) {
        out += String(result) + "\n";
      }
      return { ok: true, output: out || "(출력 없음)" };
    } catch (err) {
      // 트레이스백에서 사용자 코드와 관련된 마지막 부분만 남긴다
      let msg = String(err.message || err);
      const lines = msg.split("\n").filter(Boolean);
      const idx = lines.findIndex((l) => l.includes('File "<exec>"'));
      if (idx > 0) msg = lines.slice(idx).join("\n");
      return { ok: false, output: (out ? out + "\n" : "") + msg };
    }
  }

  /** 코드 블록에 붙는 실행 UI를 만든다 */
  function attachRunUI(codeBlockEl, code) {
    const head = codeBlockEl.querySelector(".code-head");
    const btn = document.createElement("button");
    btn.className = "btn small";
    btn.textContent = "▶ 실행";
    head.appendChild(btn);

    let outEl = null;
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      btn.textContent = "실행 중...";
      if (!outEl) {
        outEl = document.createElement("div");
        outEl.className = "run-output";
        codeBlockEl.appendChild(outEl);
      }
      outEl.classList.remove("error");
      outEl.innerHTML = loadingIndicatorHTML();
      const res = await run(code);
      outEl.textContent = res.output;
      if (!res.ok) outEl.classList.add("error");
      const label = document.createElement("span");
      label.className = "out-label";
      label.textContent = res.ok ? "실행 결과" : "오류 발생 — 오류 메시지를 읽는 것도 공부예요!";
      outEl.prepend(label);
      btn.disabled = false;
      btn.textContent = "▶ 다시 실행";
    });
  }

  window.PyRunner = { run, attachRunUI, ensurePyodide, isReady, loadingIndicatorHTML };
})();

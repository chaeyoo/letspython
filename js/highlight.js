/**
 * PyHighlight — 의존성 없는 초경량 파이썬 문법 하이라이터.
 * 원본 소스 텍스트를 받아 토큰별로 <span class="tok-...">를 씌운 HTML을 돌려준다.
 * 반드시 모든 텍스트를 먼저 HTML 이스케이프하므로 innerHTML에 안전하게 넣을 수 있다.
 * 어떤 입력이 들어와도 절대 예외를 던지지 않고, 문제가 생기면 이스케이프한 평문으로 폴백한다.
 * 사용법: const html = window.PyHighlight.highlight(code);
 */
(function () {
  "use strict";

  // 파이썬 키워드 집합
  const KEYWORDS = {};
  (
    "def class return if elif else for while in not and or is None True False " +
    "import from as with try except finally raise lambda yield global nonlocal " +
    "pass break continue del assert async await"
  )
    .split(" ")
    .forEach((k) => (KEYWORDS[k] = 1));

  // 대표적인 내장 함수 집합
  const BUILTINS = {};
  (
    "print len range int str float list dict set tuple type input open " +
    "enumerate zip map filter sum min max abs sorted reversed isinstance " +
    "super bool round any all"
  )
    .split(" ")
    .forEach((b) => (BUILTINS[b] = 1));

  /** & < > " 를 모두 이스케이프해 innerHTML에 안전한 문자열로 만든다. */
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** 토큰 텍스트를 이스케이프한 뒤 지정한 클래스의 span으로 감싼다. */
  function wrap(cls, text) {
    return '<span class="' + cls + '">' + escapeHtml(text) + "</span>";
  }

  /**
   * 순서가 있는 정규식 스캐너.
   * 주석 → 삼중따옴표 문자열 → 일반 문자열 → 데코레이터 → 숫자 → 식별자 → 연산자 순으로
   * 앞에서부터 한 조각씩 잘라 처리한다. (각 대안 그룹에 별도 캡처를 두어 종류를 구분)
   */
  const TOKEN_RE = new RegExp(
    [
      "(#[^\\n]*)", // 1: 주석
      // 2: 삼중따옴표 문자열 (접두사 r/b/f/u 조합 허용)
      "([rbfuRBFU]{0,3}(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''))",
      // 3: 일반 문자열 (이스케이프 처리, 접두사 허용)
      "([rbfuRBFU]{0,3}(?:\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))",
      "(^[ \\t]*@[\\w.]+)", // 4: 데코레이터 (줄 시작의 @이름)
      // 5: 숫자 (16진수 / 실수 / 정수, 지수·언더스코어 포함)
      "(\\b0[xX][0-9a-fA-F_]+\\b|\\b\\d[\\d_]*\\.?[\\d_]*(?:[eE][+-]?\\d+)?\\b|\\.\\d[\\d_]*\\b)",
      "([A-Za-z_]\\w*)", // 6: 식별자
      "([-+*/%=<>!&|^~@:]+)", // 7: 연산자
    ].join("|"),
    "gm"
  );

  /** 원본 파이썬 소스를 하이라이트된 HTML 문자열로 변환한다. */
  function highlight(code) {
    if (code == null) return "";
    code = String(code);
    try {
      let out = "";
      let last = 0;
      let m;
      // 직전에 나온 의미 있는 키워드(def/class) 추적 → 바로 뒤 이름을 tok-def로
      let expectName = false;
      TOKEN_RE.lastIndex = 0;
      while ((m = TOKEN_RE.exec(code)) !== null) {
        // 매칭되지 않은 사이 구간(공백·구두점 등)은 이스케이프만 해서 그대로 붙인다
        if (m.index > last) out += escapeHtml(code.slice(last, m.index));
        last = TOKEN_RE.lastIndex;

        if (m[1] != null) {
          out += wrap("tok-com", m[1]);
        } else if (m[2] != null) {
          out += wrap("tok-str", m[2]);
        } else if (m[3] != null) {
          out += wrap("tok-str", m[3]);
        } else if (m[4] != null) {
          // 데코레이터: 앞쪽 공백은 살리고 @이름만 감싼다
          const dec = m[4];
          const at = dec.indexOf("@");
          out += escapeHtml(dec.slice(0, at)) + wrap("tok-decorator", dec.slice(at));
        } else if (m[5] != null) {
          out += wrap("tok-num", m[5]);
          expectName = false;
        } else if (m[6] != null) {
          const word = m[6];
          if (expectName) {
            // def/class 바로 뒤에 오는 이름
            out += wrap("tok-def", word);
            expectName = false;
          } else if (KEYWORDS[word] === 1) {
            out += wrap("tok-kw", word);
            expectName = word === "def" || word === "class";
          } else if (BUILTINS[word] === 1) {
            out += wrap("tok-builtin", word);
          } else {
            out += escapeHtml(word);
          }
        } else if (m[7] != null) {
          out += wrap("tok-op", m[7]);
        }
        // 무한 루프 방지 (0길이 매칭 대비)
        if (TOKEN_RE.lastIndex === m.index) TOKEN_RE.lastIndex++;
      }
      // 남은 꼬리 구간
      if (last < code.length) out += escapeHtml(code.slice(last));
      return out;
    } catch (e) {
      // 무슨 일이 있어도 예외를 밖으로 던지지 않고 평문으로 폴백
      return escapeHtml(code);
    }
  }

  /**
   * 편의 함수: <pre>/<code> 요소의 textContent를 읽어 하이라이트한 뒤
   * innerHTML로 넣고 'hl' 클래스를 붙인다. 이미 처리된(hl) 요소는 건너뛴다.
   */
  function highlightElement(el) {
    try {
      if (!el || (el.classList && el.classList.contains("hl"))) return;
      const src = el.textContent || "";
      el.innerHTML = highlight(src);
      if (el.classList) el.classList.add("hl");
    } catch (e) {
      /* 조용히 무시 — 원본 표시 유지 */
    }
  }

  window.PyHighlight = { highlight: highlight, highlightElement: highlightElement };
})();

window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch13",
  emoji: "📄",
  title: "파일 입출력",
  subtitle: "데이터를 파일에 저장하고 읽기 — with 문과 컨텍스트 매니저의 원리",
  sections: [
    {
      title: "open() — 파일을 여는 문",
      html: `
        <p>프로그램이 끝나면 변수는 사라져요. 데이터를 오래 보관하려면 <b>파일</b>에 저장해야 해요.
        파일 작업은 <code>open(경로, 모드)</code>로 <b>파일 객체</b>를 얻는 데서 시작합니다.</p>
        <ul>
          <li><code>"r"</code> — 읽기(read). 파일이 없으면 오류 (기본값)</li>
          <li><code>"w"</code> — 쓰기(write). <b>기존 내용을 싹 지우고</b> 새로 씀</li>
          <li><code>"a"</code> — 이어쓰기(append). 기존 내용 뒤에 <b>덧붙임</b></li>
          <li><code>"rb"</code> / <code>"wb"</code> — 바이너리(binary) 모드</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 w 모드는 조심!</span>
        <code>"w"</code>로 열면 파일에 원래 있던 내용이 <b>즉시 사라져요</b>.
        기존 내용을 지키고 싶다면 반드시 <code>"a"</code>(이어쓰기)를 쓰세요.</div>
      `,
      code: `# 쓰기: "w"는 새로 쓰기 (기존 내용 삭제)
f = open("memo.txt", "w", encoding="utf-8")
f.write("첫째 줄\\n")
f.write("둘째 줄\\n")
f.close()               # 반드시 닫아야 해요!

# 읽기: "r"로 다시 열어서
f = open("memo.txt", "r", encoding="utf-8")
print(f.read())         # 파일 전체를 문자열로
f.close()`,
    },
    {
      title: "with 문 — 자동으로 닫아주는 안전장치",
      html: `
        <p><code>close()</code>를 깜빡하면 문제가 생길 수 있어요.
        <code>with</code> 문을 쓰면 블록이 끝날 때 파일이 <b>자동으로 닫혀요</b>.
        실무에서는 거의 항상 이 방식을 씁니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 컨텍스트 매니저 프로토콜</span>
        <code>with open(...) as f:</code>가 동작하는 비밀은 파일 객체의 두 매직 메서드예요(10챕터!).
        <br>① <code>with</code>에 들어갈 때 파이썬이 <code>__enter__()</code>를 호출 →
        그 반환값이 <code>as f</code>의 f가 돼요.<br>
        ② 블록을 <b>어떻게든 빠져나갈 때</b>(정상 종료든 예외든) <code>__exit__()</code>가 호출돼
        파일을 닫아 줘요.<br><br>
        이건 11챕터의 <code>try ... finally</code>와 정확히 같은 보장이에요 —
        <b>무슨 일이 있어도 뒷정리는 반드시</b>. 그 지저분한 finally를 with 한 줄이 대신해 주는 거예요.</div>
      `,
      code: `with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("with는 편해요\\n")
    f.write("자동으로 닫힙니다\\n")
# 여기서 블록이 끝나면 f는 이미 닫혀 있어요!

with open("memo.txt", "r", encoding="utf-8") as f:
    print(f.read())

print("닫혔나요?", f.closed)   # True`,
    },
    {
      title: "읽는 방법 — read / readline / readlines",
      html: `
        <p>파일을 읽는 방법은 상황에 따라 골라 써요.</p>
        <ul>
          <li><code>read()</code> — 파일 <b>전체</b>를 문자열 하나로</li>
          <li><code>readline()</code> — <b>한 줄</b>씩 읽기</li>
          <li><code>readlines()</code> — <b>모든 줄</b>을 리스트로</li>
          <li><b>for 줄 in 파일:</b> — 가장 파이썬다운 방법! 한 줄씩 순회</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 파일은 '커서'로 읽어요</span>
        파일 객체는 지금 어디를 읽고 있는지 가리키는 <b>위치 표시(커서)</b>를 갖고 있어요.
        <code>read()</code>나 <code>readline()</code>을 부를 때마다 커서가 읽은 만큼 <b>앞으로 이동</b>해요.
        그래서 <code>for</code>로 파일을 순회하면 한 줄씩 커서가 나아가며 <b>큰 파일도 통째로 메모리에 올리지 않고</b>
        조금씩 처리할 수 있어요. 커서가 끝에 닿으면 빈 문자열이 나옵니다.</div>
      `,
      code: `with open("list.txt", "w", encoding="utf-8") as f:
    f.write("사과\\n바나나\\n딸기\\n")

# 방법 1: 전체를 한 번에
with open("list.txt", "r", encoding="utf-8") as f:
    print(f.read())

# 방법 2: 한 줄씩 순회 (가장 추천!)
with open("list.txt", "r", encoding="utf-8") as f:
    for i, line in enumerate(f, 1):
        print(i, line.strip())    # strip()으로 줄바꿈 제거`,
    },
    {
      title: "인코딩 — 글자를 바이트로 바꾸는 약속",
      html: `
        <p>컴퓨터는 결국 <b>숫자(바이트)</b>만 저장해요. 글자를 바이트로, 바이트를 글자로 바꾸는
        <b>약속</b>이 <b>인코딩</b>이에요. 오늘날의 표준은 <code>utf-8</code>이고,
        한글을 안전하게 저장하려면 <code>encoding="utf-8"</code>을 꼭 지정하는 게 좋아요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 텍스트 모드 vs 바이너리 모드</span>
        <b>텍스트 모드</b>(<code>"r"</code>, <code>"w"</code>)는 읽을 때 바이트를 지정한 인코딩으로
        <b>글자(str)로 자동 해독</b>하고, 쓸 때 글자를 바이트로 <b>자동 부호화</b>해요.
        <br><b>바이너리 모드</b>(<code>"rb"</code>, <code>"wb"</code>)는 이 변환을 하지 않고
        <b>바이트(bytes) 그대로</b> 다뤄요. 이미지·음악·zip처럼 글자가 아닌 파일은
        해독하면 깨지므로 반드시 바이너리로 열어야 해요.
        <br><br>저장할 때와 읽을 때 <b>인코딩이 다르면 글자가 깨져요</b>(mojibake).
        그래서 utf-8로 통일하는 습관이 중요합니다.</div>
      `,
      code: `# 텍스트 모드: 글자(str)를 주고받아요
with open("hangul.txt", "w", encoding="utf-8") as f:
    f.write("안녕하세요 🐍")

with open("hangul.txt", "r", encoding="utf-8") as f:
    text = f.read()
    print(text, "→", type(text))     # str

# 바이너리 모드: 바이트(bytes) 그대로
with open("hangul.txt", "rb") as f:
    data = f.read()
    print(type(data))                # bytes
    print(len(data), "바이트")       # 글자 수 ≠ 바이트 수!`,
    },
  ],
  typing: [
    {
      title: "with 문으로 파일 쓰고 읽기",
      description: "실무에서 가장 많이 쓰는 with + open 패턴이에요. encoding=\"utf-8\"까지 함께 익히세요.",
      code: `with open("note.txt", "w", encoding="utf-8") as f:
    f.write("파이썬 파일 입출력\\n")

with open("note.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
    },
    {
      title: "한 줄씩 읽어서 처리하기",
      description: "for 문으로 파일을 순회하며 한 줄씩 다루는 가장 파이썬다운 방식이에요.",
      code: `with open("fruits.txt", "w", encoding="utf-8") as f:
    f.write("사과\\n바나나\\n포도\\n")

with open("fruits.txt", "r", encoding="utf-8") as f:
    for line in f:
        print("-", line.strip())`,
    },
  ],
  quiz: [
    {
      q: "`open(\"data.txt\", \"w\")` 로 파일을 열면 기존 내용은?",
      options: [
        "싹 지워지고 새로 쓰기 시작한다",
        "그대로 유지되고 뒤에 덧붙는다",
        "읽기 전용으로 보호된다",
        "변화 없다",
      ],
      answer: 0,
      explain: "\"w\"(write) 모드는 기존 내용을 즉시 지우고 새로 써요. 기존 내용을 지키며 덧붙이고 싶다면 \"a\"(append) 모드를 써야 합니다.",
    },
    {
      q: "`with open(...) as f:` 를 쓰는 가장 큰 이유는?",
      options: [
        "블록이 끝나면(예외가 나도) 파일이 자동으로 닫히기 때문",
        "파일을 더 빨리 읽기 때문",
        "close()보다 파일이 커지기 때문",
        "인코딩을 자동으로 감지하기 때문",
      ],
      answer: 0,
      explain: "with는 블록을 빠져나갈 때 파일 객체의 __exit__이 호출되어 자동으로 닫아줘요. 예외가 발생해도 닫히므로 close()를 깜빡할 위험이 없어요.",
    },
    {
      q: "`with` 문이 동작하는 컨텍스트 매니저 프로토콜의 두 매직 메서드는?",
      options: [
        "`__enter__` 와 `__exit__`",
        "`__open__` 과 `__close__`",
        "`__init__` 과 `__del__`",
        "`__read__` 과 `__write__`",
      ],
      answer: 0,
      explain: "with에 들어갈 때 __enter__가 호출되어 그 반환값이 as f의 f가 되고, 블록을 빠져나갈 때 __exit__이 호출되어 뒷정리(파일 닫기)를 해요. try...finally와 같은 보장을 줍니다.",
    },
    {
      q: "파일 전체를 문자열 하나로 읽어오는 메서드는?",
      options: ["`read()`", "`readline()`", "`readlines()`", "`write()`"],
      answer: 0,
      explain: "read()는 파일 전체를 문자열 하나로 반환해요. readline()은 한 줄씩, readlines()는 모든 줄을 리스트로 반환합니다.",
    },
    {
      q: "이미지나 zip 같은 파일을 다룰 때 써야 하는 모드는?",
      options: [
        "바이너리 모드 (`\"rb\"`, `\"wb\"`)",
        "텍스트 모드 (`\"r\"`, `\"w\"`)",
        "이어쓰기 모드 (`\"a\"`)",
        "모드는 상관없다",
      ],
      answer: 0,
      explain: "글자가 아닌 파일은 텍스트로 해독하면 깨져요. 바이너리 모드는 인코딩 변환 없이 바이트(bytes) 그대로 다루므로 이미지·음악·zip 같은 파일에 반드시 필요합니다.",
    },
    {
      q: "한글 텍스트 파일을 저장할 때 `encoding=\"utf-8\"` 을 지정하는 이유는?",
      options: [
        "글자를 바이트로 바꾸는 약속을 통일해 글자 깨짐을 막기 위해",
        "파일 크기를 0으로 만들기 위해",
        "파일을 읽기 전용으로 만들기 위해",
        "파일을 자동으로 닫기 위해",
      ],
      answer: 0,
      explain: "인코딩은 글자와 바이트를 서로 바꾸는 약속이에요. 저장할 때와 읽을 때 인코딩이 다르면 글자가 깨져요(mojibake). utf-8로 통일하면 한글도 안전하게 저장·복원됩니다.",
    },
  ],
});

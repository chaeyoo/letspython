window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch13",
  emoji: "📂",
  title: "파일 입출력",
  subtitle: "프로그램과 파일을 잇는 다리 — 파일 핸들과 스트림의 원리",
  sections: [
    {
      title: "파일 열기 — open()과 모드",
      html: `
        <p>지금까지 만든 값은 프로그램이 끝나면 모두 사라졌어요.
        <b>파일</b>에 저장하면 다음에 다시 꺼내 쓸 수 있죠.
        파일을 다루는 첫걸음은 <code>open()</code>으로 파일을 <b>여는 것</b>이에요.</p>
        <ul>
          <li><code>open("파일이름", "모드")</code> — 파일을 열고 <b>파일 객체</b>를 돌려줘요</li>
          <li><b>모드</b>: <code>"r"</code> 읽기(read), <code>"w"</code> 쓰기(write, 새로 덮어쓰기), <code>"a"</code> 이어쓰기(append)</li>
          <li>다 쓰면 <code>close()</code>로 반드시 닫아줘야 해요</li>
          <li>한글이 있으면 <code>encoding="utf-8"</code>을 꼭 붙이세요</li>
        </ul>
        <p><code>open()</code>이 돌려주는 것도 결국 <b>객체(파일 객체)</b>예요.
        int, str처럼 <code>read()</code>, <code>write()</code> 같은 메서드를 가진 하나의 객체죠.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 파일 핸들과 스트림</span>
        파일을 열면 운영체제(OS)가 "이 파일을 쓸 권한을 줄게"라며 <b>파일 핸들</b>을 내줘요.
        프로그램은 이 핸들을 통해 파일과 연결된 <b>스트림</b>(데이터가 흐르는 통로)을 얻고,
        그 안에는 <b>커서(위치)</b>가 있어서 "지금 어디를 읽고 쓸 차례인지"를 기억해요.
        핸들은 OS의 한정된 자원이라, 다 썼으면 <code>close()</code>로 <b>돌려줘야</b> 다른 프로그램도 쓸 수 있어요.
        안 닫으면 자원이 새고, 쓴 내용이 파일에 제대로 반영되지 않을 수도 있습니다.</div>
      `,
      code: `# 파일을 쓰기 모드로 열고 저장한 뒤, 읽기 모드로 다시 열어 확인해요
f = open("hello.txt", "w", encoding="utf-8")
f.write("안녕, 파일!\n")
f.close()                       # 핸들 돌려주기 (꼭!)

f = open("hello.txt", "r", encoding="utf-8")
print(type(f))                  # 파일도 결국 객체예요
print(f.read())                 # 저장한 내용을 읽어옴
f.close()`,
    },
    {
      title: "with 문 — 닫기를 자동으로 보장",
      html: `
        <p><code>close()</code>를 깜빡하거나, 중간에 오류가 나서 <code>close()</code>까지 도달하지 못하면
        파일 핸들이 열린 채로 남아요. 그래서 파이썬은 <b><code>with</code> 문</b>을 권장해요.</p>
        <ul>
          <li><code>with open(...) as f:</code> 블록 안에서 파일을 사용해요</li>
          <li>블록을 <b>벗어나는 순간</b> 파이썬이 <code>close()</code>를 <b>자동으로</b> 호출해요</li>
          <li>오류가 나도 닫힘이 보장되니 <code>close()</code>를 직접 쓸 필요가 없어요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: with는 __enter__/__exit__를 부른다</span>
        <code>with</code>는 <b>컨텍스트 매니저</b>라는 약속을 따르는 객체와 함께 동작해요.
        블록에 <b>들어갈 때</b> 파일 객체의 매직 메서드 <code>__enter__</code>가 호출되어 <code>as f</code>의 f가 되고,
        블록을 <b>나갈 때</b> <code>__exit__</code>가 호출되면서 그 안에서 <code>close()</code>가 실행돼요.
        중요한 건, 블록 안에서 <b>예외가 나도</b> <code>__exit__</code>은 반드시 실행된다는 점 —
        예외 처리(try/finally)의 finally처럼 "무슨 일이 있어도 마무리"를 보장하는 통로예요.
        10챕터의 매직 메서드가 여기서도 파이썬 문법의 뒤편에서 일하고 있는 거죠.</div>
      `,
      code: `# with를 쓰면 close()를 직접 부르지 않아도 자동으로 닫혀요
with open("memo.txt", "w", encoding="utf-8") as f:
    f.write("with는 close를 자동 보장!\n")
# 이 줄에 오면 이미 파일은 닫혀 있어요 (__exit__가 실행됨)

with open("memo.txt", "r", encoding="utf-8") as f:
    print(f.read())

print("파일이 닫혔나요?", f.closed)   # True`,
    },
    {
      title: "읽기 방법 — read, readline, 그리고 반복",
      html: `
        <p>파일을 읽는 방법은 여러 가지예요. 상황에 맞게 고르면 됩니다.</p>
        <ul>
          <li><code>read()</code> — 파일 <b>전체</b>를 하나의 문자열로 읽어요</li>
          <li><code>readline()</code> — <b>한 줄</b>만 읽어요 (커서가 다음 줄로 이동)</li>
          <li><code>readlines()</code> — 모든 줄을 <b>리스트</b>로 읽어요</li>
          <li><code>for 줄 in 파일:</code> — 파일 객체는 <b>이터러블</b>이라 한 줄씩 반복돼요 (메모리 효율적!)</li>
        </ul>
        <p>핵심은 <b>커서</b>예요. 읽을 때마다 커서가 <b>앞으로 나아가서</b>,
        이미 읽은 곳은 다시 읽지 않아요. <code>readline()</code>을 두 번 부르면 1줄, 2줄이 차례로 나오는 이유죠.
        커서가 파일 끝에 닿으면 더 이상 읽을 게 없어 빈 문자열이 나옵니다.</p>
      `,
      code: `# 먼저 여러 줄짜리 파일을 만들어요
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("첫째 줄\n")
    f.write("둘째 줄\n")
    f.write("셋째 줄\n")

# 방법 1: 한 줄씩 (커서가 앞으로 나아가요)
with open("poem.txt", "r", encoding="utf-8") as f:
    print("1:", f.readline().strip())   # 첫째 줄
    print("2:", f.readline().strip())   # 둘째 줄 (커서가 이동했으니까!)

# 방법 2: for로 줄 반복 — 파일 객체는 이터러블
with open("poem.txt", "r", encoding="utf-8") as f:
    for line in f:
        print("반복:", line.strip())

# 방법 3: 모든 줄을 리스트로
with open("poem.txt", "r", encoding="utf-8") as f:
    print(f.readlines())`,
    },
    {
      title: "쓰기와 실전 — write, 덮어쓰기 vs 이어쓰기",
      html: `
        <p>파일에 쓸 때는 <code>write()</code>를 써요. 몇 가지 주의할 점이 있어요.</p>
        <ul>
          <li><code>write()</code>는 <b>문자열만</b> 쓸 수 있어요. 숫자는 <code>str()</code>로 변환해야 해요</li>
          <li>줄바꿈은 <b>자동이 아니에요</b> — 필요하면 <code>\n</code>을 직접 넣어야 해요</li>
          <li><code>"w"</code>는 기존 내용을 <b>싹 지우고</b> 새로 써요 (덮어쓰기)</li>
          <li><code>"a"</code>는 기존 내용 <b>끝에 이어서</b> 써요 (append)</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 "w"는 조심해서 쓰세요</span>
        <code>"w"</code> 모드로 열면 파일에 손대기도 전에 <b>기존 내용이 즉시 사라져요</b>.
        중요한 파일에 로그를 쌓거나 내용을 덧붙일 때는 <code>"a"</code>를 쓰는 습관을 들이세요.
        "덮어쓸 것인가, 이어쓸 것인가"를 먼저 정하고 모드를 고르는 게 안전합니다.</div>
      `,
      code: `# 실전: 메모를 저장하고 다시 읽어오기
score = 95                       # 숫자

with open("diary.txt", "w", encoding="utf-8") as f:
    f.write("오늘의 일기\n")     # \n으로 줄바꿈 직접!
    f.write("점수: " + str(score) + "\n")   # 숫자는 str로 변환

# "a"로 한 줄 이어붙이기 (기존 내용은 유지)
with open("diary.txt", "a", encoding="utf-8") as f:
    f.write("추신: 내일도 화이팅!\n")

# 다시 읽어 확인
with open("diary.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
    },
  ],
  typing: [
    {
      title: "파일에 쓰고 다시 읽기",
      description: "with, open, 모드, encoding — 파일 입출력의 기본 골격이에요. 콜론과 들여쓰기에 주의!",
      code: `with open("note.txt", "w", encoding="utf-8") as f:
    f.write("파이썬 파일 입출력\n")

with open("note.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
    },
    {
      title: "줄 단위로 반복하기",
      description: "파일 객체가 이터러블이라 for로 한 줄씩 돌 수 있어요. strip()으로 줄바꿈을 다듬어요.",
      code: `with open("list.txt", "w", encoding="utf-8") as f:
    f.write("사과\n바나나\n포도\n")

with open("list.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`,
    },
    {
      title: "이어쓰기 모드",
      description: "\"a\" 모드는 기존 내용 끝에 덧붙여요. 로그를 쌓을 때 자주 쓰는 패턴입니다.",
      code: `with open("log.txt", "w", encoding="utf-8") as f:
    f.write("첫 기록\n")

with open("log.txt", "a", encoding="utf-8") as f:
    f.write("두 번째 기록\n")

with open("log.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
    },
  ],
  quiz: [
    {
      q: "파일에 새 내용을 쓰면서 기존 내용을 모두 지우려면 어떤 모드를 써야 할까?",
      options: ["`\"w\"`", "`\"r\"`", "`\"a\"`", "`\"x\"`"],
      answer: 0,
      explain: "\"w\"(write)는 기존 내용을 싹 지우고 새로 써요. \"r\"은 읽기, \"a\"는 기존 내용 끝에 이어쓰기입니다.",
    },
    {
      q: "`with open(...) as f:` 문을 쓰는 가장 큰 이유는?",
      options: [
        "블록을 벗어나면 close()가 자동으로 호출되어 파일이 안전하게 닫힌다",
        "파일을 더 빠르게 읽을 수 있다",
        "encoding을 쓰지 않아도 된다",
        "파일이 저절로 삭제된다",
      ],
      answer: 0,
      explain: "with는 컨텍스트 매니저예요. 블록을 나갈 때 __exit__가 실행되며 close()가 자동으로 호출돼요. 중간에 예외가 나도 닫힘이 보장됩니다.",
    },
    {
      q: "`open()`을 쓰면 OS가 프로그램에 내주는 것으로, 다 쓰면 `close()`로 돌려줘야 하는 자원은?",
      options: ["파일 핸들", "변수", "바이트코드", "인터프리터"],
      answer: 0,
      explain: "OS는 파일 핸들을 내주고, 프로그램은 그 핸들로 커서를 가진 스트림을 통해 읽고 써요. 핸들은 한정된 자원이라 close()로 반드시 돌려줘야 합니다.",
    },
    {
      q: "한글이 포함된 파일을 읽고 쓸 때 깨짐을 막으려면 무엇을 지정해야 할까?",
      options: [
        "`encoding=\"utf-8\"`",
        "`mode=\"korean\"`",
        "`lang=\"ko\"`",
        "아무것도 필요 없다",
      ],
      answer: 0,
      explain: "encoding=\"utf-8\"을 지정하면 한글을 안전하게 저장하고 읽을 수 있어요. 지정하지 않으면 OS 기본 인코딩에 따라 글자가 깨질 수 있습니다.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\nwith open(\"a.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"1\\n2\\n3\\n\")\nwith open(\"a.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.readline().strip())\n    print(f.readline().strip())\n```",
      options: ["`1` 그리고 `2`", "`1` 그리고 `1`", "`1\\n2\\n3`", "`2` 그리고 `3`"],
      answer: 0,
      explain: "readline()은 한 줄만 읽고 커서를 다음 줄로 옮겨요. 그래서 첫 호출은 1, 두 번째 호출은 2가 나옵니다. 커서가 앞으로 나아가기 때문이에요.",
    },
    {
      q: "`f.write()` 로 숫자 `100` 을 파일에 쓰려고 할 때 올바른 방법은?",
      options: [
        "`f.write(str(100))` — 문자열로 변환해서 쓴다",
        "`f.write(100)` — 그대로 쓸 수 있다",
        "`f.write(int(100))` — int로 감싼다",
        "숫자는 파일에 쓸 수 없다",
      ],
      answer: 0,
      explain: "write()는 문자열만 받을 수 있어요. 숫자는 str()로 변환해서 넘겨야 해요. 또한 줄바꿈도 자동이 아니라 \\n을 직접 넣어야 합니다.",
    },
  ],
});

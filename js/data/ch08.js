window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch08",
  emoji: "🔁",
  title: "반복문",
  subtitle: "for와 while — 이터러블의 원리와 컴프리헨션까지",
  sections: [
    {
      title: "for — 순서대로 하나씩",
      html: `
        <p><code>for 변수 in 모음:</code> 은 모음의 요소를 <b>하나씩 꺼내</b> 변수에 넣으며 블록을 반복해요.</p>
        <p><code>range()</code>는 숫자 범위를 만들어 주는 단짝 친구:</p>
        <ul>
          <li><code>range(5)</code> → 0, 1, 2, 3, 4 (<b>5는 미포함!</b> 슬라이싱과 같은 규칙)</li>
          <li><code>range(1, 6)</code> → 1, 2, 3, 4, 5</li>
          <li><code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8 (세 번째는 간격)</li>
        </ul>
      `,
      code: `for fruit in ["사과", "바나나", "딸기"]:
    print(fruit, "먹기")

for i in range(1, 6):
    print(f"{i}번째 반복")

# 문자열도 순회 가능!
for ch in "Hi":
    print(ch)`,
    },
    {
      title: "이터러블 — for가 동작하는 원리",
      html: `
        <div class="callout deep"><span class="callout-title">🔬 원리: 이터러블(iterable)과 이터레이터(iterator)</span>
        for문 뒤에 올 수 있는 것들(리스트, 문자열, range, 딕셔너리...)의 공통점은 뭘까요?
        모두 <b>이터러블</b> — "하나씩 꺼낼 수 있는 것"이라는 약속을 지키는 객체예요.
        <br><br>
        for문은 내부적으로 이렇게 동작합니다:
        ① <code>iter(모음)</code>을 호출해 <b>이터레이터</b>(꺼내주는 담당자)를 얻고,
        ② <code>next(이터레이터)</code>를 반복 호출해 값을 하나씩 받고,
        ③ 더 꺼낼 게 없다는 신호(<code>StopIteration</code>)가 오면 반복을 끝내요.
        <br><br>
        이 약속만 지키면 <b>무엇이든 for문에 넣을 수 있어요</b>. range가 0부터 999999까지의
        숫자를 미리 다 만들어 두지 않고도 for문에서 동작하는 비밀이 바로 이거예요 —
        요청받을 때마다 다음 숫자를 <b>그때그때 계산</b>해 주는 거죠(지연 평가).</div>
      `,
      code: `# for문이 내부에서 하는 일을 직접 해보기
it = iter([10, 20, 30])
print(next(it))   # 10
print(next(it))   # 20
print(next(it))   # 30
# print(next(it)) # StopIteration! → for는 여기서 반복을 멈춰요

# range는 숫자를 미리 만들지 않아요
r = range(1000000)
print(r)          # range(0, 1000000) — 그냥 '규칙'만 들고 있음!`,
    },
    {
      title: "while — 조건이 참인 동안",
      html: `
        <p><code>while 조건:</code> 은 조건이 참인 동안 계속 반복해요.
        <b>몇 번 반복할지 미리 모를 때</b> 사용합니다.</p>
        <ul>
          <li><code>break</code> — 반복문을 즉시 탈출</li>
          <li><code>continue</code> — 이번 회차만 건너뛰고 다음 반복으로</li>
          <li>⚠️ 조건이 영원히 참이면 <b>무한 루프</b>! 조건을 변화시키는 코드를 꼭 넣으세요</li>
        </ul>
      `,
      code: `# 조건이 거짓이 될 때까지 반복
hp = 100
turn = 0
while hp > 0:
    turn += 1
    hp -= 35
    print(f"{turn}턴: 데미지 35, 남은 HP {max(hp, 0)}")
print("게임 오버!")

# break와 continue
for i in range(1, 10):
    if i % 2 == 0:
        continue     # 짝수는 건너뛰기
    if i > 7:
        break        # 7 넘으면 탈출
    print(i)         # 1 3 5 7`,
    },
    {
      title: "enumerate와 리스트 컴프리헨션",
      html: `
        <p>반복문을 더 파이썬답게 쓰는 두 가지 도구!</p>
        <p><b>enumerate</b> — 인덱스와 값을 동시에:</p>
        <p><b>리스트 컴프리헨션</b> — "리스트를 만드는 for문"을 한 줄로.
        <code>[표현식 for 변수 in 모음 if 조건]</code> 형태예요.
        영어 어순으로 읽으면 자연스러워요: "각 x에 대해, x가 조건을 만족하면, 표현식을 모아라".</p>
      `,
      code: `# enumerate: 인덱스 + 값
medals = ["금", "은", "동"]
for rank, medal in enumerate(medals, start=1):
    print(f"{rank}위: {medal}메달")

# 리스트 컴프리헨션
squares = [x ** 2 for x in range(1, 6)]
print(squares)                  # [1, 4, 9, 16, 25]

evens = [x for x in range(10) if x % 2 == 0]
print(evens)                    # [0, 2, 4, 6, 8]

# 일반 for문으로 쓰면 이렇게 길어져요
squares2 = []
for x in range(1, 6):
    squares2.append(x ** 2)
print(squares == squares2)      # True — 같은 결과!`,
    },
  ],
  typing: [
    {
      title: "구구단 출력하기",
      description: "for와 range, f-string이 모두 들어간 실전 코드! range(1, 10)이 왜 9까지인지 생각하며 치세요.",
      code: `dan = 7
for i in range(1, 10):
    print(f"{dan} x {i} = {dan * i}")`,
    },
    {
      title: "while과 break",
      description: "조건을 변화시키는 count += 1이 없으면 무한 루프! 그 역할을 느끼면서 타이핑하세요.",
      code: `count = 0
while True:
    count += 1
    if count == 3:
        print("3에서 탈출!")
        break
    print(f"{count}번째 반복 중")`,
    },
    {
      title: "리스트 컴프리헨션",
      description: "대괄호 안에 for가 들어가는 독특한 구조예요. 어순을 음미하면서 쳐 보세요.",
      code: `nums = [3, 8, 1, 9, 4]
doubled = [n * 2 for n in nums]
big = [n for n in nums if n >= 4]
print(doubled)
print(big)`,
    },
  ],
  quiz: [
    {
      q: "`range(5)` 가 만드는 숫자들은?",
      options: ["`0, 1, 2, 3, 4`", "`1, 2, 3, 4, 5`", "`0, 1, 2, 3, 4, 5`", "`5, 4, 3, 2, 1`"],
      answer: 0,
      explain: "range(5)는 0부터 시작해 5 직전까지! 슬라이싱처럼 '끝은 미포함' 규칙이에요. 총 5개의 숫자가 나옵니다.",
    },
    {
      q: "for문이 반복을 멈추는 내부 신호는?",
      options: [
        "이터레이터가 StopIteration을 일으킬 때",
        "이터레이터가 None을 반환할 때",
        "이터레이터가 False를 반환할 때",
        "1000번 반복했을 때",
      ],
      answer: 0,
      explain: "for는 내부적으로 next()를 반복 호출하다가 StopIteration 신호를 받으면 반복을 끝내요. 이 약속(이터러블 프로토콜)만 지키면 무엇이든 for에 넣을 수 있습니다.",
    },
    {
      q: "`break` 와 `continue` 의 차이는?",
      options: [
        "break는 반복문 전체를 탈출, continue는 이번 회차만 건너뛴다",
        "break는 이번 회차만 건너뛰고, continue는 반복문을 탈출한다",
        "둘 다 반복문을 탈출한다",
        "둘 다 프로그램을 종료한다",
      ],
      answer: 0,
      explain: "break = 반복문 완전 탈출, continue = 이번 회차의 남은 코드를 건너뛰고 다음 반복으로 점프예요.",
    },
    {
      q: "`[x * 2 for x in range(3)]` 의 결과는?",
      options: ["`[0, 2, 4]`", "`[2, 4, 6]`", "`[0, 1, 2]`", "`[1, 2, 3]`"],
      answer: 0,
      explain: "range(3)은 0, 1, 2를 만들고, 각각을 2배 하면 [0, 2, 4]가 됩니다.",
    },
    {
      q: "다음 코드의 문제점은?\n```\nn = 1\nwhile n < 5:\n    print(n)\n```",
      options: [
        "n이 변하지 않아 무한 루프가 된다",
        "while에는 콜론이 필요 없다",
        "print를 while 안에 쓸 수 없다",
        "n < 5는 잘못된 조건식이다",
      ],
      answer: 0,
      explain: "블록 안에서 n을 증가시키지 않으니 조건 n < 5가 영원히 참 → 무한 루프! while 안에는 조건을 변화시키는 코드(n += 1)가 꼭 필요해요.",
    },
    {
      q: "인덱스와 값을 동시에 얻으며 반복하는 파이썬다운 방법은?",
      options: [
        "`for i, v in enumerate(lst):`",
        "`for i in lst.index():`",
        "`for v in lst[i]:`",
        "`for i += 1 in lst:`",
      ],
      answer: 0,
      explain: "enumerate(lst)는 (인덱스, 값) 튜플을 하나씩 만들어 줘요. start=1 옵션으로 1부터 세게 할 수도 있습니다.",
    },
  ],
});

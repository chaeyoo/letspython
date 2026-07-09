window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch07",
  emoji: "🔀",
  title: "조건문",
  subtitle: "if로 갈림길 만들기 — truthy/falsy의 원리까지",
  sections: [
    {
      title: "if — 조건이 참일 때만 실행",
      html: `
        <p>조건문은 프로그램에 <b>갈림길</b>을 만들어요.
        <code>if 조건:</code> 뒤에 <b>들여쓰기된 블록</b>이 조건이 참일 때만 실행됩니다.</p>
        <ul>
          <li><code>if</code> 줄 끝의 <b>콜론(:)</b>을 절대 빼먹지 마세요!</li>
          <li>블록은 공백 4칸 들여쓰기로 표시해요</li>
          <li>들여쓰기가 끝나면 조건문 밖의 코드예요</li>
        </ul>
      `,
      code: `temperature = 33

if temperature >= 30:
    print("폭염이에요!")        # 들여쓰기 = if 블록 안
    print("물을 많이 드세요")   # 이 줄도 if 블록 안

print("오늘도 좋은 하루!")      # 들여쓰기 없음 = 항상 실행`,
    },
    {
      title: "if / elif / else — 여러 갈래 나누기",
      html: `
        <p>조건이 여러 개면 <code>elif</code>(else if)를, 모두 아닐 때는 <code>else</code>를 사용해요.</p>
        <div class="callout"><span class="callout-title">💡 중요한 성질: 위에서부터, 처음 만난 참에서 끝!</span>
        파이썬은 조건을 <b>위에서부터 차례로</b> 검사하고,
        <b>처음으로 참인 블록 하나만</b> 실행한 뒤 나머지는 모두 건너뛰어요.
        그래서 조건의 순서가 중요합니다 — 90 이상인지 먼저 확인하고, 그다음 80 이상을 확인해야 해요.</div>
      `,
      code: `score = 85

if score >= 90:
    grade = "A"
elif score >= 80:      # 90 미만이면서 80 이상
    grade = "B"
elif score >= 70:
    grade = "C"
else:                  # 위의 어느 것도 아니면
    grade = "F"

print(f"{score}점은 {grade}등급")`,
    },
    {
      title: "truthy와 falsy — 모든 값에는 참/거짓이 있다",
      html: `
        <p>if 뒤에는 True/False뿐 아니라 <b>아무 값이나</b> 올 수 있어요.
        파이썬이 그 값을 자동으로 참/거짓으로 해석합니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: falsy 값들</span>
        파이썬에서 <b>거짓으로 취급되는 값</b>은 딱 정해져 있어요:
        <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>,
        <code>""</code>(빈 문자열), <code>[]</code>(빈 리스트), <code>{}</code>(빈 딕셔너리), <code>()</code>(빈 튜플), <code>set()</code>.
        <b>나머지는 전부 참(truthy)</b>입니다.
        요약하면 <b>"비어 있거나 0이면 거짓"</b>.
        그래서 <code>if len(lst) &gt; 0:</code> 대신 <code>if lst:</code>라고 쓰는 게 파이썬다운 코드예요.</div>
      `,
      code: `cart = []

if cart:                      # 빈 리스트는 falsy!
    print("주문을 진행합니다")
else:
    print("장바구니가 비어 있어요")

name = ""
if not name:                  # 빈 문자열도 falsy
    print("이름을 입력해 주세요")

print(bool(0), bool(""), bool([]))   # 전부 False
print(bool(1), bool("a"), bool([0])) # 전부 True ([0]은 '비어있지 않은' 리스트!)`,
    },
    {
      title: "조건문 응용 — 중첩과 한 줄 표현식",
      html: `
        <p>if 안에 if를 넣을 수도 있고(중첩), 간단한 분기는 한 줄로 쓸 수도 있어요.</p>
        <ul>
          <li><b>조건부 표현식</b>: <code>값1 if 조건 else 값2</code> — 삼항 연산자라고도 해요</li>
          <li>중첩이 깊어지면 읽기 어려워요. <code>and</code>로 합치거나 일찍 return하는 방식을 고민해 보세요</li>
        </ul>
      `,
      code: `age = 15

# 중첩 if
if age >= 8:
    if age < 20:
        print("학생 요금이에요")

# and로 합치면 더 깔끔!
if 8 <= age < 20:              # 파이썬은 이런 연쇄 비교도 가능!
    print("학생 요금이에요 (연쇄 비교)")

# 조건부 표현식 (한 줄 if)
status = "미성년자" if age < 19 else "성인"
print(status)`,
    },
  ],
  typing: [
    {
      title: "등급 계산기",
      description: "if/elif/else의 콜론과 들여쓰기가 핵심! 조건의 순서가 왜 중요한지 생각하며 치세요.",
      code: `score = 76
if score >= 90:
    print("A등급")
elif score >= 80:
    print("B등급")
else:
    print("더 노력해요!")`,
    },
    {
      title: "truthy 활용하기",
      description: "빈 리스트가 falsy라는 성질을 이용한 파이썬다운 코드예요.",
      code: `messages = []
if messages:
    print(f"새 메시지 {len(messages)}개")
else:
    print("새 메시지가 없어요")
label = "빈 목록" if not messages else "메시지 있음"
print(label)`,
    },
  ],
  quiz: [
    {
      q: "다음 코드의 출력 결과는?\n```\nscore = 95\nif score >= 80:\n    print(\"B\")\nelif score >= 90:\n    print(\"A\")\n```",
      options: ["`B`", "`A`", "`A`와 `B` 둘 다", "아무것도 출력되지 않는다"],
      answer: 0,
      explain: "if/elif는 위에서부터 검사해서 처음 참인 블록만 실행해요. 95는 80 이상이므로 첫 조건에서 B가 출력되고 elif는 검사조차 하지 않습니다. 조건 순서가 중요한 이유!",
    },
    {
      q: "다음 중 falsy(거짓으로 취급)가 아닌 것은?",
      options: ["`[0]`", "`0`", "`\"\"`", "`[]`"],
      answer: 0,
      explain: "[0]은 '0 하나가 들어 있는' 리스트라 비어 있지 않으므로 truthy예요! 0, 빈 문자열, 빈 리스트는 모두 falsy입니다.",
    },
    {
      q: "`if` 문 작성 시 반드시 필요한 것 두 가지는?",
      options: [
        "조건 뒤의 콜론(:)과 블록의 들여쓰기",
        "조건을 감싸는 소괄호와 중괄호",
        "세미콜론과 end 키워드",
        "elif와 else",
      ],
      answer: 0,
      explain: "파이썬 if의 필수 요소는 콜론과 들여쓰기예요. 괄호는 없어도 되고(있어도 됨), elif/else는 선택 사항입니다.",
    },
    {
      q: "`status = \"성인\" if age >= 19 else \"미성년자\"` 에서 age가 15라면 status는?",
      options: ["`미성년자`", "`성인`", "`True`", "`15`"],
      answer: 0,
      explain: "조건부 표현식은 '참일 때 값 if 조건 else 거짓일 때 값' 순서예요. 15 >= 19는 False이므로 else 쪽 값인 미성년자가 할당됩니다.",
    },
    {
      q: "리스트 `lst`가 비어 있지 않은지 확인하는 가장 파이썬다운 코드는?",
      options: ["`if lst:`", "`if lst == True:`", "`if lst.empty() == False:`", "`if lst != None:`"],
      answer: 0,
      explain: "비어 있지 않은 리스트는 truthy이므로 if lst: 만으로 충분해요. lst == True는 항상 False이고(리스트≠불), empty() 메서드는 존재하지 않습니다.",
    },
    {
      q: "파이썬에서만 되는 '연쇄 비교'의 올바른 예는?",
      options: [
        "`8 <= age < 20`",
        "`age >= 8 and < 20`",
        "`8 <= age <= and 20`",
        "`age in 8..20`",
      ],
      answer: 0,
      explain: "파이썬은 8 <= age < 20처럼 비교를 이어 쓸 수 있어요. 수학 표기와 똑같아서 읽기도 좋죠. and를 쓴다면 age >= 8 and age < 20처럼 변수를 반복해야 합니다.",
    },
  ],
});

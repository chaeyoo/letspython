window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch03",
  emoji: "➗",
  title: "연산자",
  subtitle: "계산부터 비교, 논리까지 — 그리고 0.1 + 0.2가 0.3이 아닌 이유",
  sections: [
    {
      title: "산술 연산자",
      html: `
        <p>숫자를 계산하는 기본 연산자들이에요. 나눗셈이 3종류라는 게 포인트!</p>
        <ul>
          <li><code>+</code> 덧셈 · <code>-</code> 뺄셈 · <code>*</code> 곱셈</li>
          <li><code>/</code> 나눗셈 — 결과는 <b>항상 float</b>: <code>7 / 2</code> → <code>3.5</code></li>
          <li><code>//</code> 몫(정수 나눗셈): <code>7 // 2</code> → <code>3</code></li>
          <li><code>%</code> 나머지: <code>7 % 2</code> → <code>1</code></li>
          <li><code>**</code> 거듭제곱: <code>2 ** 10</code> → <code>1024</code></li>
        </ul>
        <div class="callout"><span class="callout-title">💡 % 나머지 연산의 활용</span>
        <code>x % 2 == 0</code>이면 짝수! 나머지 연산은 짝수/홀수 판별,
        "n번째마다 반복되는 일" 처리에 정말 자주 쓰여요.</div>
      `,
      code: `print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2)    # 3.5  (항상 float)
print(7 // 2)   # 3    (몫)
print(7 % 2)    # 1    (나머지)
print(2 ** 10)  # 1024 (2의 10제곱)

# 나머지 연산으로 짝수/홀수 판별
print(10 % 2 == 0)  # True → 짝수!`,
    },
    {
      title: "0.1 + 0.2는 왜 0.3이 아닐까?",
      html: `
        <p>파이썬으로 <code>0.1 + 0.2</code>를 계산하면 놀라운 결과가 나와요. 직접 실행해 보세요!</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 부동소수점(floating point)</span>
        컴퓨터는 모든 수를 2진수로 저장해요. 그런데 0.1은 2진수로 표현하면
        <b>무한히 반복되는 소수</b>가 됩니다(10진수에서 1/3 = 0.3333...처럼).
        컴퓨터는 한정된 공간(64비트)에 이를 저장하느라 아주 미세하게 <b>근삿값</b>을 쓰게 되고,
        그 오차가 계산 결과에 드러난 거예요. 파이썬만의 문제가 아니라
        <b>거의 모든 프로그래밍 언어의 공통 현상</b>입니다.
        그래서 실수를 비교할 땐 <code>==</code> 대신 <code>math.isclose()</code>를 써요.</div>
      `,
      code: `print(0.1 + 0.2)          # 0.30000000000000004 ?!
print(0.1 + 0.2 == 0.3)   # False!

import math
print(math.isclose(0.1 + 0.2, 0.3))  # True — 실수 비교는 이렇게!
print(round(0.1 + 0.2, 2))           # 0.3 — 반올림으로 정리할 수도 있어요`,
    },
    {
      title: "비교 연산자와 논리 연산자",
      html: `
        <p><b>비교 연산자</b>는 두 값을 비교해 <code>True</code>/<code>False</code>를 돌려줘요.</p>
        <ul>
          <li><code>==</code> 같다 · <code>!=</code> 다르다 (할당 <code>=</code>와 혼동 주의!)</li>
          <li><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></li>
        </ul>
        <p><b>논리 연산자</b>는 True/False를 조합해요.</p>
        <ul>
          <li><code>and</code> — 둘 다 참이어야 True</li>
          <li><code>or</code> — 하나라도 참이면 True</li>
          <li><code>not</code> — 참↔거짓 뒤집기</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 단락 평가 (short-circuit)</span>
        <code>A and B</code>에서 A가 거짓이면 B는 <b>아예 실행하지 않아요</b> — 결과가 이미 정해졌으니까요.
        마찬가지로 <code>A or B</code>에서 A가 참이면 B를 건너뜁니다.
        이 성질을 이용해 <code>x != 0 and 10 / x &gt; 1</code>처럼
        오류가 날 수 있는 계산을 안전하게 보호할 수 있어요.</div>
      `,
      code: `age = 20
print(age >= 19)             # True
print(age == 19, age != 19)  # False True

# 논리 연산자
has_ticket = True
print(age >= 19 and has_ticket)  # 둘 다 참 → True
print(age < 19 or has_ticket)    # 하나라도 참 → True
print(not has_ticket)            # False

# 단락 평가: x가 0이면 뒤의 나눗셈은 실행조차 안 돼요
x = 0
print(x != 0 and 10 / x > 1)  # False (ZeroDivisionError 없음!)`,
    },
    {
      title: "복합 할당 연산자",
      html: `
        <p>변수의 값을 갱신하는 축약 문법이에요. 반복문에서 정말 자주 씁니다.</p>
        <ul>
          <li><code>x += 1</code> ↔ <code>x = x + 1</code></li>
          <li><code>x -= 2</code>, <code>x *= 3</code>, <code>x /= 2</code>, <code>x //= 2</code>, <code>x %= 3</code>, <code>x **= 2</code></li>
        </ul>
      `,
      code: `score = 100
score += 20   # score = score + 20
print(score)  # 120
score *= 2
print(score)  # 240
score //= 7
print(score)  # 34`,
    },
  ],
  typing: [
    {
      title: "나눗셈 3형제",
      description: "/, //, % 의 차이를 손으로 익혀 보세요. 기호 하나 차이로 결과가 완전히 달라져요.",
      code: `total = 17
people = 5
print(total / people)
print(total // people)
print(total % people)
print("1인당", total // people, "개, 남는 건", total % people, "개")`,
    },
    {
      title: "비교와 논리 연산",
      description: "놀이기구 탑승 조건을 검사하는 코드예요. and 앞뒤의 조건을 잘 보면서 타이핑하세요.",
      code: `height = 145
age = 12
can_ride = height >= 140 and age >= 10
print("탑승 가능:", can_ride)
print("보호자 필요:", not (age >= 14))`,
    },
  ],
  quiz: [
    {
      q: "`7 // 2` 의 결과는?",
      options: ["`3`", "`3.5`", "`4`", "`1`"],
      answer: 0,
      explain: "// 는 몫을 구하는 정수 나눗셈이에요. 7 / 2 = 3.5, 7 // 2 = 3, 7 % 2 = 1.",
    },
    {
      q: "`0.1 + 0.2 == 0.3` 이 False인 이유는?",
      options: [
        "컴퓨터는 0.1을 2진수로 정확히 표현할 수 없어 미세한 오차가 생기기 때문",
        "파이썬의 버그이기 때문",
        "== 연산자는 실수에 사용할 수 없기 때문",
        "0.3이 예약어이기 때문",
      ],
      answer: 0,
      explain: "0.1은 2진수로 무한소수가 되어 근삿값으로 저장돼요. 이건 대부분의 언어에서 공통이고, 실수 비교는 math.isclose()를 사용합니다.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\nx = 10\nx += 5\nx //= 4\nprint(x)\n```",
      options: ["`3`", "`3.75`", "`15`", "`2`"],
      answer: 0,
      explain: "x += 5 → 15, x //= 4 → 15를 4로 나눈 몫인 3이 됩니다.",
    },
    {
      q: "`True or (10 / 0 > 1)` 을 실행하면?",
      options: [
        "True — 앞이 참이라 뒤의 나눗셈은 실행되지 않는다",
        "ZeroDivisionError가 발생한다",
        "False가 출력된다",
        "None이 출력된다",
      ],
      answer: 0,
      explain: "단락 평가! or는 앞이 True면 결과가 확정되므로 뒤의 식을 아예 평가하지 않아요. 그래서 0으로 나누기 오류가 발생하지 않습니다.",
    },
    {
      q: "숫자 n이 짝수인지 확인하는 올바른 표현식은?",
      options: ["`n % 2 == 0`", "`n / 2 == 0`", "`n // 2 == 0`", "`n ** 2 == 0`"],
      answer: 0,
      explain: "2로 나눈 나머지가 0이면 짝수예요. n / 2 == 0은 n이 0일 때만 참이 되는 전혀 다른 식입니다.",
    },
  ],
});

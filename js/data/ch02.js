window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch02",
  emoji: "📦",
  title: "변수와 자료형",
  subtitle: "변수는 상자가 아니라 이름표! — 동적 타이핑과 객체 참조의 원리",
  sections: [
    {
      title: "변수 — 값에 이름 붙이기",
      html: `
        <p>변수(variable)는 값을 저장해 두고 이름으로 꺼내 쓰는 도구예요.
        <code>=</code>는 "같다"가 아니라 <b>"오른쪽 값을 왼쪽 이름에 할당한다"</b>는 뜻입니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 변수는 상자가 아니라 '이름표'</span>
        많은 책이 변수를 "값을 담는 상자"라고 설명하지만, 파이썬에서는 정확하지 않아요.
        파이썬에서 모든 값은 메모리 어딘가에 있는 <b>객체(object)</b>이고,
        변수는 그 객체에 붙인 <b>이름표(참조)</b>입니다.
        <code>x = 10</code>은 "10이라는 객체에 x라는 이름표를 붙인다"는 뜻이에요.
        <code>y = x</code>를 하면 상자가 복사되는 게 아니라 <b>같은 객체에 이름표가 하나 더</b> 붙습니다.</div>
      `,
      code: `x = 10        # 10이라는 객체에 x라는 이름표를 붙임
y = x         # 같은 객체에 y라는 이름표도 붙임
print(x, y)
print(id(x) == id(y))  # id()는 객체의 고유 번호 → 둘이 같은 객체!

x = 20        # x 이름표를 '새로운 객체 20'으로 옮김
print(x, y)   # y는 여전히 10을 가리켜요`,
    },
    {
      title: "기본 자료형 4총사",
      html: `
        <p>파이썬이 다루는 가장 기본적인 값의 종류(자료형, type)는 이렇습니다.</p>
        <ul>
          <li><code>int</code> — 정수: <code>10</code>, <code>-3</code>, <code>0</code></li>
          <li><code>float</code> — 실수(소수점): <code>3.14</code>, <code>-0.5</code></li>
          <li><code>str</code> — 문자열: <code>"안녕"</code>, <code>'python'</code></li>
          <li><code>bool</code> — 참/거짓: <code>True</code>, <code>False</code> (첫 글자 대문자!)</li>
        </ul>
        <p><code>type()</code> 함수로 어떤 자료형인지 확인할 수 있어요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 동적 타이핑</span>
        C나 자바는 변수를 만들 때 자료형을 미리 선언하지만(<code>int x = 10;</code>),
        파이썬은 <b>실행 중에 값을 보고 자료형을 판단</b>해요. 이걸 <b>동적 타이핑</b>이라고 합니다.
        자료형은 변수가 아니라 <b>객체에</b> 붙어 있어서, 같은 변수에 다른 자료형을 다시 할당해도 괜찮아요.</div>
      `,
      code: `age = 25
pi = 3.14
name = "파이썬"
is_fun = True

print(type(age))     # <class 'int'>
print(type(pi))      # <class 'float'>
print(type(name))    # <class 'str'>
print(type(is_fun))  # <class 'bool'>

x = 100        # x는 지금 int
x = "백"       # 이제 str! 파이썬은 이게 허용돼요 (동적 타이핑)
print(type(x))`,
    },
    {
      title: "형 변환 — 자료형 바꾸기",
      html: `
        <p>자료형이 다르면 함께 쓸 수 없는 경우가 있어요.
        <code>"나이: " + 25</code>는 오류입니다(문자열 + 정수).
        이럴 때 <b>형 변환 함수</b>로 자료형을 바꿔줍니다.</p>
        <ul>
          <li><code>int("10")</code> → 정수 10</li>
          <li><code>float("3.5")</code> → 실수 3.5</li>
          <li><code>str(10)</code> → 문자열 "10"</li>
          <li><code>int(3.9)</code> → 3 (반올림이 아니라 <b>소수점 버림</b>!)</li>
        </ul>
      `,
      code: `age = 25
# print("나이: " + age)  # TypeError! 문자열과 숫자는 + 로 못 붙여요

print("나이: " + str(age))   # 숫자를 문자열로 변환하면 OK
print(int("100") + 1)        # 문자열을 숫자로 변환해 계산
print(int(3.9))              # 3 — 버림에 주의!
print(float(7))              # 7.0`,
    },
    {
      title: "좋은 변수 이름 짓기",
      html: `
        <p>변수 이름 규칙(문법)과 관례(스타일)를 알아두세요.</p>
        <ul>
          <li>문자, 숫자, 밑줄(<code>_</code>)만 사용. <b>숫자로 시작 불가</b>: <code>1st</code> ❌</li>
          <li>대소문자 구별: <code>name</code>과 <code>Name</code>은 다른 변수</li>
          <li>예약어(<code>if</code>, <code>for</code>, <code>class</code> 등)는 사용 불가</li>
          <li>관례: 소문자 + 밑줄로 뜻이 보이게 → <code>user_name</code>, <code>total_price</code> (스네이크 케이스)</li>
        </ul>
      `,
      code: `user_name = "김파이"     # 좋은 이름: 뜻이 보여요
total_price = 15000

# a = "김파이"            # 나쁜 이름: a가 뭐지?
print(user_name, "님의 결제 금액:", total_price, "원")`,
    },
  ],
  typing: [
    {
      title: "변수 만들고 출력하기",
      description: "자기소개 정보를 변수에 담아 보세요. 자료형이 각각 무엇인지 생각하면서 치면 더 좋아요.",
      code: `name = "김파이"
age = 25
height = 168.5
is_student = True
print(name, age, height, is_student)
print(type(age))`,
    },
    {
      title: "형 변환 연습",
      description: "문자열과 숫자를 서로 변환하는 코드예요. str()과 int()의 위치에 주의하세요.",
      code: `birth_year = "2001"
year = 2026
age = year - int(birth_year)
print("당신의 나이는 " + str(age) + "살")`,
    },
  ],
  quiz: [
    {
      q: "파이썬에서 `x = 10` 의 정확한 의미는?",
      options: [
        "10이라는 객체에 x라는 이름표(참조)를 붙인다",
        "x라는 상자를 만들어 10을 복사해 넣는다",
        "x와 10이 같은지 비교한다",
        "x라는 자료형을 선언한다",
      ],
      answer: 0,
      explain: "파이썬에서 변수는 객체를 가리키는 이름표예요. = 는 비교가 아니라 할당이고, 값이 복사되는 게 아니라 참조가 연결됩니다.",
    },
    {
      q: "다음 중 자료형이 `bool`인 것은?",
      options: ["`True`", "`\"True\"`", "`1`", "`true`"],
      answer: 0,
      explain: "bool은 True/False이고 반드시 첫 글자가 대문자예요. \"True\"는 문자열, 1은 int, true는 정의되지 않은 이름이라 오류입니다.",
    },
    {
      q: "`int(3.9)` 의 결과는?",
      options: ["`3`", "`4`", "`3.9`", "오류가 발생한다"],
      answer: 0,
      explain: "int()는 반올림이 아니라 소수점 아래를 버려요. 반올림하려면 round(3.9)를 사용합니다.",
    },
    {
      q: "다음 코드의 결과는?\n```\nage = 20\nprint(\"나이: \" + age)\n```",
      options: [
        "TypeError가 발생한다",
        "`나이: 20`이 출력된다",
        "`나이: age`가 출력된다",
        "아무것도 출력되지 않는다",
      ],
      answer: 0,
      explain: "문자열과 정수는 + 로 이을 수 없어요. str(age)로 변환하거나 print(\"나이:\", age)처럼 쉼표를 쓰면 됩니다.",
    },
    {
      q: "파이썬의 '동적 타이핑'에 대한 설명으로 옳은 것은?",
      options: [
        "자료형은 변수가 아니라 객체에 붙어 있고, 실행 중에 결정된다",
        "변수를 만들 때 반드시 자료형을 선언해야 한다",
        "한 번 정한 변수의 자료형은 바꿀 수 없다",
        "모든 값이 문자열로 저장된다",
      ],
      answer: 0,
      explain: "파이썬은 실행 중에 값(객체)의 자료형을 판단해요. 그래서 x = 100 다음에 x = \"백\"처럼 다른 자료형을 다시 할당해도 됩니다.",
    },
    {
      q: "다음 중 사용할 수 없는 변수 이름은?",
      options: ["`1st_name`", "`first_name`", "`_name`", "`name1`"],
      answer: 0,
      explain: "변수 이름은 숫자로 시작할 수 없어요. 밑줄로 시작하는 것(_name)과 숫자로 끝나는 것(name1)은 가능합니다.",
    },
  ],
});

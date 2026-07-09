window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch09",
  emoji: "🧩",
  title: "함수",
  subtitle: "코드에 이름 붙여 재사용하기 — 스코프(LEGB)의 원리",
  sections: [
    {
      title: "함수 정의와 호출",
      html: `
        <p>함수(function)는 <b>코드 묶음에 이름을 붙여</b> 필요할 때마다 불러 쓰는 도구예요.
        같은 코드를 복사-붙여넣기하는 대신 함수로 만들면, 수정할 때 한 곳만 고치면 되죠.</p>
        <ul>
          <li><code>def 함수이름(매개변수):</code> 로 정의 — def는 define(정의하다)</li>
          <li><code>return 값</code> — 결과를 돌려주고 함수 종료</li>
          <li>정의만 하면 실행되지 않아요. <b>호출</b>(<code>함수이름()</code>)해야 실행!</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: return이 없으면?</span>
        return이 없거나 <code>return</code>만 쓰면 함수는 <code>None</code>을 돌려줘요.
        <code>print()</code>는 화면에 <b>보여주기만</b> 할 뿐 값을 돌려주지 않아요(반환값 None).
        "출력"과 "반환"의 차이는 초보 때 가장 헷갈리는 포인트! 반환된 값만 변수에 담아 재사용할 수 있어요.</div>
      `,
      code: `def add(a, b):          # a, b는 매개변수(parameter)
    return a + b        # 결과를 돌려줌

result = add(3, 5)      # 3, 5는 인자(argument)
print(result)           # 8
print(add(10, 20) * 2)  # 반환값은 바로 계산에 쓸 수 있어요

def say_hello():
    print("안녕!")       # 출력만 하고 return이 없음

x = say_hello()          # "안녕!"이 출력되고...
print(x)                 # None — 반환값은 없다!`,
    },
    {
      title: "매개변수의 여러 가지 모습",
      html: `
        <ul>
          <li><b>기본값 매개변수</b>: <code>def greet(name, emoji="👋")</code> — 인자를 생략하면 기본값 사용</li>
          <li><b>키워드 인자</b>: <code>greet(emoji="🎉", name="파이")</code> — 이름을 붙이면 순서 무관!</li>
          <li><b>여러 값 반환</b>: <code>return a, b</code> — 사실은 튜플 하나를 반환하는 거예요 (5챕터 언패킹!)</li>
        </ul>
      `,
      code: `def greet(name, emoji="👋"):
    return f"{emoji} 안녕하세요, {name}님!"

print(greet("김파이"))               # 기본값 사용
print(greet("김파이", "🎉"))         # 직접 지정
print(greet(emoji="🐍", name="파이썬"))  # 키워드 인자: 순서 자유!

def div_mod(a, b):
    return a // b, a % b     # 튜플로 묶여 반환돼요

quotient, remainder = div_mod(17, 5)   # 언패킹으로 받기
print(f"몫 {quotient}, 나머지 {remainder}")`,
    },
    {
      title: "스코프 — 변수가 보이는 범위",
      html: `
        <p>함수 안에서 만든 변수는 <b>함수 안에서만</b> 살아 있어요. 이를 <b>지역 변수(local)</b>라고 합니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: LEGB 규칙</span>
        파이썬이 변수 이름을 찾는 순서는 정해져 있어요:
        <b>L</b>ocal(함수 안) → <b>E</b>nclosing(감싸는 함수) → <b>G</b>lobal(파일 전체) → <b>B</b>uilt-in(파이썬 내장).
        안쪽에서 바깥은 <b>읽을 수</b> 있지만, 함수 안에서 할당하면 <b>새 지역 변수가 만들어져요</b>
        — 바깥 변수가 바뀌지 않습니다! (바꾸려면 <code>global</code> 선언이 필요하지만, 남용은 금물)
        <br><br>
        이 격리 덕분에 함수 안의 변수 이름이 바깥과 겹쳐도 서로 망가뜨리지 않아요.
        함수를 안심하고 조립할 수 있는 이유입니다.</div>
      `,
      code: `message = "전역 변수"       # Global

def outer():
    def inner():
        print(message)       # 지역에 없으면 바깥에서 찾아요 (LEGB)
    inner()

outer()

count = 10
def try_change():
    count = 99               # 새 '지역 변수' count가 생길 뿐!
    print("함수 안:", count)

try_change()
print("함수 밖:", count)     # 10 — 전역 count는 그대로!`,
    },
    {
      title: "함수는 일급 객체 + 람다",
      html: `
        <div class="callout deep"><span class="callout-title">🔬 원리: 일급 객체(first-class citizen)</span>
        파이썬에서 함수는 특별한 존재가 아니라 <b>그냥 객체</b>예요.
        변수에 담고, 리스트에 넣고, 다른 함수에 인자로 전달할 수 있어요.
        <code>sorted()</code>의 <code>key</code> 매개변수처럼 "함수를 받는 함수"가 가능한 이유죠.</div>
        <p><b>람다(lambda)</b>는 이름 없는 한 줄짜리 함수예요.
        <code>lambda 매개변수: 표현식</code> — 함수를 인자로 넘길 때 자주 씁니다.</p>
      `,
      code: `def shout(s):
    return s.upper() + "!!!"

f = shout            # 함수를 변수에 담기 (괄호 없음 = 호출 아님!)
print(f("hello"))    # SHOUT처럼 동작

# 함수를 인자로 전달: 글자 수 기준 정렬
words = ["banana", "fig", "apple"]
print(sorted(words, key=len))

# 람다: 한 줄짜리 익명 함수
square = lambda x: x ** 2
print(square(6))     # 36

students = [("파이", 85), ("김코", 92), ("이썬", 78)]
top = sorted(students, key=lambda s: s[1], reverse=True)
print(top)           # 점수 기준 내림차순!`,
    },
  ],
  typing: [
    {
      title: "함수 만들고 호출하기",
      description: "def, 콜론, 들여쓰기, return — 함수 문법의 4요소를 모두 담은 코드예요.",
      code: `def calc_price(price, discount=0.1):
    return int(price * (1 - discount))

print(calc_price(10000))
print(calc_price(10000, 0.3))`,
    },
    {
      title: "여러 값 반환과 언패킹",
      description: "return 뒤의 쉼표가 튜플을 만든다는 것, 받을 때 언패킹한다는 것을 기억하며 치세요.",
      code: `def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1, 7])
print(f"최소 {low}, 최대 {high}")`,
    },
    {
      title: "람다로 정렬하기",
      description: "lambda와 key 매개변수 — 실무에서 아주 자주 만나는 조합입니다.",
      code: `items = [("펜", 1500), ("노트", 3000), ("지우개", 500)]
items.sort(key=lambda item: item[1])
for name, price in items:
    print(name, price)`,
    },
  ],
  quiz: [
    {
      q: "다음 코드의 출력 결과는?\n```\ndef f(x):\n    print(x * 2)\n\ny = f(5)\nprint(y)\n```",
      options: ["`10` 그리고 `None`", "`10` 그리고 `10`", "`None` 그리고 `10`", "오류가 발생한다"],
      answer: 0,
      explain: "f(5)가 실행되며 10이 출력되지만, return이 없으니 함수의 반환값은 None이에요. print(출력)와 return(반환)의 차이가 핵심!",
    },
    {
      q: "함수 안에서 `x = 5` 를 할당하면 (바깥에 전역 x가 있을 때) 어떻게 될까?",
      options: [
        "새 지역 변수 x가 만들어지고, 전역 x는 그대로다",
        "전역 x가 5로 바뀐다",
        "오류가 발생한다",
        "전역 x가 삭제된다",
      ],
      answer: 0,
      explain: "함수 안에서의 할당은 지역 변수를 만들어요. 전역을 바꾸려면 global 선언이 필요하지만 권장되지 않습니다. 이 격리가 함수를 안전하게 만드는 원리예요.",
    },
    {
      q: "파이썬이 변수 이름을 찾는 LEGB 순서로 옳은 것은?",
      options: [
        "Local → Enclosing → Global → Built-in",
        "Global → Local → Built-in → Enclosing",
        "Built-in → Global → Enclosing → Local",
        "Local → Global → Enclosing → Built-in",
      ],
      answer: 0,
      explain: "가장 가까운 안쪽(Local)부터 바깥으로 순서대로 찾아요. 함수 안 → 감싸는 함수 → 파일 전역 → 파이썬 내장 순서입니다.",
    },
    {
      q: "`def greet(name, emoji=\"👋\")` 에서 `emoji=\"👋\"` 의 의미는?",
      options: [
        "인자를 생략하면 👋를 기본값으로 사용한다",
        "emoji는 항상 👋만 가능하다",
        "emoji는 필수 인자다",
        "문법 오류다",
      ],
      answer: 0,
      explain: "기본값 매개변수예요. greet(\"파이\")처럼 생략하면 👋가 쓰이고, greet(\"파이\", \"🎉\")처럼 넘기면 그 값이 쓰입니다.",
    },
    {
      q: "`return a, b` 처럼 여러 값을 반환하면 실제로 반환되는 것은?",
      options: ["튜플 `(a, b)` 하나", "리스트 `[a, b]`", "a만 반환된다", "딕셔너리"],
      answer: 0,
      explain: "쉼표가 튜플을 만들어요! 여러 값 반환은 사실 '튜플 하나를 반환'하는 것이고, 받는 쪽에서 x, y = f()로 언패킹하는 겁니다.",
    },
    {
      q: "`sorted(words, key=len)` 이 가능한 이유는?",
      options: [
        "파이썬에서 함수는 일급 객체라 다른 함수에 인자로 전달할 수 있기 때문",
        "len이 문자열이기 때문",
        "sorted가 특별한 예외이기 때문",
        "key는 항상 len만 받을 수 있기 때문",
      ],
      answer: 0,
      explain: "함수도 그냥 객체예요! 변수에 담고, 인자로 넘기고, 반환할 수 있어요. len(괄호 없이!)을 전달하면 sorted가 각 요소에 len을 적용해 비교합니다.",
    },
  ],
});

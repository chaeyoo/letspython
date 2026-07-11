window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch15",
  emoji: "🎁",
  title: "데코레이터와 클로저",
  subtitle: "함수를 감싸 기능을 덧입히기 — 일급 객체·클로저·@의 원리",
  sections: [
    {
      title: "함수는 일급 객체",
      html: `
        <p>파이썬에서 함수는 특별한 존재가 아니라 <b>그냥 값(객체)</b>이에요.
        숫자나 문자열을 다루듯이 함수도 똑같이 다룰 수 있습니다.</p>
        <ul>
          <li><b>변수에 담기</b>: <code>f = shout</code> — 괄호가 없으면 호출이 아니라 '함수 자체'를 가리켜요</li>
          <li><b>자료구조에 넣기</b>: 리스트나 딕셔너리에 함수를 담아 두고 꺼내 쓸 수 있어요</li>
          <li><b>인자로 넘기기 / 반환하기</b>: 함수를 받아서 쓰거나, 함수를 만들어 돌려줄 수 있어요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: def는 '만들고 이름표를 붙이는' 일</span>
        <code>def shout(...)</code>를 실행하면 파이썬은 먼저 <b>함수 객체</b>를 하나 만들고,
        그 객체에 <code>shout</code>라는 <b>이름</b>을 묶어(바인딩) 둬요. 클래스에서 <code>choco = Dog(...)</code>가
        객체와 이름을 분리했던 것과 똑같은 구조죠. 그래서 <code>f = shout</code>은 <b>같은 함수 객체</b>에
        이름표를 하나 더 붙이는 것뿐이고, <code>del shout</code> 후에도 <code>f</code>로 여전히 부를 수 있어요.
        이름과 객체는 처음부터 분리돼 있었던 겁니다.</div>
      `,
      code: `def shout(s):
    return s.upper() + "!!!"

f = shout                 # 함수 객체에 이름표 하나 더 붙이기 (호출 아님!)
print(f("hello"))         # HELLO!!!  — f와 shout은 같은 객체

# 리스트에 함수를 담아 두고 꺼내 쓰기
def double(x): return x * 2
def square(x): return x * x
funcs = [double, square]
for fn in funcs:
    print(fn(5))          # 10, 25

# 함수를 인자로 받는 함수
def apply_twice(fn, value):
    return fn(fn(value))
print(apply_twice(double, 3))   # 3 -> 6 -> 12`,
    },
    {
      title: "클로저 — 바깥 변수를 기억하는 함수",
      html: `
        <p>함수 안에서 또 함수를 정의하고 그것을 <b>반환</b>하면 재미있는 일이 벌어져요.
        안쪽 함수는 자기를 감싸던 <b>바깥 함수의 지역변수를 계속 기억</b>합니다.
        이렇게 '바깥 변수를 붙들고 다니는 함수'를 <b>클로저(closure)</b>라고 불러요.</p>
        <ul>
          <li>바깥 함수는 실행이 끝나 사라지지만, 그 안의 값은 클로저에 남아요</li>
          <li>클로저마다 자기만의 기억을 가져요 — 서로 간섭하지 않습니다</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 자유변수와 __closure__ 셀</span>
        안쪽 함수가 쓰는 <code>n</code>처럼, 자기 지역도 전역도 아닌 변수를 <b>자유변수(free variable)</b>라고 해요.
        9챕터 LEGB의 <b>E(Enclosing)</b> 스코프에서 찾는 그 변수죠. 파이썬은 이 값을
        <b>셀(cell)</b>이라는 작은 상자에 담아 함수 객체의 <code>__closure__</code>에 붙여 둬요.
        그래서 바깥 함수가 끝나도 값이 사라지지 않고, <code>함수.__closure__[0].cell_contents</code>로
        붙들고 있는 값을 직접 들여다볼 수도 있습니다. 클로저는 '함수 + 기억'의 묶음인 셈이에요.</div>
      `,
      code: `def make_adder(n):
    def adder(x):
        return x + n      # n은 자유변수 — 바깥 make_adder의 지역변수
    return adder          # 함수를 반환!

add10 = make_adder(10)
add100 = make_adder(100)
print(add10(5))           # 15  — n=10을 기억
print(add100(5))          # 105 — 각자 다른 n을 기억

# 붙들고 있는 값 직접 확인하기
print(add10.__closure__[0].cell_contents)   # 10`,
    },
    {
      title: "데코레이터 기본 — 함수에 기능 덧입히기",
      html: `
        <p><b>데코레이터(decorator)</b>는 <b>함수를 받아서, 기능을 덧입힌 새 함수를 돌려주는 함수</b>예요.
        원래 코드는 건드리지 않고 '앞뒤로 무언가를 더하는' 포장지 같은 거죠.
        클로저를 이해했다면 이미 절반은 배운 셈이에요 — 안쪽 <code>wrapper</code>가 바깥의 <code>func</code>를 기억하니까요.</p>
        <ul>
          <li>로그 찍기, 실행 시간 측정, 권한 확인처럼 <b>여러 함수에 공통으로 얹고 싶은 일</b>에 씁니다</li>
          <li><code>@데코레이터</code>를 함수 정의 위에 붙이면 자동 적용돼요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: @는 설탕(syntactic sugar)일 뿐</span>
        <code>@timer</code>를 함수 위에 붙이는 건 사실 아래 두 줄과 <b>완전히 똑같아요</b>:
        <br><code>def slow(): ...</code> 다음에 <code>slow = timer(slow)</code>.
        즉 <code>@timer</code>는 "정의가 끝나면 <code>timer</code>에 통과시켜 그 결과를 같은 이름에 다시 묶어라"는 지시예요.
        1번 섹션의 '이름과 객체는 분리돼 있다'가 여기서 빛을 발합니다 — <code>slow</code>라는 이름이
        가리키는 객체를 <b>새 함수(wrapper)로 바꿔치기</b>하는 것이죠. 마법이 아니라 대입 한 줄입니다.</div>
      `,
      code: `def logged(func):
    def wrapper():
        print(f"[LOG] {func.__name__} 시작")
        result = func()               # 원래 함수 실행
        print(f"[LOG] {func.__name__} 끝")
        return result
    return wrapper                    # 포장된 새 함수를 돌려줌

@logged
def greet():
    print("안녕하세요!")

greet()      # wrapper가 대신 불려요

# @logged 없이 손으로 하면 이것과 똑같아요:
def bye():
    print("안녕히!")
bye = logged(bye)     # 이름 bye를 wrapper로 바꿔치기
bye()`,
    },
    {
      title: "실전 데코레이터 — 어떤 함수든 감싸기",
      html: `
        <p>실전에서는 감쌀 함수가 어떤 인자를 받을지 알 수 없어요.
        그래서 <code>wrapper</code>를 <code>*args, **kwargs</code>로 열어 두면
        <b>인자가 몇 개든, 키워드든 그대로 통과</b>시켜 어떤 함수든 감쌀 수 있습니다.</p>
        <ul>
          <li><code>*args</code> — 위치 인자들을 튜플로 받아 그대로 전달</li>
          <li><code>**kwargs</code> — 키워드 인자들을 딕셔너리로 받아 그대로 전달</li>
          <li><code>functools.wraps</code> — 포장하면 <code>__name__</code>·독스트링이 wrapper 것으로 바뀌는데,
          <code>@wraps(func)</code>가 <b>원래 함수의 정보를 보존</b>해 줘요</li>
        </ul>
        <p><b>인자 있는 데코레이터</b>도 있어요(예: <code>@repeat(3)</code>). 원리만 살짝 보면,
        데코레이터를 한 겹 더 감싸 '데코레이터를 만들어 주는 함수'로 만드는 거예요. 지금은 이런 게 있다는 정도만!</p>
        <div class="callout"><span class="callout-title">💡 데코레이터는 실무 어디에 있나?</span>
        웹 프레임워크 Flask의 <code>@app.route("/")</code>는 함수를 특정 주소에 연결하고,
        클래스의 <code>@staticmethod</code>·<code>@property</code>도 전부 데코레이터예요.
        캐싱용 <code>@functools.lru_cache</code>도 대표적이죠. '원래 코드는 그대로 두고 기능만 얹는' 이 패턴은
        프레임워크가 여러분의 함수에 자연스럽게 개입하는 통로가 됩니다.</div>
      `,
      code: `import functools

def logged(func):
    @functools.wraps(func)                 # 원래 함수 정보 보존
    def wrapper(*args, **kwargs):          # 어떤 인자든 받아서
        print(f"[호출] {func.__name__}{args} {kwargs}")
        result = func(*args, **kwargs)     # 그대로 넘겨 실행
        print(f"[반환] {result}")
        return result
    return wrapper

@logged
def add(a, b):
    return a + b

@logged
def greet(name, emoji="👋"):
    return f"{emoji} {name}님 환영!"

add(3, 5)
greet("파이", emoji="🎉")

print(add.__name__)     # wraps 덕분에 'add' — 포장 전 이름 그대로!`,
    },
  ],
  typing: [
    {
      title: "함수를 반환하는 함수 (클로저)",
      description: "안쪽 함수가 바깥 변수 n을 기억한다는 점을 떠올리며 쳐 보세요. return 뒤엔 괄호가 없어요!",
      code: `def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply

triple = make_multiplier(3)
print(triple(10))`,
    },
    {
      title: "첫 데코레이터",
      description: "@ 문법과 wrapper 구조를 손에 익혀요. func를 감싸 앞뒤로 print를 더합니다.",
      code: `def logged(func):
    def wrapper():
        print("시작")
        func()
        print("끝")
    return wrapper

@logged
def hello():
    print("안녕!")

hello()`,
    },
    {
      title: "어떤 함수든 감싸기 (*args, wraps)",
      description: "실무형 데코레이터의 뼈대예요. *args, **kwargs와 functools.wraps를 정확히 옮겨 보세요.",
      code: `import functools

def trace(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"call {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@trace
def add(a, b):
    return a + b

print(add(2, 4))`,
    },
  ],
  quiz: [
    {
      q: "`f = shout` (괄호 없이) 코드의 의미로 옳은 것은?",
      options: [
        "shout 함수 객체에 f라는 이름표를 하나 더 붙인다 (호출 아님)",
        "shout를 지금 호출해서 반환값을 f에 담는다",
        "f라는 새 함수를 정의한다",
        "문법 오류다",
      ],
      answer: 0,
      explain: "괄호가 없으면 호출이 아니라 함수 객체 자체를 가리켜요. 이름과 객체는 분리돼 있어서, f와 shout은 같은 함수를 가리키는 두 이름표가 됩니다.",
    },
    {
      q: "클로저(closure)를 가장 잘 설명한 것은?",
      options: [
        "바깥 함수의 지역변수를 기억하고 있는, 안쪽에서 반환된 함수",
        "인자를 받지 않는 함수",
        "클래스 안에 정의된 함수",
        "한 줄로 쓰는 lambda 함수",
      ],
      answer: 0,
      explain: "함수 안에서 함수를 만들어 반환하면, 그 함수는 바깥의 자유변수를 붙들고 다녀요. 이 '함수 + 기억'의 묶음이 클로저입니다.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\ndef make_adder(n):\n    def adder(x):\n        return x + n\n    return adder\n\nadd10 = make_adder(10)\nprint(add10(5))\n```",
      options: ["`15`", "`5`", "`10`", "오류가 발생한다"],
      answer: 0,
      explain: "add10은 n=10을 기억하는 클로저예요. add10(5)는 5 + 10이므로 15가 됩니다. 바깥 함수가 끝나도 n은 __closure__ 셀에 살아 있어요.",
    },
    {
      q: "클로저가 붙들고 있는 자유변수는 LEGB 중 어느 스코프에서 찾는 변수인가?",
      options: [
        "Enclosing (감싸는 함수)",
        "Local (자기 함수 안)",
        "Global (파일 전체)",
        "Built-in (파이썬 내장)",
      ],
      answer: 0,
      explain: "자유변수는 자기 지역도 전역도 아닌, 자기를 감싸는 바깥 함수의 변수예요. LEGB의 E(Enclosing) 스코프에서 찾는 그 변수입니다.",
    },
    {
      q: "`@timer` 를 함수 `slow` 위에 붙이는 것은 실제로 무엇과 같은가?",
      options: [
        "`slow = timer(slow)`",
        "`timer = slow(timer)`",
        "`slow = timer()`",
        "`@` 는 그냥 주석이라 아무 일도 안 한다",
      ],
      answer: 0,
      explain: "@는 syntactic sugar예요. 정의가 끝난 뒤 함수를 데코레이터에 통과시켜 그 결과를 같은 이름에 다시 묶습니다. 즉 slow라는 이름이 wrapper로 바뀌는 것이죠.",
    },
    {
      q: "데코레이터의 wrapper를 `def wrapper(*args, **kwargs):` 로 정의하는 이유는?",
      options: [
        "감쌀 함수가 어떤 인자를 몇 개 받든 그대로 받아 전달하기 위해",
        "wrapper의 실행 속도를 빠르게 하려고",
        "functools를 쓰지 않으려고",
        "인자를 모두 무시하려고",
      ],
      answer: 0,
      explain: "*args, **kwargs로 열어 두면 위치 인자든 키워드 인자든 몇 개든 받아 func(*args, **kwargs)로 그대로 넘길 수 있어요. 그래서 어떤 함수든 감쌀 수 있습니다. (functools.wraps는 원래 함수의 __name__ 같은 정보를 보존해 주는 별개 도구예요.)",
    },
  ],
});

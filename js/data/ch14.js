window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch14",
  emoji: "⚡",
  title: "컴프리헨션과 제너레이터",
  subtitle: "한 줄로 리스트 만들기부터 for의 속살, 그리고 게으른 값 만들기까지",
  sections: [
    {
      title: "리스트 컴프리헨션 — 리스트를 만드는 for문, 한 줄로",
      html: `
        <p>"어떤 규칙으로 리스트를 채운다"는 작업은 정말 자주 나와요.
        그럴 때마다 빈 리스트를 만들고 for로 <code>append</code>하는 건 번거롭죠.
        <b>리스트 컴프리헨션</b>은 그 과정을 대괄호 안에 한 줄로 압축해요.</p>
        <p><code>[식 for x in 반복 if 조건]</code> 형태이고,
        영어 어순으로 읽으면 자연스러워요: "각 x에 대해, 조건을 만족하면, 식을 모아라".</p>
        <ul>
          <li><code>[x**2 for x in range(5)]</code> — 각 x의 제곱을 모은 리스트</li>
          <li><code>if</code>로 걸러내기: <code>[x for x in range(10) if x % 2 == 0]</code></li>
          <li>대괄호 대신 중괄호를 쓰면 <b>집합/딕셔너리 컴프리헨션</b>도 돼요</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 가독성의 균형</span>
        컴프리헨션은 짧아서 좋지만, 만능은 아니에요.
        <b>중첩 반복이나 복잡한 조건</b>을 억지로 한 줄에 욱여넣으면 오히려 읽기 어려워집니다.
        "한눈에 이해되는가?"를 기준으로 삼으세요. 이해가 안 되면
        차라리 <b>여러 줄짜리 일반 for문</b>이 더 좋은 코드예요. 짧은 게 항상 좋은 건 아닙니다.</div>
      `,
      code: `# 일반 for문
squares = []
for x in range(1, 6):
    squares.append(x ** 2)
print(squares)                    # [1, 4, 9, 16, 25]

# 컴프리헨션 — 같은 결과를 한 줄로!
squares2 = [x ** 2 for x in range(1, 6)]
print(squares2)                   # [1, 4, 9, 16, 25]

# if로 걸러내기
evens = [x for x in range(10) if x % 2 == 0]
print(evens)                      # [0, 2, 4, 6, 8]

# 집합 컴프리헨션 (중복 자동 제거)
letters = {ch for ch in "banana"}
print(letters)                    # {'a', 'b', 'n'}

# 딕셔너리 컴프리헨션 (key: value)
sq_map = {n: n ** 2 for n in range(1, 4)}
print(sq_map)                     # {1: 1, 2: 4, 3: 9}`,
    },
    {
      title: "이터레이터 — for가 실제로 하는 일",
      html: `
        <p>리스트, 문자열, range, 딕셔너리... for 뒤에 오는 것들의 공통점은
        모두 <b>반복 가능한(iterable)</b> 객체라는 점이에요.
        그런데 for는 이들을 어떻게 "하나씩" 꺼낼까요?</p>
        <p>비밀은 두 함수에 있어요. <code>iter()</code>로 <b>이터레이터(iterator)</b>를 얻고,
        <code>next()</code>를 반복 호출해 값을 하나씩 받는 거예요.
        더 꺼낼 게 없으면 <code>StopIteration</code>이라는 신호가 올라옵니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: iterable과 iterator는 다르다</span>
        둘은 헷갈리지만 역할이 달라요.
        <b>이터러블</b>은 "하나씩 꺼낼 수 있는 것"(리스트, 문자열...),
        <b>이터레이터</b>는 실제로 "다음 값을 꺼내주는 담당자"예요.
        <br><br>
        ch10에서 배운 매직 메서드로 설명하면 딱 맞아떨어져요.
        <code>iter(obj)</code>는 사실 <code>obj.__iter__()</code>를 호출해 이터레이터를 얻고,
        <code>next(it)</code>는 <code>it.__next__()</code>를 호출해 다음 값을 받아요.
        <b>이터레이터는 자기 안에 "지금 어디까지 꺼냈는지" 위치를 기억</b>해요.
        그래서 next를 부를 때마다 다음 값이 나오고, 끝에 다다르면
        <code>StopIteration</code>을 일으켜 for에게 "이제 끝!"이라고 알려주는 거죠.
        for문은 이 프로토콜만 지키면 무엇이든 반복해 줍니다.</div>
      `,
      code: `# for문이 내부에서 하는 일을 손으로 재현해 보기
nums = [10, 20, 30]

it = iter(nums)        # ① 이터레이터(담당자)를 얻는다  == nums.__iter__()
print(next(it))        # ② 10   == it.__next__()
print(next(it))        # ② 20
print(next(it))        # ② 30
# print(next(it))      # ③ 더 없으면 StopIteration! → for는 여기서 멈춰요

# 위 코드가 사실 이 for문과 완전히 똑같아요
for n in nums:
    print(n)

# 이터레이터는 '위치'를 기억해요 — 한 번 소비하면 다시 안 나옴
it2 = iter("Hi")
print(next(it2))       # H
print(list(it2))       # ['i']  ← H는 이미 꺼내서 없음`,
    },
    {
      title: "제너레이터와 yield — 값을 게으르게 만들어 내기",
      html: `
        <p>이터레이터를 매번 매직 메서드로 직접 만들면 번거롭겠죠?
        파이썬은 훨씬 쉬운 방법을 줘요. 바로 <b>제너레이터(generator)</b>예요.</p>
        <p>함수 안에 <code>return</code> 대신 <code>yield</code>가 하나라도 있으면,
        그 함수는 호출해도 즉시 실행되지 않고 <b>제너레이터 객체(이터레이터의 일종)</b>를 돌려줘요.
        그리고 <code>next()</code>를 부를 때마다 <code>yield</code>까지 실행하고 값을 하나 "내놓은 뒤" 멈춰요.
        필요할 때마다 하나씩 만드니 이걸 <b>게으른(lazy) 평가</b>라고 불러요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: yield는 멈춤 버튼, return은 종료 버튼</span>
        보통 함수는 <code>return</code>을 만나면 값을 돌려주고 <b>완전히 끝나요</b> — 지역변수도 전부 사라지죠.
        하지만 <code>yield</code>는 값을 내놓되 함수를 <b>일시정지</b>시켜요.
        이때 파이썬은 그 함수의 <b>상태 전체 — 지역변수 값과 지금 실행 중이던 위치 — 를 통째로 저장</b>해 둬요.
        <br><br>
        그러다 다음 <code>next()</code>가 오면, 저장해 둔 지점에서 <b>멈췄던 그 줄부터 이어서</b> 실행해요.
        마치 드라마를 일시정지했다가 다음화가 아니라 <b>멈춘 장면부터</b> 다시 트는 것과 같아요.
        return은 "끝", yield는 "잠깐 멈춤" — 이 차이가 제너레이터의 모든 마법의 근원입니다.</div>
      `,
      code: `def count_up(n):
    print("  (함수 시작)")
    i = 1
    while i <= n:
        yield i            # 여기서 값을 내놓고 '멈춤' — 상태를 저장!
        print(f"  (다시 깨어남, i={i})")
        i += 1

gen = count_up(3)          # 아직 아무것도 실행 안 됨! 제너레이터 객체만 생성
print(type(gen))           # <class 'generator'>

print(next(gen))           # (함수 시작) 실행 → 1 내놓고 멈춤
print(next(gen))           # 멈췄던 곳부터 이어서 → 2
print(next(gen))           # → 3

# for는 next와 StopIteration을 알아서 처리해 줘요
for x in count_up(3):
    print("받은 값:", x)`,
    },
    {
      title: "왜 제너레이터인가 — 메모리와 무한의 세계",
      html: `
        <p>제너레이터의 진짜 힘은 <b>메모리 효율</b>에 있어요.
        리스트 컴프리헨션 <code>[...]</code>은 모든 값을 <b>미리 다 만들어 메모리에 쌓아</b>요.
        반면 소괄호를 쓴 <b>제너레이터 표현식</b> <code>(...)</code>은
        값을 미리 만들지 않고 <b>요청받을 때 하나씩</b> 만들어 내요.</p>
        <ul>
          <li><code>[x*x for x in range(1000000)]</code> — 백만 개를 전부 메모리에 저장 😵</li>
          <li><code>(x*x for x in range(1000000))</code> — 규칙만 들고 있다가 하나씩 생산 😎</li>
        </ul>
        <p>그래서 제너레이터는 <b>끝이 없는 무한 수열</b>도 표현할 수 있어요.
        전체를 만들 필요 없이 필요한 만큼만 꺼내면 되니까요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 전체를 쥐는가, 규칙을 쥐는가</span>
        리스트는 <b>완성된 값들의 창고</b>예요 — 크기가 곧 메모리예요.
        제너레이터는 <b>"다음 값을 어떻게 만드는지에 대한 규칙"</b>만 쥐고 있어요 —
        원소가 백만 개든 무한 개든 자기 자신은 아주 작아요.
        <code>sys.getsizeof</code>로 크기를 재 보면 그 차이가 눈에 보입니다.
        단, 제너레이터는 <b>한 번만 흐르는 강물</b>이라 다 꺼내면 비어요.
        여러 번 훑어야 하거나 인덱싱·<code>len()</code>이 필요하면 리스트가 맞아요.
        <b>"한 번, 순서대로, 큰 데이터"</b>라면 제너레이터가 정답입니다.</div>
      `,
      code: `import sys

# 같은 결과지만 메모리 사용이 완전히 다르다
list_comp = [x * x for x in range(100000)]     # 다 만들어 저장
gen_exp   = (x * x for x in range(100000))     # 규칙만 보유

print("리스트:", sys.getsizeof(list_comp), "바이트")
print("제너레이터:", sys.getsizeof(gen_exp), "바이트")   # 훨씬 작아요!

# 무한 수열도 문제없어요 — 필요한 만큼만 꺼내니까
def naturals():
    n = 1
    while True:            # 끝이 없는 무한 루프!
        yield n
        n += 1

# itertools.islice로 앞의 5개만 안전하게 꺼내기 (안 그러면 영원히 돌아요)
import itertools
first5 = list(itertools.islice(naturals(), 5))
print(first5)             # [1, 2, 3, 4, 5]

# 합계도 전체를 만들지 않고 흘려보내며 계산
print(sum(x * x for x in range(1, 6)))         # 55`,
    },
  ],
  typing: [
    {
      title: "리스트 컴프리헨션",
      description: "대괄호 안에 for가 들어가는 구조! if로 걸러내는 형태까지 손에 익혀 보세요.",
      code: `nums = [3, 8, 1, 9, 4]
doubled = [n * 2 for n in nums]
big = [n for n in nums if n >= 5]
print(doubled)
print(big)`,
    },
    {
      title: "yield로 제너레이터 만들기",
      description: "return이 아니라 yield! 값을 하나씩 내놓고 멈추는 함수를 직접 만들어 보세요.",
      code: `def squares(n):
    for i in range(1, n + 1):
        yield i * i

for s in squares(5):
    print(s)`,
    },
    {
      title: "제너레이터 표현식",
      description: "대괄호 대신 소괄호! 값을 미리 만들지 않고 하나씩 흘려보내는 형태예요.",
      code: `gen = (x * 10 for x in range(1, 4))
print(next(gen))
print(next(gen))
print(sum(x for x in range(1, 101)))`,
    },
  ],
  quiz: [
    {
      q: "`[x * 2 for x in range(4)]` 의 결과는?",
      options: ["`[0, 2, 4, 6]`", "`[2, 4, 6, 8]`", "`[0, 1, 2, 3]`", "`[0, 2, 4, 6, 8]`"],
      answer: 0,
      explain: "range(4)는 0, 1, 2, 3을 만들고 각각을 2배 하면 [0, 2, 4, 6]이에요. range의 끝(4)은 미포함이라 8은 나오지 않습니다.",
    },
    {
      q: "for문이 값을 하나씩 꺼내기 위해 내부적으로 사용하는 두 함수는?",
      options: [
        "`iter()` 로 이터레이터를 얻고, `next()` 로 값을 꺼낸다",
        "`len()` 으로 길이를 재고, `range()` 로 반복한다",
        "`append()` 와 `pop()` 을 번갈아 호출한다",
        "`get()` 과 `set()` 을 사용한다",
      ],
      answer: 0,
      explain: "for는 먼저 iter()로 이터레이터(담당자)를 얻고, next()를 반복 호출해 값을 받아요. StopIteration 신호가 오면 반복을 멈춥니다.",
    },
    {
      q: "이터러블(iterable)과 이터레이터(iterator)의 관계로 옳은 것은?",
      options: [
        "이터러블은 하나씩 꺼낼 수 있는 것, 이터레이터는 실제로 다음 값을 꺼내주며 위치를 기억하는 담당자",
        "둘은 완전히 같은 말이다",
        "이터레이터가 이터러블보다 항상 메모리를 더 많이 쓴다",
        "이터러블은 함수이고, 이터레이터는 변수다",
      ],
      answer: 0,
      explain: "iter(이터러블)을 호출하면 이터레이터가 나와요. 이터레이터는 __next__로 다음 값을 주며 '어디까지 꺼냈는지'를 스스로 기억합니다.",
    },
    {
      q: "함수 안에 `yield` 가 있으면 그 함수를 호출했을 때 벌어지는 일은?",
      options: [
        "즉시 실행되지 않고 제너레이터 객체를 돌려준다",
        "함수 본문이 끝까지 실행되고 마지막 값을 반환한다",
        "오류가 발생한다",
        "None을 반환하고 아무 일도 하지 않는다",
      ],
      answer: 0,
      explain: "yield가 있으면 그 함수는 제너레이터 함수가 돼요. 호출하면 본문은 실행되지 않고 제너레이터 객체만 생기며, next()를 부를 때 비로소 yield까지 실행됩니다.",
    },
    {
      q: "`return` 과 `yield` 의 근본적 차이는?",
      options: [
        "return은 함수를 완전히 끝내지만, yield는 값을 내놓고 상태(지역변수·실행 위치)를 저장한 채 일시정지한다",
        "yield는 함수를 완전히 끝내고, return은 일시정지한다",
        "둘 다 함수를 완전히 종료시킨다",
        "yield는 리스트에서만, return은 함수에서만 쓸 수 있다",
      ],
      answer: 0,
      explain: "return은 '종료 버튼'이라 지역변수가 사라져요. yield는 '멈춤 버튼'이라 지역변수와 실행 위치를 저장했다가, 다음 next() 때 멈췄던 줄부터 이어서 실행합니다.",
    },
    {
      q: "`[x for x in range(1000000)]` 대신 `(x for x in range(1000000))` 를 쓰면 좋은 이유는?",
      options: [
        "모든 값을 미리 만들지 않고 필요할 때 하나씩 생산해 메모리를 크게 아낀다",
        "실행 속도가 항상 정확히 2배 빨라진다",
        "값을 여러 번 반복해서 꺼낼 수 있게 된다",
        "결과에 인덱싱과 len()을 쓸 수 있게 된다",
      ],
      answer: 0,
      explain: "소괄호는 제너레이터 표현식이에요. 값을 미리 다 만드는 리스트와 달리 규칙만 쥐고 하나씩 생산해 메모리를 아껴요. 다만 한 번만 흐르고, 인덱싱·len()은 안 됩니다.",
    },
  ],
});

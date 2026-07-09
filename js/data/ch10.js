window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch10",
  emoji: "🏗️",
  title: "클래스와 객체지향",
  subtitle: "데이터와 기능을 하나로 — self의 정체와 상속의 원리",
  sections: [
    {
      title: "클래스 — 객체를 찍어내는 설계도",
      html: `
        <p>지금까지 배운 int, str, list도 모두 <b>클래스</b>였어요! (<code>type()</code> 결과에 class라고 나왔던 것 기억하나요?)
        클래스는 <b>데이터(속성)와 기능(메서드)을 하나로 묶은 설계도</b>이고,
        그 설계도로 만든 실체가 <b>객체(인스턴스)</b>예요.</p>
        <ul>
          <li><code>class 이름:</code> 으로 정의 — 클래스 이름은 대문자로 시작(관례)</li>
          <li><code>__init__</code> — 객체가 만들어질 때 자동 실행되는 <b>초기화 메서드</b></li>
          <li><code>붕어빵 = 클래스()</code> — 호출하듯 쓰면 객체가 생성돼요</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 왜 클래스가 필요할까?</span>
        게임 캐릭터 100명을 만든다면? 변수 300개(이름, HP, 공격력 × 100)를 관리하는 대신,
        Character 설계도 하나를 만들고 객체 100개를 찍어내면 돼요.
        관련된 데이터와 기능이 한 덩어리로 움직이니 코드가 정리됩니다.</div>
      `,
      code: `class Dog:
    def __init__(self, name, age):
        self.name = name      # 이 객체의 속성으로 저장
        self.age = age

    def bark(self):
        print(f"{self.name}: 멍멍!")

# 설계도로 객체 만들기
choco = Dog("초코", 3)
mango = Dog("망고", 1)

choco.bark()            # 초코: 멍멍!
mango.bark()            # 망고: 멍멍!
print(choco.name, choco.age)`,
    },
    {
      title: "self의 정체",
      html: `
        <div class="callout deep"><span class="callout-title">🔬 원리: self는 '지금 이 객체'</span>
        메서드의 첫 매개변수 <code>self</code>는 <b>메서드를 호출한 객체 자기 자신</b>이에요.
        <code>choco.bark()</code>는 사실 파이썬이 내부적으로
        <code>Dog.bark(choco)</code>로 바꿔 실행하는 것! 그래서 bark 안의
        <code>self</code>에 choco가 들어가고, <code>self.name</code>은 choco의 이름이 되는 거죠.
        <br><br>
        <code>self.name = name</code>은 "지금 만들어지는 <b>이 객체에</b> name 속성을 붙여라"는 뜻이에요.
        같은 설계도로 만들어도 객체마다 다른 값을 가질 수 있는 이유입니다.</div>
      `,
      code: `class Counter:
    def __init__(self):
        self.value = 0        # 객체마다 자기만의 value를 가져요

    def up(self):
        self.value += 1

a = Counter()
b = Counter()
a.up()
a.up()
b.up()
print(a.value, b.value)   # 2 1 — 서로 독립적!

# choco.bark()가 사실 이것이라는 증거:
Counter.up(a)             # a를 직접 넘겨도 똑같이 동작해요
print(a.value)            # 3`,
    },
    {
      title: "상속 — 기존 클래스를 물려받아 확장",
      html: `
        <p>상속(inheritance)은 기존 클래스의 기능을 <b>물려받고, 필요한 것만 추가/변경</b>하는 문법이에요.
        <code>class 자식(부모):</code> 형태로 씁니다.</p>
        <ul>
          <li>자식은 부모의 메서드를 그대로 쓸 수 있어요</li>
          <li>같은 이름으로 다시 정의하면 <b>덮어쓰기(오버라이딩)</b></li>
          <li><code>super()</code>로 부모의 메서드를 호출할 수 있어요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 메서드를 찾는 순서</span>
        <code>객체.메서드()</code>를 호출하면 파이썬은 <b>자기 클래스 → 부모 클래스 → 그 위 부모...</b>
        순서로 메서드를 찾아요(MRO, Method Resolution Order). 변수 찾기의 LEGB처럼,
        메서드도 "가까운 곳부터" 찾는 일관된 원리가 있는 거예요.</div>
      `,
      code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print(f"{self.name}이(가) 소리를 냅니다")

class Cat(Animal):               # Animal을 상속!
    def speak(self):             # 오버라이딩(덮어쓰기)
        print(f"{self.name}: 야옹~")

class Duck(Animal):
    def speak(self):
        print(f"{self.name}: 꽥꽥!")

animals = [Cat("나비"), Duck("도날드"), Animal("정체불명")]
for a in animals:
    a.speak()     # 같은 호출, 객체마다 다른 동작 = 다형성!`,
    },
    {
      title: "매직 메서드 — 파이썬 문법과 연결되는 통로",
      html: `
        <p><code>__init__</code>처럼 밑줄 두 개로 감싸인 메서드를 <b>매직 메서드</b>(던더 메서드)라고 해요.
        파이썬의 기본 문법이 이 메서드들을 호출하는 방식으로 동작합니다.</p>
        <ul>
          <li><code>__str__</code> — <code>print(객체)</code> 할 때 보여줄 문자열</li>
          <li><code>__len__</code> — <code>len(객체)</code>의 결과</li>
          <li><code>__add__</code> — <code>객체 + 객체</code>의 동작</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 연산자도 사실 메서드!</span>
        <code>3 + 5</code>는 사실 <code>(3).__add__(5)</code>이고,
        <code>len("hi")</code>는 <code>"hi".__len__()</code>이에요.
        int, str, list가 +와 len()에 각자 다르게 반응했던 이유 —
        <b>각 클래스가 매직 메서드를 다르게 구현</b>했기 때문이죠.
        여러분의 클래스도 이 통로에 연결하면 파이썬 문법을 그대로 쓸 수 있어요!</div>
      `,
      code: `class Wallet:
    def __init__(self, money):
        self.money = money

    def __str__(self):
        return f"💰 {self.money:,}원 지갑"

    def __add__(self, other):
        return Wallet(self.money + other.money)

w1 = Wallet(5000)
w2 = Wallet(3000)
print(w1)          # __str__이 호출돼요
print(w1 + w2)     # __add__가 호출돼요!

print((3).__add__(5))       # 3 + 5의 정체
print("hi".__len__())       # len("hi")의 정체`,
    },
  ],
  typing: [
    {
      title: "첫 클래스 만들기",
      description: "class, __init__, self — 처음엔 낯설지만 손으로 치다 보면 익숙해져요. 밑줄 두 개씩!",
      code: `class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(f"{self.name}: 멍멍!")

choco = Dog("초코")
choco.bark()`,
    },
    {
      title: "상속과 오버라이딩",
      description: "괄호 안에 부모 클래스를 넣는 상속 문법을 익혀 보세요.",
      code: `class Animal:
    def speak(self):
        print("...")

class Cat(Animal):
    def speak(self):
        print("야옹~")

Cat().speak()
Animal().speak()`,
    },
  ],
  quiz: [
    {
      q: "`__init__` 메서드가 실행되는 시점은?",
      options: [
        "객체가 생성될 때 자동으로",
        "프로그램이 종료될 때",
        "직접 호출할 때만",
        "클래스를 정의할 때",
      ],
      answer: 0,
      explain: "__init__은 초기화 메서드로, Dog(\"초코\")처럼 객체를 만들 때 파이썬이 자동으로 호출해요. 속성의 초기값을 설정하는 곳입니다.",
    },
    {
      q: "메서드의 첫 매개변수 `self` 의 정체는?",
      options: [
        "메서드를 호출한 객체 자기 자신",
        "클래스의 이름",
        "부모 클래스",
        "아무 의미 없는 예약어",
      ],
      answer: 0,
      explain: "choco.bark()는 내부적으로 Dog.bark(choco)로 실행돼요. 그래서 self에 choco가 들어가고, self.name은 그 객체의 name이 됩니다.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\nclass Counter:\n    def __init__(self):\n        self.n = 0\n    def up(self):\n        self.n += 1\n\na = Counter()\nb = Counter()\na.up()\nprint(a.n, b.n)\n```",
      options: ["`1 0`", "`1 1`", "`0 0`", "`0 1`"],
      answer: 0,
      explain: "a와 b는 같은 설계도로 만든 서로 다른 객체예요. self 덕분에 각자 독립적인 n을 가지므로 a만 1이 됩니다.",
    },
    {
      q: "`class Cat(Animal):` 의 의미는?",
      options: [
        "Cat이 Animal을 상속받는다 (Animal의 기능을 물려받음)",
        "Cat과 Animal은 같은 클래스다",
        "Animal이 Cat을 상속받는다",
        "Cat 객체를 Animal 변수에 담는다",
      ],
      answer: 0,
      explain: "괄호 안이 부모 클래스예요. Cat은 Animal의 메서드를 물려받고, 같은 이름으로 재정의(오버라이딩)해서 동작을 바꿀 수도 있습니다.",
    },
    {
      q: "`print(객체)` 를 했을 때 보여줄 내용을 정하는 매직 메서드는?",
      options: ["`__str__`", "`__init__`", "`__print__`", "`__show__`"],
      answer: 0,
      explain: "__str__이 반환하는 문자열이 print에 표시돼요. 파이썬 문법(print, len, +)은 매직 메서드를 호출하는 방식으로 동작합니다.",
    },
    {
      q: "`3 + 5` 가 실제로 실행되는 방식은?",
      options: [
        "`(3).__add__(5)` — int 클래스의 매직 메서드 호출",
        "`add(3, 5)` — 내장 add 함수 호출",
        "CPU가 파이썬 코드를 직접 계산",
        "문자열로 변환 후 계산",
      ],
      answer: 0,
      explain: "연산자도 사실 메서드예요! + 는 __add__를 호출해요. int와 str이 + 에 다르게 반응하는 이유는 각자 __add__를 다르게 구현했기 때문입니다.",
    },
  ],
});

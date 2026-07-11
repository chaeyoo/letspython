window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch12",
  emoji: "📦",
  title: "모듈과 패키지",
  subtitle: "남이 만든 코드를 가져다 쓰기 — import의 원리와 표준 라이브러리",
  sections: [
    {
      title: "모듈이란? — 파이썬 파일 하나가 곧 모듈",
      html: `
        <p><b>모듈(module)</b>은 함수·변수·클래스를 모아 둔 <b>파이썬 파일 하나</b>예요.
        <code>import</code>로 불러오면 그 안의 도구들을 내 코드에서 쓸 수 있어요.
        수학 함수가 필요하면 직접 만들 필요 없이 <code>math</code> 모듈을 가져오면 되죠.</p>
        <ul>
          <li><code>import math</code> — 모듈 전체를 가져와 <code>math.sqrt(...)</code>처럼 사용</li>
          <li>점(<code>.</code>)으로 모듈 안의 이름에 접근해요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 모듈도 사실 '객체'예요</span>
        <code>import math</code>를 하면 파이썬은 math라는 <b>모듈 객체</b>를 하나 만들어
        <code>math</code>라는 이름에 담아요. <code>math.pi</code>는 그 객체의 속성에 접근하는 것 —
        10챕터에서 배운 <code>객체.속성</code>과 완전히 똑같은 문법이에요!
        모듈이 특별한 존재가 아니라 그냥 '이름표가 붙은 객체'라는 걸 알면 import가 쉬워져요.</div>
      `,
      code: `import math

print(math.sqrt(16))     # 4.0
print(math.pi)           # 3.141592653589793
print(math.floor(3.7))   # 3 (내림)
print(type(math))        # <class 'module'> — 모듈도 객체!`,
    },
    {
      title: "import 의 여러 형태 (from / as)",
      html: `
        <p>가져오는 방식은 몇 가지가 있어요. 상황에 맞게 골라 쓰면 됩니다.</p>
        <ul>
          <li><code>import math</code> — 전체를 가져와 <code>math.sqrt</code>로 접근</li>
          <li><code>from math import sqrt, pi</code> — <b>필요한 것만</b> 직접 가져와 <code>sqrt(...)</code>로 바로 사용</li>
          <li><code>import numpy as np</code> — <b>별명(alias)</b>을 붙여 짧게 (<code>np.</code>)</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 from ... import * 는 조심!</span>
        <code>from math import *</code>는 모든 이름을 한꺼번에 쏟아부어요.
        내 변수와 이름이 겹쳐 덮어써질 수 있어 <b>권장되지 않아요</b>.
        필요한 것만 콕 집어 가져오는 습관이 좋습니다.</div>
      `,
      code: `from math import sqrt, pi     # 필요한 것만 콕 집어서
print(sqrt(25))               # math. 없이 바로!
print(pi)

import math as m              # 별명 붙이기
print(m.factorial(5))         # 120

from math import gcd as 최대공약수   # 이름도 바꿀 수 있어요
print(최대공약수(12, 18))     # 6`,
    },
    {
      title: "표준 라이브러리 — 배터리 포함(batteries included)",
      html: `
        <p>파이썬은 설치만 해도 <b>수많은 모듈이 딸려 와요</b>. 이를 '배터리 포함'이라고 불러요.
        대표적인 세 가지를 만나 봅시다.</p>
        <ul>
          <li><code>math</code> — 제곱근, 삼각함수, 상수(pi, e) 등 수학 도구</li>
          <li><code>random</code> — 무작위 수, 뽑기, 섞기</li>
          <li><code>datetime</code> — 날짜와 시간 다루기</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 바퀴를 다시 발명하지 마세요</span>
        필요한 기능은 대부분 이미 표준 라이브러리에 있어요.
        직접 만들기 전에 <b>"이거 표준 모듈에 없나?"</b>를 먼저 떠올리는 게
        숙련된 파이썬 사용자의 습관입니다.</div>
      `,
      code: `import random
import datetime

print(random.randint(1, 6))          # 주사위: 1~6 중 하나
print(random.choice(["가위", "바위", "보"]))

nums = [1, 2, 3, 4, 5]
random.shuffle(nums)                 # 리스트를 섞어요 (제자리 변경)
print(nums)

today = datetime.date(2026, 7, 11)
print(today)                         # 2026-07-11
print("올해는", today.year, "년")`,
    },
    {
      title: "__name__ == \"__main__\" 의 정체",
      html: `
        <p>파이썬 파일 하나는 <b>직접 실행</b>될 수도 있고, 다른 파일이 <b>import</b>할 수도 있어요.
        이 둘을 구분하는 게 특별한 변수 <code>__name__</code>이에요.</p>
        <ul>
          <li>직접 실행하면 그 파일의 <code>__name__</code>은 <code>"__main__"</code></li>
          <li>다른 곳에서 import되면 <code>__name__</code>은 <b>그 모듈의 이름</b></li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: import는 코드를 '한 번' 실행해요</span>
        모듈을 처음 import하면 파이썬은 그 파일을 <b>위에서 아래로 전부 실행</b>하고,
        그 결과(모듈 객체)를 <code>sys.modules</code>라는 캐시(사전)에 저장해요.
        두 번째 import부터는 파일을 다시 읽지 않고 <b>캐시에서 꺼내</b> 줘요 —
        그래서 import를 여러 번 해도 코드는 딱 한 번만 실행됩니다.
        <br><br>
        <code>if __name__ == "__main__":</code> 아래에 테스트 코드를 넣으면,
        직접 실행할 때만 돌고 <b>import될 때는 조용히 건너뛰어요</b>.
        모듈을 라이브러리로도, 프로그램으로도 쓰게 해 주는 장치예요.</div>
      `,
      code: `def add(a, b):
    return a + b

# 이 파일을 '직접' 실행할 때만 아래가 돌아가요.
# 다른 파일이 import하면 __name__이 "__main__"이 아니라서 건너뜁니다.
if __name__ == "__main__":
    print("직접 실행 중! 테스트해볼게요")
    print(add(3, 4))

print("현재 __name__ =", __name__)`,
    },
    {
      title: "패키지와 __init__.py",
      html: `
        <p>모듈이 많아지면 <b>폴더로 묶어</b> 정리하고 싶어져요.
        모듈들을 담은 <b>폴더</b>를 <b>패키지(package)</b>라고 불러요.</p>
        <pre style="background:#0d1117;color:#c9d1d9;padding:12px;border-radius:8px;overflow:auto"><code>myapp/
├── __init__.py      ← 이 폴더는 패키지예요, 라는 표시
├── math_utils.py
└── string_utils.py</code></pre>
        <ul>
          <li><code>from myapp import math_utils</code> — 패키지 안 모듈 가져오기</li>
          <li><code>__init__.py</code> — 폴더를 패키지로 인식시키는 파일 (비어 있어도 OK)</li>
          <li>패키지 안에 또 패키지를 넣어 계층으로 정리할 수 있어요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: sys.path — 파이썬이 모듈을 찾는 길</span>
        <code>import foo</code>를 하면 파이썬은 <code>sys.path</code>라는
        <b>폴더 목록</b>을 위에서부터 훑으며 foo를 찾아요.
        여기엔 현재 폴더, 표준 라이브러리 폴더, 설치된 패키지 폴더 등이 들어 있어요.
        목록 어디에도 없으면 <code>ModuleNotFoundError</code>가 납니다.
        모듈을 못 찾는 오류가 나면 <b>"내 파일이 sys.path 위에 있나?"</b>를 확인하면 돼요.</div>
      `,
      code: `import sys

# 파이썬이 모듈을 찾아다니는 폴더 목록 (앞쪽 몇 개만)
for path in sys.path[:3]:
    print(path)

# 이미 불러온 모듈들은 sys.modules에 캐시돼 있어요
import math
print("math" in sys.modules)     # True — 캐시에 존재!`,
    },
  ],
  typing: [
    {
      title: "import 세 가지 방식",
      description: "import / from / as — 모듈을 가져오는 대표 문법 세 가지를 손에 익혀 보세요.",
      code: `import math
from random import randint
import datetime as dt

print(math.sqrt(9))
print(randint(1, 10))
print(dt.date(2026, 7, 11))`,
    },
    {
      title: "메인 가드 패턴",
      description: "직접 실행할 때만 도는 if __name__ == \"__main__\" 관용구예요. 밑줄 두 개씩!",
      code: `def greet(name):
    return f"안녕, {name}!"

if __name__ == "__main__":
    print(greet("파이썬"))
    print("직접 실행됐어요")`,
    },
  ],
  quiz: [
    {
      q: "`import math` 를 했을 때 `math` 의 정체는?",
      options: [
        "math라는 이름에 담긴 모듈 객체",
        "그냥 예약어일 뿐 값은 없다",
        "math 폴더의 경로 문자열",
        "함수 하나",
      ],
      answer: 0,
      explain: "import는 모듈 객체를 만들어 이름에 담아요. math.pi는 그 객체의 속성에 접근하는 것으로, 객체.속성 문법과 똑같아요. type(math)를 찍으면 module이라고 나옵니다.",
    },
    {
      q: "`from math import sqrt` 의 효과는?",
      options: [
        "math의 sqrt만 가져와 math. 없이 sqrt()로 바로 쓸 수 있다",
        "math 모듈 전체를 가져온다",
        "sqrt라는 이름의 새 모듈을 만든다",
        "문법 오류다",
      ],
      answer: 0,
      explain: "from ... import는 모듈 안에서 필요한 이름만 콕 집어 가져와요. 그러면 math.을 붙이지 않고 sqrt(...)처럼 바로 쓸 수 있어요.",
    },
    {
      q: "`import numpy as np` 에서 `as np` 의 의미는?",
      options: [
        "numpy에 np라는 짧은 별명을 붙인다",
        "numpy를 삭제한다",
        "np라는 새 모듈을 설치한다",
        "numpy의 일부만 가져온다",
      ],
      answer: 0,
      explain: "as는 별명(alias)을 붙이는 문법이에요. 긴 모듈 이름을 짧게 줄여 np.array(...)처럼 편하게 쓸 수 있어요.",
    },
    {
      q: "같은 모듈을 여러 번 `import` 하면 그 파일의 코드는?",
      options: [
        "처음 한 번만 실행되고, 이후엔 sys.modules 캐시에서 꺼내 쓴다",
        "import할 때마다 매번 다시 실행된다",
        "한 번도 실행되지 않는다",
        "두 번째부터 오류가 난다",
      ],
      answer: 0,
      explain: "파이썬은 처음 import할 때 파일을 전부 실행하고 그 모듈 객체를 sys.modules에 저장해요. 이후 import는 캐시에서 꺼내오므로 코드는 딱 한 번만 실행됩니다.",
    },
    {
      q: "`if __name__ == \"__main__\":` 아래 코드가 실행되는 경우는?",
      options: [
        "그 파일을 직접 실행할 때만",
        "다른 파일이 import할 때만",
        "언제나 항상",
        "한 번도 실행되지 않는다",
      ],
      answer: 0,
      explain: "직접 실행하면 __name__이 \"__main__\"이 되어 블록이 돌아가요. 반대로 다른 파일이 import하면 __name__이 모듈 이름이 되어 조용히 건너뜁니다. 라이브러리 겸 프로그램으로 쓰게 해주는 장치예요.",
    },
    {
      q: "폴더에 `__init__.py` 파일을 두는 이유는?",
      options: [
        "그 폴더를 패키지로 인식시키기 위해",
        "폴더를 삭제하기 위해",
        "실행 속도를 높이기 위해",
        "모듈을 자동 설치하기 위해",
      ],
      answer: 0,
      explain: "__init__.py는 '이 폴더는 패키지다'라고 표시하는 파일이에요. 내용이 비어 있어도 되고, 이 표시가 있으면 from 폴더 import 모듈 형태로 안의 모듈들을 가져올 수 있어요.",
    },
  ],
});

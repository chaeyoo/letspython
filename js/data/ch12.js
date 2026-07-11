window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch12",
  emoji: "📦",
  title: "모듈과 패키지",
  subtitle: "import는 어떻게 동작할까? — 코드 재사용과 표준 라이브러리의 원리",
  sections: [
    {
      title: "모듈이란? — .py 파일 하나가 곧 모듈",
      html: `
        <p>지금까지 한 파일 안에서만 코드를 짰지만, 프로그램이 커지면 코드를 여러 파일로 나누게 돼요.
        파이썬에서는 <b>.py 파일 하나하나가 곧 모듈(module)</b>이에요.
        <code>import</code>로 다른 파일에 있는 함수·변수·클래스를 그대로 <b>재사용</b>할 수 있죠.</p>
        <ul>
          <li><code>import math</code> — math.py라는 모듈을 통째로 불러와요</li>
          <li><code>math.sqrt(9)</code> — 점(.)을 찍어 모듈 안의 기능에 접근</li>
          <li>내가 만든 <code>utils.py</code>도 <code>import utils</code>로 불러 쓸 수 있어요</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: import는 딱 한 번만 실행돼요</span>
        <code>import math</code>를 만나면 파이썬은 먼저 <code>sys.path</code>(모듈을 찾는 폴더 목록)를
        뒤져 math 모듈을 찾고, 그 파일을 <b>위에서 아래로 한 번 실행</b>한 뒤
        결과를 <b>module 객체</b>로 만들어 <code>sys.modules</code>라는 캐시에 저장해요.
        그래서 같은 모듈을 두 번, 세 번 import해도 <b>파일 코드는 최초 한 번만 실행</b>됩니다.
        두 번째부터는 캐시에 있는 그 객체를 그냥 돌려줄 뿐이죠.
        <br><br>
        그리고 <code>math.pi</code>의 점 접근은 사실 10챕터에서 배운 <b>객체의 속성 접근</b>과 똑같아요.
        math는 하나의 module 객체이고, pi와 sqrt는 그 객체가 가진 <b>속성</b>인 거예요!</div>
      `,
      code: `import math

print(math.sqrt(9))     # 3.0 — 점(.)으로 모듈 안 함수 접근
print(math.pi)          # 3.141592653589793

# math는 그냥 하나의 객체예요 (10챕터의 속성 접근과 동일!)
print(type(math))       # <class 'module'>

# 몇 번을 import해도 캐시(sys.modules) 덕분에 같은 객체
import math as m2
print(math is m2)       # True — 같은 module 객체를 가리켜요`,
    },
    {
      title: "import의 여러 형태 — 네임스페이스로 이해하기",
      html: `
        <p>모듈을 불러오는 방법은 여러 가지예요. 핵심은 <b>이름이 어느 네임스페이스에 놓이는가</b>를 보는 것!</p>
        <ul>
          <li><code>import math</code> — math라는 이름만 들어와요. 안의 기능은 <code>math.sqrt</code>처럼 점으로 접근</li>
          <li><code>from math import sqrt, pi</code> — sqrt와 pi를 <b>내 이름 공간에 직접</b> 가져와요. 이제 <code>sqrt(9)</code>로 바로 사용</li>
          <li><code>import numpy as np</code> — <b>별칭(as)</b>. 긴 이름을 짧게. (numpy는 외부 패키지라 예시로만!)</li>
          <li><code>from math import *</code> — 모듈의 모든 이름을 쏟아부어요. <b>위험!</b></li>
        </ul>
        <div class="callout"><span class="callout-title">⚠️ from x import * 를 피하세요</span>
        <code>*</code>는 모듈 안 이름을 전부 내 공간에 풀어놓기 때문에,
        내가 만든 변수나 다른 모듈의 함수와 <b>이름이 충돌</b>해 조용히 덮어써질 수 있어요.
        어디서 온 이름인지도 알 수 없죠. <code>import math</code>처럼 출처가 보이는 방식이
        읽기에도, 충돌 방지에도 훨씬 안전합니다.</div>
      `,
      code: `# 1) 모듈 전체 — 출처가 이름에 남아요
import math
print(math.factorial(5))     # 120

# 2) 필요한 것만 콕 집어 내 공간으로
from math import sqrt, pi
print(sqrt(16), pi)          # 4.0 3.141592653589793

# 3) 별칭으로 짧게 (표준 라이브러리로 시연)
import datetime as dt
print(dt.date(2026, 7, 11))  # 2026-07-11`,
    },
    {
      title: "표준 라이브러리 투어 — 설치 없이 바로 쓰는 배터리",
      html: `
        <p>파이썬을 설치하면 <b>수백 개의 유용한 모듈이 이미 함께</b> 들어와요.
        이걸 <b>표준 라이브러리(standard library)</b>라고 해요. 몇 가지 대표 선수를 만나 볼까요?</p>
        <ul>
          <li><code>math</code> — 제곱근, 삼각함수, 상수(pi, e) 같은 수학 도구</li>
          <li><code>random</code> — 난수, 랜덤 추출, 섞기</li>
          <li><code>datetime</code> — 날짜와 시간 계산</li>
          <li><code>collections</code> — <code>Counter</code>로 개수 세기 등 특수 자료구조</li>
          <li><code>json</code> — 딕셔너리/리스트를 문자열로, 다시 문자열을 데이터로</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 배터리 포함(batteries included)</span>
        파이썬의 유명한 철학이에요. 장난감을 샀는데 <b>건전지까지 들어 있어</b>
        상자를 열자마자 바로 가지고 노는 것처럼, 파이썬도 자주 쓰는 기능을
        기본 제공해요. 덕분에 따로 설치할 필요 없이 <code>import</code> 한 줄이면
        날짜 계산도, 난수도, JSON 변환도 바로 시작할 수 있습니다.</div>
      `,
      code: `import math, random, json
from datetime import date
from collections import Counter

print(math.gcd(24, 36))              # 12 — 최대공약수

random.seed(42)                      # 씨앗 고정 = 결과 재현 가능
print(random.randint(1, 6))          # 6 (seed 덕에 매번 동일)

today = date(2026, 7, 11)
print(today.year, today.weekday())   # 2026 5 (0=월 ... 5=토)

votes = ["사과", "귤", "사과", "배", "사과", "귤"]
print(Counter(votes))                # Counter({'사과': 3, '귤': 2, '배': 1})

data = {"name": "파이", "score": 95}
print(json.dumps(data, ensure_ascii=False))  # 딕셔너리 -> JSON 문자열`,
    },
    {
      title: "패키지와 __name__ — 폴더로 묶고, 직접 실행을 구분하기",
      html: `
        <p>모듈이 많아지면 관련된 것끼리 <b>폴더</b>로 묶어요. 이 폴더가 바로 <b>패키지(package)</b>예요.
        예전 파이썬에서는 폴더 안에 <code>__init__.py</code> 파일을 두어야
        "이 폴더는 패키지다"라고 표시했어요. (<code>__init__.py</code>는 패키지를 import할 때
        실행되는 초기화 파일 역할을 합니다.)</p>
        <pre>myapp/
├── __init__.py
├── math_tools.py
└── text_tools.py</pre>
        <p>이렇게 두면 <code>from myapp import math_tools</code>처럼 점으로 계층을 따라 불러올 수 있어요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: __name__ 과 if __name__ == "__main__"</span>
        모든 모듈에는 <code>__name__</code>이라는 특별한 변수가 자동으로 생겨요.
        파일을 <b>직접 실행</b>하면 그 파일의 <code>__name__</code>은 문자열 <code>"__main__"</code>이 되고,
        다른 파일이 <b>import</b>해서 불러오면 <code>__name__</code>은 그 <b>모듈의 이름</b>(예: "math_tools")이 돼요.
        <br><br>
        그래서 <code>if __name__ == "__main__":</code> 아래의 코드는
        <b>직접 실행할 때만</b> 돌아가고, import될 때는 건너뛰어요.
        같은 파일을 "실행 프로그램"으로도, "가져다 쓰는 라이브러리"로도 쓰게 해 주는 관용구랍니다.
        (참고: 이 웹 실습 환경에서는 <code>__name__</code>이 "__main__"이 아닐 수도 있어요. 원리만 눈에 담아 두세요!)</div>
      `,
      code: `# 이 파일의 __name__을 확인해 봐요
print("현재 __name__:", __name__)

def add(a, b):
    return a + b

# 직접 실행할 때만 도는 부분 (import되면 건너뜀)
if __name__ == "__main__":
    print("직접 실행 중! 테스트해 볼게요:")
    print(add(3, 5))
else:
    print("다른 파일이 나를 import 했어요 — 함수만 제공합니다")`,
    },
  ],
  typing: [
    {
      title: "모듈 import하고 사용하기",
      description: "import 한 줄이면 강력한 도구가 손에 들어와요. 점(.)으로 안의 기능에 접근하는 감각을 익히세요.",
      code: `import math

print(math.sqrt(144))
print(math.pi)
print(math.factorial(5))`,
    },
    {
      title: "from import 로 콕 집어 오기",
      description: "필요한 이름만 내 공간으로 가져오면 점 없이 바로 쓸 수 있어요. 어디서 왔는지 위에 명시하는 습관!",
      code: `from random import randint, choice

random_seed = 7
menu = ["김밥", "라면", "돈까스"]
print(choice(menu))
print(randint(1, 100))`,
    },
    {
      title: "__name__ 관용구",
      description: "직접 실행과 import를 구분하는 파이썬의 대표 관용구예요. 밑줄 두 개씩, 따옴표 안은 __main__!",
      code: `def greet(name):
    return f"안녕, {name}!"

if __name__ == "__main__":
    print(greet("파이썬"))`,
    },
  ],
  quiz: [
    {
      q: "파이썬에서 '모듈(module)'이란 무엇일까요?",
      options: [
        "하나의 `.py` 파일 (그 안의 코드를 import로 재사용)",
        "함수 하나를 부르는 다른 말",
        "파이썬을 실행하는 프로그램",
        "화면에 출력하는 명령",
      ],
      answer: 0,
      explain: "파이썬에서는 .py 파일 하나가 곧 모듈이에요. import로 다른 파일의 함수·변수·클래스를 그대로 가져다 재사용할 수 있습니다.",
    },
    {
      q: "같은 모듈을 한 프로그램에서 여러 번 `import` 하면 모듈 파일의 코드는 몇 번 실행될까요?",
      options: [
        "한 번만 — 처음 실행 후 `sys.modules`에 캐싱되기 때문",
        "import한 횟수만큼 매번",
        "실행되지 않는다",
        "두 번",
      ],
      answer: 0,
      explain: "파이썬은 모듈을 최초로 import할 때 파일을 한 번 실행하고 그 결과를 sys.modules에 캐싱해요. 이후 import는 캐시된 같은 module 객체를 돌려줄 뿐이라 코드는 다시 실행되지 않습니다.",
    },
    {
      q: "`import math` 후 `math.pi` 로 값에 접근할 수 있는 이유를 원리로 설명하면?",
      options: [
        "math는 하나의 module 객체이고, pi는 그 객체의 속성이기 때문",
        "pi가 파이썬 예약어이기 때문",
        "math가 특별한 함수이기 때문",
        "점(.)이 곱셈을 의미하기 때문",
      ],
      answer: 0,
      explain: "import한 math는 <class 'module'> 타입의 객체예요. math.pi의 점 접근은 10챕터에서 배운 '객체의 속성 접근'과 정확히 같은 원리입니다.",
    },
    {
      q: "`from math import *` 방식을 피하는 것이 좋은 이유는?",
      options: [
        "모듈의 모든 이름이 내 공간에 쏟아져 이름 충돌이 생기고, 출처를 알기 어렵기 때문",
        "속도가 느려지기 때문",
        "문법 오류가 나기 때문",
        "math 모듈에서만 금지되기 때문",
      ],
      answer: 0,
      explain: "*는 모듈 안 이름을 전부 내 네임스페이스에 풀어놓아 내 변수나 다른 함수와 충돌해 조용히 덮어쓸 수 있어요. import math처럼 출처가 이름에 남는 방식이 안전합니다.",
    },
    {
      q: "'배터리 포함(batteries included)' 철학이 뜻하는 바는?",
      options: [
        "자주 쓰는 기능이 표준 라이브러리로 이미 함께 설치되어 바로 쓸 수 있다",
        "파이썬 실행에 배터리가 필요하다",
        "외부 패키지를 반드시 설치해야 한다",
        "파이썬은 전력을 적게 쓴다",
      ],
      answer: 0,
      explain: "math, random, datetime, collections, json 같은 수백 개의 모듈이 파이썬과 함께 기본 제공돼요. 따로 설치 없이 import 한 줄이면 바로 시작할 수 있다는 철학입니다.",
    },
    {
      q: "파일을 다른 모듈이 `import` 했을 때, 그 파일의 `__name__` 값은?",
      options: [
        "그 모듈의 이름 (예: `\"math_tools\"`) — 그래서 `if __name__ == \"__main__\":` 블록은 건너뜀",
        "항상 `\"__main__\"`",
        "항상 `None`",
        "빈 문자열",
      ],
      answer: 0,
      explain: "직접 실행하면 __name__은 \"__main__\"이지만, import되면 __name__은 그 모듈의 이름이 돼요. 그래서 if __name__ == \"__main__\": 아래 코드는 직접 실행할 때만 돌고 import 시에는 건너뜁니다.",
    },
  ],
});

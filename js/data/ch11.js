window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch11",
  emoji: "🧯",
  title: "예외 처리",
  subtitle: "오류를 만나도 프로그램을 멈추지 않기 — 예외의 원리와 EAFP",
  sections: [
    {
      title: "예외란? — 오류로 프로그램이 멈추는 순간",
      html: `
        <p>실행 중에 문제가 생기면 파이썬은 <b>예외(exception)</b>를 일으키고,
        아무도 처리하지 않으면 프로그램이 그 자리에서 <b>멈춰요</b>(에러 메시지 출력 후 종료).</p>
        <ul>
          <li><code>10 / 0</code> → <code>ZeroDivisionError</code></li>
          <li><code>int("가나다")</code> → <code>ValueError</code></li>
          <li><code>[1, 2][99]</code> → <code>IndexError</code></li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: 예외도 '객체'예요</span>
        오류가 나면 파이썬은 <code>ZeroDivisionError</code> 같은 <b>예외 객체</b>를 하나 만들어요.
        이 객체는 오류의 종류(클래스)와 메시지를 담고 있어요.
        그리고 이 객체를 함수 호출들을 거꾸로 거슬러 올라가며 던져요 —
        누군가 잡아줄 때까지 <b>호출 스택을 풀어헤치며(unwinding)</b> 위로 전파됩니다.
        끝까지 아무도 안 잡으면 그제서야 프로그램이 종료되는 거예요.</div>
      `,
      code: `print("시작 전")

print(10 / 0)          # 여기서 ZeroDivisionError 발생 → 멈춤!

print("이 줄은 실행되지 않아요")  # 예외로 프로그램이 끝나버려요`,
    },
    {
      title: "try / except — 예외를 잡아내기",
      html: `
        <p><code>try</code> 블록 안에서 예외가 나면, 파이썬은 <code>except</code> 블록으로 <b>점프</b>해요.
        덕분에 프로그램이 죽지 않고 상황에 대처할 수 있어요.</p>
        <ul>
          <li><code>try:</code> — 위험할 수 있는 코드</li>
          <li><code>except 예외종류 as e:</code> — 그 예외가 나면 실행 (as e로 예외 객체를 받음)</li>
          <li>예외 종류를 여러 개 나눠서 각각 다르게 처리할 수 있어요</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 무엇을 잡을지 콕 집어요</span>
        <code>except:</code> 처럼 <b>모든 예외를 다 잡는 건 위험</b>해요.
        진짜 버그까지 조용히 삼켜버리거든요. 예상되는 예외만 정확히 잡는 게 좋습니다.</div>
      `,
      code: `def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("0으로 나눌 수 없어요")
        return None

print(safe_div(10, 2))   # 5.0
print(safe_div(10, 0))   # 안내 메시지 후 None

try:
    n = int("숫자아님")
except ValueError as e:
    print("변환 실패:", e)   # 예외 객체 e에 메시지가 담겨 있어요`,
    },
    {
      title: "else / finally — 성공했을 때와 무조건 실행",
      html: `
        <p><code>try</code> 문에는 두 블록을 더 붙일 수 있어요.</p>
        <ul>
          <li><code>else:</code> — <b>예외가 없었을 때만</b> 실행 (try가 무사히 끝난 경우)</li>
          <li><code>finally:</code> — <b>예외가 나든 안 나든 무조건</b> 실행 (뒷정리에 딱!)</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: finally는 '탈출해도' 실행돼요</span>
        <code>finally</code>는 try 안에서 <code>return</code>을 하거나 예외가 위로 전파되더라도
        <b>빠져나가기 직전에 반드시</b> 실행돼요. 그래서 파일 닫기, 연결 종료처럼
        "무슨 일이 있어도 해야 하는 뒷정리"를 안전하게 맡길 수 있는 거예요.
        (13챕터의 <code>with</code> 문이 이 일을 자동으로 해줍니다!)</div>
      `,
      code: `def parse(text):
    try:
        value = int(text)
    except ValueError:
        print("숫자가 아니에요:", text)
        return None
    else:
        print("변환 성공!")     # 예외가 없을 때만
        return value
    finally:
        print("정리 완료")      # 항상 실행

print(parse("42"))
print("---")
print(parse("abc"))`,
    },
    {
      title: "raise 와 예외 계층",
      html: `
        <p><code>raise</code>로 <b>내가 직접 예외를 일으킬</b> 수도 있어요.
        입력값이 규칙에 안 맞을 때 일부러 예외를 던져 잘못을 알리는 거죠.</p>
        <p>내장 예외들은 <b>계층(상속) 구조</b>를 이뤄요. 모든 예외의 조상은
        <code>Exception</code>이고, <code>ValueError</code>·<code>TypeError</code>·<code>ZeroDivisionError</code>가
        그 자식들이에요.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 부모로 잡으면 자식도 잡혀요</span>
        <code>except Exception:</code>은 <code>ValueError</code>든 <code>ZeroDivisionError</code>든
        모두 잡아요. 예외를 잡을 때 파이썬이 <b>"이 예외가 저 클래스의 자식인가?"</b>를 확인하기 때문이에요.
        그래서 <b>구체적인 예외를 먼저, 넓은 예외를 나중</b>에 적어야 원하는 대로 걸러집니다.</div>
      `,
      code: `def set_age(age):
    if age < 0:
        raise ValueError("나이는 음수일 수 없어요")   # 직접 예외 발생!
    return age

try:
    set_age(-5)
except ValueError as e:
    print("에러:", e)

# 부모 클래스로 여러 예외를 한 번에 잡기
for job in [lambda: 1 / 0, lambda: int("x")]:
    try:
        job()
    except Exception as e:      # ZeroDivisionError, ValueError 모두 자식!
        print(type(e).__name__, "-", e)`,
    },
    {
      title: "사용자 정의 예외와 EAFP",
      html: `
        <p><code>Exception</code>을 상속받아 <b>나만의 예외 클래스</b>를 만들 수 있어요(10챕터의 상속!).
        의미가 분명한 예외 이름을 쓰면 코드가 훨씬 읽기 좋아집니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 파이썬은 EAFP를 좋아해요</span>
        <b>LBYL</b>(Look Before You Leap): 하기 전에 일일이 확인 —
        <code>if key in d and ...</code>처럼 조건을 미리 검사하는 방식.<br>
        <b>EAFP</b>(Easier to Ask Forgiveness than Permission): 일단 시도하고
        문제가 생기면 예외로 처리 — <code>try: d[key] except KeyError:</code>.<br><br>
        파이썬은 <b>EAFP를 더 파이썬답다</b>고 여겨요. 이유는 두 가지!
        ① 확인과 실행 사이에 값이 바뀔 틈(경쟁 상태)이 없어 <b>더 안전</b>하고,
        ② 정상 흐름에 조건문이 지저분하게 끼지 않아 <b>더 읽기 좋아요</b>.
        예외는 '드문 일'을 처리하는 도구지, 무서워서 피할 대상이 아니에요.</div>
      `,
      code: `class WithdrawError(Exception):    # 나만의 예외 (Exception 상속)
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise WithdrawError("잔액이 부족해요")
    return balance - amount

try:
    print(withdraw(1000, 3000))
except WithdrawError as e:
    print("출금 실패:", e)

# EAFP: 일단 꺼내보고, 없으면 예외로 처리
scores = {"파이": 90}
try:
    print(scores["김코"])
except KeyError:
    print("그런 이름 없어요 (EAFP!)")`,
    },
  ],
  typing: [
    {
      title: "try / except 기본형",
      description: "위험한 코드를 try에, 대처를 except에. 콜론과 들여쓰기에 주의하며 쳐 보세요.",
      code: `try:
    result = 10 / 0
except ZeroDivisionError:
    print("0으로 나눌 수 없어요")
print("프로그램은 계속됩니다")`,
    },
    {
      title: "raise 로 예외 던지기",
      description: "조건이 맞지 않을 때 직접 예외를 일으키는 패턴이에요. raise와 예외 이름을 익혀 보세요.",
      code: `def check(n):
    if n < 0:
        raise ValueError("음수는 안 돼요")
    return n

try:
    check(-1)
except ValueError as e:
    print("에러:", e)`,
    },
  ],
  quiz: [
    {
      q: "다음 코드의 출력 결과는?\n```\ntry:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"잡았다\")\nprint(\"끝\")\n```",
      options: ["`잡았다` 그리고 `끝`", "`끝`만", "`잡았다`만", "오류로 프로그램이 멈춘다"],
      answer: 0,
      explain: "10 / 0에서 예외가 나면 except로 점프해 '잡았다'가 출력되고, 프로그램이 죽지 않으니 그다음 '끝'도 정상 출력돼요.",
    },
    {
      q: "`finally` 블록의 특징으로 옳은 것은?",
      options: [
        "예외가 나든 안 나든 무조건 실행된다",
        "예외가 났을 때만 실행된다",
        "예외가 없을 때만 실행된다",
        "try가 성공했을 때만 실행된다",
      ],
      answer: 0,
      explain: "finally는 뒷정리 담당이에요. try 안에서 return을 하거나 예외가 전파되더라도 빠져나가기 직전에 반드시 실행됩니다. 반면 else는 예외가 없을 때만 실행돼요.",
    },
    {
      q: "예외가 발생했는데 아무도 `except`로 잡지 않으면?",
      options: [
        "호출 스택을 거슬러 올라가며 전파되다 끝까지 안 잡히면 프로그램이 종료된다",
        "예외가 자동으로 무시되고 다음 줄이 실행된다",
        "파이썬이 알아서 0을 반환한다",
        "무한 반복에 빠진다",
      ],
      answer: 0,
      explain: "예외 객체는 호출들을 거꾸로 거슬러 올라가며(unwinding) 잡아줄 곳을 찾아요. 끝까지 아무도 처리하지 않으면 그제서야 에러 메시지를 내고 프로그램이 멈춥니다.",
    },
    {
      q: "`raise ValueError(\"메시지\")` 의 역할은?",
      options: [
        "ValueError 예외를 직접 일으킨다",
        "ValueError를 잡아서 처리한다",
        "오류를 무시한다",
        "메시지를 그냥 출력한다",
      ],
      answer: 0,
      explain: "raise는 예외를 직접 던지는 문법이에요. 입력값이 규칙에 맞지 않을 때 일부러 예외를 일으켜 잘못을 알릴 수 있어요.",
    },
    {
      q: "`except Exception:` 이 여러 종류의 예외를 잡을 수 있는 이유는?",
      options: [
        "ValueError, ZeroDivisionError 등이 모두 Exception의 자식(상속)이기 때문",
        "Exception이 예외를 무조건 무시하기 때문",
        "except는 원래 종류를 안 가리기 때문",
        "Exception이 함수이기 때문",
      ],
      answer: 0,
      explain: "내장 예외들은 계층 구조를 이뤄요. 부모인 Exception으로 잡으면 그 자식 예외들도 함께 잡혀요. 그래서 구체적인 예외를 먼저, 넓은 예외를 나중에 적어야 합니다.",
    },
    {
      q: "파이썬이 더 선호하는 스타일인 EAFP의 뜻으로 옳은 것은?",
      options: [
        "일단 시도하고, 문제가 생기면 예외로 처리한다",
        "실행 전에 모든 조건을 일일이 검사한다",
        "예외는 절대 사용하지 않는다",
        "모든 예외를 except:로 한 번에 잡는다",
      ],
      answer: 0,
      explain: "EAFP는 'Easier to Ask Forgiveness than Permission'이에요. 미리 확인(LBYL)하는 대신 일단 시도하고 예외로 대처하죠. 경쟁 상태가 없어 더 안전하고 정상 흐름이 깔끔해서 파이썬답다고 여겨집니다.",
    },
  ],
});

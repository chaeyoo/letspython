window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch11",
  emoji: "🛡️",
  title: "예외 처리",
  subtitle: "프로그램은 왜 멈출까? — 예외가 콜 스택을 타고 올라오는 원리",
  sections: [
    {
      title: "오류의 두 종류 — 문법 오류 vs 예외",
      html: `
        <p>파이썬 오류는 크게 두 가지로 나뉘어요. 이 둘은 <b>발생하는 시점</b>이 완전히 달라요.</p>
        <ul>
          <li><b>문법 오류(SyntaxError)</b> — 코드의 문장 구조 자체가 틀린 경우.
          <b>실행되기도 전에</b> 파이썬이 코드를 훑어보다 잡아내요. (콜론 빠뜨리기, 괄호 안 닫기 등)</li>
          <li><b>예외(Exception)</b> — 문법은 멀쩡한데 <b>실행 도중</b> 문제가 터지는 경우.
          0으로 나누기, 없는 키 꺼내기, 숫자로 못 바꾸는 문자열 변환 등이에요.</li>
        </ul>
        <p>예외가 발생하면 파이썬은 <b>트레이스백(traceback)</b>을 출력하고 프로그램을 멈춰요.
        트레이스백은 "어디서 → 어디서 → 어디서 문제가 났는지"를 위에서 아래로 보여주는 오류 추적 기록이에요.
        가장 아래 줄에 <code>오류이름: 설명</code>이 나옵니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 예외는 '위로 던져지는' 객체</span>
        예외는 사실 <b>객체</b>예요. 문제가 생긴 지점에서 예외 객체가 하나 <b>만들어지고(raise)</b>,
        이 객체는 자신을 잡아줄 사람을 찾아 <b>함수 호출 스택을 거꾸로 타고 올라가요</b>.
        <code>a()</code>가 <code>b()</code>를 부르고 <code>b()</code>가 <code>c()</code>를 불렀는데
        c에서 예외가 나면, c → b → a 순서로 "여기 처리할 사람 있나요?"를 물으며 올라갑니다.
        <br><br>
        끝까지(맨 바깥까지) 아무도 잡지 않으면 파이썬이 대신 받아 트레이스백을 찍고 프로그램을 종료해요.
        트레이스백이 여러 줄로 나오는 이유가 바로 이 <b>올라온 경로</b>를 전부 보여주기 때문이에요.</div>
      `,
      code: `def c():
    return 10 / 0          # 여기서 예외 객체(ZeroDivisionError)가 만들어져요

def b():
    return c()             # 잡지 않으면 b도 그냥 위로 흘려보내요

def a():
    return b()             # a도 마찬가지 — 결국 맨 바깥까지 올라가요

print("시작 전은 실행됩니다")
a()                        # 여기서 예외가 터지며 트레이스백이 출력돼요
print("이 줄은 실행되지 않아요")`,
    },
    {
      title: "try / except — 예외를 잡아 프로그램 살리기",
      html: `
        <p>예외가 올라올 때 <b>중간에서 붙잡으면</b> 프로그램이 죽지 않아요.
        <code>try</code> 블록 안에서 위험한 코드를 실행하고,
        문제가 나면 <code>except</code> 블록으로 흐름이 넘어갑니다.</p>
        <ul>
          <li><code>try:</code> — "혹시 예외가 날 수도 있는" 코드를 넣는 곳</li>
          <li><code>except 타입:</code> — 그 타입의 예외가 나면 실행할 대응 코드</li>
          <li><code>except 타입 as e:</code> — 붙잡은 <b>예외 객체 자체</b>를 <code>e</code>로 받아 내용을 볼 수 있어요</li>
        </ul>
        <p>어떤 예외든 다 잡는 <code>except:</code>도 있지만, 이건 <b>진짜 예상한 오류만</b> 꼭 집어서 잡는 게 좋아요.
        <code>ValueError</code>, <code>ZeroDivisionError</code>, <code>KeyError</code>처럼
        타입을 지정하면 "어떤 문제를 대비하는지"가 코드에 드러나거든요.</p>
        <div class="callout"><span class="callout-title">💡 예외 타입은 '문제의 이름표'</span>
        같은 코드도 상황에 따라 다른 예외가 나요. <code>int("abc")</code>는 ValueError,
        <code>10 / 0</code>은 ZeroDivisionError, 없는 딕셔너리 키는 KeyError.
        타입을 정확히 잡으면 상황별로 다른 안내를 해 줄 수 있습니다.</div>
      `,
      code: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError as e:
        print("0으로는 나눌 수 없어요:", e)
        return None

print(safe_divide(10, 2))     # 5.0
print(safe_divide(10, 0))     # 예외를 잡아서 None 반환 — 프로그램은 계속!

scores = {"국어": 90, "수학": 85}
try:
    print(scores["영어"])      # 없는 키 → KeyError
except KeyError as e:
    print(f"{e} 과목 점수가 없어요")

for text in ["10", "20", "삼십"]:
    try:
        print(int(text) + 1)   # "삼십"에서 ValueError
    except ValueError:
        print(f"'{text}'은(는) 숫자가 아니에요")`,
    },
    {
      title: "else / finally 와 여러 개의 except",
      html: `
        <p><code>try</code>에는 친구들이 더 있어요.</p>
        <ul>
          <li><b>여러 except</b> — 예외 타입마다 다른 대응을 준비할 수 있어요. 위에서부터 <b>먼저 맞는 것</b>이 실행돼요.</li>
          <li><code>else</code> — <b>예외가 안 났을 때만</b> 실행. try에는 위험한 코드만 남기고, 성공 뒤 작업은 else로 분리하면 깔끔해요.</li>
          <li><code>finally</code> — <b>예외가 나든 안 나든 무조건</b> 실행. 마무리 정리를 맡깁니다.</li>
        </ul>
        <div class="callout deep"><span class="callout-title">🔬 원리: try/except/else/finally 실행 흐름</span>
        파이썬은 이 순서로 움직여요:
        <br>① <code>try</code>를 실행한다.
        <br>② 예외가 <b>나면</b> → 맞는 <code>except</code>를 실행하고, else는 건너뛴다.
        <br>③ 예외가 <b>안 나면</b> → <code>else</code>를 실행한다.
        <br>④ 그리고 어느 경우든 <b>마지막에 항상</b> <code>finally</code>를 실행한다.
        <br><br>
        finally가 "무조건"인 이유는 <b>자원 정리</b> 때문이에요. 파일을 열었거나 연결을 맺었다면,
        중간에 오류가 터져도 반드시 닫아야 자원이 새지 않아요. try에서 <code>return</code>으로 빠져나가도
        finally는 <b>나가기 직전에 기어이</b> 실행됩니다.</div>
      `,
      code: `def read_score(data, key):
    try:
        value = int(data[key])      # KeyError 또는 ValueError 가능
    except KeyError:
        print(f"'{key}' 키가 없어요")
        return None
    except ValueError:
        print(f"'{key}' 값이 숫자가 아니에요")
        return None
    else:
        print("정상적으로 읽었어요!")   # 예외가 없을 때만
        return value
    finally:
        print(f"[{key}] 조회 시도 종료")  # 무조건 실행

data = {"kor": "90", "eng": "A+"}
print(read_score(data, "kor"))   # 성공 → else 실행
print(read_score(data, "math"))  # KeyError
print(read_score(data, "eng"))   # ValueError`,
    },
    {
      title: "raise — 직접 예외 일으키기, 예외도 클래스다",
      html: `
        <p>예외는 파이썬만 던지는 게 아니에요. <code>raise</code>로 <b>내가 직접</b> 일으킬 수 있어요.
        "이건 잘못된 값이야!"라고 알리고 흐름을 즉시 멈추고 싶을 때 씁니다.</p>
        <ul>
          <li><code>raise ValueError("메시지")</code> — 예외 객체를 만들어 위로 던져요</li>
          <li>던진 예외는 위쪽의 <code>try/except</code>가 잡을 수 있어요</li>
        </ul>
        <p>여기서 10챕터가 이어져요. <b>예외도 사실 클래스</b>예요!
        <code>ValueError</code>, <code>KeyError</code> 같은 것들은 모두 <b>Exception 클래스를 상속</b>한 자식들이고,
        그 위에는 <code>BaseException</code>이라는 최상위 조상이 있어요. 하나의 상속 계층(가족 나무)인 셈이죠.</p>
        <div class="callout"><span class="callout-title">💡 커스텀 예외 = Exception 상속</span>
        내 프로그램만의 오류가 필요하면 <code>class 내오류(Exception):</code>처럼
        <b>Exception을 상속</b>해서 새 예외를 만들면 돼요. 상속 계층 덕분에
        <code>except Exception:</code>은 내가 만든 커스텀 예외까지 <b>한꺼번에</b> 잡아요.
        (부모 타입으로 자식 예외를 잡을 수 있다 — 상속의 힘!)</div>
      `,
      code: `class NotEnoughMoneyError(Exception):   # Exception을 상속한 커스텀 예외
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise NotEnoughMoneyError(f"잔액 부족: {balance}원 중 {amount}원 요청")
    return balance - amount

try:
    print(withdraw(1000, 300))    # 700
    print(withdraw(700, 5000))    # 여기서 커스텀 예외 발생!
except NotEnoughMoneyError as e:
    print("거래 실패 -", e)

# 상속 계층 확인: 부모 타입으로 자식 예외 잡기
print(issubclass(ValueError, Exception))            # True
print(issubclass(NotEnoughMoneyError, Exception))   # True

try:
    raise NotEnoughMoneyError("테스트")
except Exception as e:            # 부모 타입으로도 잡혀요!
    print("Exception으로 잡음:", type(e).__name__)`,
    },
  ],
  typing: [
    {
      title: "try / except 기본형",
      description: "위험한 코드는 try에, 대응은 except에. 콜론과 들여쓰기를 잊지 마세요!",
      code: `try:
    num = int("abc")
except ValueError as e:
    print("숫자로 바꿀 수 없어요:", e)`,
    },
    {
      title: "finally로 마무리하기",
      description: "예외가 나든 안 나든 finally는 무조건 실행돼요. 자원 정리의 핵심입니다.",
      code: `try:
    result = 10 / 2
    print(result)
finally:
    print("계산 끝 — 항상 실행")`,
    },
    {
      title: "커스텀 예외 만들고 던지기",
      description: "Exception을 상속하면 나만의 예외가 완성돼요. raise로 직접 던져 보세요.",
      code: `class TooBigError(Exception):
    pass

def check(n):
    if n > 100:
        raise TooBigError("너무 커요!")
    return n

try:
    check(200)
except TooBigError as e:
    print(e)`,
    },
  ],
  quiz: [
    {
      q: "다음 중 '실행 도중'에 발생하는 예외(Exception)에 해당하는 것은?",
      options: [
        "`10 / 0` 을 실행할 때의 `ZeroDivisionError`",
        "콜론을 빠뜨린 `if x > 3` 의 `SyntaxError`",
        "괄호를 안 닫은 `print(\"hi\"` 의 `SyntaxError`",
        "들여쓰기가 틀린 코드의 `IndentationError`",
      ],
      answer: 0,
      explain: "SyntaxError나 IndentationError는 코드가 실행되기도 전에 문법 검사 단계에서 잡혀요. 반면 ZeroDivisionError는 문법은 멀쩡한데 실행 도중 값이 문제라 터지는 예외입니다.",
    },
    {
      q: "예외가 발생했는데 아무도 잡지 않으면 어떻게 될까?",
      options: [
        "콜 스택을 타고 맨 바깥까지 올라가고, 파이썬이 트레이스백을 출력하며 프로그램을 멈춘다",
        "예외가 자동으로 무시되고 다음 줄이 실행된다",
        "예외 객체가 사라지고 아무 일도 일어나지 않는다",
        "프로그램이 처음부터 다시 실행된다",
      ],
      answer: 0,
      explain: "예외는 자신을 잡아줄 except를 찾아 함수 호출 스택을 거꾸로 올라가요. 끝까지 아무도 안 잡으면 파이썬이 받아 트레이스백(올라온 경로)을 찍고 종료합니다.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\ntry:\n    print(int(\"열\"))\nexcept ValueError:\n    print(\"에러\")\n```",
      options: ["`에러`", "`열`", "`0`", "트레이스백이 출력되며 멈춘다"],
      answer: 0,
      explain: "\"열\"은 숫자로 바꿀 수 없어 int() 호출에서 ValueError가 나요. try 안이므로 except가 잡아서 \"에러\"가 출력되고 프로그램은 계속됩니다.",
    },
    {
      q: "`except ValueError as e:` 에서 `e` 는 무엇일까?",
      options: [
        "붙잡힌 예외 객체 자체 (오류 메시지 등을 담고 있음)",
        "오류가 난 줄 번호",
        "except를 실행한 횟수",
        "항상 문자열 `\"error\"`",
      ],
      answer: 0,
      explain: "as e는 붙잡은 예외 객체를 e라는 이름으로 받는 문법이에요. print(e)로 메시지를 보거나 type(e)로 종류를 확인할 수 있습니다.",
    },
    {
      q: "`finally` 블록에 대한 설명으로 옳은 것은?",
      options: [
        "예외가 나든 안 나든, try에서 return으로 빠져나가도 무조건 실행된다",
        "예외가 발생했을 때만 실행된다",
        "예외가 발생하지 않았을 때만 실행된다",
        "except가 없으면 실행되지 않는다",
      ],
      answer: 0,
      explain: "finally는 '무조건 실행'이 핵심이에요. 파일 닫기 같은 자원 정리를 맡기기 때문에, 중간에 오류가 터지거나 return으로 나가도 마지막에 기어이 실행됩니다.",
    },
    {
      q: "내가 만든 커스텀 예외 `class MyError(Exception): pass` 를 `except Exception:` 으로 잡을 수 있는 이유는?",
      options: [
        "MyError가 Exception을 상속했고, 부모 타입으로 자식 예외를 잡을 수 있기 때문",
        "Exception이 모든 문자열을 잡기 때문",
        "커스텀 예외는 항상 Exception과 똑같기 때문",
        "raise가 자동으로 Exception으로 변환하기 때문",
      ],
      answer: 0,
      explain: "예외도 클래스이고 상속 계층을 이뤄요. MyError는 Exception의 자식이라, 부모 타입인 except Exception:이 자식 예외까지 함께 잡습니다. 10챕터 상속의 힘이죠!",
    },
  ],
});

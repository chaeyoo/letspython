window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch04",
  emoji: "🔤",
  title: "문자열",
  subtitle: "인덱싱, 슬라이싱, f-string — 그리고 문자열이 '불변'인 이유",
  sections: [
    {
      title: "문자열 만들기와 합치기",
      html: `
        <p>문자열(string)은 글자들의 나열이에요. 작은따옴표 <code>'</code>와 큰따옴표 <code>"</code> 모두 사용 가능하고,
        세 개짜리 따옴표 <code>"""</code>는 여러 줄 문자열을 만들어요.</p>
        <ul>
          <li><code>+</code> 로 이어붙이기: <code>"파이" + "썬"</code> → <code>"파이썬"</code></li>
          <li><code>*</code> 로 반복하기: <code>"야!" * 3</code> → <code>"야!야!야!"</code></li>
          <li><code>len()</code> 으로 길이 재기: <code>len("hello")</code> → <code>5</code></li>
        </ul>
      `,
      code: `s1 = '작은따옴표'
s2 = "큰따옴표"
s3 = """여러 줄
문자열도
가능해요"""
print(s3)

print("파이" + "썬")
print("=" * 30)        # 구분선 만들 때 유용!
print(len("hello 파이썬"))  # 공백도 한 글자로 세요`,
    },
    {
      title: "인덱싱 — 글자 하나 꺼내기",
      html: `
        <p>문자열의 각 글자에는 번호(인덱스)가 붙어 있어요. <b>0부터 시작</b>합니다!</p>
        <pre style="background:var(--code-bg);color:var(--code-text);padding:0.7rem 1rem;border-radius:8px;font-size:0.85rem;overflow-x:auto">문자열:  P  y  t  h  o  n
인덱스:  0  1  2  3  4  5
음수:   -6 -5 -4 -3 -2 -1</pre>
        <p>음수 인덱스는 <b>뒤에서부터</b> 세는 거예요. <code>s[-1]</code>은 항상 마지막 글자!</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 왜 0부터 셀까?</span>
        인덱스는 "몇 번째 글자"가 아니라 <b>"시작 지점에서 얼마나 떨어져 있나(offset)"</b>예요.
        첫 글자는 시작점에서 0칸 떨어져 있으니 0번이죠.
        이 관점으로 보면 슬라이싱 규칙도 자연스럽게 이해됩니다.</div>
      `,
      code: `s = "Python"
print(s[0])    # P — 첫 글자는 0번!
print(s[3])    # h
print(s[-1])   # n — 뒤에서 첫 번째
print(s[-2])   # o
# print(s[10])  # IndexError! 범위를 벗어나면 오류`,
    },
    {
      title: "슬라이싱 — 잘라내기",
      html: `
        <p><code>s[시작:끝]</code>으로 문자열 일부를 잘라내요.
        핵심 규칙: <b>시작은 포함, 끝은 미포함</b>!</p>
        <ul>
          <li><code>s[0:2]</code> → 0번부터 2번 <b>앞까지</b> (0, 1번 글자)</li>
          <li><code>s[:3]</code> → 처음부터 3번 앞까지 (시작 생략 = 처음부터)</li>
          <li><code>s[3:]</code> → 3번부터 끝까지 (끝 생략 = 끝까지)</li>
          <li><code>s[::-1]</code> → 문자열 뒤집기! (세 번째 칸은 '간격')</li>
        </ul>
        <div class="callout"><span class="callout-title">💡 끝이 미포함이라 좋은 점</span>
        <code>s[:3] + s[3:] == s</code> — 자른 두 조각을 붙이면 원본이 돼요.
        그리고 <code>s[2:5]</code>의 길이는 5 - 2 = 3, 계산이 쉬워집니다.</div>
      `,
      code: `s = "Hello, Python!"
print(s[0:5])    # Hello (0~4번)
print(s[7:])     # Python! (7번부터 끝까지)
print(s[:5])     # Hello (처음부터 4번까지)
print(s[::-1])   # 뒤집기!
print(s[::2])    # 두 칸씩 건너뛰며`,
    },
    {
      title: "문자열은 불변(immutable)!",
      html: `
        <p>문자열은 한 번 만들면 <b>절대 바뀌지 않아요</b>. <code>s[0] = "J"</code>처럼 글자를 바꾸려 하면 오류가 납니다.</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 왜 불변으로 설계했을까?</span>
        <b>①</b> 불변이면 여러 곳에서 같은 문자열 객체를 안심하고 공유할 수 있어요(누가 몰래 못 바꾸니까).
        <b>②</b> 딕셔너리의 키로 쓰려면 값이 변하지 않아야 해요(해시값이 고정되어야 하므로 — 6챕터에서 배워요!).
        <b>③</b> "바꾸는" 것처럼 보이는 메서드(<code>upper()</code> 등)는 사실 <b>새 문자열을 만들어 반환</b>하는 거예요.
        원본은 그대로!</div>
      `,
      code: `s = "python"
# s[0] = "P"  # TypeError! 문자열은 수정 불가

upper_s = s.upper()   # 새 문자열을 만들어 반환
print(upper_s)        # PYTHON
print(s)              # python — 원본은 그대로!

# '바꾸고' 싶으면 새 문자열을 다시 할당해요
s = "P" + s[1:]
print(s)              # Python`,
    },
    {
      title: "f-string과 유용한 메서드",
      html: `
        <p><b>f-string</b>은 문자열 안에 변수를 끼워 넣는 최신 문법이에요.
        따옴표 앞에 <code>f</code>를 붙이고 <code>{변수}</code>를 쓰면 끝!</p>
        <p>자주 쓰는 문자열 메서드:</p>
        <ul>
          <li><code>s.upper()</code> / <code>s.lower()</code> — 대문자/소문자로</li>
          <li><code>s.strip()</code> — 양끝 공백 제거</li>
          <li><code>s.replace("a", "b")</code> — a를 b로 바꾼 새 문자열</li>
          <li><code>s.split(",")</code> — 쉼표 기준으로 잘라 리스트로</li>
          <li><code>s.count("a")</code> — a가 몇 번 나오는지</li>
          <li><code>"x" in s</code> — 포함 여부 (True/False)</li>
        </ul>
      `,
      code: `name = "파이"
age = 25
print(f"안녕하세요, {name}썬입니다. 나이는 {age}살!")
print(f"내년이면 {age + 1}살")     # 중괄호 안에서 계산도 가능
print(f"원주율: {3.14159:.2f}")   # 소수점 2자리로 표시

s = "  Hello, Python, World  "
print(s.strip())
print(s.replace("o", "0"))
print(s.split(","))
print("Python" in s)`,
    },
  ],
  typing: [
    {
      title: "인덱싱과 슬라이싱",
      description: "대괄호와 콜론 위치가 핵심이에요. [시작:끝]에서 끝은 미포함이라는 걸 되새기며 치세요.",
      code: `word = "Programming"
print(word[0])
print(word[-1])
print(word[0:7])
print(word[::-1])
print(len(word))`,
    },
    {
      title: "f-string으로 자기소개",
      description: "f-string은 실무에서 가장 많이 쓰는 문자열 문법이에요. f와 중괄호를 빠뜨리지 마세요!",
      code: `name = "김파이"
year = 2001
age = 2026 - year
print(f"제 이름은 {name}입니다.")
print(f"{year}년생, 올해 {age}살이에요.")`,
    },
  ],
  quiz: [
    {
      q: "`s = \"Python\"` 일 때 `s[1]` 의 값은?",
      options: ["`y`", "`P`", "`t`", "`n`"],
      answer: 0,
      explain: "인덱스는 0부터 시작해요. s[0]='P', s[1]='y'. 인덱스는 '순서'가 아니라 '시작점에서 떨어진 거리'입니다.",
    },
    {
      q: "`\"Hello\"[1:4]` 의 결과는?",
      options: ["`ell`", "`ello`", "`Hel`", "`el`"],
      answer: 0,
      explain: "슬라이싱은 시작 포함, 끝 미포함! 1, 2, 3번 글자인 e, l, l이 나와요. 길이는 4-1=3.",
    },
    {
      q: "문자열이 불변(immutable)이라는 것의 의미는?",
      options: [
        "한 번 만든 문자열 객체의 내용은 바꿀 수 없고, 메서드는 새 문자열을 반환한다",
        "문자열 변수에 다른 값을 할당할 수 없다",
        "문자열은 복사할 수 없다",
        "문자열은 비교할 수 없다",
      ],
      answer: 0,
      explain: "s[0] = \"J\" 같은 수정은 불가능하고, upper() 같은 메서드도 원본은 그대로 두고 새 문자열을 만들어 반환해요. 변수에 새 문자열을 재할당하는 건 가능합니다(이름표를 옮기는 것).",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\ns = \"python\"\ns.upper()\nprint(s)\n```",
      options: ["`python`", "`PYTHON`", "`Python`", "오류가 발생한다"],
      answer: 0,
      explain: "upper()는 원본을 바꾸지 않고 새 문자열을 반환해요. 반환값을 s = s.upper()처럼 다시 할당하지 않았으니 s는 그대로 python입니다.",
    },
    {
      q: "`f\"{10 + 5}점\"` 의 결과는?",
      options: ["`15점`", "`10 + 5점`", "`{10 + 5}점`", "오류가 발생한다"],
      answer: 0,
      explain: "f-string의 중괄호 안에서는 계산식도 실행돼요. 10 + 5가 계산되어 15점이 됩니다.",
    },
    {
      q: "문자열을 뒤집는 슬라이싱은?",
      options: ["`s[::-1]`", "`s[-1]`", "`s.reverse()`", "`s[1:-1]`"],
      answer: 0,
      explain: "s[::-1]은 '간격 -1로 전체를 훑기' = 뒤집기예요. reverse()는 리스트의 메서드라 문자열에는 없습니다.",
    },
  ],
});

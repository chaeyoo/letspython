window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch05",
  emoji: "📋",
  title: "리스트와 튜플",
  subtitle: "여러 값을 한 줄로 세우기 — 가변 vs 불변, 그리고 복사의 함정",
  sections: [
    {
      title: "리스트 — 순서 있는 값들의 모음",
      html: `
        <p>리스트(list)는 여러 값을 순서대로 담는 자료구조예요. 대괄호 <code>[ ]</code>로 만듭니다.</p>
        <ul>
          <li>인덱싱/슬라이싱은 문자열과 똑같이 동작해요: <code>fruits[0]</code>, <code>fruits[1:3]</code></li>
          <li>서로 다른 자료형을 섞어 담을 수도 있어요 (권장하진 않지만!)</li>
          <li><code>len()</code>으로 개수를 세요</li>
        </ul>
      `,
      code: `fruits = ["사과", "바나나", "딸기"]
print(fruits[0])      # 사과
print(fruits[-1])     # 딸기
print(fruits[0:2])    # ['사과', '바나나']
print(len(fruits))    # 3

mixed = ["문자열", 123, 3.14, True]  # 섞어 담기도 가능
print(mixed)`,
    },
    {
      title: "리스트는 가변(mutable) — 자유롭게 수정!",
      html: `
        <p>문자열과 달리 리스트는 <b>만든 후에도 마음껏 수정</b>할 수 있어요.</p>
        <ul>
          <li><code>lst[0] = 값</code> — 교체</li>
          <li><code>lst.append(값)</code> — 맨 뒤에 추가</li>
          <li><code>lst.insert(1, 값)</code> — 원하는 위치에 끼워넣기</li>
          <li><code>lst.remove(값)</code> — 값으로 찾아 삭제 / <code>lst.pop()</code> — 마지막 요소 꺼내며 삭제</li>
          <li><code>lst.sort()</code> — 정렬 (원본을 직접 바꿈!)</li>
          <li><code>값 in lst</code> — 포함 여부 확인</li>
        </ul>
      `,
      code: `todo = ["운동", "공부"]
todo.append("청소")        # 뒤에 추가
todo.insert(0, "기상")     # 맨 앞에 끼워넣기
print(todo)

todo[1] = "산책"           # 교체 — 리스트는 수정 가능!
print(todo)

todo.remove("청소")        # 값으로 삭제
done = todo.pop()          # 마지막 요소를 꺼내면서 삭제
print(todo, "/ 방금 한 일:", done)

nums = [3, 1, 4, 1, 5, 9, 2, 6]
nums.sort()
print(nums)
print(9 in nums)           # True`,
    },
    {
      title: "복사의 함정 — 같은 리스트에 붙은 두 개의 이름표",
      html: `
        <p>2챕터에서 배운 "변수는 이름표"가 여기서 진짜 중요해져요.
        <code>b = a</code>는 리스트를 복사하는 게 아니라 <b>같은 리스트에 이름표를 하나 더</b> 붙이는 거예요!</p>
        <div class="callout deep"><span class="callout-title">🔬 원리: 참조 공유</span>
        <code>b = a</code> 후 <code>b.append(4)</code>를 하면 <code>a</code>도 바뀌어 보여요.
        사실 "a도 바뀐" 게 아니라, a와 b가 <b>애초에 같은 객체</b>였던 거죠.
        진짜 복사본이 필요하면 <code>a.copy()</code> 또는 <code>a[:]</code>를 쓰세요.
        int나 str에서 이 문제가 없었던 이유는? <b>불변</b>이라 애초에 바꿀 방법이 없기 때문이에요.
        가변 객체(리스트)에서만 이 함정이 드러납니다.</div>
      `,
      code: `a = [1, 2, 3]
b = a            # 복사가 아니라 같은 객체에 이름표 추가!
b.append(4)
print(a)         # [1, 2, 3, 4] — a도 바뀌었다?!
print(a is b)    # True — 사실 둘은 같은 객체

c = a.copy()     # 진짜 복사본 만들기
c.append(99)
print(a)         # [1, 2, 3, 4] — 이번엔 안전!
print(c)         # [1, 2, 3, 4, 99]`,
    },
    {
      title: "튜플 — 수정 불가능한 리스트",
      html: `
        <p>튜플(tuple)은 리스트와 거의 같지만 <b>한 번 만들면 수정 불가</b>예요. 소괄호 <code>( )</code>로 만듭니다.</p>
        <ul>
          <li>좌표, 날짜처럼 <b>바뀌면 안 되는 값의 묶음</b>에 사용해요</li>
          <li>불변이라 딕셔너리의 키로 쓸 수 있어요 (리스트는 불가!)</li>
          <li>요소가 1개인 튜플은 쉼표 필수: <code>(1,)</code> — <code>(1)</code>은 그냥 숫자 1!</li>
        </ul>
        <p>튜플의 <b>언패킹(unpacking)</b>은 파이썬다운 문법의 대표주자예요.</p>
      `,
      code: `point = (3, 5)
print(point[0])
# point[0] = 10  # TypeError! 튜플은 수정 불가

# 언패킹: 튜플의 값을 한 번에 여러 변수로!
x, y = point
print(f"x={x}, y={y}")

# 변수 교환도 한 줄로 (내부적으로 튜플이 사용돼요)
a, b = 10, 20
a, b = b, a
print(a, b)   # 20 10`,
    },
  ],
  typing: [
    {
      title: "리스트 수정하기",
      description: "리스트를 만들고 추가·교체·정렬해 보세요. 메서드 이름 뒤 괄호를 빠뜨리지 않게 주의!",
      code: `scores = [85, 92, 78]
scores.append(95)
scores[0] = 88
scores.sort()
print(scores)
print("최고 점수:", scores[-1])`,
    },
    {
      title: "참조와 복사",
      description: "이번 챕터의 핵심 원리! b = a와 c = a.copy()의 차이를 손으로 확인해 보세요.",
      code: `a = [1, 2, 3]
b = a
c = a.copy()
b.append(4)
print(a)
print(c)
print(a is b, a is c)`,
    },
  ],
  quiz: [
    {
      q: "다음 코드의 출력 결과는?\n```\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)\n```",
      options: ["`[1, 2, 3, 4]`", "`[1, 2, 3]`", "`[4, 1, 2, 3]`", "오류가 발생한다"],
      answer: 0,
      explain: "b = a는 복사가 아니라 같은 리스트 객체에 이름표를 하나 더 붙이는 거예요. b로 수정하면 a로 봐도 바뀌어 있습니다. 진짜 복사는 a.copy().",
    },
    {
      q: "리스트와 튜플의 가장 큰 차이는?",
      options: [
        "리스트는 수정 가능(가변), 튜플은 수정 불가(불변)",
        "리스트는 숫자만, 튜플은 문자열만 담을 수 있다",
        "리스트는 순서가 없고 튜플은 순서가 있다",
        "튜플이 리스트보다 많은 값을 담을 수 있다",
      ],
      answer: 0,
      explain: "리스트는 append, 인덱스 수정 등이 자유롭지만 튜플은 만든 후 수정할 수 없어요. 그래서 튜플은 바뀌면 안 되는 값(좌표 등)에 쓰고, 딕셔너리 키로도 쓸 수 있습니다.",
    },
    {
      q: "리스트 맨 뒤에 값을 추가하는 메서드는?",
      options: ["`append()`", "`add()`", "`push()`", "`insert_last()`"],
      answer: 0,
      explain: "리스트 추가는 append()예요. add()는 set의 메서드, push()는 자바스크립트 배열의 메서드입니다.",
    },
    {
      q: "요소가 하나인 튜플을 올바르게 만든 것은?",
      options: ["`t = (1,)`", "`t = (1)`", "`t = tuple[1]`", "`t = [1]`"],
      answer: 0,
      explain: "(1)은 그냥 괄호에 싸인 숫자 1이에요. 튜플로 만들려면 쉼표가 필요합니다: (1,). [1]은 리스트고요.",
    },
    {
      q: "다음 코드의 출력 결과는?\n```\nx, y = 1, 2\nx, y = y, x\nprint(x, y)\n```",
      options: ["`2 1`", "`1 2`", "`2 2`", "오류가 발생한다"],
      answer: 0,
      explain: "튜플 언패킹을 이용한 변수 교환이에요. 오른쪽 (y, x)가 먼저 (2, 1) 튜플로 만들어진 뒤 x, y에 풀려 들어갑니다.",
    },
    {
      q: "`nums = [3, 1, 2]` 에서 `nums.sort()` 실행 후 `nums` 는?",
      options: [
        "`[1, 2, 3]` — sort()는 원본 리스트를 직접 정렬한다",
        "`[3, 1, 2]` — sort()는 새 리스트를 반환할 뿐이다",
        "`[3, 2, 1]`",
        "오류가 발생한다",
      ],
      answer: 0,
      explain: "sort()는 원본을 직접 바꾸는(in-place) 메서드예요. 원본을 보존하며 정렬된 새 리스트를 원하면 sorted(nums)를 사용합니다.",
    },
  ],
});

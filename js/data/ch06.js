window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  id: "ch06",
  emoji: "🗂️",
  title: "딕셔너리와 집합",
  subtitle: "이름표로 값 찾기 — 해시 테이블이 만드는 마법 같은 속도",
  sections: [
    {
      title: "딕셔너리 — 키:값 쌍의 모음",
      html: `
        <p>딕셔너리(dict)는 <b>키(key)로 값(value)을 찾는</b> 자료구조예요.
        진짜 사전에서 단어(키)로 뜻(값)을 찾는 것과 같죠. 중괄호 <code>{ }</code>로 만듭니다.</p>
        <ul>
          <li>읽기: <code>person["name"]</code> — 없는 키면 <code>KeyError</code>!</li>
          <li>안전한 읽기: <code>person.get("name", 기본값)</code> — 없어도 오류 대신 기본값</li>
          <li>추가/수정: <code>person["job"] = "개발자"</code> — 없으면 추가, 있으면 수정</li>
          <li>삭제: <code>del person["age"]</code></li>
          <li><code>"name" in person</code> — <b>키</b>의 존재 여부 확인</li>
        </ul>
      `,
      code: `person = {"name": "김파이", "age": 25, "city": "서울"}
print(person["name"])
print(person.get("job", "무직"))   # 없는 키 → 기본값 반환 (오류 없음!)

person["job"] = "개발자"   # 새 키 추가
person["age"] = 26         # 기존 키 수정
del person["city"]
print(person)
print("name" in person)    # 키 존재 확인 → True`,
    },
    {
      title: "딕셔너리 순회하기",
      html: `
        <p>딕셔너리의 내용을 하나씩 살펴보는 3가지 방법:</p>
        <ul>
          <li><code>d.keys()</code> — 키들만</li>
          <li><code>d.values()</code> — 값들만</li>
          <li><code>d.items()</code> — (키, 값) 쌍들 — <b>가장 많이 써요!</b></li>
        </ul>
      `,
      code: `scores = {"국어": 90, "수학": 85, "영어": 95}

for subject in scores.keys():
    print(subject)

for subject, score in scores.items():   # 튜플 언패킹 활용!
    print(f"{subject}: {score}점")

print("평균:", sum(scores.values()) / len(scores))`,
    },
    {
      title: "해시 테이블 — 딕셔너리가 빠른 이유",
      html: `
        <div class="callout deep"><span class="callout-title">🔬 원리: 해시 테이블(hash table)</span>
        리스트에서 값을 찾으려면 앞에서부터 하나씩 확인해야 해요(데이터가 100만 개면 최대 100만 번 비교).
        딕셔너리는 다릅니다. 키를 <b>해시 함수</b>에 넣으면 숫자(해시값)가 나오고,
        그 숫자로 <b>저장 위치를 바로 계산</b>해요. 데이터가 100만 개여도 <b>단 한 번에</b> 찾아갑니다.
        <br><br>
        이게 바로 <b>딕셔너리의 키가 불변이어야 하는 이유</b>예요.
        키가 바뀌면 해시값도 바뀌어 저장 위치를 못 찾게 되니까요.
        그래서 문자열·숫자·튜플은 키가 될 수 있지만, <b>리스트는 키가 될 수 없습니다</b>.</div>
      `,
      code: `# 해시값 직접 구경하기
print(hash("name"))      # 문자열의 해시값 (실행마다 다를 수 있어요)
print(hash((1, 2)))      # 튜플도 가능

d = {}
d["문자열"] = "키 OK"
d[(1, 2)] = "튜플도 키 OK"
# d[[1, 2]] = "리스트는?"  # TypeError: unhashable type: 'list'
print(d)`,
    },
    {
      title: "집합(set) — 중복 없는 모음",
      html: `
        <p>집합(set)은 <b>중복을 허용하지 않고, 순서도 없는</b> 자료구조예요.
        수학 시간의 그 '집합' 맞습니다!</p>
        <ul>
          <li>만들기: <code>{1, 2, 3}</code> 또는 <code>set(리스트)</code> — 빈 집합은 <code>set()</code> (<code>{}</code>는 빈 딕셔너리!)</li>
          <li><b>중복 제거</b>가 가장 흔한 용도: <code>set([1, 1, 2, 3])</code> → <code>{1, 2, 3}</code></li>
          <li>교집합 <code>&amp;</code>, 합집합 <code>|</code>, 차집합 <code>-</code></li>
          <li>집합도 해시 테이블 기반이라 <code>in</code> 검사가 리스트보다 훨씬 빨라요</li>
        </ul>
      `,
      code: `visitors = ["철수", "영희", "철수", "민수", "영희"]
unique = set(visitors)
print(unique)                 # 중복이 사라져요 (순서는 보장 안 됨)
print("방문자 수:", len(unique))

a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print(a & b)   # 교집합 {3, 4}
print(a | b)   # 합집합 {1, 2, 3, 4, 5, 6}
print(a - b)   # 차집합 {1, 2}`,
    },
  ],
  typing: [
    {
      title: "나만의 프로필 딕셔너리",
      description: "중괄호, 콜론, 쉼표 — 딕셔너리 문법의 3요소를 정확히 타이핑해 보세요.",
      code: `profile = {"name": "김파이", "level": 3}
profile["hobby"] = "코딩"
profile["level"] = 4
print(profile.get("name"))
print(profile.get("email", "미등록"))`,
    },
    {
      title: "items()로 순회하기",
      description: "딕셔너리 순회의 정석 패턴이에요. for 줄 끝의 콜론과 들여쓰기에 주의!",
      code: `menu = {"아메리카노": 4500, "라떼": 5000}
for name, price in menu.items():
    print(f"{name}: {price}원")
print("총합:", sum(menu.values()))`,
    },
  ],
  quiz: [
    {
      q: "딕셔너리에서 없는 키를 `d[\"키\"]` 로 읽으면?",
      options: [
        "KeyError가 발생한다",
        "None이 반환된다",
        "빈 문자열이 반환된다",
        "자동으로 키가 만들어진다",
      ],
      answer: 0,
      explain: "대괄호로 없는 키를 읽으면 KeyError! 오류 없이 안전하게 읽으려면 d.get(\"키\", 기본값)을 사용해요.",
    },
    {
      q: "딕셔너리의 키로 쓸 수 없는 것은?",
      options: ["리스트 `[1, 2]`", "문자열 `\"name\"`", "정수 `10`", "튜플 `(1, 2)`"],
      answer: 0,
      explain: "키는 해시 가능(불변)해야 해요. 리스트는 가변이라 해시값이 고정될 수 없어서 키가 될 수 없습니다. unhashable type 오류!",
    },
    {
      q: "딕셔너리가 리스트보다 검색이 빠른 이유는?",
      options: [
        "키의 해시값으로 저장 위치를 바로 계산해 한 번에 찾아가기 때문",
        "딕셔너리는 데이터를 항상 정렬해 두기 때문",
        "딕셔너리는 데이터를 적게 저장하기 때문",
        "리스트는 검색 기능이 아예 없기 때문",
      ],
      answer: 0,
      explain: "해시 테이블의 원리! 리스트는 앞에서부터 하나씩 비교하지만, 딕셔너리는 hash(키)로 위치를 즉시 계산해요. 데이터가 아무리 많아도 거의 일정한 속도입니다.",
    },
    {
      q: "`set([1, 2, 2, 3, 3, 3])` 의 결과에 들어 있는 요소 개수는?",
      options: ["`3`개", "`6`개", "`1`개", "오류가 발생한다"],
      answer: 0,
      explain: "집합은 중복을 허용하지 않아요. {1, 2, 3}이 되어 3개입니다. 리스트의 중복 제거에 가장 많이 쓰이는 패턴!",
    },
    {
      q: "빈 집합(set)을 만드는 올바른 방법은?",
      options: ["`set()`", "`{}`", "`[]`", "`()`"],
      answer: 0,
      explain: "{}는 빈 딕셔너리예요! 빈 집합은 반드시 set()으로 만들어야 합니다. []는 빈 리스트, ()는 빈 튜플이고요.",
    },
    {
      q: "딕셔너리에서 (키, 값) 쌍을 함께 순회하는 메서드는?",
      options: ["`items()`", "`keys()`", "`values()`", "`pairs()`"],
      answer: 0,
      explain: "for k, v in d.items(): 가 정석 패턴이에요. keys()는 키만, values()는 값만 순회합니다. pairs()는 존재하지 않아요.",
    },
  ],
});

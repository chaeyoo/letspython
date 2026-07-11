# 🐍 Let's Python — 원리부터 배우는 파이썬

브라우저에서 바로 실행하며 배우는 인터랙티브 파이썬 학습 사이트입니다.
설치나 빌드 과정 없이 정적 파일만으로 동작하며, 파이썬 코드는 [Pyodide](https://pyodide.org)(WebAssembly)로 브라우저 안에서 실행됩니다.

## ✨ 학습 방식

각 챕터는 3단계로 구성됩니다.

| 단계 | 내용 |
|---|---|
| 📖 개념 & 원리 | 문법 설명 + **동작 원리**(인터프리터, 객체 참조, 해시 테이블, LEGB 스코프 등) + 바로 실행 가능한 예제 |
| ⌨️ 타이핑 연습 | 코드를 한 글자씩 따라 치며 손에 익히기 — 실시간 정확도 피드백, 완성한 코드는 직접 실행 가능 |
| 📝 퀴즈 | 챕터별 확인 문제 (80점 이상이면 챕터 완료, 진도는 브라우저에 저장) |

이 외에 자유롭게 코드를 실험할 수 있는 **🧪 플레이그라운드**가 있습니다.

## 📚 커리큘럼 (15챕터)

1. 🐍 파이썬 시작하기 — 인터프리터의 원리, print, 주석, 들여쓰기
2. 📦 변수와 자료형 — 변수는 이름표! 동적 타이핑과 객체 참조
3. ➗ 연산자 — 나눗셈 3형제, 부동소수점의 비밀, 단락 평가
4. 🔤 문자열 — 인덱싱/슬라이싱, f-string, 불변성의 이유
5. 📋 리스트와 튜플 — 가변 vs 불변, 복사의 함정
6. 🗂️ 딕셔너리와 집합 — 해시 테이블이 만드는 속도
7. 🔀 조건문 — if/elif/else, truthy와 falsy
8. 🔁 반복문 — for/while, 이터러블의 원리, 컴프리헨션
9. 🧩 함수 — 매개변수, LEGB 스코프, 일급 객체와 람다
10. 🏗️ 클래스와 객체지향 — self의 정체, 상속, 매직 메서드
11. 🚨 예외 처리 — try/except/finally, raise, 커스텀 예외
12. 📦 모듈과 패키지 — import, 표준 라이브러리, __name__
13. 📁 파일 입출력 — open, with 문, 읽기/쓰기
14. 🔧 컴프리헨션과 제너레이터 — 컴프리헨션, 이터레이터, yield
15. 🎁 데코레이터와 클로저 — 일급 함수, 클로저, 데코레이터

## 🚀 로컬에서 실행

정적 사이트라 아무 웹 서버로나 열면 됩니다.

```bash
# 방법 1: 파이썬 내장 서버
python3 -m http.server 8000

# 방법 2: Node
npx serve .
```

브라우저에서 `http://localhost:8000` 접속.

## ▲ Vercel 배포

빌드 설정이 전혀 필요 없습니다.

1. 이 저장소를 GitHub에 푸시
2. [vercel.com](https://vercel.com) → **Add New Project** → 이 저장소 선택
3. Framework Preset: **Other**, 빌드 명령/출력 디렉터리는 비워둔 채 **Deploy**

또는 CLI로:

```bash
npm i -g vercel
vercel --prod
```

## 🗂 프로젝트 구조

```
├── index.html          # 진입점 (SPA, 해시 라우팅)
├── vercel.json         # Vercel 설정
├── css/style.css       # 스타일
└── js/
    ├── app.js          # 라우터 + 페이지 렌더링
    ├── runner.js       # Pyodide 실행기 (지연 로딩)
    ├── typing.js       # 타이핑 연습 위젯
    ├── quiz.js         # 퀴즈 위젯
    ├── store.js        # 진도 저장 (localStorage)
    └── data/ch01~15.js # 챕터별 학습 콘텐츠
```

## 콘텐츠 추가하는 법

`js/data/chXX.js` 파일 하나가 챕터 하나입니다. 다음 형태의 객체를 `window.LESSONS`에 push하고 `index.html`에 스크립트 태그를 추가하면 끝:

```js
window.LESSONS.push({
  id: "ch11",
  emoji: "✨",
  title: "챕터 제목",
  subtitle: "부제",
  sections: [{ title: "...", html: "...", code: "실행 가능한 예제(선택)" }],
  typing: [{ title: "...", description: "...", code: "따라 칠 코드" }],
  quiz: [{ q: "질문(```코드``` 지원)", options: ["보기1", "..."], answer: 0, explain: "해설" }],
});
```

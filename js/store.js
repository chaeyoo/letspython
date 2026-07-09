/**
 * 학습 진도 저장소 — localStorage 기반.
 * 구조: { [lessonId]: { typing: { [idx]: true }, quizBest: number, done: bool } }
 */
(function () {
  const KEY = "letspython.progress.v1";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function lesson(id) {
    const data = load();
    return data[id] || { typing: {}, quizBest: 0, done: false };
  }

  function update(id, patch) {
    const data = load();
    const cur = data[id] || { typing: {}, quizBest: 0, done: false };
    data[id] = Object.assign(cur, patch);
    // 완료 판정: 모든 타이핑 완료 + 퀴즈 80점 이상
    const def = window.LESSONS.find((l) => l.id === id);
    if (def) {
      const typingDone = def.typing.every((_, i) => data[id].typing[i]);
      data[id].done = typingDone && data[id].quizBest >= 80;
    }
    save(data);
    return data[id];
  }

  function markTyping(id, idx) {
    const cur = lesson(id);
    cur.typing[idx] = true;
    return update(id, { typing: cur.typing });
  }

  function recordQuiz(id, score) {
    const cur = lesson(id);
    return update(id, { quizBest: Math.max(cur.quizBest, score) });
  }

  function completedCount() {
    const data = load();
    return window.LESSONS.filter((l) => data[l.id] && data[l.id].done).length;
  }

  window.Store = { lesson, markTyping, recordQuiz, completedCount };
})();

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// Questions are generated from the chapter's lessons, so every lesson adds a question.
export function buildQuiz(lessons, cls, chapter, medium) {
  const pool = lessons.filter((l) => l.cls === cls);
  return pool.filter((l) => l.chapter === chapter).slice(0, 10).map((l) => {
    const wrong = shuffle(pool.filter((x) => x.note !== l.note)).slice(0, 3).map((x) => x.note);
    const options = shuffle([l.note, ...wrong]);
    return { id: l.id, options, answer: options.indexOf(l.note),
      q: medium === 'Marathi' ? `"${l.title}" बद्दल योग्य विधान कोणते?` : `Which statement is correct about "${l.title}"?` };
  });
}
export const scoreQuiz = (qs, answers) => qs.filter((q, i) => answers[i] === q.answer).length;
export function feedback(p) {
  if (p >= 80) return { text: 'Excellent work! You know this chapter very well.', color: 'success' };
  if (p >= 50) return { text: 'Good effort! Revise the notes once more and try again.', color: 'primary' };
  return { text: 'Keep practising. Read the lessons again and retake the quiz.', color: 'warning' };
}

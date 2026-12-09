export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

// All student numbers are calculated from real LocalStorage data.
export function studentStats(student, lessons, progress, results) {
  const mine = lessons.filter((l) => l.cls === student.cls);
  const ids = new Set(mine.map((l) => l.id));
  const done = (progress[student.id] || []).filter((id) => ids.has(id)).length;
  const rs = results.filter((r) => r.studentId === student.id);
  return { total: mine.length, done, pending: mine.length - done, pct: pct(done, mine.length), quizzes: rs.length,
    quizAvg: rs.length ? Math.round(rs.reduce((s, r) => s + r.pct, 0) / rs.length) : 0 };
}
const dayKey = (d) => d.toLocaleDateString('en-CA');
export function weekly(acts, n = 7) {
  const days = [...Array(n)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return d; });
  return { labels: days.map((d) => d.toLocaleDateString('en-IN', { weekday: 'short' })), data: days.map((d) => acts.filter((a) => dayKey(new Date(a.date)) === dayKey(d)).length) };
}
export function monthly(acts, n = 6) {
  const ms = [...Array(n)].map((_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (n - 1 - i)); return d; });
  const k = (d) => `${d.getFullYear()}-${d.getMonth()}`;
  return { labels: ms.map((d) => d.toLocaleDateString('en-IN', { month: 'short' })), data: ms.map((m) => acts.filter((a) => k(new Date(a.date)) === k(m)).length) };
}

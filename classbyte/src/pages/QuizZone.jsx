import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { buildQuiz, scoreQuiz, feedback } from '../utils/quizCalculator';
import PageHeader from '../components/common/PageHeader';
import FilterDropdown from '../components/common/FilterDropdown';
import EmptyState from '../components/common/EmptyState';
import QuizQuestion from '../components/cards/QuizQuestion';
import ConfirmationModal from '../components/modals/ConfirmationModal';

export default function QuizZone() {
  const { student } = useAuth(); const { classes, lessons, results, addResult, toast } = useApp();
  const [stage, setStage] = useState('setup'); const [cfg, setCfg] = useState({ cls: student.cls, chapter: '', medium: student.medium });
  const [qs, setQs] = useState([]); const [ans, setAns] = useState({}); const [idx, setIdx] = useState(0); const [left, setLeft] = useState(0);
  const [confirm, setConfirm] = useState(false); const [res, setRes] = useState(null);
  const info = classes.find((c) => c.no === +cfg.cls) || classes[0];
  const chapter = info.chapters.includes(cfg.chapter) ? cfg.chapter : info.chapters[0];

  const start = () => {
    const q = buildQuiz(lessons, info.no, chapter, cfg.medium);
    if (q.length < 2) return toast('This chapter needs at least 2 lessons to make a quiz.', 'danger');
    setQs(q); setAns({}); setIdx(0); setLeft(q.length * 45); setRes(null); setStage('run');
  };
  const finish = () => {
    const score = scoreQuiz(qs, ans);
    const r = { id: `r${Date.now()}`, studentId: student.id, cls: info.no, chapter, medium: cfg.medium, score, total: qs.length, pct: Math.round((score / qs.length) * 100), date: new Date().toISOString(), source: 'live' };
    addResult(r); setRes(r); setConfirm(false); setStage('result');
  };
  useEffect(() => { if (stage !== 'run') return; const t = setInterval(() => setLeft((s) => s - 1), 1000); return () => clearInterval(t); }, [stage]);
  useEffect(() => { if (stage === 'run' && left <= 0) { toast('Time is up! Quiz submitted.', 'warning'); finish(); } }, [left, stage]);
  const history = results.filter((r) => r.studentId === student.id).sort((a, b) => new Date(b.date) - new Date(a.date));
  const mm = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  if (stage === 'run') return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3"><h3 className="fw-bold mb-0">{chapter}</h3><span className={`badge fs-6 ${left < 30 ? 'text-bg-danger' : 'text-bg-primary'}`}><i className="bi bi-stopwatch me-1" />{mm(Math.max(left, 0))}</span></div>
      <div className="card border-0 shadow-sm rounded-4"><div className="card-body">
        <QuizQuestion q={qs[idx]} index={idx} selected={ans[idx]} onSelect={(i) => setAns({ ...ans, [idx]: i })} />
        <div className="d-flex flex-wrap gap-1 my-3">{qs.map((_, i) => <button key={i} className={`btn btn-sm ${i === idx ? 'btn-primary' : ans[i] !== undefined ? 'btn-success' : 'btn-outline-secondary'}`} onClick={() => setIdx(i)}>{i + 1}</button>)}</div>
        <div className="d-flex justify-content-between"><button className="btn btn-outline-secondary" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Previous</button>
          {idx < qs.length - 1 ? <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>Next</button> : <button className="btn btn-success" onClick={() => setConfirm(true)}>Submit quiz</button>}</div>
      </div></div>
      <ConfirmationModal show={confirm} title="Submit quiz?" confirmText="Submit" message={`You answered ${Object.keys(ans).length} of ${qs.length} questions. Submit now?`} onConfirm={finish} onCancel={() => setConfirm(false)} />
    </>
  );
  if (stage === 'result') { const f = feedback(res.pct); return (
    <>
      <div className={`card border-0 shadow-sm rounded-4 text-center mb-3 bg-${f.color}-subtle`}><div className="card-body py-4"><i className="bi bi-trophy-fill display-3 text-warning" /><h2 className="fw-bold">{res.score} / {res.total} ({res.pct}%)</h2><p className="mb-3">{f.text}</p>
        <button className="btn btn-primary me-2" onClick={start}><i className="bi bi-arrow-repeat me-1" />Retake quiz</button><button className="btn btn-outline-primary" onClick={() => setStage('setup')}>Choose another</button></div></div>
      <div className="card border-0 shadow-sm rounded-4"><div className="card-body"><h5 className="fw-bold">Review answers</h5>
        {qs.map((q, i) => { const ok = ans[i] === q.answer; return <div key={q.id} className="mb-3"><strong>Q{i + 1}. {q.q}</strong>
          <div className={ok ? 'text-success' : 'text-danger'}><i className={`bi ${ok ? 'bi-check-circle' : 'bi-x-circle'} me-1`} />Your answer: {ans[i] !== undefined ? q.options[ans[i]] : 'Not answered'}</div>
          {!ok && <div className="text-success"><i className="bi bi-check-circle me-1" />Correct: {q.options[q.answer]}</div>}</div>; })}</div></div>
    </>); }
  return (
    <>
      <PageHeader title="Quiz Zone" subtitle="Test what you have learned." icon="bi-patch-question" />
      <div className="row g-3"><div className="col-lg-5"><div className="card border-0 shadow-sm rounded-4"><div className="card-body">
        <h5 className="fw-bold mb-3">Start a quiz</h5>
        <label className="form-label">Class</label><div className="mb-3"><FilterDropdown label="Class" value={String(cfg.cls)} onChange={(v) => setCfg({ ...cfg, cls: +v, chapter: '' })} options={classes.map((c) => [String(c.no), c.name])} /></div>
        <label className="form-label">Chapter</label><div className="mb-3"><FilterDropdown label="Chapter" value={chapter} onChange={(v) => setCfg({ ...cfg, chapter: v })} options={info.chapters} /></div>
        <label className="form-label">Medium</label><div className="mb-3"><FilterDropdown label="Medium" value={cfg.medium} onChange={(v) => setCfg({ ...cfg, medium: v })} options={['Marathi', 'Semi-English']} /></div>
        <div className="alert alert-info small"><strong>Instructions:</strong> Choose one answer for each question. You get 45 seconds per question. You can go back and change answers before you submit.</div>
        <button className="btn btn-primary w-100" onClick={start}>Start quiz</button></div></div></div>
        <div className="col-lg-7"><div className="card border-0 shadow-sm rounded-4"><div className="card-body"><h5 className="fw-bold">Quiz history</h5>
          {history.length ? <div className="table-responsive"><table className="table table-sm align-middle"><thead><tr><th>Date</th><th>Chapter</th><th>Score</th></tr></thead><tbody>
            {history.slice(0, 10).map((r) => <tr key={r.id}><td>{new Date(r.date).toLocaleDateString('en-IN')}</td><td>Class {r.cls} · {r.chapter}</td><td>{r.score}/{r.total} ({r.pct}%){r.source === 'demo' && <span className="badge text-bg-light ms-1">demo</span>}</td></tr>)}</tbody></table></div>
            : <EmptyState icon="bi-patch-question" title="No quizzes yet" text="Your scores will appear here." />}</div></div></div></div>
    </>
  );
}

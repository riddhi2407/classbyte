import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { studentStats, weekly, monthly, pct } from '../utils/progressCalculator';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/common/StatCard';
import EmptyState from '../components/common/EmptyState';
import { BarChartCard, LineChartCard, DonutChartCard } from '../components/charts/Charts';

export default function MyProgress() {
  const { student } = useAuth(); const { classes, lessons, progress, results, activities } = useApp();
  const st = studentStats(student, lessons, progress, results);
  const done = new Set(progress[student.id] || []);
  const info = classes.find((c) => c.no === student.cls);
  const rs = results.filter((r) => r.studentId === student.id).sort((a, b) => new Date(a.date) - new Date(b.date));
  const acts = activities.filter((a) => a.studentId === student.id && a.type !== 'view');
  const week = weekly(acts), month = monthly(acts);
  const chapters = info.chapters.map((c) => { const ls = lessons.filter((l) => l.cls === student.cls && l.chapter === c); return { c, p: pct(ls.filter((l) => done.has(l.id)).length, ls.length) }; });
  const best = rs.reduce((m, r) => Math.max(m, r.pct), 0);
  const subj = info.chapters.map((c) => { const x = rs.filter((r) => r.chapter === c); return x.length ? Math.round(x.reduce((s, r) => s + r.pct, 0) / x.length) : 0; });
  const badges = [['First Step', 'bi-flag', st.done >= 1], ['Explorer (5 lessons)', 'bi-compass', st.done >= 5], ['Halfway Hero', 'bi-star-half', st.pct >= 50], ['Course Master', 'bi-trophy', st.pct === 100], ['Quiz Starter', 'bi-lightning', rs.length >= 1], ['Quiz Ace (80%+)', 'bi-award', best >= 80]];
  const card = (title, child) => <div className="col-lg-6"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">{title}</h5>{child}</div></div></div>;
  return (
    <>
      <PageHeader title="My Progress" subtitle="Everything here is calculated from your own activity." icon="bi-graph-up" />
      <div className="row g-3 mb-3">
        <div className="col-6 col-lg-3"><StatCard icon="bi-percent" label="Overall progress" value={`${st.pct}%`} /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-check2-circle" label="Completed" value={st.done} tone="success" /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-hourglass-split" label="Pending" value={st.pending} tone="warning" /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-patch-question" label="Quiz average" value={st.quizzes ? `${st.quizAvg}%` : '–'} tone="info" /></div>
      </div>
      <div className="row g-3 mb-3">
        {card('Lessons completed', <DonutChartCard labels={['Completed', 'Pending']} data={[st.done, st.pending]} />)}
        {card('Chapter-wise progress (%)', <BarChartCard labels={chapters.map((x) => x.c)} data={chapters.map((x) => x.p)} label="Progress %" max={100} />)}
        {card('Subject-wise quiz average (%)', <BarChartCard labels={info.chapters} data={subj} label="Quiz %" max={100} />)}
        {card('Quiz scores over time (%)', rs.length ? <LineChartCard labels={rs.map((r) => new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))} data={rs.map((r) => r.pct)} label="Score %" max={100} /> : <EmptyState icon="bi-patch-question" title="No quiz yet" text="Take a quiz to see your scores." />)}
        {card('Weekly activity', <BarChartCard labels={week.labels} data={week.data} label="Activities" />)}
        {card('Monthly learning', <LineChartCard labels={month.labels} data={month.data} label="Activities" />)}
      </div>
      <div className="row g-3">
        {card('Achievement badges', <div className="d-flex flex-wrap gap-2">{badges.map(([n, i, ok]) => <span key={n} className={`badge fs-6 ${ok ? 'text-bg-success' : 'bg-body-secondary text-body-secondary'}`}><i className={`bi ${i} me-1`} />{n}</span>)}</div>)}
        {card('Learning milestones', <ul className="list-unstyled mb-0">{[25, 50, 75, 100].map((m) => <li key={m}><i className={`bi ${st.pct >= m ? 'bi-check-circle-fill text-success' : 'bi-circle text-secondary'} me-2`} />Reach {m}% of {info.name}</li>)}</ul>)}
        <div className="col-12"><div className="card border-0 shadow-sm rounded-4"><div className="card-body"><h5 className="fw-bold">Recent learning history</h5>
          {acts.length ? <ul className="list-group list-group-flush">{[...acts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8).map((a) => <li key={a.id} className="list-group-item d-flex justify-content-between"><span><i className={`bi ${a.type === 'quiz' ? 'bi-patch-question' : 'bi-check2-circle'} text-primary me-2`} />{a.type === 'quiz' ? a.text : `Completed: ${a.text}`}</span><small className="text-body-secondary">{new Date(a.date).toLocaleDateString('en-IN')}</small></li>)}</ul>
            : <EmptyState icon="bi-clock-history" title="No history yet" text="Complete a lesson to start your history." />}</div></div></div>
      </div>
    </>
  );
}

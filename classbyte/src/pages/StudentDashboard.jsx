import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { studentStats, weekly } from '../utils/progressCalculator';
import StatCard from '../components/common/StatCard';
import ProgressBar from '../components/common/ProgressBar';
import Avatar from '../components/common/Avatar';
import EmptyState from '../components/common/EmptyState';
import { BarChartCard } from '../components/charts/Charts';

export default function StudentDashboard() {
  const { student } = useAuth(); const { lessons, progress, results, activities, assignments } = useApp();
  const st = studentStats(student, lessons, progress, results);
  const done = new Set(progress[student.id] || []);
  const todo = lessons.filter((l) => l.cls === student.cls && !done.has(l.id));
  const mine = activities.filter((a) => a.studentId === student.id);
  const week = weekly(mine.filter((a) => a.type !== 'view'));
  const seen = new Set(); const viewed = [...mine].reverse().filter((a) => a.type === 'view' && !seen.has(a.text) && seen.add(a.text)).slice(0, 4);
  const lastQuiz = results.filter((r) => r.studentId === student.id).slice(-3).reverse();
  const tasks = assignments.filter((a) => a.cls === student.cls).slice(0, 4);
  const lessonLink = (l) => ({ to: '/learning', state: { lessonId: l.id } });
  return (
    <>
      <div className="card border-0 shadow-sm rounded-4 bg-primary-subtle mb-4"><div className="card-body d-flex align-items-center gap-3 flex-wrap">
        <Avatar name={student.name} photo={student.photo} size={64} />
        <div className="flex-fill"><h2 className="h4 fw-bold mb-1">Welcome, {student.name}!</h2><span className="badge text-bg-primary me-1">Class {student.cls}</span><span className="badge text-bg-light">{student.medium} Medium</span></div>
        <Link className="btn btn-primary" to="/learning" state={todo[0] ? { lessonId: todo[0].id } : null}>Continue learning</Link>
      </div></div>
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon="bi-journal-text" label="Total lessons" value={st.total} /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-check2-circle" label="Completed" value={st.done} tone="success" /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-hourglass-split" label="Pending" value={st.pending} tone="warning" /></div>
        <div className="col-6 col-lg-3"><StatCard icon="bi-percent" label="Overall progress" value={`${st.pct}%`} tone="info" /></div>
      </div>
      <div className="row g-3 mb-3">
        <div className="col-lg-7"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">Weekly learning activity</h5><ProgressBar value={st.pct} /><div className="mt-3"><BarChartCard labels={week.labels} data={week.data} label="Activities" /></div></div></div></div>
        <div className="col-lg-5"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">Continue learning</h5>
          {todo.length ? <div className="list-group list-group-flush">{todo.slice(0, 4).map((l) => <Link key={l.id} {...lessonLink(l)} className="list-group-item list-group-item-action"><strong>{l.title}</strong><br /><small className="text-body-secondary">{l.chapter}</small></Link>)}</div>
            : <EmptyState icon="bi-trophy" title="All lessons done!" text="Try a quiz to test yourself." />}</div></div></div>
      </div>
      <div className="row g-3">
        <div className="col-md-6 col-xl-3"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h6 className="fw-bold">Recently viewed</h6>
          {viewed.length ? <ul className="list-unstyled mb-0">{viewed.map((a) => <li key={a.id}><i className="bi bi-eye text-primary me-2" />{a.text}</li>)}</ul> : <small className="text-body-secondary">Open a lesson and it will show here.</small>}</div></div></div>
        <div className="col-md-6 col-xl-3"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h6 className="fw-bold">Recommended</h6>
          {todo.length ? <ul className="list-unstyled mb-0">{todo.slice(4, 7).concat(todo.slice(0, 0)).map((l) => <li key={l.id}><Link {...lessonLink(l)}>{l.title}</Link></li>)}{todo.length <= 4 && <li className="text-body-secondary small">See the list on the left.</li>}</ul> : <small className="text-body-secondary">Nothing pending.</small>}</div></div></div>
        <div className="col-md-6 col-xl-3"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h6 className="fw-bold">Upcoming assignments</h6>
          <ul className="list-unstyled mb-0">{tasks.map((a) => <li key={a.id} className="mb-1">{a.title}<br /><small className="text-body-secondary">Due {a.due}</small></li>)}</ul></div></div></div>
        <div className="col-md-6 col-xl-3"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h6 className="fw-bold">Recent quiz results</h6>
          {lastQuiz.length ? <ul className="list-unstyled mb-2">{lastQuiz.map((r) => <li key={r.id}>{r.chapter}: <strong>{r.score}/{r.total}</strong>{r.source === 'demo' && <span className="badge text-bg-light ms-1">demo</span>}</li>)}</ul> : <small className="text-body-secondary d-block mb-2">No quizzes yet.</small>}
          <Link to="/quiz" className="btn btn-sm btn-outline-primary">Take a quiz</Link></div></div></div>
      </div>
    </>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../common/PageHeader';
import FilterDropdown from '../common/FilterDropdown';
import ProgressBar from '../common/ProgressBar';
import Avatar from '../common/Avatar';

export default function Reports() {
  const { rows, classes } = useApp(); const [cls, setCls] = useState(String(classes[0]?.no));
  const avg = (a, k) => (a.length ? Math.round(a.reduce((s, r) => s + r[k], 0) / a.length) : 0);
  const sorted = [...rows].sort((a, b) => b.pct - a.pct);
  const top = sorted.slice(0, 5), weak = rows.filter((r) => r.pct < 40).sort((a, b) => a.pct - b.pct).slice(0, 5);
  const list = (title, data) => <div className="col-lg-6"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">{title}</h5>
    {data.length ? data.map((s) => <div key={s.id} className="d-flex align-items-center gap-2 mb-2"><Avatar name={s.name} photo={s.photo} size={32} /><span className="flex-fill">{s.name} <small className="text-body-secondary">Class {s.cls}</small></span><span className="fw-bold">{s.pct}%</span></div>) : <small className="text-body-secondary">No students in this group.</small>}</div></div></div>;
  return (
    <>
      <PageHeader title="Student Reports" icon="bi-bar-chart" />
      <div className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><h5 className="fw-bold">Class-wise report</h5><div className="table-responsive"><table className="table mb-0"><thead><tr><th>Class</th><th>Students</th><th>Completed</th><th>Pending</th><th>Avg quiz</th><th className="col-3">Avg progress</th></tr></thead><tbody>
        {classes.map((c) => { const r = rows.filter((s) => s.cls === c.no); return <tr key={c.no}><td>{c.name}</td><td>{r.length}</td><td>{r.reduce((s, x) => s + x.done, 0)}</td><td>{r.reduce((s, x) => s + x.pending, 0)}</td><td>{avg(r.filter((x) => x.quizzes), 'quizAvg')}%</td><td><ProgressBar value={avg(r, 'pct')} /></td></tr>; })}</tbody></table></div></div></div>
      <div className="row g-3 mb-3">{list('Top-performing students', top)}{list('Students needing improvement (below 40%)', weak)}</div>
      <div className="card border-0 shadow-sm rounded-4"><div className="card-body"><div className="d-flex justify-content-between flex-wrap gap-2 mb-2"><h5 className="fw-bold mb-0">Student-wise report</h5><div><FilterDropdown label="Class" value={cls} onChange={setCls} options={classes.map((c) => [String(c.no), c.name])} /></div></div>
        <div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Student</th><th>Done</th><th>Pending</th><th>Quizzes</th><th>Quiz avg</th><th className="col-3">Progress</th></tr></thead><tbody>
          {rows.filter((s) => s.cls === +cls).map((s) => <tr key={s.id}><td>{s.name}</td><td>{s.done}</td><td>{s.pending}</td><td>{s.quizzes}</td><td>{s.quizzes ? `${s.quizAvg}%` : '–'}</td><td><ProgressBar value={s.pct} /></td></tr>)}</tbody></table></div></div></div>
    </>
  );
}

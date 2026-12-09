import { useApp } from '../../context/AppContext';
import { weekly } from '../../utils/progressCalculator';
import StatCard from '../common/StatCard';
import PageHeader from '../common/PageHeader';
import { BarChartCard } from '../charts/Charts';

export default function Overview() {
  const { rows, users, classes, lessons, activities } = useApp();
  const avg = (k) => (rows.length ? Math.round(rows.reduce((s, r) => s + r[k], 0) / rows.length) : 0);
  const w = weekly(activities.filter((a) => a.type !== 'view'));
  const recent = [...activities].filter((a) => a.type !== 'view').sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const cards = [['bi-people', 'Total students', rows.length], ['bi-person-workspace', 'Total teachers', users.filter((u) => u.role === 'admin').length, 'info'], ['bi-grid', 'Total classes', classes.length, 'success'], ['bi-journal-text', 'Total lessons', lessons.length, 'warning'],
    ['bi-percent', 'Average progress', `${avg('pct')}%`], ['bi-person-check', 'Active students', rows.filter((r) => r.status === 'Active').length, 'success'], ['bi-calendar-check', 'Avg attendance', `${avg('attendance')}%`, 'info']];
  return (
    <>
      <PageHeader title="Admin Overview" subtitle="All numbers are calculated live from stored data." icon="bi-speedometer2" />
      <div className="row g-3 mb-3">{cards.map(([i, l, v, t]) => <div key={l} className="col-6 col-xl-3"><StatCard icon={i} label={l} value={v} tone={t} /></div>)}</div>
      <div className="row g-3"><div className="col-lg-7"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">Learning activity (last 7 days)</h5><BarChartCard labels={w.labels} data={w.data} label="Activities" /></div></div></div>
        <div className="col-lg-5"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><h5 className="fw-bold">Recent activities</h5><ul className="list-group list-group-flush">
          {recent.map((a) => { const s = rows.find((r) => r.id === a.studentId); return <li key={a.id} className="list-group-item px-0"><strong>{s?.name || 'Student'}</strong> <small className="text-body-secondary">{a.type === 'quiz' ? a.text : `completed ${a.text}`}</small></li>; })}</ul></div></div></div></div>
    </>
  );
}

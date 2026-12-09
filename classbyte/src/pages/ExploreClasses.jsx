import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { studentStats, pct } from '../utils/progressCalculator';
import PageHeader from '../components/common/PageHeader';
import SearchBar from '../components/common/SearchBar';
import FilterDropdown from '../components/common/FilterDropdown';
import EmptyState from '../components/common/EmptyState';
import ClassCard from '../components/cards/ClassCard';

export default function ExploreClasses() {
  const { student } = useAuth(); const { classes, lessons, progress } = useApp(); const nav = useNavigate();
  const [q, setQ] = useState(''); const [cls, setCls] = useState('all'); const [med, setMed] = useState('all'); const [sel, setSel] = useState(null);
  const shown = classes.filter((c) => (cls === 'all' || c.no === +cls) && (med === 'all' || c.mediums.includes(med)) && (c.name + c.en).toLowerCase().includes(q.toLowerCase()));
  const count = (c) => lessons.filter((l) => l.cls === c.no).length;
  // Completion % is only known for the student's own class.
  const percent = (c) => (c.no === student.cls ? studentStats(student, lessons, progress, []).pct : undefined);
  const chosen = classes.find((c) => c.no === sel);
  return (
    <>
      <PageHeader title="Explore Classes" subtitle="Pick a class to see its syllabus." icon="bi-grid" />
      <div className="row g-2 mb-4">
        <div className="col-md-5"><SearchBar value={q} onChange={setQ} placeholder="Search classes or topics" /></div>
        <div className="col-6 col-md-3"><FilterDropdown label="Class" value={cls} onChange={setCls} options={[['all', 'All classes'], ...classes.map((c) => [String(c.no), c.name])]} /></div>
        <div className="col-6 col-md-4"><FilterDropdown label="Medium" value={med} onChange={setMed} options={[['all', 'All mediums'], ['Marathi', 'Marathi Medium'], ['Semi-English', 'Semi-English Medium']]} /></div>
      </div>
      {shown.length ? <div className="row g-3">{shown.map((c) => <div key={c.no} className="col-sm-6 col-xl-3"><ClassCard c={c} lessonCount={count(c)} percent={percent(c)} active={sel === c.no} onExplore={() => setSel(c.no)} /></div>)}</div>
        : <EmptyState icon="bi-search" title="No classes found" text="Try a different search or filter." />}
      {chosen && (
        <div className="card border-0 shadow-sm rounded-4 mt-4"><div className="card-body">
          <h4 className="fw-bold">{chosen.name} syllabus</h4><p className="text-body-secondary">{chosen.mr}</p>
          <div className="accordion" id="syl">{chosen.chapters.map((ch, i) => {
            const ls = lessons.filter((l) => l.cls === chosen.no && l.chapter === ch);
            return (
              <div className="accordion-item" key={ch}><h2 className="accordion-header"><button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target={`#ch${i}`}>Chapter {i + 1}: {ch} <span className="badge bg-primary-subtle text-primary ms-2">{ls.length} lessons</span></button></h2>
                <div id={`ch${i}`} className="accordion-collapse collapse" data-bs-parent="#syl"><div className="accordion-body"><ul className="mb-0">{ls.map((l) => <li key={l.id}><strong>{l.title}</strong> – {l.note}</li>)}</ul></div></div></div>
            );
          })}</div>
          {chosen.no === student.cls ? <button className="btn btn-primary mt-3" onClick={() => nav('/learning')}>Start learning</button> : <p className="small text-body-secondary mt-3 mb-0">You can also open this class in the Learning Hub and Quiz Zone.</p>}
        </div></div>
      )}
    </>
  );
}

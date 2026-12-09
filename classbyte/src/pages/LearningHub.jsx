import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { pct } from '../utils/progressCalculator';
import PageHeader from '../components/common/PageHeader';
import SearchBar from '../components/common/SearchBar';
import FilterDropdown from '../components/common/FilterDropdown';
import EmptyState from '../components/common/EmptyState';
import ProgressBar from '../components/common/ProgressBar';
import LessonViewer from '../components/cards/LessonViewer';

const TABS = [['chapters', 'Chapters', 'bi-journal-bookmark'], ['videos', 'Video Lessons', 'bi-play-circle'], ['notes', 'Study Notes', 'bi-file-earmark-text'], ['worksheets', 'Worksheets', 'bi-pencil-square'], ['important', 'Important Questions', 'bi-patch-question'], ['shortcuts', 'Computer Shortcuts', 'bi-keyboard']];
const SHORTCUTS = [['Ctrl + C', 'Copy'], ['Ctrl + V', 'Paste'], ['Ctrl + X', 'Cut'], ['Ctrl + Z', 'Undo'], ['Ctrl + Y', 'Redo'], ['Ctrl + S', 'Save'], ['Ctrl + A', 'Select all'], ['Ctrl + P', 'Print'], ['Ctrl + B', 'Bold text'], ['Ctrl + F', 'Find'], ['Alt + Tab', 'Switch window'], ['F5', 'Start slide show (PowerPoint)']];
const download = (name, text) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); };

export default function LearningHub() {
  const { student } = useAuth(); const { classes, lessons, progress, completeLesson, viewLesson, toast } = useApp(); const loc = useLocation();
  const [cls, setCls] = useState(student.cls); const [ch, setCh] = useState('all'); const [q, setQ] = useState(''); const [tab, setTab] = useState('chapters');
  const [openId, setOpenId] = useState(loc.state?.lessonId || null);
  const info = classes.find((c) => c.no === cls) || classes[0];
  const done = new Set(progress[student.id] || []);
  const list = lessons.filter((l) => l.cls === cls && (ch === 'all' || l.chapter === ch) && (l.title + l.note).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.order - b.order);
  const chapters = info.chapters.filter((c) => ch === 'all' || c === ch);
  const idx = list.findIndex((l) => l.id === openId);
  const open = (l) => { setOpenId(l.id); viewLesson(student.id, l); };
  const complete = (l) => { completeLesson(student.id, l); toast(`"${l.title}" marked complete!`); };

  const LessonCard = ({ l }) => (
    <div className="d-flex align-items-center gap-3 border rounded-3 p-2 mb-2 bg-body">
      <i className={`bi ${done.has(l.id) ? 'bi-check-circle-fill text-success' : 'bi-circle text-secondary'} fs-5`} />
      <div className="flex-fill"><strong>{l.title}</strong><br /><small className="text-body-secondary">{l.note}</small></div>
      <button className="btn btn-sm btn-outline-primary" onClick={() => open(l)}>Open</button>
    </div>
  );
  const body = () => {
    if (!list.length) return <EmptyState icon="bi-search" title="No lessons found" text="Change the class, chapter or search." />;
    if (tab === 'chapters') return chapters.map((c) => {
      const ls = list.filter((l) => l.chapter === c); const d = ls.filter((l) => done.has(l.id)).length;
      return <div key={c} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><div className="d-flex justify-content-between flex-wrap mb-2"><h5 className="fw-bold mb-0">{c}</h5>
        <span className={`badge ${d === ls.length && ls.length ? 'text-bg-success' : 'text-bg-secondary'}`}>{d === ls.length && ls.length ? 'Chapter complete' : `${d}/${ls.length} done`}</span></div>
        <div className="mb-3"><ProgressBar value={pct(d, ls.length)} /></div>{ls.map((l) => <LessonCard key={l.id} l={l} />)}</div></div>;
    });
    if (tab === 'videos') { const v = list.filter((l) => l.video); return v.length ? <div className="row g-3">{v.map((l) => <div key={l.id} className="col-md-6"><div className="card border-0 shadow-sm rounded-4"><div className="card-body"><h6 className="fw-bold">{l.title}</h6><button className="btn btn-sm btn-primary" onClick={() => open(l)}><i className="bi bi-play-fill" /> Watch</button></div></div></div>)}</div>
      : <EmptyState icon="bi-camera-video" title="No video lessons yet" text="Teachers can add a YouTube link to any lesson in the Admin panel (Manage Lessons)." />; }
    if (tab === 'notes') return chapters.map((c) => { const ls = list.filter((l) => l.chapter === c); const text = `${info.name} – ${c}\n\n` + ls.map((l) => `${l.title}: ${l.note}.`).join('\n');
      return <div key={c} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><div className="d-flex justify-content-between"><h5 className="fw-bold">{c}</h5><button className="btn btn-sm btn-outline-primary" onClick={() => download(`${c}-notes.txt`, text)}><i className="bi bi-download me-1" />Download</button></div><ul className="mb-0">{ls.map((l) => <li key={l.id}><strong>{l.title}</strong>: {l.note}.</li>)}</ul></div></div>; });
    if (tab === 'worksheets') return chapters.map((c) => { const ls = list.filter((l) => l.chapter === c);
      const text = `Worksheet – ${c}\n\n` + ls.map((l, i) => `${i + 1}. Write one line about "${l.title}".`).join('\n') + '\n\nFill in the blanks:\n' + ls.map((l, i) => `${i + 1}. ______ : ${l.note}.`).join('\n') + '\n\nAnswers: ' + ls.map((l) => l.title).join(', ');
      return <div key={c} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><div className="d-flex justify-content-between"><h5 className="fw-bold">{c}</h5><button className="btn btn-sm btn-outline-primary" onClick={() => download(`${c}-worksheet.txt`, text)}><i className="bi bi-download me-1" />Download</button></div>
        <ol>{ls.map((l) => <li key={l.id}>Write one line about <strong>{l.title}</strong>.</li>)}</ol><p className="fw-semibold mb-1">Fill in the blanks</p><ol className="mb-0">{ls.map((l) => <li key={l.id}>______ : {l.note}.</li>)}</ol></div></div>; });
    if (tab === 'important') return chapters.map((c) => <div key={c} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><h5 className="fw-bold">{c}</h5><ol className="mb-0">{list.filter((l) => l.chapter === c).flatMap((l) => [`What is ${l.title}?`, `Give one use of ${l.title}.`]).map((x, i) => <li key={i}>{x}</li>)}</ol></div></div>);
    return null;
  };
  return (
    <>
      <PageHeader title="Learning Hub" subtitle={`${info.name} · ${student.medium} Medium`} icon="bi-book" />
      {idx >= 0 ? <LessonViewer lesson={list[idx]} mr={info.mr} index={idx} total={list.length} done={done.has(list[idx].id)} onComplete={() => complete(list[idx])} onPrev={() => open(list[idx - 1])} onNext={() => open(list[idx + 1])} onClose={() => setOpenId(null)} /> : (
        <>
          <div className="row g-2 mb-3">
            <div className="col-md-4"><SearchBar value={q} onChange={setQ} placeholder="Search lessons" /></div>
            <div className="col-6 col-md-4"><FilterDropdown label="Class" value={String(cls)} onChange={(v) => { setCls(+v); setCh('all'); }} options={classes.map((c) => [String(c.no), c.name])} /></div>
            <div className="col-6 col-md-4"><FilterDropdown label="Chapter" value={ch} onChange={setCh} options={[['all', 'All chapters'], ...info.chapters]} /></div>
          </div>
          <ul className="nav nav-tabs flex-nowrap overflow-auto mb-3">{TABS.map(([k, l, i]) => <li key={k} className="nav-item"><button className={`nav-link text-nowrap ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}><i className={`bi ${i} me-1`} />{l}</button></li>)}</ul>
          {tab === 'shortcuts' ? (
            <div className="card border-0 shadow-sm rounded-4"><div className="card-body"><div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
              {SHORTCUTS.filter(([k, a]) => (k + a).toLowerCase().includes(q.toLowerCase())).map(([k, a]) => <tr key={k}><td><kbd>{k}</kbd></td><td>{a}</td></tr>)}</tbody></table></div></div></div>
          ) : body()}
        </>
      )}
    </>
  );
}

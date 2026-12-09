import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { isEmail } from '../../utils/validators';
import PageHeader from '../common/PageHeader';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import Pagination from '../common/Pagination';
import Avatar from '../common/Avatar';
import ProgressBar from '../common/ProgressBar';
import EmptyState from '../common/EmptyState';
import AppModal from '../modals/AppModal';
import ConfirmationModal from '../modals/ConfirmationModal';

const PER = 10;
export default function ManageStudents() {
  const { rows, classes, setStudents, setUsers, addStudent, deleteStudent, users, toast } = useApp();
  const [q, setQ] = useState(''); const [cls, setCls] = useState('all'); const [med, setMed] = useState('all'); const [sort, setSort] = useState('name'); const [page, setPage] = useState(1);
  const [form, setForm] = useState(null); const [view, setView] = useState(null); const [del, setDel] = useState(null);
  const filtered = useMemo(() => {
    const f = rows.filter((s) => (cls === 'all' || s.cls === +cls) && (med === 'all' || s.medium === med) && (s.name + s.email + s.id).toLowerCase().includes(q.toLowerCase()));
    return f.sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'progress' ? b.pct - a.pct : b.quizAvg - a.quizAvg));
  }, [rows, q, cls, med, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER)); const cur = Math.min(page, pages); const shown = filtered.slice((cur - 1) * PER, cur * PER);
  const reset = (fn) => (v) => { fn(v); setPage(1); };
  const save = () => {
    if (form.name.trim().length < 3 || !isEmail(form.email)) return toast('Enter a valid name and email.', 'danger');
    if (rows.some((s) => s.email.toLowerCase() === form.email.toLowerCase() && s.id !== form.id)) return toast('This email is already used.', 'danger');
    const d = { name: form.name.trim(), email: form.email.trim(), cls: +form.cls, medium: form.medium, attendance: Math.min(100, Math.max(0, +form.attendance || 0)) };
    if (form.id) { setStudents((x) => x.map((s) => (s.id === form.id ? { ...s, ...d } : s))); setUsers((u) => u.map((x) => (x.studentId === form.id ? { ...x, name: d.name, email: d.email } : x))); toast('Student updated.'); }
    else { addStudent(d); toast('Student added. Default password: Student@123'); }
    setForm(null);
  };
  const toggle = (s) => { setStudents((x) => x.map((t) => (t.id === s.id ? { ...t, status: t.status === 'Active' ? 'Inactive' : 'Active' } : t))); toast(`Account ${s.status === 'Active' ? 'deactivated' : 'activated'}.`); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <>
      <PageHeader title="Student Management" subtitle={`${filtered.length} students shown`} icon="bi-people"><button className="btn btn-primary" onClick={() => setForm({ name: '', email: '', cls: classes[0].no, medium: 'Marathi', attendance: 90 })}><i className="bi bi-plus-lg me-1" />Add student</button></PageHeader>
      <div className="row g-2 mb-3">
        <div className="col-md-4"><SearchBar value={q} onChange={reset(setQ)} placeholder="Search name, email or ID" /></div>
        <div className="col-4 col-md-3"><FilterDropdown label="Class" value={cls} onChange={reset(setCls)} options={[['all', 'All classes'], ...classes.map((c) => [String(c.no), c.name])]} /></div>
        <div className="col-4 col-md-3"><FilterDropdown label="Medium" value={med} onChange={reset(setMed)} options={[['all', 'All mediums'], 'Marathi', 'Semi-English']} /></div>
        <div className="col-4 col-md-2"><FilterDropdown label="Sort" value={sort} onChange={setSort} options={[['name', 'Sort: Name'], ['progress', 'Sort: Progress'], ['quiz', 'Sort: Quiz']]} /></div>
      </div>
      {shown.length ? <div className="card border-0 shadow-sm rounded-4"><div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Student</th><th>Class</th><th>Medium</th><th>Done / Pending</th><th className="col-2">Progress</th><th>Quiz avg</th><th>Status</th><th /></tr></thead><tbody>
        {shown.map((s) => <tr key={s.id}><td><div className="d-flex align-items-center gap-2"><Avatar name={s.name} photo={s.photo} size={36} /><div><div className="fw-semibold">{s.name}</div><small className="text-body-secondary">{s.id}</small></div></div></td><td>{s.cls}</td><td>{s.medium}</td><td>{s.done} / {s.pending}</td><td><ProgressBar value={s.pct} /></td><td>{s.quizzes ? `${s.quizAvg}%` : '–'}</td>
          <td><span className={`badge ${s.status === 'Active' ? 'text-bg-success' : 'text-bg-secondary'}`}>{s.status}</span></td>
          <td className="text-nowrap"><button className="btn btn-sm btn-light me-1" title="View" onClick={() => setView(s)}><i className="bi bi-eye" /></button><button className="btn btn-sm btn-light me-1" title="Edit" onClick={() => setForm(s)}><i className="bi bi-pencil" /></button><button className="btn btn-sm btn-light me-1" title="Activate or deactivate" onClick={() => toggle(s)}><i className="bi bi-toggle-on" /></button><button className="btn btn-sm btn-light text-danger" title="Delete" onClick={() => setDel(s)}><i className="bi bi-trash" /></button></td></tr>)}</tbody></table></div>
        <div className="card-footer bg-transparent"><Pagination page={cur} pages={pages} onChange={setPage} /></div></div> : <EmptyState icon="bi-people" title="No students found" text="Change the search or filters." />}
      <AppModal show={!!form} title={form?.id ? 'Edit student' : 'Add student'} onClose={() => setForm(null)} footer={<><button className="btn btn-light" onClick={() => setForm(null)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save student</button></>}>
        {form && <>
          <label className="form-label">Full name</label><input className="form-control mb-3" value={form.name} onChange={set('name')} />
          <label className="form-label">Email</label><input className="form-control mb-3" value={form.email} onChange={set('email')} />
          <div className="row g-2 mb-3"><div className="col-6"><label className="form-label">Class</label><select className="form-select" value={form.cls} onChange={set('cls')}>{classes.map((c) => <option key={c.no} value={c.no}>{c.name}</option>)}</select></div>
            <div className="col-6"><label className="form-label">Medium</label><select className="form-select" value={form.medium} onChange={set('medium')}><option>Marathi</option><option>Semi-English</option></select></div></div>
          <label className="form-label">Attendance %</label><input type="number" min="0" max="100" className="form-control" value={form.attendance} onChange={set('attendance')} /></>}
      </AppModal>
      <AppModal show={!!view} title="Student profile" onClose={() => setView(null)}>
        {view && <><div className="d-flex align-items-center gap-3 mb-3"><Avatar name={view.name} photo={view.photo} size={64} /><div><h5 className="mb-0">{view.name}</h5><small className="text-body-secondary">{view.id} · {view.email}</small></div></div>
          <table className="table table-sm mb-0"><tbody>{[['Class', view.cls], ['Medium', view.medium], ['Registered', view.regDate], ['Completed lessons', view.done], ['Pending lessons', view.pending], ['Quiz average', view.quizzes ? `${view.quizAvg}%` : 'No quizzes'], ['Overall progress', `${view.pct}%`], ['Attendance', `${view.attendance}%`], ['Status', view.status]].map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></>}
      </AppModal>
      <ConfirmationModal show={!!del} message={`Delete ${del?.name} and all their progress? This cannot be undone.`} onConfirm={() => { deleteStudent(del.id); toast('Student deleted.'); setDel(null); }} onCancel={() => setDel(null)} />
    </>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../common/PageHeader';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import Pagination from '../common/Pagination';
import EmptyState from '../common/EmptyState';
import AppModal from '../modals/AppModal';
import ConfirmationModal from '../modals/ConfirmationModal';

const PER = 10;
export default function ManageLessons() {
  const { classes, lessons, setLessons, toast } = useApp();
  const [q, setQ] = useState(''); const [cls, setCls] = useState('all'); const [page, setPage] = useState(1); const [form, setForm] = useState(null); const [del, setDel] = useState(null);
  const all = lessons.filter((l) => (cls === 'all' || l.cls === +cls) && (l.title + l.chapter).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.cls - b.cls || a.chapter.localeCompare(b.chapter) || a.order - b.order);
  const pages = Math.max(1, Math.ceil(all.length / PER)); const cur = Math.min(page, pages); const rows = all.slice((cur - 1) * PER, cur * PER);
  const chapters = form ? classes.find((c) => c.no === +form.cls)?.chapters || [] : [];
  const save = () => {
    if (!form.title.trim() || !form.note.trim()) return toast('Enter a title and a description.', 'danger');
    if (form.video && !/youtu/.test(form.video)) return toast('Enter a valid YouTube link.', 'danger');
    const item = { ...form, cls: +form.cls, order: +form.order || 1, chapter: form.chapter || chapters[0] };
    setLessons(form.id ? lessons.map((l) => (l.id === form.id ? item : l)) : [...lessons, { ...item, id: `L${Date.now()}` }]);
    toast('Lesson saved.'); setForm(null);
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <>
      <PageHeader title="Manage Lessons" icon="bi-journal-text"><button className="btn btn-primary" onClick={() => setForm({ cls: classes[0].no, chapter: classes[0].chapters[0], title: '', note: '', video: '', order: 1 })}><i className="bi bi-plus-lg me-1" />Add lesson</button></PageHeader>
      <div className="row g-2 mb-3"><div className="col-md-8"><SearchBar value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search lessons or chapters" /></div>
        <div className="col-md-4"><FilterDropdown label="Class" value={cls} onChange={(v) => { setCls(v); setPage(1); }} options={[['all', 'All classes'], ...classes.map((c) => [String(c.no), c.name])]} /></div></div>
      {rows.length ? <div className="card border-0 shadow-sm rounded-4"><div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Class</th><th>Chapter</th><th>#</th><th>Lesson</th><th>Video</th><th /></tr></thead><tbody>
        {rows.map((l) => <tr key={l.id}><td>{l.cls}</td><td>{l.chapter}</td><td>{l.order}</td><td>{l.title}</td><td>{l.video ? <i className="bi bi-youtube text-danger" /> : '–'}</td>
          <td className="text-nowrap"><button className="btn btn-sm btn-outline-primary me-1" onClick={() => setForm(l)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => setDel(l)}>Delete</button></td></tr>)}</tbody></table></div>
        <div className="card-footer bg-transparent"><Pagination page={cur} pages={pages} onChange={setPage} /></div></div> : <EmptyState icon="bi-journal" title="No lessons found" text="Change the filters or add a lesson." />}
      <AppModal show={!!form} title={form?.id ? 'Edit lesson' : 'Add lesson'} onClose={() => setForm(null)} footer={<><button className="btn btn-light" onClick={() => setForm(null)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save lesson</button></>}>
        {form && <>
          <div className="row g-2 mb-3"><div className="col-6"><label className="form-label">Class</label><select className="form-select" value={form.cls} onChange={(e) => setForm({ ...form, cls: e.target.value, chapter: classes.find((c) => c.no === +e.target.value).chapters[0] })}>{classes.map((c) => <option key={c.no} value={c.no}>{c.name}</option>)}</select></div>
            <div className="col-6"><label className="form-label">Chapter</label><select className="form-select" value={form.chapter} onChange={set('chapter')}>{chapters.map((c) => <option key={c}>{c}</option>)}</select></div></div>
          <label className="form-label">Title</label><input className="form-control mb-3" value={form.title} onChange={set('title')} />
          <label className="form-label">Description / study note</label><textarea className="form-control mb-3" rows="3" value={form.note} onChange={set('note')} />
          <label className="form-label">YouTube URL (optional)</label><input className="form-control mb-3" value={form.video} onChange={set('video')} placeholder="https://www.youtube.com/watch?v=..." />
          <label className="form-label">Order in chapter</label><input type="number" min="1" className="form-control" value={form.order} onChange={set('order')} /></>}
      </AppModal>
      <ConfirmationModal show={!!del} message={`Delete lesson "${del?.title}"?`} onConfirm={() => { setLessons(lessons.filter((l) => l.id !== del.id)); toast('Lesson deleted.'); setDel(null); }} onCancel={() => setDel(null)} />
    </>
  );
}

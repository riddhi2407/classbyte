import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../common/PageHeader';
import SearchBar from '../common/SearchBar';
import EmptyState from '../common/EmptyState';
import AppModal from '../modals/AppModal';
import ConfirmationModal from '../modals/ConfirmationModal';

const blank = { name: '', en: '', mr: '', mediums: ['Marathi', 'Semi-English'], chapters: '' };
export default function ManageClasses() {
  const { classes, setClasses, rows, lessons, toast } = useApp();
  const [q, setQ] = useState(''); const [form, setForm] = useState(null); const [del, setDel] = useState(null);
  const shown = classes.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  const edit = (c) => setForm(c ? { ...c, chapters: c.chapters.join('\n') } : { ...blank });
  const saveForm = () => {
    const chapters = form.chapters.split('\n').map((x) => x.trim()).filter(Boolean);
    if (!form.name.trim() || !chapters.length || !form.mediums.length) return toast('Enter a name, at least one chapter and one medium.', 'danger');
    const item = { ...form, name: form.name.trim(), chapters };
    if (form.no) setClasses(classes.map((c) => (c.no === form.no ? item : c)));
    else setClasses([...classes, { ...item, no: classes.reduce((m, c) => Math.max(m, c.no), 0) + 1 }]);
    toast('Class saved.'); setForm(null);
  };
  const remove = () => {
    if (rows.some((s) => s.cls === del.no)) { toast('This class still has students. Move or delete them first.', 'danger'); return setDel(null); }
    setClasses(classes.filter((c) => c.no !== del.no)); toast('Class deleted.'); setDel(null);
  };
  const toggleMedium = (m) => setForm({ ...form, mediums: form.mediums.includes(m) ? form.mediums.filter((x) => x !== m) : [...form.mediums, m] });
  return (
    <>
      <PageHeader title="Manage Classes" icon="bi-grid"><button className="btn btn-primary" onClick={() => edit(null)}><i className="bi bi-plus-lg me-1" />Add class</button></PageHeader>
      <div className="mb-3"><SearchBar value={q} onChange={setQ} placeholder="Search classes" /></div>
      {shown.length ? <div className="card border-0 shadow-sm rounded-4"><div className="table-responsive"><table className="table align-middle mb-0"><thead><tr><th>Class</th><th>Mediums</th><th>Chapters</th><th>Lessons</th><th>Students</th><th /></tr></thead><tbody>
        {shown.map((c) => <tr key={c.no}><td className="fw-semibold">{c.name}</td><td>{c.mediums.join(', ')}</td><td>{c.chapters.length}</td><td>{lessons.filter((l) => l.cls === c.no).length}</td><td>{rows.filter((s) => s.cls === c.no).length}</td>
          <td className="text-nowrap"><button className="btn btn-sm btn-outline-primary me-1" onClick={() => edit(c)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => setDel(c)}>Delete</button></td></tr>)}</tbody></table></div></div>
        : <EmptyState icon="bi-grid" title="No classes" text="Add a class to begin." />}
      <AppModal show={!!form} title={form?.no ? 'Edit class' : 'Add class'} onClose={() => setForm(null)} footer={<><button className="btn btn-light" onClick={() => setForm(null)}>Cancel</button><button className="btn btn-primary" onClick={saveForm}>Save class</button></>}>
        {form && <>
          <label className="form-label">Class name</label><input className="form-control mb-3" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <label className="form-label">Description (English)</label><input className="form-control mb-3" value={form.en} onChange={(e) => setForm({ ...form, en: e.target.value })} />
          <label className="form-label">Description (Marathi)</label><input className="form-control mb-3" value={form.mr} onChange={(e) => setForm({ ...form, mr: e.target.value })} />
          <div className="mb-3">{['Marathi', 'Semi-English'].map((m) => <div className="form-check form-check-inline" key={m}><input id={m} className="form-check-input" type="checkbox" checked={form.mediums.includes(m)} onChange={() => toggleMedium(m)} /><label htmlFor={m} className="form-check-label">{m}</label></div>)}</div>
          <label className="form-label">Chapters (one per line, in order)</label><textarea className="form-control" rows="4" value={form.chapters} onChange={(e) => setForm({ ...form, chapters: e.target.value })} />
          <small className="text-body-secondary">Renaming a chapter hides its old lessons until you move them in Manage Lessons.</small></>}
      </AppModal>
      <ConfirmationModal show={!!del} message={`Delete ${del?.name}? This cannot be undone.`} onConfirm={remove} onCancel={() => setDel(null)} />
    </>
  );
}

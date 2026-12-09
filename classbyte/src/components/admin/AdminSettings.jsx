import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../common/PageHeader';
import ConfirmationModal from '../modals/ConfirmationModal';

export default function AdminSettings() {
  const { settings, setSettings, toast, resetAll } = useApp();
  const [f, setF] = useState(settings); const [reset, setReset] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = (e) => { e.preventDefault(); if (!f.school.trim() || !f.adminName.trim()) return toast('School and admin name are required.', 'danger'); setSettings(f); toast('Settings saved.'); };
  const field = (l, k) => <div className="col-md-6"><label className="form-label">{l}</label><input className="form-control" value={f[k]} onChange={set(k)} /></div>;
  return (
    <>
      <PageHeader title="Admin Settings" icon="bi-gear" />
      <form onSubmit={save} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body"><div className="row g-3">
        {field('Admin name', 'adminName')}{field('School name', 'school')}{field('City', 'city')}{field('School email', 'email')}{field('Phone', 'phone')}
        <div className="col-md-6"><label className="form-label">Theme</label><select className="form-select" value={f.theme} onChange={set('theme')}><option value="light">Light</option><option value="dark">Dark</option></select></div>
      </div><button className="btn btn-primary mt-3">Save settings</button></div></form>
      <div className="card border-0 shadow-sm rounded-4"><div className="card-body"><h5 className="fw-bold">Reset demo data</h5><p className="text-body-secondary">Erases everything saved in this browser and loads the 80 demo students again.</p><button className="btn btn-outline-danger" onClick={() => setReset(true)}>Reset all data</button></div></div>
      <ConfirmationModal show={reset} confirmText="Reset" message="All students, progress, quiz results and changes will be erased. Continue?" onConfirm={resetAll} onCancel={() => setReset(false)} />
    </>
  );
}

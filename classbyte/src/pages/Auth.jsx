import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import Input from '../components/forms/Input';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { IMG } from '../data/images';
import { isEmail, isStrongPassword } from '../utils/validators';
import { load, save } from '../utils/localStorage';

export default function Auth() {
  const { login, register, user } = useAuth(); const { classes, toast } = useApp(); const nav = useNavigate(); const loc = useLocation();
  const [tab, setTab] = useState(loc.state?.tab || 'login');
  const [lf, setLf] = useState({ email: load('classbyte_remember', ''), password: '', role: 'student', remember: !!load('classbyte_remember', '') });
  const [rf, setRf] = useState({ name: '', email: '', password: '', confirm: '', cls: 1, medium: 'Marathi', photo: '' });
  const [err, setErr] = useState({});
  useEffect(() => { if (user) nav(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true }); }, [user]);

  const submitLogin = (e) => {
    e.preventDefault(); const er = {};
    if (!isEmail(lf.email)) er.email = 'Enter a valid email address.';
    if (!lf.password) er.password = 'Enter your password.';
    setErr(er); if (Object.keys(er).length) return;
    const r = login(lf.email, lf.password, lf.role);
    if (!r.ok) return setErr({ form: r.error });
    save('classbyte_remember', lf.remember ? lf.email : ''); toast('Welcome back!');
  };
  const submitRegister = (e) => {
    e.preventDefault(); const er = {};
    if (rf.name.trim().length < 3) er.name = 'Enter your full name (at least 3 letters).';
    if (!isEmail(rf.email)) er.email = 'Enter a valid email address.';
    if (!isStrongPassword(rf.password)) er.password = 'Use 8+ characters with letters and numbers.';
    if (rf.confirm !== rf.password) er.confirm = 'Passwords do not match.';
    setErr(er); if (Object.keys(er).length) return;
    const r = register(rf);
    if (!r.ok) return setErr({ form: r.error });
    toast('Account created. Welcome to ClassByte!');
  };
  const switchTab = (t) => { setTab(t); setErr({}); };

  return (
    <div className="container-xl py-4"><div className="row g-0 shadow rounded-5 overflow-hidden bg-body">
      <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center bg-primary-subtle p-5">
        <ImageWithFallback src={IMG.auth} alt="Student learning" icon="bi-laptop" ratio="ratio-4x3" />
        <h3 className="fw-bold mt-4">Learn Smart. Track Progress. Grow Together.</h3><p className="text-body-secondary mb-0">Log in to continue your computer lessons.</p>
      </div>
      <div className="col-lg-6 p-4 p-md-5">
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item"><button className={`nav-link ${tab === 'login' ? 'active' : ''}`} onClick={() => switchTab('login')}>Login</button></li>
          <li className="nav-item"><button className={`nav-link ${tab === 'register' ? 'active' : ''}`} onClick={() => switchTab('register')}>Register</button></li>
        </ul>
        {err.form && <div className="alert alert-danger">{err.form}</div>}
        {tab === 'login' ? (
          <form onSubmit={submitLogin} noValidate>
            <Input label="Email" type="email" value={lf.email} error={err.email} onChange={(e) => setLf({ ...lf, email: e.target.value })} />
            <Input label="Password" type="password" value={lf.password} error={err.password} onChange={(e) => setLf({ ...lf, password: e.target.value })} />
            <div className="mb-3"><label className="form-label fw-semibold">I am a</label>
              <div className="btn-group w-100">{[['student', 'Student'], ['admin', 'Teacher']].map(([v, l]) => <button type="button" key={v} className={`btn ${lf.role === v ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setLf({ ...lf, role: v })}>{l}</button>)}</div></div>
            <div className="form-check mb-3"><input id="rm" className="form-check-input" type="checkbox" checked={lf.remember} onChange={(e) => setLf({ ...lf, remember: e.target.checked })} /><label htmlFor="rm" className="form-check-label">Remember me</label></div>
            <button className="btn btn-primary w-100 mb-3">Login</button>
            <div className="alert alert-info small mb-0"><strong>Demo logins</strong> (demo only, not secure production login)<br />
              <button type="button" className="btn btn-link btn-sm p-0" onClick={() => setLf({ ...lf, email: 'student1@classbyte.demo', password: 'Student@123', role: 'student' })}>Use student demo</button> · <button type="button" className="btn btn-link btn-sm p-0" onClick={() => setLf({ ...lf, email: 'admin@classbyte.demo', password: 'Admin@123', role: 'admin' })}>Use teacher demo</button></div>
          </form>
        ) : (
          <form onSubmit={submitRegister} noValidate>
            <Input label="Full name" value={rf.name} error={err.name} onChange={(e) => setRf({ ...rf, name: e.target.value })} />
            <Input label="Email" type="email" value={rf.email} error={err.email} onChange={(e) => setRf({ ...rf, email: e.target.value })} />
            <div className="row"><div className="col-md-6"><Input label="Password" type="password" value={rf.password} error={err.password} onChange={(e) => setRf({ ...rf, password: e.target.value })} /></div>
              <div className="col-md-6"><Input label="Confirm password" type="password" value={rf.confirm} error={err.confirm} onChange={(e) => setRf({ ...rf, confirm: e.target.value })} /></div></div>
            <div className="row mb-3"><div className="col-6"><label className="form-label fw-semibold">Class</label>
              <select className="form-select" value={rf.cls} onChange={(e) => setRf({ ...rf, cls: e.target.value })}>{classes.map((c) => <option key={c.no} value={c.no}>{c.name}</option>)}</select></div>
              <div className="col-6"><label className="form-label fw-semibold">Medium</label>
                <select className="form-select" value={rf.medium} onChange={(e) => setRf({ ...rf, medium: e.target.value })}><option>Marathi</option><option>Semi-English</option></select></div></div>
            <Input label="Profile image URL (optional)" value={rf.photo} onChange={(e) => setRf({ ...rf, photo: e.target.value })} placeholder="https://..." />
            <button className="btn btn-primary w-100">Create account</button>
          </form>
        )}
      </div>
    </div></div>
  );
}

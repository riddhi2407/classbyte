import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { IMG } from '../data/images';
import { isEmail } from '../utils/validators';

const FEATURES = [['bi-play-circle', 'Video lessons', 'Watch and learn at your own speed.'], ['bi-journal-text', 'Notes & worksheets', 'Download notes and practise offline.'], ['bi-patch-question', 'Timed quizzes', 'Test yourself and see instant scores.'], ['bi-graph-up-arrow', 'Progress tracking', 'Charts show how you are growing.'], ['bi-translate', 'Two mediums', 'Marathi and Semi-English support.'], ['bi-people', 'Teacher panel', 'Teachers manage classes and reports.']];
const WHY = ['Syllabus-based for Class 1 to 8', 'Child-friendly, simple design', 'Real progress, no guesswork', 'Works on phone, tablet and computer'];
const STEPS = [['bi-person-plus', 'Register', 'Pick your class and medium.'], ['bi-book', 'Learn', 'Open lessons and mark them complete.'], ['bi-trophy', 'Take quizzes', 'Check what you remember and improve.']];
const POPULAR = [['MS Paint', 5, 'bi-palette'], ['MS Word', 6, 'bi-file-earmark-word'], ['MS Excel', 7, 'bi-file-earmark-excel'], ['HTML Introduction', 8, 'bi-code-slash']];
const TESTI = [['Aarav P.', 'Class 5', 'I love the quizzes. I can see my score right away!'], ['Mrs. Joshi', 'Computer teacher', 'Tracking every student’s progress is now so easy.'], ['Diya K.', 'Class 3', 'The lessons are short and simple.']];

export default function Home() {
  const { classes, lessons, students, results, toast } = useApp(); const { user } = useAuth(); const nav = useNavigate();
  const [m, setM] = useState({ name: '', email: '', text: '' });
  const send = (e) => {
    e.preventDefault();
    if (!m.name.trim() || !isEmail(m.email) || m.text.trim().length < 5) return toast('Please enter your name, a valid email and a message.', 'danger');
    toast('Message noted. (Demo only – nothing is sent to a server.)'); setM({ name: '', email: '', text: '' });
  };
  const stats = [[students.length, 'Students'], [classes.length, 'Classes'], [lessons.length, 'Lessons'], [results.length, 'Quizzes taken']];
  return (
    <>
      <section className="bg-primary-subtle py-5"><div className="container"><div className="row align-items-center g-4">
        <div className="col-lg-6">
          <h1 className="display-5 fw-bold">Learn Computer Skills the Smart Way!</h1>
          <p className="lead">Making computer education simple, interactive and accessible for every school student.</p>
          <p className="text-body-secondary">Learn Smart. Track Progress. Grow Together.</p>
          <div className="d-flex gap-2 flex-wrap">
            <button className="btn btn-primary btn-lg" onClick={() => nav(user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/auth', { state: { tab: 'register' } })}>Get Started</button>
            <Link className="btn btn-outline-primary btn-lg" to="/classes">Explore Classes</Link>
          </div>
        </div>
        <div className="col-lg-6"><ImageWithFallback src={IMG.hero} alt="Students learning computers" icon="bi-pc-display-horizontal" className="rounded-5 overflow-hidden shadow" /></div>
      </div></div></section>

      <section className="container py-5"><h2 className="fw-bold mb-4">Explore Classes</h2><div className="row g-3">
        {classes.map((c) => <div key={c.no} className="col-6 col-md-3"><Link to="/classes" className="text-decoration-none"><div className="card border-0 shadow-sm rounded-4 h-100"><ImageWithFallback src={IMG.cls(c.no)} alt={c.name} icon="bi-backpack" className="rounded-top-4 overflow-hidden" /><div className="card-body"><h6 className="fw-bold text-body mb-0">{c.name}</h6><small className="text-body-secondary">{c.chapters.length} chapters</small></div></div></Link></div>)}
      </div></section>

      <section className="bg-body-tertiary py-5"><div className="container"><h2 className="fw-bold mb-4">Popular Courses</h2><div className="row g-3">
        {POPULAR.map(([t, c, i]) => <div key={t} className="col-6 col-lg-3"><Link to="/learning" className="text-decoration-none"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body text-center"><i className={`bi ${i} display-4 text-primary`} /><h6 className="fw-bold text-body mt-2">{t}</h6><span className="badge bg-info-subtle text-info-emphasis">Class {c}</span></div></div></Link></div>)}
      </div></div></section>

      <section className="container py-5"><h2 className="fw-bold mb-4">Platform Features</h2><div className="row g-3">
        {FEATURES.map(([i, t, d]) => <div key={t} className="col-md-6 col-lg-4"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><i className={`bi ${i} fs-2 text-primary`} /><h5 className="fw-bold mt-2">{t}</h5><p className="text-body-secondary mb-0">{d}</p></div></div></div>)}
      </div></section>

      <section className="bg-primary-subtle py-5"><div className="container"><div className="row g-4 align-items-center">
        <div className="col-lg-6"><ImageWithFallback src={IMG.classroom} alt="Indian classroom" icon="bi-easel" /></div>
        <div className="col-lg-6"><h2 className="fw-bold mb-3">Why Choose ClassByte?</h2><ul className="list-unstyled">{WHY.map((w) => <li key={w} className="mb-2"><i className="bi bi-check-circle-fill text-success me-2" />{w}</li>)}</ul></div>
      </div></div></section>

      <section className="container py-5"><h2 className="fw-bold mb-4">How It Works</h2><div className="row g-3">
        {STEPS.map(([i, t, d], n) => <div key={t} className="col-md-4"><div className="card border-0 shadow-sm rounded-4 h-100 text-center"><div className="card-body"><i className={`bi ${i} display-5 text-primary`} /><h5 className="fw-bold mt-2">Step {n + 1}: {t}</h5><p className="text-body-secondary mb-0">{d}</p></div></div></div>)}
      </div></section>

      <section className="bg-body-tertiary py-5"><div className="container"><h2 className="fw-bold mb-1">Student Testimonials</h2><p className="text-body-secondary mb-4">Sample feedback for this demo.</p><div className="row g-3">
        {TESTI.map(([n, r, q]) => <div key={n} className="col-md-4"><div className="card border-0 shadow-sm rounded-4 h-100"><div className="card-body"><i className="bi bi-quote fs-2 text-primary" /><p>{q}</p><strong>{n}</strong> <small className="text-body-secondary">{r}</small></div></div></div>)}
      </div></div></section>

      <section className="container py-5"><div className="row g-3 text-center">
        {stats.map(([v, l]) => <div key={l} className="col-6 col-md-3"><div className="card border-0 shadow-sm rounded-4"><div className="card-body"><div className="display-6 fw-bold text-primary">{v}</div>{l}</div></div></div>)}
      </div></section>

      <section id="about" className="bg-primary-subtle py-5"><div className="container"><div className="row g-4 align-items-center">
        <div className="col-lg-7"><h2 className="fw-bold">About ClassByte</h2><p>ClassByte helps Indian school students from Class 1 to Class 8 learn computer subjects in Marathi and Semi-English medium. Students learn with lessons, notes, worksheets and quizzes, while teachers track progress for every class.</p></div>
        <div className="col-lg-5"><ImageWithFallback src={IMG.lab} alt="Computer lab" icon="bi-pc-display" /></div>
      </div></div></section>

      <section id="contact" className="container py-5"><div className="row justify-content-center"><div className="col-lg-7"><div className="card border-0 shadow-sm rounded-4"><div className="card-body p-4">
        <h2 className="fw-bold mb-3">Contact Us</h2>
        <form onSubmit={send}>
          <input className="form-control mb-3" placeholder="Your name" value={m.name} onChange={(e) => setM({ ...m, name: e.target.value })} />
          <input className="form-control mb-3" placeholder="Email" value={m.email} onChange={(e) => setM({ ...m, email: e.target.value })} />
          <textarea className="form-control mb-3" rows="3" placeholder="Message" value={m.text} onChange={(e) => setM({ ...m, text: e.target.value })} />
          <button className="btn btn-primary">Send message</button>
        </form></div></div></div></div></section>
    </>
  );
}

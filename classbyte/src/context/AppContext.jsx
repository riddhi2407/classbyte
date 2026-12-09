import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { KEYS, load, save } from '../utils/localStorage';
import { buildClasses, buildLessons } from '../data/syllabus';
import { seedAll } from '../data/students';
import { studentStats } from '../utils/progressCalculator';
import ToastNotification from '../components/common/ToastNotification';

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

// Seed demo data ONLY when the database is empty - never overwrites existing activity.
function ensureSeed() {
  if (load(KEYS.students, null)) return;
  const classes = buildClasses(), lessons = buildLessons(), s = seedAll(classes, lessons);
  save(KEYS.classes, classes); save(KEYS.lessons, lessons); save(KEYS.students, s.students); save(KEYS.users, s.users);
  save(KEYS.progress, s.progress); save(KEYS.results, s.results); save(KEYS.activities, s.activities); save(KEYS.assignments, s.assignments);
  save(KEYS.settings, { school: 'ClassByte Demo School', city: 'Pune, Maharashtra', email: 'info@classbyte.demo', phone: '+91 98765 43210', theme: 'light', adminName: 'Admin Teacher' });
}
// useState that is loaded from and synchronised to LocalStorage.
function usePersisted(key) {
  const [v, setV] = useState(() => { ensureSeed(); return load(key, null); });
  useEffect(() => { save(key, v); }, [key, v]);
  return [v, setV];
}

export function AppProvider({ children }) {
  const [students, setStudents] = usePersisted(KEYS.students);
  const [users, setUsers] = usePersisted(KEYS.users);
  const [classes, setClasses] = usePersisted(KEYS.classes);
  const [lessons, setLessons] = usePersisted(KEYS.lessons);
  const [progress, setProgress] = usePersisted(KEYS.progress);
  const [results, setResults] = usePersisted(KEYS.results);
  const [activities, setActivities] = usePersisted(KEYS.activities);
  const [assignments] = usePersisted(KEYS.assignments);
  const [settings, setSettings] = usePersisted(KEYS.settings);
  const [toasts, setToasts] = useState([]);

  useEffect(() => { document.documentElement.setAttribute('data-bs-theme', settings.theme); }, [settings.theme]);
  const toast = (msg, type = 'success') => {
    const id = Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };
  const log = (studentId, type, text) => setActivities((a) => [...a, { id: `a${Date.now()}${Math.random()}`, studentId, type, text, date: new Date().toISOString() }]);

  // ---- actions ----
  const addStudent = (data, password = 'Student@123') => {
    const next = students.reduce((m, s) => Math.max(m, parseInt(s.id.slice(3), 10)), 0) + 1;
    const s = { photo: '', attendance: 90, status: 'Active', ...data, id: `CB-${String(next).padStart(4, '0')}`, regDate: new Date().toISOString().slice(0, 10) };
    setStudents((x) => [...x, s]);
    setUsers((u) => [...u, { email: s.email, password, role: 'student', studentId: s.id, name: s.name }]);
    setProgress((p) => ({ ...p, [s.id]: [] }));
    return s;
  };
  const deleteStudent = (id) => {
    setStudents((x) => x.filter((s) => s.id !== id)); setUsers((u) => u.filter((x) => x.studentId !== id));
    setProgress((p) => { const c = { ...p }; delete c[id]; return c; }); setResults((r) => r.filter((x) => x.studentId !== id));
    setActivities((a) => a.filter((x) => x.studentId !== id));
  };
  const completeLesson = (sid, lesson) => {
    if ((progress[sid] || []).includes(lesson.id)) return;
    setProgress((p) => ({ ...p, [sid]: [...(p[sid] || []), lesson.id] }));
    log(sid, 'lesson', lesson.title);
  };
  const viewLesson = (sid, lesson) => log(sid, 'view', lesson.title);
  const addResult = (r) => { setResults((x) => [...x, r]); log(r.studentId, 'quiz', `${r.chapter} quiz: ${r.score}/${r.total}`); };
  const resetAll = () => { Object.values(KEYS).forEach((k) => localStorage.removeItem(k)); window.location.href = '/'; };

  // students merged with calculated statistics (never hard-coded)
  const rows = useMemo(() => students.map((s) => ({ ...s, ...studentStats(s, lessons, progress, results) })), [students, lessons, progress, results]);

  const value = {
    students, setStudents, users, setUsers, classes, setClasses, lessons, setLessons, progress, results, activities, assignments, settings, setSettings, rows,
    toast, addStudent, deleteStudent, completeLesson, viewLesson, addResult, resetAll
  };
  return <Ctx.Provider value={value}>{children}<ToastNotification toasts={toasts} /></Ctx.Provider>;
}

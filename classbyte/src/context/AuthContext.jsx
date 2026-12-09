import { createContext, useContext, useEffect, useState } from 'react';
import { KEYS, load, save } from '../utils/localStorage';
import { useApp } from './AppContext';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

// NOTE: frontend-only LocalStorage login is for DEMO purposes. It is NOT secure production authentication.
export function AuthProvider({ children }) {
  const { users, students, addStudent } = useApp();
  const [user, setUser] = useState(() => load(KEYS.session, null));
  useEffect(() => { save(KEYS.session, user); }, [user]);
  const student = user?.role === 'student' ? students.find((s) => s.id === user.studentId) : null;

  const login = (email, password, role) => {
    const u = users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
    if (!u || u.password !== password) return { ok: false, error: 'Wrong email or password. Check the demo credentials below.' };
    if (u.role !== role) return { ok: false, error: `This account is a ${u.role === 'admin' ? 'Teacher/Admin' : 'Student'} account. Change the role and try again.` };
    if (u.role === 'student' && students.find((s) => s.id === u.studentId)?.status === 'Inactive') return { ok: false, error: 'This account is deactivated. Please contact your teacher.' };
    setUser({ email: u.email, role: u.role, name: u.name, studentId: u.studentId });
    return { ok: true, role: u.role };
  };
  const register = (d) => {
    if (users.some((u) => u.email.toLowerCase() === d.email.trim().toLowerCase())) return { ok: false, error: 'This email is already registered. Please log in.' };
    const s = addStudent({ name: d.name.trim(), email: d.email.trim(), cls: +d.cls, medium: d.medium, photo: d.photo.trim() }, d.password);
    setUser({ email: s.email, role: 'student', name: s.name, studentId: s.id });
    return { ok: true };
  };
  const logout = () => setUser(null);
  return <Ctx.Provider value={{ user, student, login, register, logout }}>{children}</Ctx.Provider>;
}

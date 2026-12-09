// Small wrapper around localStorage (all values are stored as JSON).
export const KEYS = { users: 'classbyte_users', students: 'classbyte_students', classes: 'classbyte_classes', lessons: 'classbyte_lessons', progress: 'classbyte_progress', results: 'classbyte_quiz_results', activities: 'classbyte_activities', assignments: 'classbyte_assignments', settings: 'classbyte_settings', session: 'classbyte_session' };
export const load = (key, fallback) => { try { const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); } catch { return fallback; } };
export const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ } };

// Seeds 80 fictional demo students (10 per class). Runs only when LocalStorage is empty.
const BOYS = ['Aarav','Vihaan','Arjun','Sai','Atharv','Om','Shivam','Yash','Rohan','Kabir','Omkar','Pranav','Ishaan','Tejas','Harsh','Soham','Rudra','Aditya','Parth','Viraj'];
const GIRLS = ['Ananya','Diya','Isha','Prisha','Saanvi','Riya','Gauri','Sneha','Kavya','Mira','Tanvi','Aditi','Pooja','Shreya','Janhavi','Ovi','Sanika','Radhika','Anushka','Myra'];
const LAST = ['Patil','Deshmukh','Jadhav','Kulkarni','Shinde','Pawar','More','Joshi','Gaikwad','Kale','Bhosale','Naik','Sawant','Chavan','Mane','Desai'];
const TEACHERS = ['Sunita Kulkarni','Rahul Deshpande','Meera Joshi','Sandeep Pawar'];
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

export function seedAll(classes, lessons) {
  const r = rng(2024), now = Date.now(), D = 864e5;
  const students = [], users = [], progress = {}, results = [], activities = [], assignments = [];
  const ago = (days) => new Date(now - days * D).toISOString();
  let k = 0;
  // class 5 first, so student1@classbyte.demo is a Class 5 student
  [...classes].sort((a, b) => ((a.no + 3) % 8) - ((b.no + 3) % 8)).forEach((c) => {
    for (let i = 0; i < 10; i++, k++) {
      const first = (k % 2 ? GIRLS : BOYS)[Math.floor(k / 2) % 20], name = `${first} ${LAST[(k * 7) % 16]}`;
      const id = `CB-${String(k + 1).padStart(4, '0')}`, email = `student${k + 1}@classbyte.demo`;
      students.push({ id, name, email, cls: c.no, medium: r() < 0.6 ? 'Marathi' : 'Semi-English', photo: '', regDate: ago(10 + Math.floor(r() * 300)).slice(0, 10), attendance: Math.round(70 + r() * 28), status: r() < 0.92 ? 'Active' : 'Inactive' });
      users.push({ email, password: 'Student@123', role: 'student', studentId: id, name });
      const mine = lessons.filter((l) => l.cls === c.no);
      const done = [...mine].sort(() => r() - 0.5).slice(0, Math.round(mine.length * (0.2 + r() * 0.75)));
      progress[id] = done.map((l) => l.id);
      done.forEach((l) => activities.push({ id: `a${activities.length}`, studentId: id, type: 'lesson', text: l.title, date: ago(Math.floor(r() * 30)) }));
      for (let q = 0; q < 2 + Math.floor(r() * 2); q++) {
        const sc = Math.round(2 + r() * 3);
        results.push({ id: `r${results.length}`, studentId: id, cls: c.no, chapter: c.chapters[Math.floor(r() * c.chapters.length)], medium: 'Semi-English', score: sc, total: 5, pct: sc * 20, date: ago(Math.floor(r() * 30)), source: 'demo' });
      }
    }
    c.chapters.forEach((ch, i) => assignments.push({ id: `as${assignments.length}`, cls: c.no, title: `Worksheet: ${ch}`, due: new Date(now + (i + 1) * 3 * D).toISOString().slice(0, 10) }));
  });
  users.push({ email: 'admin@classbyte.demo', password: 'Admin@123', role: 'admin', name: 'Admin Teacher' });
  TEACHERS.forEach((t, i) => users.push({ email: `teacher${i + 1}@classbyte.demo`, password: 'Admin@123', role: 'admin', name: t }));
  return { students, users, progress, results, activities, assignments };
}

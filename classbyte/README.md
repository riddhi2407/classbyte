# ClassByte – Smart Computer Learning Platform
Learn Smart. Track Progress. Grow Together. (React + Vite + Bootstrap 5, no backend)

## Run
```
npm install
npm run dev      # development
npm run build    # production build
```

## Demo logins (demo only – frontend LocalStorage login is NOT secure production authentication)
- Student: student1@classbyte.demo / Student@123 (Class 5). Students 2–80 use the same password (student2@… student80@classbyte.demo)
- Teacher/Admin: admin@classbyte.demo / Admin@123

## Routes (exactly 8)
/ · /auth · /dashboard · /classes · /learning · /progress · /quiz · /admin

## Images
No photos are bundled. Put your own files in `public/images/` using the names in `src/data/images.js`
(hero/hero-students.jpg, classrooms/classroom.jpg, computer-lab/computer-lab.jpg, illustrations/learning.jpg, classes/class-1.jpg … class-8.jpg).
Until then, neat placeholder tiles appear (no broken images). Use free, properly licensed photos (Unsplash / Pexels).

## Notes
- 80 demo students are seeded only when LocalStorage is empty. Their progress and quiz scores are demo data (marked "demo").
- Lessons, notes, worksheets, important questions and quiz questions are all generated from `src/data/syllabus.js`.
- Video lessons: add a YouTube link per lesson in Admin → Manage Lessons; it then embeds in the Learning Hub.
- Admin → Settings → Reset demo data restores the original data.

## Testing checklist
Login (student/admin) · wrong role · register · logout · complete lesson → progress changes · quiz → result saved · admin add/edit/delete student, class, lesson · refresh keeps data · mobile width.

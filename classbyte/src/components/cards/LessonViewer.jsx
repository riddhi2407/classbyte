// Lesson viewer: description, optional embedded YouTube video, complete + prev/next.
const ytId = (u = '') => { const m = u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/); return m && m[1]; };
export default function LessonViewer({ lesson, mr, done, onComplete, onPrev, onNext, onClose, index, total }) {
  const id = ytId(lesson.video);
  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-body">
        <button className="btn btn-sm btn-light mb-3" onClick={onClose}><i className="bi bi-arrow-left me-1" />Back to list</button>
        <span className="badge bg-primary-subtle text-primary ms-2">{lesson.chapter}</span><small className="ms-2 text-body-secondary">Lesson {index + 1} of {total}</small>
        <h3 className="fw-bold mt-2">{lesson.title}</h3>
        {id ? <div className="ratio ratio-16x9 mb-3 rounded-4 overflow-hidden"><iframe src={`https://www.youtube.com/embed/${id}`} title={lesson.title} allowFullScreen /></div>
          : <div className="alert alert-light border"><i className="bi bi-camera-video-off me-2" />No video added for this lesson yet. A teacher can add a YouTube link in the Admin panel.</div>}
        <p className="fs-5">{lesson.note}.</p>
        <p className="text-body-secondary mb-4"><i className="bi bi-translate me-2" />मराठी: {mr}</p>
        <div className="d-flex flex-wrap gap-2">
          <button className="btn btn-outline-secondary" disabled={index === 0} onClick={onPrev}><i className="bi bi-chevron-left" /> Previous</button>
          <button className={`btn ${done ? 'btn-success' : 'btn-primary'}`} disabled={done} onClick={onComplete}><i className="bi bi-check2-circle me-1" />{done ? 'Completed' : 'Mark as Complete'}</button>
          <button className="btn btn-outline-secondary" disabled={index === total - 1} onClick={onNext}>Next <i className="bi bi-chevron-right" /></button>
        </div>
      </div>
    </div>
  );
}

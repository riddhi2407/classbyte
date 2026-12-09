import ImageWithFallback from '../common/ImageWithFallback';
import ProgressBar from '../common/ProgressBar';
import { IMG } from '../../data/images';
export default function ClassCard({ c, lessonCount, percent, onExplore, active }) {
  return (
    <div className={`card h-100 border-0 shadow-sm rounded-4 ${active ? 'border border-primary border-2' : ''}`}>
      <ImageWithFallback src={IMG.cls(c.no)} alt={c.name} icon="bi-pc-display" className="rounded-top-4 overflow-hidden" />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{c.name}</h5>
        <p className="card-text small text-body-secondary mb-1">{c.en}</p>
        <p className="card-text small mb-2">{c.mr}</p>
        <div className="mb-2">{c.mediums.map((m) => <span key={m} className="badge bg-primary-subtle text-primary me-1">{m}</span>)}</div>
        <small className="text-body-secondary mb-2">{c.chapters.length} chapters · {lessonCount} lessons</small>
        {percent !== undefined && <div className="mb-3"><ProgressBar value={percent} /></div>}
        <button className="btn btn-primary mt-auto" onClick={onExplore}>Explore</button>
      </div>
    </div>
  );
}

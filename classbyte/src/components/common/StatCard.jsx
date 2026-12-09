export default function StatCard({ icon, label, value, tone = 'primary' }) {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <span className={`bg-${tone}-subtle text-${tone} rounded-3 px-3 py-2 fs-4`}><i className={`bi ${icon}`} /></span>
        <div><div className="fs-4 fw-bold lh-1">{value}</div><small className="text-body-secondary">{label}</small></div>
      </div>
    </div>
  );
}

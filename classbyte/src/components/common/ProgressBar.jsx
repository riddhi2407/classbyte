// 10-segment progress bar built only from Bootstrap classes.
export default function ProgressBar({ value }) {
  return (
    <div className="d-flex align-items-center gap-2" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className="d-flex flex-fill gap-1">
        {[...Array(10)].map((_, i) => <div key={i} className={`flex-fill rounded-pill py-1 ${value >= (i + 1) * 10 - 5 ? 'bg-primary' : 'bg-primary-subtle'}`} />)}
      </div>
      <small className="fw-semibold">{value}%</small>
    </div>
  );
}

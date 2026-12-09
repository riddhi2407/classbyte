export default function Input({ label, error, type = 'text', ...rest }) {
  return (
    <div className="mb-3"><label className="form-label fw-semibold">{label}</label>
      <input type={type} className={`form-control ${error ? 'is-invalid' : ''}`} {...rest} />
      {error && <div className="invalid-feedback">{error}</div>}</div>
  );
}

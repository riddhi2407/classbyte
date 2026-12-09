export default function PageHeader({ title, subtitle, icon, children }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div><h2 className="h3 fw-bold mb-1">{icon && <i className={`bi ${icon} text-primary me-2`} />}{title}</h2>{subtitle && <p className="text-body-secondary mb-0">{subtitle}</p>}</div>
      <div>{children}</div>
    </div>
  );
}

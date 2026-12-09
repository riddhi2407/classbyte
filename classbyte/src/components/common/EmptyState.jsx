export default function EmptyState({ icon = 'bi-inbox', title, text, children }) {
  return (
    <div className="text-center py-5 px-3 bg-body rounded-4 border border-dashed">
      <i className={`bi ${icon} display-4 text-primary`} /><h5 className="mt-2">{title}</h5>
      <p className="text-body-secondary">{text}</p>{children}
    </div>
  );
}

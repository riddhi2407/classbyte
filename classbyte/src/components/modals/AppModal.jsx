// Bootstrap modal controlled by React state (show / hide).
export default function AppModal({ show, title, onClose, children, footer, size = '' }) {
  if (!show) return null;
  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
        <div className={`modal-dialog modal-dialog-scrollable modal-dialog-centered ${size}`}>
          <div className="modal-content border-0 shadow">
            <div className="modal-header"><h5 className="modal-title">{title}</h5><button className="btn-close" aria-label="Close" onClick={onClose} /></div>
            <div className="modal-body">{children}</div>
            {footer && <div className="modal-footer">{footer}</div>}
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}

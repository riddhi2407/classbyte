import AppModal from './AppModal';
export default function ConfirmationModal({ show, title = 'Are you sure?', message, confirmText = 'Delete', onConfirm, onCancel }) {
  return (
    <AppModal show={show} title={title} onClose={onCancel} footer={<><button className="btn btn-light" onClick={onCancel}>Cancel</button><button className="btn btn-danger" onClick={onConfirm}>{confirmText}</button></>}>
      <p className="mb-0">{message}</p>
    </AppModal>
  );
}

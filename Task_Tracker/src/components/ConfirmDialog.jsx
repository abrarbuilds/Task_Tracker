export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '400px', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)' }}>Confirm Action</h3>
        <p style={{ marginBottom: '30px' }}>{message}</p>
        <div className="modal-actions" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn-submit" style={{ backgroundColor: 'var(--color-pending)' }} onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}


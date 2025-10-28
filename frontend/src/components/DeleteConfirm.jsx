function DeleteConfirm({ show, title, onCancel, onConfirm }) {
  if (!show) return null
  return (
    <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card p-3" style={{ width: '420px' }}>
        <h5>Confirm Delete</h5>
        <p>Are you sure you want to delete <strong>{title}</strong>?</p>
        <div className="d-flex gap-2">
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirm

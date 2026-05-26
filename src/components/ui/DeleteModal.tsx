import './DeleteModal.css'

interface Props {
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void
  onCancel: () => void
}

const DeleteModal = ({  
  message, 
  confirmText , 
  cancelText, 
  onConfirm, 
  onCancel 
}: Props) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p className="modal-text">{message}</p>
        <div className="modal-actions">
          <button className="btn btn-primary modal-btn" onClick={onConfirm}>
            {confirmText}
          </button>
          <button className="btn btn-primary modal-btn" onClick={onCancel}>
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal
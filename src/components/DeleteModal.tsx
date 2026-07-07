import styles from './DeleteModal.module.css'

interface DeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
  isDeleting?: boolean
  error?: string | null
}

export function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  isDeleting = false,
  error = null,
}: DeleteModalProps) {
  if (!isOpen) return null

  async function handleConfirm() {
    if (isDeleting) return

    try {
      await onConfirm()
      onClose()
    } catch {
      // Mantém o modal aberto para exibir o erro vindo do React Query.
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div
        className={styles.card}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <h2 id="delete-modal-title" className={styles.title}>
          Are you sure you want to delete this item?
        </h2>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn-secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  )
}

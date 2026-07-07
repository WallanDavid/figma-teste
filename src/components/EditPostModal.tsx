import { useEffect, useState } from 'react'
import type { Post } from '../types/post'
import styles from './EditPostModal.module.css'

interface EditPostModalProps {
  isOpen: boolean
  onClose: () => void
  post: Post | null
  onSave: (title: string, content: string) => void | Promise<void>
  isSaving?: boolean
  error?: string | null
}

export function EditPostModal({
  isOpen,
  onClose,
  post,
  onSave,
  isSaving = false,
  error = null,
}: EditPostModalProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (isOpen && post) {
      setTitle(post.title)
      setContent(post.content)
    }
  }, [isOpen, post])

  if (!isOpen || !post) return null

  const canSave = title.trim().length > 0 && content.trim().length > 0

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSave || isSaving) return

    try {
      await onSave(title.trim(), content.trim())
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
        aria-labelledby="edit-modal-title"
      >
        <h2 id="edit-modal-title" className={styles.title}>
          Edit item
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            className="input-field"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Title"
          />

          <textarea
            className="textarea-field"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Content"
          />

          <div className={styles.actions}>
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!canSave || isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>

          {error && <p className={styles.error}>{error}</p>}
        </form>
      </div>
    </div>
  )
}

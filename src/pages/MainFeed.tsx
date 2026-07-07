import { useMemo, useState } from 'react'
import { DeleteModal } from '../components/DeleteModal'
import { EditPostModal } from '../components/EditPostModal'
import { usePosts } from '../hooks/usePosts'
import type { Post } from '../types/post'
import { formatRelativeTime } from '../utils/formatDate'
import { getUsername } from '../utils/username'

export function MainFeed() {
  const username = getUsername() ?? ''
  const {
    posts,
    isLoading,
    isError,
    createPost,
    updatePost,
    deletePost,
    createError,
    updateError,
    deleteError,
  } = usePosts()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  const canCreate = title.trim().length > 0 && content.trim().length > 0

  const sortedPosts = useMemo(
    () =>
      [...posts].sort(
        (a, b) =>
          new Date(b.created_datetime).getTime() -
          new Date(a.created_datetime).getTime(),
      ),
    [posts],
  )

  function handleCreatePost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canCreate || createPost.isPending) return

    createPost.mutate(
      {
        username,
        title: title.trim(),
        content: content.trim(),
      },
      {
        onSuccess: () => {
          setTitle('')
          setContent('')
        },
      },
    )
  }

  function handleOpenEditModal(post: Post) {
    setSelectedPost(post)
    setEditModalOpen(true)
  }

  function handleCloseEditModal() {
    setEditModalOpen(false)
    setSelectedPost(null)
  }

  function handleOpenDeleteModal(post: Post) {
    setSelectedPost(post)
    setDeleteModalOpen(true)
  }

  function handleCloseDeleteModal() {
    setDeleteModalOpen(false)
    setSelectedPost(null)
  }

  async function handleSaveEdit(editedTitle: string, editedContent: string) {
    if (!selectedPost) return

    await updatePost.mutateAsync({
      id: selectedPost.id,
      payload: {
        title: editedTitle,
        content: editedContent,
      },
    })
  }

  async function handleConfirmDelete() {
    if (!selectedPost) return

    await deletePost.mutateAsync(selectedPost.id)
  }

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-header px-4 py-6">
        <h1 className="m-0 text-left text-[22px] font-bold text-white">
          CodeLeap Network
        </h1>
      </header>

      <main className="mx-auto max-w-[800px] px-4 py-6 pb-12">
        <section className="card mb-6">
          <h2 className="mb-4 text-left text-[22px] font-bold text-black">
            What&apos;s on your mind?
          </h2>

          <form onSubmit={handleCreatePost}>
            <input
              className="input-field"
              type="text"
              placeholder="Hello world"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              disabled={createPost.isPending}
            />

            <textarea
              className="textarea-field"
              placeholder="Content here"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              disabled={createPost.isPending}
            />

            <button
              type="submit"
              className="btn-primary"
              disabled={!canCreate || createPost.isPending}
            >
              {createPost.isPending ? 'Creating...' : 'CREATE'}
            </button>
          </form>

          {createError && (
            <p className="mt-3 text-left text-sm text-red-600">{createError}</p>
          )}
        </section>

        {isLoading && (
          <p className="mb-4 text-left text-muted">Loading posts...</p>
        )}

        {isError && (
          <p className="mb-4 text-left text-sm text-red-600">
            Failed to load posts. Try again later.
          </p>
        )}

        <section className="flex flex-col gap-4">
          {!isLoading && !isError && sortedPosts.length === 0 && (
            <p className="text-left text-muted">No posts yet. Create the first one!</p>
          )}

          {sortedPosts.map((post) => {
            const isOwner = post.username === username

            return (
              <article key={post.id} className="card">
                <header className="flex items-start justify-between gap-3">
                  <h3 className="m-0 text-left text-[22px] font-bold text-black">
                    {post.title}
                  </h3>

                  {isOwner && (
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        className="cursor-pointer border-0 bg-transparent p-1 text-lg"
                        aria-label="Edit post"
                        onClick={() => handleOpenEditModal(post)}
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        className="cursor-pointer border-0 bg-transparent p-1 text-lg"
                        aria-label="Delete post"
                        onClick={() => handleOpenDeleteModal(post)}
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </header>

                <p className="my-2 text-left text-sm font-bold text-muted">
                  @{post.username} · {formatRelativeTime(post.created_datetime)}
                </p>
                <p className="m-0 whitespace-pre-wrap text-left text-lg text-black">
                  {post.content}
                </p>
              </article>
            )
          })}
        </section>
      </main>

      <EditPostModal
        isOpen={editModalOpen}
        onClose={handleCloseEditModal}
        post={selectedPost}
        onSave={handleSaveEdit}
        isSaving={updatePost.isPending}
        error={updateError}
      />

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        isDeleting={deletePost.isPending}
        error={deleteError}
      />
    </div>
  )
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import {
  createPost,
  deletePost,
  getPosts,
  updatePost,
} from '../api/posts'
import type { CreatePostPayload, UpdatePostPayload } from '../types/post'
import { getErrorMessage } from '../utils/getErrorMessage'

const POSTS_QUERY_KEY = ['posts'] as const

export function usePosts() {
  const queryClient = useQueryClient()
  const [createError, setCreateError] = useState<string | null>(null)
  const [updateError, setUpdateError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const postsQuery = useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: getPosts,
  })

  const createPostMutation = useMutation({
    mutationFn: (payload: CreatePostPayload) => createPost(payload),
    onSuccess: () => {
      setCreateError(null)
      queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY })
    },
    onError: (error) => {
      const message = getErrorMessage(error)
      setCreateError(message)
      console.error('[createPost]', message, error)
    },
  })

  const updatePostMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number
      payload: UpdatePostPayload
    }) => updatePost(id, payload),
    onSuccess: () => {
      setUpdateError(null)
      queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY })
    },
    onError: (error) => {
      const message = getErrorMessage(error)
      setUpdateError(message)
      console.error('[updatePost]', message, error)
    },
  })

  const deletePostMutation = useMutation({
    mutationFn: (id: number) => deletePost(id),
    onSuccess: () => {
      setDeleteError(null)
      queryClient.invalidateQueries({ queryKey: POSTS_QUERY_KEY })
    },
    onError: (error) => {
      const message = getErrorMessage(error)
      setDeleteError(message)
      console.error('[deletePost]', message, error)
    },
  })

  return {
    posts: postsQuery.data ?? [],
    isLoading: postsQuery.isLoading,
    isError: postsQuery.isError,
    queryError: postsQuery.error,
    createPost: createPostMutation,
    updatePost: updatePostMutation,
    deletePost: deletePostMutation,
    createError,
    updateError,
    deleteError,
  }
}

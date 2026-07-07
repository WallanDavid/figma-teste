import type {
  CreatePostPayload,
  Post,
  UpdatePostPayload,
} from '../types/post'
import { apiClient } from './client'

interface PostsResponse {
  results: Post[]
}

export async function getPosts(): Promise<Post[]> {
  const { data } = await apiClient.get<PostsResponse>('/')
  return data.results
}

export async function createPost(payload: CreatePostPayload): Promise<Post> {
  const { data } = await apiClient.post<Post>('/', payload)
  return data
}

export async function updatePost(
  id: number,
  payload: UpdatePostPayload,
): Promise<Post> {
  const { data } = await apiClient.patch<Post>(`/${id}/`, payload)
  return data
}

export async function deletePost(id: number): Promise<void> {
  await apiClient.delete(`/${id}/`)
}

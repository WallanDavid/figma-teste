import axios from 'axios'

export const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ?? 'https://dev.codeleap.co.uk/careers',
  headers: {
    'Content-Type': 'application/json',
  },
})

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { setUsername } from '../utils/username'

export function Signup() {
  const navigate = useNavigate()
  const [username, setUsernameInput] = useState('')
  const isValid = username.trim().length > 0

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedUsername = username.trim()
    if (!trimmedUsername) return

    setUsername(trimmedUsername)
    navigate('/feed')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-page p-6">
      <div className="card w-full max-w-[500px]">
        <h1 className="mb-6 text-left text-[22px] font-bold text-black">
          Welcome to CodeLeap network!
        </h1>

        <form onSubmit={handleSubmit}>
          <label
            className="mb-2 block text-left text-base font-bold text-black"
            htmlFor="username"
          >
            Please enter your username
          </label>

          <input
            id="username"
            className="input-field"
            type="text"
            value={username}
            onChange={(event) => setUsernameInput(event.target.value)}
            placeholder="John doe"
          />

          <button
            type="submit"
            className="btn-primary mt-6 min-w-[111px]"
            disabled={!isValid}
          >
            ENTER
          </button>
        </form>
      </div>
    </main>
  )
}

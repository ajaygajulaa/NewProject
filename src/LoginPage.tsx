import { useState, type FormEvent } from 'react'

type Props = { onSignIn: (username: string) => void }

export default function LoginPage({ onSignIn }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!username.trim() || !password) {
      setError('Username and password are required.')
      return
    }
    setError('')
    onSignIn(username.trim())
  }

  return (
    <main className="login-page">
      <div className="login-card">
      <h1>Log in</h1>
      <p className="login-subtitle">Welcome back. Enter your details to continue.</p>
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="username">Username</label>
        <input id="username" value={username} autoComplete="username" onChange={(e) => setUsername(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} />
        {error && <p role="alert" className="login-error">{error}</p>}
        <button type="submit">Sign in</button>
      </form>
      </div>
    </main>
  )
}

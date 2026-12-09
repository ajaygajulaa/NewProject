import { useState } from 'react'
import LoginPage from './LoginPage'

export default function App() {
  const [user, setUser] = useState<string | null>(null)
  const [count, setCount] = useState(0)

  if (user === null) {
    return <LoginPage onSignIn={setUser} />
  }

  return (
    <main>
      <h1>React + Vite</h1>
      <p>Signed in as {user}.</p>
      <button type="button" onClick={() => setUser(null)}>Sign out</button>
      <p>A small starting point for your next app.</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Count: {count}
      </button>
      <p>Edit <code>src/App.tsx</code> to get started.</p>
    </main>
  )
}

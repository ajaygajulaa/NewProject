import { useState } from 'react'
import HomePage from './HomePage'
import LoginPage from './LoginPage'

export default function App() {
  const [email, setEmail] = useState<string | null>(null)

  if (email === null) return <LoginPage onLogin={setEmail} />
  return <HomePage email={email} onLogout={() => setEmail(null)} />
}

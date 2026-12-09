type Props = { email: string; onLogout: () => void }

export default function HomePage({ email, onLogout }: Props) {
  return (
    <main>
      <h1>Home</h1>
      <p>Welcome, {email}</p>
      <button type="button" onClick={onLogout}>Log out</button>
    </main>
  )
}

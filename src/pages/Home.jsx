import { useAuth } from '../context/AuthContext'

function Home() {
  const { user, logout } = useAuth()

  return (
    <div>
      <h1>Bienvenido {user.name} 👋</h1>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  )
}

export default Home
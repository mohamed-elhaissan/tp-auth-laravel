import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

function Home() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await api.get('/user')
        setUser(res.data)
      } catch {
        localStorage.removeItem('token')
        navigate('/login', { replace: true })
      }
    }

    getUser()
  }, [navigate])

  const handleLogout = async () => {
    await api.post('/logout').catch(() => null)
    localStorage.removeItem('token')
    navigate('/login', { replace: true })
  }

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    )
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Mon Application</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </nav>

      <div className="container py-5">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">Bienvenue, {user.name} !</h1>
            <p className="text-muted mb-4">
              Vous êtes connecté. Cette page est accessible uniquement aux utilisateurs authentifiés.
            </p>

            <ul className="list-group">
              <li className="list-group-item">
                <strong>Nom :</strong> {user.name}
              </li>
              <li className="list-group-item">
                <strong>Email :</strong> {user.email}
              </li>
              <li className="list-group-item">
                <strong>Inscrit le :</strong> {new Date(user.created_at).toLocaleDateString('fr-FR')}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home

import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

const Navigation = () => {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">3D</span>
          <span className="logo-text">Visualisation</span>
        </Link>
        <div className="nav-links">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            Accueil
          </Link>
          <Link 
            to="/mentions-legales" 
            className={location.pathname === '/mentions-legales' ? 'nav-link active' : 'nav-link'}
          >
            Mentions Légales
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation


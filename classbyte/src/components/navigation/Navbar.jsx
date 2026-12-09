import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth(); const nav = useNavigate(); const loc = useLocation();
  // About and Contact are sections of the Home page: go home, then scroll.
  const goTo = (id) => { if (loc.pathname !== '/') nav('/'); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), loc.pathname === '/' ? 0 : 200); };
  return (
    <nav className="navbar navbar-expand-lg bg-body shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/"><i className="bi bi-mortarboard-fill me-2" />ClassByte</Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Menu"><span className="navbar-toggler-icon" /></button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            {[['classes', 'Classes'], ['learning', 'Learning'], ['quiz', 'Quiz']].map(([p, l]) => <li key={p} className="nav-item"><NavLink className="nav-link" to={'/' + p}>{l}</NavLink></li>)}
            <li className="nav-item"><button className="nav-link border-0 bg-transparent" onClick={() => goTo('about')}>About</button></li>
            <li className="nav-item"><button className="nav-link border-0 bg-transparent" onClick={() => goTo('contact')}>Contact</button></li>
            {user ? (
              <>
                <li className="nav-item"><Link className="btn btn-primary btn-sm ms-lg-2" to={user.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link></li>
                <li className="nav-item"><button className="btn btn-outline-secondary btn-sm ms-lg-1" onClick={() => { logout(); nav('/'); }}>Logout</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="btn btn-outline-primary btn-sm ms-lg-2" to="/auth">Login</Link></li>
                <li className="nav-item"><Link className="btn btn-primary btn-sm ms-lg-1" to="/auth" state={{ tab: 'register' }}>Register</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

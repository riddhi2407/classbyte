import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container"><div className="row g-4">
        <div className="col-md-5"><h5 className="fw-bold"><i className="bi bi-mortarboard-fill me-2" />ClassByte</h5><p className="text-secondary">Learn Smart. Track Progress. Grow Together. Computer learning for Class 1 to 8, in Marathi and Semi-English medium.</p></div>
        <div className="col-6 col-md-3"><h6>Explore</h6><ul className="list-unstyled"><li><Link className="link-secondary" to="/classes">Classes</Link></li><li><Link className="link-secondary" to="/learning">Learning Hub</Link></li><li><Link className="link-secondary" to="/quiz">Quiz Zone</Link></li></ul></div>
        <div className="col-6 col-md-4"><h6>Account</h6><ul className="list-unstyled"><li><Link className="link-secondary" to="/auth">Login</Link></li><li><Link className="link-secondary" to="/auth" state={{ tab: 'register' }}>Register</Link></li></ul></div>
      </div><hr className="border-secondary" /><small className="text-secondary">© 2026 ClassByte. Demo project – all student data is fictional.</small></div>
    </footer>
  );
}

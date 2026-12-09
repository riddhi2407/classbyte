import { Outlet, Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import StudentSidebar from '../components/navigation/StudentSidebar';
import EmptyState from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
export default function StudentLayout() {
  const { student, logout } = useAuth();
  return (
    <div className="bg-body-tertiary min-vh-100"><Navbar />
      <div className="container py-4"><div className="row g-4">
        <div className="col-lg-2"><StudentSidebar /></div>
        <div className="col-lg-10">{student ? <Outlet /> : <EmptyState icon="bi-person-x" title="Student record not found" text="This account was removed by a teacher."><Link to="/" className="btn btn-primary" onClick={logout}>Logout</Link></EmptyState>}</div>
      </div></div>
    </div>
  );
}

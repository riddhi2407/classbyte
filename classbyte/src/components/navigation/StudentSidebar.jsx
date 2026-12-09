import { NavLink } from 'react-router-dom';
const LINKS = [['/dashboard', 'Dashboard', 'bi-speedometer2'], ['/classes', 'Classes', 'bi-grid'], ['/learning', 'Learning Hub', 'bi-book'], ['/progress', 'My Progress', 'bi-graph-up'], ['/quiz', 'Quiz Zone', 'bi-patch-question']];
// Horizontal scroll pills on mobile, vertical sidebar on large screens.
export default function StudentSidebar() {
  return (
    <nav className="nav nav-pills flex-row flex-nowrap flex-lg-column overflow-auto gap-1 bg-body rounded-4 shadow-sm p-2">
      {LINKS.map(([to, l, i]) => <NavLink key={to} to={to} className="nav-link text-nowrap"><i className={`bi ${i} me-2`} />{l}</NavLink>)}
    </nav>
  );
}

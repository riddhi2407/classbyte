const ITEMS = [['overview', 'Overview', 'bi-speedometer2'], ['classes', 'Manage Classes', 'bi-grid'], ['lessons', 'Manage Lessons', 'bi-journal-text'], ['students', 'Students', 'bi-people'], ['reports', 'Reports', 'bi-bar-chart'], ['settings', 'Settings', 'bi-gear']];
export default function AdminSidebar({ sec, onChange }) {
  return (
    <div className="nav nav-pills flex-row flex-nowrap flex-lg-column overflow-auto gap-1 bg-body rounded-4 shadow-sm p-2">
      {ITEMS.map(([k, l, i]) => <button key={k} className={`nav-link text-start text-nowrap ${sec === k ? 'active' : ''}`} onClick={() => onChange(k)}><i className={`bi ${i} me-2`} />{l}</button>)}
    </div>
  );
}

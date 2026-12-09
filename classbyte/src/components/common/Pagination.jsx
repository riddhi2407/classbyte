export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pages"><ul className="pagination pagination-sm justify-content-center mb-0 flex-wrap">
      <li className={`page-item ${page === 1 ? 'disabled' : ''}`}><button className="page-link" onClick={() => onChange(page - 1)}>Prev</button></li>
      {[...Array(pages)].map((_, i) => <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}><button className="page-link" onClick={() => onChange(i + 1)}>{i + 1}</button></li>)}
      <li className={`page-item ${page === pages ? 'disabled' : ''}`}><button className="page-link" onClick={() => onChange(page + 1)}>Next</button></li>
    </ul></nav>
  );
}

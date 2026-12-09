// options: strings or [value, label] pairs
export default function FilterDropdown({ value, onChange, options, label }) {
  return (
    <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
    </select>
  );
}

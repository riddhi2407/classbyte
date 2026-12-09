export default function QuizQuestion({ q, index, selected, onSelect }) {
  return (
    <div><h5 className="mb-3">Q{index + 1}. {q.q}</h5>
      <div className="list-group">
        {q.options.map((o, i) => (
          <button key={i} className={`list-group-item list-group-item-action ${selected === i ? 'active' : ''}`} onClick={() => onSelect(i)}>
            <span className="fw-bold me-2">{'ABCD'[i]}.</span>{o}</button>
        ))}
      </div></div>
  );
}

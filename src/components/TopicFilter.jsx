import { LEVELS } from '../data/topics.jsx'

function TopicFilter({ level, onLevelChange, search, onSearchChange, resultCount }) {
  const options = [['all', 'Wszystkie'], ...Object.entries(LEVELS)]

  return (
    <div className="topic-filter">
      <h2>Teoria</h2>
      <div className="filter-row">
        <div className="filter-buttons" role="group" aria-label="Poziom">
          {options.map(([value, label]) => (
            <button
              key={value}
              className={`filter-btn ${level === value ? 'active' : ''}`}
              aria-pressed={level === value}
              onClick={() => onLevelChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="filter-search"
          placeholder="Szukaj tematu, np. sinus..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Szukaj tematu"
        />
      </div>
      <p className="filter-count">
        Znalezione tematy: <strong>{resultCount}</strong>
      </p>
    </div>
  )
}

export default TopicFilter

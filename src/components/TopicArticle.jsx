import { useState } from 'react'

function TopicArticle({ topic, onImageClick }) {
  const [showSolution, setShowSolution] = useState(false)

  return (
    <article id={topic.id} className="topic-section">
      <h3>{topic.title}</h3>
      <p>{topic.description}</p>
      {topic.image && (
        <img
          src={topic.image}
          alt={topic.imageAlt}
          className="theory-img"
          onClick={() => onImageClick({ src: topic.image, alt: topic.imageAlt })}
        />
      )}
      <div className="formula-box">{topic.formula}</div>
      <div className="example-box">
        <strong>Przykład:</strong>
        <p className="example-text">{topic.example}</p>
        <button className="btn-solution" onClick={() => setShowSolution(!showSolution)}>
          {showSolution ? 'Ukryj rozwiązanie' : 'Pokaż rozwiązanie'}
        </button>
        {showSolution && (
          <div className="solution-content">
            <strong>Rozwiązanie:</strong>
            {topic.solution.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default TopicArticle

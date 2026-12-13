function TopicArticle({ topic }) {
  return (
    <article id={topic.id} className="topic-section">
      <h3>{topic.title}</h3>
      <p>{topic.description}</p>
      {topic.image && <img src={topic.image} alt={topic.imageAlt} className="theory-img" />}
      <div className="formula-box">{topic.formula}</div>
      <div className="example-box">
        <strong>Przykład:</strong>
        <p className="example-text">{topic.example}</p>
        <button className="btn-solution">Pokaż rozwiązanie</button>
        <div className="solution-content hidden">
          <strong>Rozwiązanie:</strong>
          {topic.solution.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default TopicArticle

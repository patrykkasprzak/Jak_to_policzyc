import TopicArticle from './TopicArticle.jsx'

function TheorySection({ subject }) {
  return (
    <section id={subject.id} className="subject-section">
      <h2 className="subject-title">{subject.name}</h2>
      {subject.topics.map((topic) => (
        <TopicArticle key={topic.id} topic={topic} />
      ))}
    </section>
  )
}

export default TheorySection

import TopicArticle from './TopicArticle.jsx'

function TheorySection({ subject, topics, onImageClick }) {
  return (
    <section id={subject.id} className="subject-section">
      <h2 className="subject-title">{subject.name}</h2>
      {topics.map((topic) => (
        <TopicArticle key={topic.id} topic={topic} onImageClick={onImageClick} />
      ))}
    </section>
  )
}

export default TheorySection

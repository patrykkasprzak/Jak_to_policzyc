import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import CalculatorGame from './components/CalculatorGame.jsx'
import TopicFilter from './components/TopicFilter.jsx'
import TheorySection from './components/TheorySection.jsx'
import Lightbox from './components/Lightbox.jsx'
import Footer from './components/Footer.jsx'
import { subjects } from './data/topics.jsx'

const TABLES_URL =
  'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/wybrane_wzory_matematyczne_EM2023.pdf'

function matchesFilter(topic, subject, level, search) {
  const levelOk = level === 'all' || topic.level === level
  const text = search.trim().toLowerCase()
  const searchOk =
    text === '' ||
    topic.title.toLowerCase().includes(text) ||
    topic.navTitle.toLowerCase().includes(text) ||
    subject.name.toLowerCase().includes(text)
  return levelOk && searchOk
}

function App() {
  const [isDark, setIsDark] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)
  const [levelFilter, setLevelFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDark)
  }, [isDark])

  const closeLightbox = useCallback(() => setLightboxImage(null), [])

  const filteredSubjects = subjects
    .map((subject) => ({
      subject,
      topics: subject.topics.filter((t) => matchesFilter(t, subject, levelFilter, search)),
    }))
    .filter((item) => item.topics.length > 0)

  const resultCount = filteredSubjects.reduce((sum, item) => sum + item.topics.length, 0)

  const handleNavigate = (e, targetId) => {
    if (levelFilter === 'all' && search === '') return
    e.preventDefault()
    setLevelFilter('all')
    setSearch('')
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', `#${targetId}`)
    }, 0)
  }

  return (
    <>
      <Header title="Jak to policzyć" isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
      <main>
        <Navigation subjects={subjects} onNavigate={handleNavigate} />
        <CalculatorGame />
        <section id="teoria-tresc" className="theory-content">
          <TopicFilter
            level={levelFilter}
            onLevelChange={setLevelFilter}
            search={search}
            onSearchChange={setSearch}
            resultCount={resultCount}
          />
          {filteredSubjects.map(({ subject, topics }) => (
            <TheorySection
              key={subject.id}
              subject={subject}
              topics={topics}
              onImageClick={setLightboxImage}
            />
          ))}
          {resultCount === 0 && (
            <p className="no-results">Brak tematów pasujących do filtra. Zmień poziom albo wyszukiwaną frazę.</p>
          )}
        </section>
        <Lightbox image={lightboxImage} onClose={closeLightbox} />
      </main>
      <Footer year={2026} tablesUrl={TABLES_URL} />
    </>
  )
}

export default App

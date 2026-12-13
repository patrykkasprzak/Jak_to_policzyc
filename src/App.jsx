import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import CalculatorGame from './components/CalculatorGame.jsx'
import TheorySection from './components/TheorySection.jsx'
import Lightbox from './components/Lightbox.jsx'
import Footer from './components/Footer.jsx'
import { subjects } from './data/topics.jsx'

const TABLES_URL =
  'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/wybrane_wzory_matematyczne_EM2023.pdf'

function App() {
  const [isDark, setIsDark] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDark)
  }, [isDark])

  const closeLightbox = useCallback(() => setLightboxImage(null), [])

  return (
    <>
      <Header title="Jak to policzyć" isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
      <main>
        <Navigation subjects={subjects} />
        <CalculatorGame />
        <section id="teoria-tresc" className="theory-content">
          {subjects.map((subject) => (
            <TheorySection
              key={subject.id}
              subject={subject}
              topics={subject.topics}
              onImageClick={setLightboxImage}
            />
          ))}
        </section>
        <Lightbox image={lightboxImage} onClose={closeLightbox} />
      </main>
      <Footer year={2026} tablesUrl={TABLES_URL} />
    </>
  )
}

export default App

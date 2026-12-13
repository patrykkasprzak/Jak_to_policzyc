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
  return (
    <>
      <Header title="Jak to policzyć" />
      <main>
        <Navigation subjects={subjects} />
        <CalculatorGame />
        <section id="teoria-tresc" className="theory-content">
          {subjects.map((subject) => (
            <TheorySection key={subject.id} subject={subject} />
          ))}
        </section>
        <Lightbox />
      </main>
      <Footer year={2026} tablesUrl={TABLES_URL} />
    </>
  )
}

export default App

import AccordionItem from './AccordionItem.jsx'
import { LEVELS } from '../data/topics.jsx'

function Navigation({ subjects, onNavigate }) {
  return (
    <nav className="theory-nav" aria-label="Menu teorii">
      <ul className="accordion-menu">
        <AccordionItem title="Teoria" href="#teoria-tresc" className="accordion-item main-accordion">
          <ul className="subject-list">
            {subjects.map((subject) => (
              <AccordionItem
                key={subject.id}
                title={subject.name}
                href={`#${subject.id}`}
                onLinkClick={(e) => onNavigate(e, subject.id)}
                className="accordion-item subject-item"
              >
                <ul className="level-list">
                  {Object.entries(LEVELS).map(([levelKey, levelName]) => {
                    const topics = subject.topics.filter((t) => t.level === levelKey)
                    if (topics.length === 0) return null
                    return (
                      <AccordionItem key={levelKey} title={levelName} buttonClass="level-btn">
                        <ul className="topic-list show">
                          {topics.map((topic) => (
                            <li key={topic.id}>
                              <a href={`#${topic.id}`} onClick={(e) => onNavigate(e, topic.id)}>
                                {topic.navTitle}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </AccordionItem>
                    )
                  })}
                </ul>
              </AccordionItem>
            ))}
          </ul>
        </AccordionItem>
      </ul>
    </nav>
  )
}

export default Navigation

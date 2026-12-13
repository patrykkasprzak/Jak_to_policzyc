import { useState } from 'react'

function AccordionItem({ title, href, onLinkClick, buttonClass = 'accordion-btn', className = '', children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li className={className}>
      <div className="accordion-header">
        {href ? (
          <a href={href} className="subject-link" onClick={onLinkClick}>{title}</a>
        ) : (
          <span className="subject-link">{title}</span>
        )}
        <button
          className={`${buttonClass} ${isOpen ? 'active' : ''}`}
          aria-label={`${isOpen ? 'Zwiń' : 'Rozwiń'}: ${title}`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        ></button>
      </div>
      <div className={`accordion-content ${isOpen ? 'show' : ''}`}>{children}</div>
    </li>
  )
}

export default AccordionItem

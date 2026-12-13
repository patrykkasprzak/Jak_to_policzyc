function AccordionItem({ title, href, buttonClass = 'accordion-btn', className = '', children }) {
  return (
    <li className={className}>
      <div className="accordion-header">
        {href ? (
          <a href={href} className="subject-link">{title}</a>
        ) : (
          <span className="subject-link">{title}</span>
        )}
        <button className={buttonClass} aria-label={`Rozwiń: ${title}`}></button>
      </div>
      <div className="accordion-content">{children}</div>
    </li>
  )
}

export default AccordionItem

import { useEffect } from 'react'

function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      id="lightbox"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <span id="lightbox-close" onClick={onClose} role="button" aria-label="Zamknij">
        &times;
      </span>
      <img id="lightbox-img" src={image.src} alt={image.alt} />
    </div>
  )
}

export default Lightbox

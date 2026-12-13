function Header({ title, isDark, onToggleTheme }) {
  return (
    <header className="main-header">
      <h1>{title}</h1>
      <div className="header-actions">
        <a href="#top" className="btn-top">Powrót na górę</a>
        <button id="theme-toggle" aria-label="Zmień motyw" onClick={onToggleTheme}>
          {isDark ? '☀️ Jasny motyw' : '🌓 Ciemny motyw'}
        </button>
      </div>
    </header>
  )
}

export default Header

function Footer({ year, tablesUrl }) {
  return (
    <footer>
      <p>&copy; {year} Jak to policzyć. Projekt edukacyjny.</p>
      <p>
        <a href={tablesUrl} target="_blank" rel="noreferrer">
          Tablice matematyczne CKE (PDF)
        </a>
      </p>
    </footer>
  )
}

export default Footer

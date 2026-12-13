const OPERATIONS = [
  { value: 'add', label: 'Dodawanie' },
  { value: 'subtract', label: 'Odejmowanie' },
  { value: 'multiply', label: 'Mnożenie' },
  { value: 'divide', label: 'Dzielenie' },
  { value: 'power', label: 'Potęgowanie' },
  { value: 'root', label: 'Pierwiastkowanie' },
]

function CalculatorGame() {
  return (
    <section id="gra-kalkulator" className="game-section">
      <h2>Kalkulator</h2>
      <div className="game-config">
        <div className="config-group">
          <label>Wybierz działania w grze:</label>
          <div className="checkbox-group">
            {OPERATIONS.map((op) => (
              <label key={op.value}>
                <input type="checkbox" defaultChecked={op.value === 'add' || op.value === 'subtract'} />{' '}
                {op.label}
              </label>
            ))}
          </div>
        </div>
        <div className="config-group">
          <label htmlFor="time-limit">Czas na odpowiedź:</label>
          <div className="time-input-row">
            <select id="time-limit">
              <option value="0">Nieograniczony</option>
              <option value="20">20 sekund</option>
              <option value="15">15 sekund</option>
              <option value="10">10 sekund</option>
              <option value="custom">Własny...</option>
            </select>
          </div>
        </div>
      </div>
      <div className="game-instructions">
        <h3>Jak wpisywać wyniki?</h3>
        <ul>
          <li>Ułamki zwykłe wpisuj używając ukośnika, np. <code>1/2</code></li>
          <li>Pierwiastki kwadratowe zapisuj jako "sqrt", np. √3 wpisz jako <code>sqrt(3)</code></li>
          <li>Pierwiastki sześcienne i wyższych stopni zapisuj potęgą, np. ∛8 jako <code>8^(1/3)</code></li>
        </ul>
      </div>
      <button className="btn-primary">Rozpocznij grę</button>
    </section>
  )
}

export default CalculatorGame

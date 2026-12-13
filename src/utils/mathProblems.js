const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export function generateMathProblem(operations) {
  const op = operations[Math.floor(Math.random() * operations.length)]

  switch (op) {
    case 'add': {
      const a = random(1, 50)
      const b = random(1, 50)
      return { question: `${a} + ${b}`, answer: String(a + b) }
    }
    case 'subtract': {
      const a = random(20, 69)
      const b = random(1, 20)
      return { question: `${a} - ${b}`, answer: String(a - b) }
    }
    case 'multiply': {
      const a = random(2, 13)
      const b = random(2, 13)
      return { question: `${a} * ${b}`, answer: String(a * b) }
    }
    case 'divide': {
      const b = random(2, 13)
      const result = random(2, 13)
      return { question: `${b * result} / ${b}`, answer: String(result) }
    }
    case 'power': {
      const num = random(1, 10)
      const pow = random(2, 3)
      return { question: `${num}^${pow}`, answer: String(num ** pow) }
    }
    case 'root':
    default: {
      const num = random(1, 10)
      if (Math.random() > 0.5) {
        return { question: `${num ** 3}^(1/3)`, answer: String(num) }
      }
      return { question: `sqrt(${num * num})`, answer: String(num) }
    }
  }
}

import pitagorasImg from '../assets/pitagoras.jpg'
import poleTrojkataImg from '../assets/pole_trojkata.png'
import twierdzenieSinusowImg from '../assets/twierdzenie_sinusow.png'
import alfaImg from '../assets/alfa.png'
import sinusImg from '../assets/sinus.png'

export const LEVELS = {
  podstawa: 'Podstawa',
  rozszerzenie: 'Rozszerzenie',
}

export const subjects = [
  {
    id: 'dzial-geometria',
    name: 'Geometria',
    topics: [
      {
        id: 'pitagoras',
        title: 'Twierdzenie Pitagorasa',
        navTitle: 'Twierdzenie Pitagorasa',
        level: 'podstawa',
        description:
          'W dowolnym trójkącie prostokątnym suma kwadratów długości przyprostokątnych jest równa kwadratowi długości przeciwprostokątnej.',
        image: pitagorasImg,
        imageAlt: 'Trójkąt prostokątny z oznaczeniami a, b, c',
        formula: <>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></>,
        example:
          'Oblicz długość przeciwprostokątnej w trójkącie prostokątnym, jeśli przyprostokątne mają długości 3 cm i 4 cm.',
        solution: [
          <>a = 3, b = 4</>,
          <>3<sup>2</sup> + 4<sup>2</sup> = c<sup>2</sup></>,
          <>9 + 16 = c<sup>2</sup></>,
          <>25 = c<sup>2</sup></>,
          <>c = 5 cm</>,
        ],
      },
      {
        id: 'pole-trojkata',
        title: 'Pole trójkąta',
        navTitle: 'Pole trójkąta',
        level: 'podstawa',
        description:
          'Podstawowy wzór na pole trójkąta wykorzystuje długość jednej z jego podstaw oraz opuszczoną na nią wysokość.',
        image: poleTrojkataImg,
        imageAlt: 'Trójkąt z zaznaczoną wysokością h i podstawą a',
        formula: <>P = ½ · a · h</>,
        example:
          'Podstawa trójkąta ma długość 10 cm, a wysokość opuszczona na tę podstawę wynosi 5 cm. Oblicz pole.',
        solution: [<>P = ½ · 10 · 5</>, <>P = 5 · 5 = 25 cm<sup>2</sup></>],
      },
      {
        id: 'twierdzenie-sinusow',
        title: 'Twierdzenie sinusów',
        navTitle: 'Twierdzenie sinusów',
        level: 'rozszerzenie',
        description:
          'Stosunek długości boku trójkąta do sinusa kąta leżącego naprzeciwko tego boku jest stały i równy średnicy okręgu opisanego na tym trójkącie.',
        image: twierdzenieSinusowImg,
        imageAlt: 'Trójkąt wpisany w okrąg z promieniami R',
        formula: <>a / sin(α) = b / sin(β) = c / sin(γ) = 2R</>,
        example:
          'W trójkącie bok o długości 6 leży naprzeciwko kąta 30°. Oblicz promień okręgu opisanego na tym trójkącie.',
        solution: [
          <>a = 6, α = 30°</>,
          <>6 / sin(30°) = 2R</>,
          <>6 / (½) = 2R</>,
          <>12 = 2R</>,
          <>R = 6</>,
        ],
      },
    ],
  },
  {
    id: 'dzial-algebra',
    name: 'Algebra',
    topics: [
      {
        id: 'wzory-skroconego-mnozenia',
        title: 'Wzory skróconego mnożenia',
        navTitle: 'Wzory skróconego mnożenia',
        level: 'podstawa',
        description:
          'Wzory te pozwalają na szybsze wykonywanie obliczeń algebraicznych, takich jak potęgowanie sum i różnic oraz rozkładanie wielomianów na czynniki.',
        formula: (
          <>
            Kwadrat sumy: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>
            <br />
            Kwadrat różnicy: (a - b)<sup>2</sup> = a<sup>2</sup> - 2ab + b<sup>2</sup>
            <br />
            Różnica kwadratów: a<sup>2</sup> - b<sup>2</sup> = (a - b)(a + b)
          </>
        ),
        example: (
          <>
            Zastosuj wzór na kwadrat sumy, aby obliczyć (x + 3)<sup>2</sup>.
          </>
        ),
        solution: [
          <>a = x, b = 3</>,
          <>(x + 3)<sup>2</sup> = x<sup>2</sup> + 2 · x · 3 + 3<sup>2</sup></>,
          <>(x + 3)<sup>2</sup> = x<sup>2</sup> + 6x + 9</>,
        ],
      },
    ],
  },
  {
    id: 'dzial-kombinatoryka',
    name: 'Kombinatoryka',
    topics: [
      {
        id: 'regula-mnozenia',
        title: 'Reguła mnożenia',
        navTitle: 'Reguła mnożenia i dodawania',
        level: 'podstawa',
        description: (
          <>
            Jeśli pierwszą czynność możemy wykonać na n<sub>1</sub> sposobów, drugą na n<sub>2</sub>{' '}
            sposobów, a k-tą na n<sub>k</sub> sposobów, to wszystkie czynności razem możemy wykonać
            na podaną liczbę sposobów.
          </>
        ),
        formula: <>N = n<sub>1</sub> · n<sub>2</sub> · ... · n<sub>k</sub></>,
        example:
          'W szafie znajdują się 3 różne koszule oraz 4 różne pary spodni. Na ile sposobów można ubrać zestaw składający się z jednej koszuli i jednych spodni?',
        solution: [<>N = 3 · 4 = 12 sposobów</>],
      },
      {
        id: 'dwumian-newtona',
        title: 'Sześcian sumy i różnicy (Dwumian Newtona)',
        navTitle: 'Dwumian Newtona',
        level: 'rozszerzenie',
        description: 'Szczególne przypadki rozwinięcia dwumianu Newtona dla potęgi trzeciej.',
        formula: (
          <>
            (a + b)<sup>3</sup> = a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup>
            <br />
            (a - b)<sup>3</sup> = a<sup>3</sup> - 3a<sup>2</sup>b + 3ab<sup>2</sup> - b<sup>3</sup>
          </>
        ),
        example: <>Rozwiń wyrażenie (x + 2)<sup>3</sup>.</>,
        solution: [
          <>(x + 2)<sup>3</sup> = x<sup>3</sup> + 3 · x<sup>2</sup> · 2 + 3 · x · 2<sup>2</sup> + 2<sup>3</sup></>,
          <>(x + 2)<sup>3</sup> = x<sup>3</sup> + 6x<sup>2</sup> + 12x + 8</>,
        ],
      },
    ],
  },
  {
    id: 'dzial-trygonometria',
    name: 'Trygonometria',
    topics: [
      {
        id: 'funkcje-kat-ostry',
        title: 'Funkcje kąta ostrego',
        navTitle: 'Funkcje kąta ostrego',
        level: 'podstawa',
        description:
          'Funkcje trygonometryczne w trójkącie prostokątnym definiuje się jako stosunki długości odpowiednich boków.',
        image: alfaImg,
        imageAlt: 'Trójkąt prostokątny z zaznaczonym kątem ostrym',
        formula: (
          <>
            sin(α) = a / c<br />
            cos(α) = b / c<br />
            tg(α) = a / b
          </>
        ),
        example:
          'Długości przyprostokątnych trójkąta prostokątnego to 6 i 8, a przeciwprostokątnej 10. Oblicz sinus kąta leżącego naprzeciwko boku o długości 6.',
        solution: [<>a = 6, c = 10</>, <>sin(α) = 6 / 10 = 0.6</>],
      },
      {
        id: 'rownania-trygonometryczne',
        title: 'Równania trygonometryczne - sinus',
        navTitle: 'Równania trygonometryczne',
        level: 'rozszerzenie',
        description:
          'Funkcja sinus przyjmuje wartości z przedziału od -1 do 1, a jej wykres ma charakter okresowy (powtarza się co 360°). Równania z sinusem zazwyczaj posiadają nieskończenie wiele rozwiązań lub określoną ich liczbę w zadanym przedziale.',
        image: sinusImg,
        imageAlt: 'Wykres sinusoidy ilustrujący powtarzalność wartości funkcji sinus',
        formula: <>sin(x) = y<sub>0</sub></>,
        example: 'Rozwiąż równanie sin(x) = ½ dla kątów z przedziału <0°, 360°>.',
        solution: [
          <>sin(30°) = ½</>,
          <>sin(180° - x) = sin(x)</>,
          <>x<sub>1</sub> = 30°</>,
          <>x<sub>2</sub> = 180° - 30° = 150°</>,
        ],
      },
    ],
  },
]

\# Jak to policzyć



Edukacyjna strona internetowa łącząca kompendium wiedzy matematycznej z grą ćwiczącą szybkie liczenie. Projekt jest rozwinięciem wcześniejszej wersji napisanej w czystym HTML, CSS i JavaScript, przepisanej na React z automatycznym wdrażaniem na GitHub Pages.



\## Funkcjonalności

\- \*\*Teoria (akordeon):\*\* wzory i przykłady z podziałem na działy (Geometria, Algebra, Kombinatoryka, Trygonometria) i poziomy.

\- \*\*Interaktywne przykłady:\*\* rozwiązanie można odkryć po samodzielnej próbie.

\- \*\*Gra „Kalkulator”:\*\* losowe działania, limit czasu i punktacja.

\- \*\*Lightbox:\*\* powiększanie ilustracji.

\- \*\*Motyw jasny / ciemny.\*\*

\- \*\*Filtrowanie tematów\*\* według poziomu i wyszukiwanie po nazwie (nowość w wersji React).

\- \*\*Responsywność:\*\* widok na komputer i telefon.



\## Technologie

\- React, JSX, JavaScript

\- HTML5, CSS3

\- Node.js, npm, Vite

\- Git, GitHub, GitHub Actions, GitHub Pages



\## Uruchomienie lokalne

Wymagany Node.js w wersji 20.19 lub nowszej.



&#x20;   git clone https://github.com/patrykkasprzak/Jak\_to\_policzyc.git

&#x20;   cd Jak\_to\_policzyc

&#x20;   npm install

&#x20;   npm run dev



Budowanie wersji produkcyjnej: `npm run build`



\## Wdrażanie

Każdy push do gałęzi `main` uruchamia workflow GitHub Actions (`.github/workflows/deploy.yml`), który instaluje zależności, buduje projekt i publikuje go na GitHub Pages.



\## Linki

\- Repozytorium: https://github.com/patrykkasprzak/Jak\_to\_policzyc

\- Strona: https://patrykkasprzak.github.io/Jak\_to\_policzyc/


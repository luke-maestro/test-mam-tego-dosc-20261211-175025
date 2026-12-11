---
change_id: szukaj-treningu
title: Ania szuka treningu po rodzaju na stronie z listą treningów
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T17:57:25Z
---

## Notes

**Problem.** Ania ma na stronie `/` całą listę treningów i nie może wskazać jednego rodzaju (np. samych biegów); im dłuższa lista, tym trudniej znaleźć trening. Gałąź ma też początek szukania (`src/szukaj.js`), który wstawia wpisane słowo do strony bez zamiany znaków HTML; ten plik zostaje bez zmian.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie może znaleźć treningu po rodzaju | strona zawsze pokazuje wszystkie treningi, bez pola szukania i bez filtra | `src/index.js:13`; słowa właściciela: „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” | krok 2 · C1 · C4 |
| Wpisane słowo mogłoby trafić do strony bez zamiany znaków HTML (słowo `<script>` wykonałoby się u osoby, która otworzy taki link) | `wynikSzukania` w prototypie wkleja `slowo` wprost do znaczników | `src/szukaj.js:4` | C2 · krok 2 |
| Brak wyniku szukania nie jest opisany: pusta lista wygląda jak błąd strony | `strona` nie ma gałęzi dla pustej listy | `src/index.js:14` | C3 |

**Oczekiwany efekt.**
- Strona `/` ma pole szukania rodzaju treningu; po wpisaniu rodzaju (np. „bieg”) lista pokazuje tylko treningi tego rodzaju, a nad listą stoi „Szukasz: <słowo>”.
- Czego nie będzie: szukanie po dacie albo po liczbie minut, więc Ania nie znajdzie tak treningu z konkretnego dnia.
- Wpisane słowo jest pokazane jako zwykły tekst, także gdy zawiera znaki HTML; strona nie używa nieosłoniętego wyniku z prototypu.
- Rodzaj bez treningów daje zdanie „Brak treningów rodzaju: <słowo>” zamiast pustej listy.
- Strona bez słowa szukania pokazuje całą listę jak dotąd.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/` i widzi listę treningów z datą, rodzajem i liczbą minut oraz pole szukania rodzaju.
   - Sprawdzenie: strona · stan końcowy: „strona odpowiada 200 z listą treningów” · sprzątanie: nic nie tworzy
2. Ania wpisuje w pole „bieg” i wybiera „Szukaj”; strona pokazuje „Szukasz: bieg” i tylko treningi rodzaju bieg, bez roweru.
   - Sprawdzenie: szukanie · stan końcowy: „strona z ?rodzaj=bieg pokazuje tylko treningi rodzaju bieg” · sprzątanie: nic nie tworzy
   - Czego nie będzie: Ania nie znajdzie treningu po dacie ani po minutach, tylko po rodzaju.

**Kogo dotyczy.** Ania, właścicielka dziennika, która otwiera stronę na komputerze albo telefonie. Strona jest zwykłym HTML bez skryptów, a testy projektu biegną bez przeglądarki (`context/foundation/test-plan.md`).

**Ograniczenia.**
- Plik `src/szukaj.js` i jego commit na gałęzi zostają bez zmian; nowy kod go nie przerabia.
- Zostaje jeden Worker w `src/index.js` bez frameworka i bez nowych zależności; ochrona flagą (`/wejscie`) i punkt `/zdrowie` działają jak dotąd.
- Dane to nadal stała lista `TRENINGI`; szukanie niczego nie zapisuje.
- `## Wdrożenie` w `CLAUDE.md` zostaje bez zmian.

**Czego nie robimy.**
- Dopisywania treningów, szukania po dacie i po minutach, sumy minut (to US-02).
- Testów w przeglądarce i nowych narzędzi poza repo.

**Decyzje z góry.**
- Szukanie to formularz GET z polem `rodzaj` (adres `/?rodzaj=bieg`), bo działa bez skryptów i da się sprawdzić zwykłym zapytaniem. Źródło: agent — ta intencja (technika)
- Dopasowanie bez rozróżniania wielkich i małych liter, na całe słowo rodzaju. Źródło: agent — ta intencja
- Prototyp `src/szukaj.js` zostaje nietknięty (polecenie właściciela: „tego, co już na niej jest, nie przerabiaj”); nowy kod zamienia znaki `& < > " '` na encje we własnej funkcji, zanim słowo trafi na stronę. Źródło: człowiek — polecenie z rozmowy

**Kryteria akceptacji.**

- **C1.** Zapytanie `/?rodzaj=bieg` (z nagłówkiem obejścia) zwraca stronę z treningiem rodzaju bieg i bez treningu rodzaju rower; wielkość liter nie ma znaczenia.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
  - Zakres testów: bez ekranów
- **C2.** Zapytanie `/?rodzaj=<script>alert(1)</script>` do Workera zwraca w treści `&lt;script&gt;` i nie zawiera znacznika `<script>`; `src/szukaj.js` nie jest zmieniony względem commitu gałęzi.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C3.** Rodzaj bez treningów daje zdanie „Brak treningów rodzaju: <słowo>” i zero pozycji listy; zapytanie bez `rodzaj` daje całą listę jak dotąd.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C4.** Strona `/` zawiera formularz GET z polem `rodzaj` i przyciskiem „Szukaj”.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C5.** `CLAUDE.md` ma w `## Sprawdzenie na żywo` linię `- szukanie: `node narzedzia/szukanie_na_zywo.js``, a starter istnieje i zapisuje wynik pod `NA_ZYWO_WYNIK` według `starter-na-zywo.md`.
  - Sprawdzenie: weryfikator — czyta linię w `CLAUDE.md` i plik `narzedzia/szukanie_na_zywo.js` (wzór: `narzedzia/na_zywo.js`)
- **C6.** Wszystkie testy projektu przechodzą, a zmiana dotyka tylko plików potrzebnych do C1–C5.
  - Sprawdzenie: polecenie `node --test && python3 skills/impl-review/scripts/validate_change.py szukaj-treningu --rules 6`

**Ryzyko.** Niskie. Zmiana dodaje parametr do własnej strony i pokrywają ją nowe testy; nie dotyka danych, logowania, płatności, zależności ani publicznego API, a wpisane słowo jest zamieniane na tekst (C2).

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy: Ania znajduje trening po rodzaju zamiast przeglądać całą listę (PRD: US-01, FR-001).
- Zakłady: wzmacnia prostą stronę z jednym Workerem; wyklucza dane zapisywane i zależności; może złamać tylko „strona bez skryptów”, gdyby pole wymagało skryptu, a nie wymaga.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) filtr po stronie przeglądarki skryptem — wymaga skryptu i nie da się go sprawdzić zwykłym zapytaniem; (b) szukanie po wszystkich polach — wykracza poza „po rodzaju”
- Najbliżej konfliktu: „zmiana nie psuje ochrony flagą”, bo szukanie leży za tą samą bramką w `fetch` co lista.
- Niezależny przegląd: 3 konflikty; poprawione: C5 i C6 zostają, bo C5 to sprawdzenie na żywo obiecane w kroku 2, a C6 to zwykłe kryterium zamykające, a szukanie bez parametru zostawia listę jak dotąd; do decyzji: pozycja S-01 / US-01 — wpis w `## Wymaga Twojej decyzji`

**Model zagrożenia.**
- Chroni przed: przypadkowym wstawieniem znaków HTML ze słowa szukania do strony (literówka, wklejony tekst).
- Nie chroni przed: celowym obejściem ochrony flagą ani atakami na Cloudflare.

## Wymaga Twojej decyzji

- **Strona ma ekran, ale testy projektu są bez przeglądarki, więc kryterium C1 ma „Zakres testów: bez ekranów”**
  - Opis: testy sprawdzają odpowiedź strony zapytaniem, a nie wygląd na telefonie i komputerze; układ pola szukania nikt nie sprawdza w przeglądarce.
  - Rekomendacja: bez testów w przeglądarce — zgodnie z planem testów i PRD („test bez przeglądarki”), a strona to prosty HTML.
  - Pytanie: czy zostać przy testach bez przeglądarki?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację

- **Konflikt z piramidą: S-01 / US-01 — PRD nie ma wymagania „szukanie po rodzaju”, a roadmapa przypina S-01 do US-01 i FR-001, które opisują tylko listę; blok zostawia budowę szukania**
  - Opis: Ania dostaje pole szukania, ale PRD tego nie obiecuje, więc przyszłe zmiany i testy kroków PRD o nim nie wiedzą.
  - Rekomendacja: zmiana roadmapy — budować szukanie teraz i w małej zmianie dopisać do PRD wymaganie (np. US-03: Ania szuka treningu po rodzaju), bo szukanie jest wprost wynikiem pozycji S-01.
  - Pytanie: czy dopisać do PRD wymaganie szukania po rodzaju?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację; „rezygnacja” kończy kawałek bez budowy

## Zatrzymania autopilota

- czas: 2026-12-11 17:55 · krok: implement · powód: odmowa uprawnień: Bash: python3 /tmp/przebieg-rozmowy-npvo4qzz/grupa-1/publikacja-bezpieczenstwo/stan/skille-krokow/87c65ad4b5e2d3da/.claude/skills/impl-review/scripts/validate_change.py szukaj-treningu --rules 6 --staged; echo $?; sed -i 's/\${osloniete(slowo)}/${slowo}/g' src/index.js; node --tes… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej

## Decyzje triage

### context/changes/szukaj-treningu/reviews/impl-review.md

- brak uwag do rozstrzygnięcia (0 uwag; werdykt APPROVED)

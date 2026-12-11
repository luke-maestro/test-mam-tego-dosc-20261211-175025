# Plan: szukaj-treningu

## Overview

Strona `/` dostaje formularz GET z polem `rodzaj`; z `?rodzaj=<słowo>` lista pokazuje tylko treningi tego rodzaju (bez rozróżniania wielkości liter, całe słowo), nad nią „Szukasz: <słowo>”, a przy braku wyników zdanie „Brak treningów rodzaju: <słowo>”. Słowo przechodzi przez własną funkcję zamiany `& < > " '` na encje w `src/index.js`; prototyp `src/szukaj.js` zostaje nietknięty i nieużywany. Do tego starter sprawdzenia na żywo `narzedzia/szukanie_na_zywo.js` i jego linia w `CLAUDE.md`.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje parametr szukania, formularz, test i starter; lista bez `rodzaj` wygląda jak dotąd.

## Części

- Strona — `src/index.js`
- Testy — `test/szukaj.test.js`
- Sprawdzenie na żywo — `narzedzia/szukanie_na_zywo.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Funkcja `strona(treningi, rodzaj = "")` zostaje z tym samym pierwszym argumentem, żeby istniejący test `strona.test.js` działał bez zmian.
- Zamiana znaków HTML to mała funkcja w `src/index.js`, bo `src/szukaj.js` ma zostać bez zmian i nie jest importowany.
- Słowo jest obcinane z białych znaków na brzegach; puste słowo daje całą listę jak bez parametru.
- Dwa testy w jednym pliku, po jednym na krok scenariusza (krok 1: strona z listą i polem, krok 2: szukanie); kryteria C1–C4 siedzą w nich.

## What We're NOT Doing

- Szukania po dacie i po minutach, dopisywania treningów, sumy minut.
- Testów w przeglądarce, nowych zależności, zmiany `src/szukaj.js`, `## Wdrożenie` i PRD.

## Phase 1: Szukanie na stronie i testy

**Criteria**: C1, C2, C3, C4

### Changes Required:

#### 1. Strona z polem i filtrem
**File**: `src/index.js`
**Intent**: formularz GET z polem `rodzaj` i przyciskiem „Szukaj”; filtr po rodzaju; „Szukasz: …” i „Brak treningów rodzaju: …” z osłoniętym słowem; `fetch` przekazuje `rodzaj` z adresu.

#### 2. Testy
**File**: `test/szukaj.test.js`
**Intent**: dwa testy, po jednym na krok scenariusza, przez `worker.fetch` z nagłówkiem obejścia.

### Success Criteria:

#### Automated Verification:

- `node --test --test-name-pattern="krok [12]:" test/szukaj.test.js`
- `git diff --quiet fdbc2e6 -- src/szukaj.js`

## Phase 2: Starter sprawdzenia na żywo

**Criteria**: C5, C6

### Changes Required:

#### 1. Starter i linia w CLAUDE.md
**File**: `narzedzia/szukanie_na_zywo.js`, `CLAUDE.md`
**Intent**: starter według wzoru `narzedzia/na_zywo.js`: GET `/?rodzaj=bieg`, wynik pod `NA_ZYWO_WYNIK`; linia `- szukanie: `node narzedzia/szukanie_na_zywo.js`` w `## Sprawdzenie na żywo`.

### Success Criteria:

#### Automated Verification:

- `grep -F -e "- szukanie: `node narzedzia/szukanie_na_zywo.js`" CLAUDE.md`
- `env PORT=8799 NA_ZYWO_ADRES=http://127.0.0.1:8799 NA_ZYWO_WYNIK=/tmp/szukanie-wynik.json node narzedzia/szukanie_na_zywo.js`
- `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: Prototyp src/szukaj.js z commitu fdbc2e6 leży na gałęzi przed tą zmianą; ta zmiana go nie zmienia
  - **Why**: reguła 6 liczy pliki zmienione na gałęzi; C2 wymaga, żeby plik zostal bez zmian (sprawdza go git diff w kryterium fazy 1)
  - **Criteria**: C2
  - **Files**: `src/szukaj.js`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Szukanie na stronie i testy

#### Automated

- [x] 1.1 Strona z polem szukania i filtrem — 0c143a5
- [x] 1.2 Testy kroków scenariusza — 0c143a5

### Phase 2: Starter sprawdzenia na żywo

#### Automated

- [x] 2.1 Starter i linia w CLAUDE.md — faa219e

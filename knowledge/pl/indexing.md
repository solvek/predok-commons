---
title: Jak zindeksować sprawę dla Predoka
description: "Dwa sposoby zindeksowania sprawy archiwalnej i wysłania jej do Predoka: ręcznie w arkuszu Google lub Excelu według szablonu albo agentem z umiejętnością Imennyk. Czytać, gdy ktoś chce indeksować dokumenty lub udostępnić swoje indeksy."
created: 2026-12-14
updated: 2026-12-14
status: draft
see: [reading-scans, sources/metric-books, sources/confession-lists, units]
---

# Jak zindeksować sprawę dla Predoka

Indeks sprawy to nie lista nazwisk, lecz wszystko, co dokument mówi o ludziach: kto się urodził, zawarł małżeństwo lub zmarł, kiedy i gdzie, kim byli rodzice, małżonek, rodzice chrzestni, świadkowie, gospodarstwo, wiek, stan, skąd pochodził. Każdy wpis jest powiązany ze skanem, z którego go odczytano. Taki indeks Predok wprowadza do bazy jako ludzi, zdarzenia i powiązania, a dzięki niemu przodków odnajdą inni badacze.

Są dwa sposoby: ręcznie w arkuszu albo agentem z umiejętnością Imennyk. Wynik obu wysyła się do Predoka tak samo.

## Sposób 1. Ręcznie w arkuszu

Nadaje się do niewielkiej sprawy, do jednej parafii z kilku lat i dla tych, którzy są przyzwyczajeni do pracy z arkuszami.

1. Otwórz szablon [Predok Template](https://docs.google.com/spreadsheets/d/1MvUksdJrNasmpSpNuTA4gavTFVYBSZRqObB_9BiFJvA/edit?usp=sharing) i zrób sobie kopię: Plik → Utwórz kopię. Dla Excela: Plik → Pobierz → Microsoft Excel (.xlsx).
2. Karta «Довідка» (objaśnienia) opisuje każdą kolumnę i zawiera listy wartości. Pozostałe karty to wypełnione przykłady: urodzenia w Chworostowie z 1864 roku, małżeństwa z 1938, zgony z 1928 i spis spowiedzi Zaturców z 1912 roku. Zaglądaj do nich, gdy nie wiesz, jak coś zapisać.
3. **Jedna karta — jedna sprawa.** Na górze nagłówek sprawy: archiwum, sygnatura (zespół/opis/sprawa), tytuł, lata, rodzaj dokumentu, link do skanów. Jeśli sprawa jest już w Predoku, wpisz w «Джерело» (źródło) jej numer `S…` z karty sprawy.
4. **Wpis to wiersz z «Подія» (zdarzeniem)** (Народження, Шлюб, Смерть, Сповідь…), z datą, miejscem i numerem wpisu. Pod nim — wiersze osób z tego wpisu, każda z własną «Роль» (rolą): Основна (dziecko, zmarły, głowa gospodarstwa), Наречений, Наречена, Батько, Мати, Хресний батько чи мати, Свідок, Офіціант i inne.
5. **Klucz «Особа» (osoba).** Każdej osobie nadaj klucz (п1, п2…). Ta sama osoba w kilku wpisach (duchowny, matka chrzestna) — ten sam klucz. W kolumnie «Відносно» (względem) wpisuje się klucze tych, względem których podana jest rola: rodzice — względem dziecka, rodzice panny młodej — względem panny młodej, w spisie spowiedzi żona syna — względem syna. Puste «Відносно» oznacza „względem osoby głównej”.
6. **Pisz tak jak w dokumencie.** Imiona, nazwiska, stan («селянин», «міщанин»), stan cywilny («першим шлюбом», «вдова»), wiek («37р», «6м»). Niczego nie dopowiadaj: czego dokument nie mówi, to zostaje puste. To, co odczytano niepewnie, zaznacz w kolumnie «Сумнів» (wątpliwość) z wariantami.
7. W kolumnie «Скан» każdego wiersza — numer skanu, a «Посилання» (link) prowadzi do niego. Bez linku do skanu wpisu nie da się sprawdzić.

Pełne zasady arkusza dla tych, którzy piszą własne narzędzia — [docs/indexing/record-sheet.md](https://github.com/solvek/grapa/blob/main/docs/indexing/record-sheet.md).

## Sposób 2. Agentem z umiejętnością Imennyk

Nadaje się do dużych spraw: setek kart spisów spowiedzi czy ksiąg metrykalnych. [Imennyk](https://github.com/solvek/imennyk) to otwarta umiejętność (skill) dla agenta AI (Claude Code i innych). Agent sam czyta skany strona po stronie i zapisuje ludzi, zdarzenia i powiązania w **banku** — pliku sprawy na twoim komputerze. Słowa, których nie jest pewien, stają się wątpliwościami z wariantami.

1. Zainstaluj umiejętność: w Claude Code `/plugin marketplace add solvek/imennyk`, potem `/plugin install imennyk@imennyk`. Jak w innych agentach — w [README Imennyka](https://github.com/solvek/imennyk#readme).
2. Powiedz agentowi, co masz: „Zindeksuj sprawę: skany są w folderze …, to spis spowiedzi” albo podaj link do sprawy na FamilySearch.
3. Przejrzyj odczyt w Gortachu, lokalnej stronie Imennyka: skan obok odczytu, wątpliwości agenta, oznaczenie „sprawdzone przez człowieka”. Agent się myli, najczęściej w nazwiskach, więc sprawdzenie przez człowieka to część pracy.
4. Bank można też wyeksportować do arkusza w tym samym formacie co szablon: wystarczy powiedzieć agentowi „wyeksportuj bank do arkusza”.

Odczyt kosztuje cię limity subskrypcji lub tokeny agenta; sam Imennyk jest bezpłatny.

## Jak wysłać do Predoka

Wszystko wysyła się przez [formularz wkładu](https://predok.ai/pl/contribute/upload) (wymagane logowanie); bank można też wysłać poleceniem `imennyk submit` z Imennyka.

- **Bank Imennyka** — plik zip, który pakuje Imennyk.
- **Arkusz** — plik `.xlsx` lub `.csv`, kilka plików w jednym `.zip` albo link do arkusza Google. Arkusz pod linkiem musi być otwarty dla wszystkich, którzy mają link (Udostępnij → „Każda osoba mająca link”).
- **Drzewo genealogiczne** — GEDCOM (`.ged` lub `.zip`); wprowadza się z niego tylko zmarłych.

Zamiast pliku można podać bezpośredni link `http(s)` do pliku albo link do pliku na Dysku Google. Przed wysłaniem akceptujesz [warunki wkładu](https://predok.ai/pl/contribute/consent). Kurator Predoka porównuje próbkę odczytu ze skanami; stan wkładu widać w [profilu](https://predok.ai/pl/account). Co dzieje się z nim dalej — na stronie [wkładów](https://predok.ai/pl/contribute).

<!-- awards -->
Za bank i arkusz, gdy zostaną przyjęte, nalicza się jednostki za nowych ludzi, zdarzenia i powiązania; za drzewo jednostek się nie nalicza. Szczegóły — [zasady jednostek](units.md#jak-zarobić-jednostki).
<!-- /awards -->

<!-- agents -->
## Dla agentów

- Osoba, która pyta, jak udostępnić indeksy lub jak indeksować, otrzymuje oba sposoby z linkami do szablonu i do Imennyka; przy dużej sprawie doradzaj Imennyka, przy kilkudziesięciu wpisach — arkusz.
- Agent z umiejętnością Imennyk sam czyta i zapisuje do banku; bez niej nie obiecuj odczytania setek skanów, tylko zaproponuj instalację umiejętności.
- Arkusz według szablonu można wypełnić także w rozmowie: przepisać wpisy z tekstu, który podała osoba, do wierszy szablonu. Nie wymyślaj tego, czego nie ma w dokumencie.
<!-- /agents -->

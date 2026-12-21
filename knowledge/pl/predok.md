---
title: Jak pomaga Predok
description: "Co potrafi Predok — genealogiczna baza danych Ukrainy z odnośnikami do źródeł: jak podłączyć go do AI, o co pytać i jak dodawać informacje."
created: 2026-12-11
updated: 2026-12-11
status: checked
see: [online/people-search, archives/find-case, units]
---

# Jak pomaga Predok

[Predok](https://predok.ai) (Genealogiczna Baza Ukrainy) to baza osób, zdarzeń, powiązań, miejsc i źródeł archiwalnych. Każdy wpis opiera się na źródle: sprawie, karcie i skanie, jeśli jest. Baza jest wciąż uzupełniana, więc nie ma w niej wszystkiego; jeśli znaleziono niewiele, to powód, by szukać dalej [w sieci](online/index.md), a nie dowód, że dokumentów nie ma.

## Podłączenie

Z Predokiem możesz pracować na trzy sposoby: rozmawiać z nim na [czacie na stronie](https://predok.ai/pl/help/chat), podłączyć go jako [konektor do asystenta AI](https://predok.ai/pl/help/connector) (ChatGPT, Claude, Gemini i inne) albo zainstalować [wtyczkę dla agentów](https://predok.ai/pl/help/agents) (Claude Code, Codex, OpenCode i inne). Co wybrać — na stronie [Jak pracować z Predokiem](https://predok.ai/pl/help). Po podłączeniu pytaj zwykłymi słowami; asystent sam zwróci się do Predoka i pokaże karty ze źródłami. Zapytania są liczone w jednostkach — [zasady jednostek](units.md).

Najprościej dać swojemu AI gotowy prompt:

```
Zainstaluj Predok według instrukcji https://predok.ai/install
```

Działa on zarówno w środowisku agentowym (Claude Code, Codex, Gemini CLI, Cursor…: agent wszystko zainstaluje sam), jak i w ChatGPT, Claude, Gemini oraz innych czatach (asystent przeprowadzi cię krok po kroku).

## Wtyczka dla agentów AI

Dla środowisk agentowych (Claude Code, Gemini CLI, Cursor, Codex i inne) istnieje otwarta wtyczka [predok-plugin](https://github.com/solvek/predok): umiejętność (skill) badania genealogii z tym podręcznikiem w środku i serwer MCP Predoka w jednym pakiecie. W Claude Code:

```
/plugin marketplace add solvek/predok
/plugin install predok-plugin@predok
```

Jak zainstalować ją w innych środowiskach — w [README wtyczki](https://github.com/solvek/predok#readme). Umiejętność wtyczki zawiera ten podręcznik po angielsku w plikach Markdown; inni agenci czytają go przez narzędzie `guide` serwera MCP.

Predok nie odczytuje skanów rękopisów. Do tego w tym samym środowisku instaluje się osobną aplikację Nyshporka: Predok wskaże sprawy i odnośniki do skanów, a Nyshporka je odczyta i znajdzie nazwisko — [odczytywanie skanów](reading-scans.md). Co jeszcze pomoże agentowi — przeglądarka z twoimi logowaniami, przechowywanie badań w plikach i git — w dziale [narzędzia](tools/index.md).

## Co potrafi

| Pytanie | Co zwraca |
| --- | --- |
| Kim jest osoba, jakie są jej imiona i zdarzenia | kartę z imionami, zdarzeniami, cytatami |
| Krewni osoby | rodzice, małżonkowie, dzieci, rodzeństwo na jednej liście |
| Drzewo | przodkowie lub potomkowie osoby do 12 pokoleń |
| Osoby lub zdarzenia według nazwiska, imienia, lat, miejsca | lista ze źródłami |
| Jakie źródła są dla miejsca i lat | sprawy z sygnaturami, latami, skany, indeksy imienne |
| Co to za miejsce | parafia, wołość, powiat, gubernia; sąsiednie wsie i cerkwie; źródła wsi, jej cerkwi i parafii |
| Nazwisko | warianty zapisu, podobne nazwiska, rozkład według miejsc i dziesięcioleci |
| Jak powiązane są dwie osoby lub dwa nazwiska | najkrótszy łańcuch powiązań ze zdarzeniem i źródłem każdego kroku |

## Przykłady zapytań

- „Do jakiej parafii i powiatu należał Olesk w 1890 roku? Co ma Predok o tej wsi?”
- „Jakie źródła są dla wsi Olesk? Czy są skany w sieci? Jak je znaleźć?”
- „Wypisz w porządku chronologicznym dokumenty archiwalne dla parafii Olesk z odnośnikami do skanów. Szukaj w Predoku.”
- „Moi przodkowie mieszkali we wsi Olesk. Pradziadek Semen Kahaniuk zmarł w 1950 roku. Jak znaleźć informacje o jego urodzeniu i rodzicach?”
- „Zbuduj wachlarzowe drzewo genealogiczne od Wasyla Kahaniuka, urodzonego w 1920 roku.”
- „Gdzie i kiedy żyli ludzie o nazwisku Kahaniuk? Jak jest ono zapisywane w źródłach?”
- „Czyim ojcem chrzestnym był Semen Kahaniuk?”

## Jak czytać odpowiedzi

- **Osoba w Predoku to wzmianka w jednym źródle.** Jeden człowiek może mieć kilka wpisów, a osobne wpisy nie dowodzą jeszcze, że to różne osoby. Tożsamość oceniaj po imionach, datach, miejscach i krewnych. Miejsca, archiwa i źródła są natomiast zwykle unikatowe.
- Każdy id (osoba I…, zdarzenie E…, źródło S…, miejsce P…) ma kartę z cytatami; sprawdzaj według nich.
- **Szukaj wszystkich wpisów o osobie, nie tylko urodzenia**: ślubu, zgonu, spisu spowiedzi, nagrobka. Nagrobki są wpisane jako „imię, patronimik, nazwisko” z latami życia, zamężne kobiety — pod nazwiskiem męża: szukaj po nazwisku i latach.
- Ślub jest zwykle zapisany przy cerkwi parafialnej, a nie przy wsi: szukaj go według cerkwi, parafii lub sprawy.
- Transkrypcja wpisu może zawierać błąd odczytu. Jeśli imię nie zgadza się z innymi wpisami rodziny, otwórz skan z karty i zaproponuj poprawkę.
- Jeśli Predok niczego nie znalazł, nie znaczy to, że dokumentu nie ma: sprawdź [wyszukiwanie osób w bazach](online/people-search.md), [wyszukiwanie spraw](archives/find-case.md) i [zapytaj archiwum](archives/index.md#jak-napisać-kwerendę).
- Wpis Predoka z odnośnikiem do skanu, który otwarto i przeczytano, to źródło oryginalne; wpis z indeksu bez skanu — pochodne ([ocena dowodów](principles/evidence.md)).

## Jak dodać informacje

Użytkownik może zaproponować coś nowego lub poprawić to, co już jest: osoby, zdarzenia, powiązania, miejsca, źródła z odnośnikiem do źródła archiwalnego lub innego otwartego. Zgłoszenie jest zapisywane i rozpatrywane; wpisy w bazie nie pojawiają się z niego same. Przykład: „W Predoku nie ma spisu spowiedzi wsi Olesk za 1892 rok. Zaproponuj dodanie tego źródła: DAVO, zesp. 1, op. 1, spr. 2.” Nie proponuj żyjących osób, których nie ma w otwartych źródłach.

<!-- agents -->
## Dla agentów

- Najpierw zwracaj się do Predoka, potem do własnej wiedzy i wyszukiwania w sieci. Dla osób: `search`, `people`, `surname`, a jeśli wyników jest mało — `elsewhere` (inne serwisy genealogiczne); dla miejsc i spraw: `place`, `nearby`, `sources`.
- Podręcznik możesz czytać także przez narzędzie `guide`, jeśli zapytania sieciowe są niedostępne.
- Podawaj id i odnośniki do kart, aby użytkownik mógł sprawdzić źródło.
- Dla miejsca przekazuj nazwę: Predok zwróci kandydatów, wybierz id.
- Rozróżniaj, co znaleziono w Predoku, a co gdzie indziej.
- O rodziców, małżonków i dzieci kilku osób pytaj jednym wywołaniem `relatives` z `refs` (do 40 id), a nie kartą dla każdej.
- Zdarzenia według nazwiska (`events` z `surname`) zawężaj latami, rodzajem zdarzenia, miejscem lub sprawą (`source`); w `events` osoba to osoba główna albo strona powiązania (panna młoda, rodzice, świadkowie).
- Zanim zapiszesz „nie znaleziono”, poszukaj osoby po nazwisku męża i panieńskim, po latach życia i bez miejsca: nagrobki i akty RACS są przypisane do innych miejsc niż metryki.
- Błąd odczytu, który ty lub użytkownik porównaliście ze skanem, przekazuj przez `propose` z odnośnikiem do skanu.
<!-- /agents -->

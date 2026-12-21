---
title: "GLX: archiwum rodowe w plikach"
description: "GENEALOGIX (GLX) — otwarty format i program glx do przechowywania rodowodu, źródeł, dowodów i dziennika poszukiwań w plikach: co potrafi, jak zainstalować, jak oznaczać wiarygodność, jak zrobić stronę internetową z drzewem."
created: 2026-12-11
updated: 2026-12-11
status: checked
see: [principles/research-log, principles/proof-standard/confidence-chart]
---

# GLX: archiwum rodowe w plikach

[GENEALOGIX (GLX)](https://genealogix.io/) to otwarty format archiwum rodowego i program wiersza poleceń `glx`. Badanie przechowuje się nie w bazie cudzego serwisu, lecz w zwykłych plikach tekstowych (YAML) na twoim komputerze: jedna osoba, zdarzenie, źródło lub dowód — jeden plik. Takie pliki łatwo czyta zarówno człowiek, jak i agent AI, a [git](git.md) przechowuje historię każdej zmiany.

GLX to narzędzie nieobowiązkowe. Przydaje się, gdy badanie jest duże, trwa kilka tygodni i prowadzi je agent: wszystko, co ustalone i sprawdzone, zostaje między rozmowami. Licencja — Apache 2.0. Program jest na razie w wersji beta: format i polecenia mogą się zmieniać.

## Co potrafi

- **Osoby, zdarzenia, miejsca, źródła, cytaty** z odnośnikami do siebie nawzajem.
- **Skany, zdjęcia, nagrania rozmów** (media): same pliki leżą w archiwum, w folderze `media/files/`, a odsyłają do nich cytaty i twierdzenia ([opis](https://genealogix.io/specification/4-entity-types/media)).
- **Twierdzenia z dowodami** (assertions): każdy fakt jest powiązany ze źródłem i ma poziom wiarygodności oraz status.
- **Dziennik poszukiwań** (research logs): czego, gdzie i kiedy szukano, z wynikiem, łącznie z pustymi; hipotezy z dowodami „za” i „przeciw”.
- **Analiza**: sprawdzanie spójności (`glx validate`), wyszukiwanie i zapytania (`glx search`, `glx query`), przodkowie i potomkowie, oś czasu, możliwe duplikaty, pokrycie źródłami, zestawienie dowodów dla pytania według standardu dowodu (`glx proof`).
- **Strona internetowa**: `glx serve` otwiera przeglądarkę archiwum w przeglądarce internetowej (drzewo, karty osób, źródła); `glx publish` tworzy statyczną stronę z drzewem, osiami czasu, mapą miejsc i wyszukiwaniem — można ją pokazać rodzinie.
- **GEDCOM**: import i eksport (`glx import`, `glx export`) — do wymiany z innymi programami i serwisami.
- **Serwer MCP** `glx mcp serve`: asystent AI czyta archiwum, ale go nie zmienia.

Pełna dokumentacja — [polecenia](https://genealogix.io/cli.html), [szybki start](https://genealogix.io/quickstart.html), [praca z git](https://genealogix.io/guides/git-workflow.html), [MCP](https://genealogix.io/docs/mcp.html).

## Jak zainstalować

1. Pobierz gotowy program dla swojego systemu z [wydania GLX 0.0.0-beta.12](https://github.com/genealogix/glx/releases/tag/v0.0.0-beta.12) (Windows, macOS, Linux) i umieść go tam, gdzie system znajduje programy; albo, jeśli masz Go, — `go install github.com/genealogix/glx/glx@v0.0.0-beta.12` (dokładnie ta wersja, którą opisuje ta strona).
2. Sprawdź: `glx --version`.
3. Utwórz archiwum: `glx init rodovid` — program utworzy foldery dla wszystkich rodzajów wpisów i repozytorium git.
4. Dodawaj wpisy poleceniami `glx add person`, `glx add event`, `glx add source`, `glx add citation`, `glx add assertion` — albo poproś agenta.
5. Przed zapisaniem sprawdzaj: `glx validate`.

W wersji 0.0.0-beta.12 dziennika poszukiwań nie tworzy się poleceniem: `glx add` ma tylko person, place, event, relationship, repository, source, citation, assertion. Dziennik pisze się w pliku `research_logs/<nazwa>.glx` (dane w przykładzie są zmyślone):

```yaml
research_logs:
  research-log-parents-ivan-koval:
    title: Rodzice Iwana Kowala (ur. 1885, wieś N)
    objective: Ustalić rodziców Iwana Kowala
    status: in_progress
    searches:
      - collection: Księgi metrykalne parafii N, urodzenia 1883–1887
        query: Kowal Iwan
        result: not_found
        date: '2026-11-26'
        notes: Przejrzano skany ze wszystkich pięciu lat.
    notes:
      - 'Hipoteza: ojciec — Petro Kowal. Za: … Przeciw: … Dalej: …'
    conclusions: Jeszcze brak.
```

Pole `leads` (hipotezy), opisane w dokumentacji GLX, schemat beta.12 odrzuca; hipotezy zapisuj w `notes` dziennika. Wersja programu — `glx --version`; po aktualizacji sprawdź `glx add --help`.

## Poziomy wiarygodności w GLX

Poziomy z tego poradnika ([ocena dowodów](../principles/evidence.md#poziomy-wiarygodności)) zapisuje się w polach twierdzenia:

| Poradnik | GLX |
| --- | --- |
| potwierdzone | `confidence: high` |
| prawdopodobne | `confidence: medium` |
| przypuszczenie | `confidence: low` |
| sprzeczność | `status: disputed` |
| niejednoznaczność | `status: ambiguous` |
| obalone | `status: disproven` |

Rodzaj źródła i informacji — we właściwościach źródła: `source_nature` (`original`, `derivative`, `authored`) i `information_type` (`primary`, `secondary`, `indeterminate`).

Wyniki wyszukiwań w dzienniku ([dziennik poszukiwań](../principles/research-log.md)):

| Poradnik | GLX `result` |
| --- | --- |
| znaleziono | `found` |
| nie znaleziono | `not_found` |
| częściowo | `partial` |
| niedostępne | `unavailable` |
| nie przejrzano | `not_searched` |
| potrzebna wizyta w archiwum | `requires_visit` |
| niejednoznacznie | `inconclusive` |

## Prywatność

Archiwum zawiera informacje o żyjących ludziach. Trzymaj je na swoim komputerze lub w **prywatnym** repozytorium; nie publikuj strony (`glx publish`) z żyjącymi ludźmi bez ich zgody.

## Wykres wiarygodności

Z archiwum GLX można zebrać dane do [wachlarzowego wykresu wiarygodności](../principles/proof-standard/confidence-chart.md). Skrypt `from-glx.mjs` z [wtyczki dla agentów](https://github.com/solvek/predok/tree/main/skills/predok/scripts/fan-chart) czyta foldery `persons`, `relationships`, `assertions`, `events` i zwraca dane, z których `render.mjs` tworzy stronę (potrzebne są Node i pakiet `yaml`: `npm install yaml` w folderze badania):

```
node from-glx.mjs tree --root person-x --out fan.json
node render.mjs fan.json reports/confidence-x.html
```

Raport nazywaj według głównej osoby, tak jak `render.mjs` bez drugiego argumentu (`confidence-x.html` dla `person-x`): wtedy raporty dla różnych osób nie nadpisują się nawzajem.

Skrypt opiera się na umowach, których nie ma w specyfikacji GLX — trzeba ich przestrzegać przy zapisywaniu drzewa:

| Co | Jak zapisać |
| --- | --- |
| Ogniwo „dziecko — rodzice” | Relacja `biological_parent_child`; poziom i stan pochodzą z twierdzeń o jej właściwości `type` (tabela wyżej) |
| Twierdzenie tylko o jednym z rodziców | W `id` twierdzenia słowo `father` lub `mother`; inne twierdzenie dotyczy obojga rodziców; z kilku bierze się najsilniejsze |
| Alternatywny kandydat | Osobna relacja, której `id` kończy się na `-alt`, z własnym twierdzeniem i poziomem; jeśli wymieniono tylko jednego z rodziców, drugi bierze się z wersji głównej |
| Lata życia | Zdarzenia `birth` i `death` z datą, w których osoba jest `principal` |
| Inna data kandydata | Twierdzenie z `id` kończącym się na `-alt` o właściwości `date` zdarzenia `birth` lub `death` osoby z rozwidleniem (kandydatka z 1888 roku wobec tej z 1889); obowiązuje, dopóki wybrana jest pierwsza alternatywa tej osoby |
| Prawdopodobieństwo wersji | Plik `hypotheses/<nazwa>.yaml` (format — w nagłówku `weigh.mjs`): dwie hipotezy, prawdopodobieństwa a priori, argumenty ze współczynnikami i granicami; każda hipoteza jest powiązana z twierdzeniem o swoim ogniwie |

<!-- agents -->
## Dla agentów

- Proponuj GLX, gdy badanie ma już kilka osób i źródeł albo potrwa dłużej niż jedną sesję; wyjaśniaj krótko: „wszystko, co znajdziemy, będzie przechowywane w plikach na twoim komputerze, ze źródłami i dziennikiem poszukiwań”. Instaluj tylko za zgodą.
- Zapisuj w GLX tylko to, co ma źródło. Każde twierdzenie — z odnośnikiem do cytatu (archiwum, zespół, opis, sprawa, karta, adres skanu) i z `confidence` według tabeli wyżej.
- Każde wyszukiwanie, łącznie z pustym — wpis w `searches` dziennika (plik `research_logs/*.glx`, szablon wyżej) z wynikiem ze słownika.
- Hipotezy prowadź w `notes` dziennika z dowodami „za” i „przeciw” (pola `leads` wersja beta.12 nie przyjmuje); odrzuconych nie usuwaj, tylko oznaczaj jako odrzucone z podaniem przyczyny.
- Przed pierwszym wpisem sprawdź `glx --version` i `glx add --help`: polecenia wersji beta się zmieniają, a ta strona opisuje 0.0.0-beta.12.
- Nie scalaj imienników (`glx merge-persons`) bez wykazu cech i zgody człowieka ([identyfikacja osób](../principles/identity.md)).
- Po zmianach uruchamiaj `glx validate` i zapisuj zmiany w git małymi krokami: „jedno przejrzane źródło — jeden commit”.
- Jeśli człowiek chce zobaczyć drzewo — `glx serve` albo `glx publish`. Przed publikacją usuń żyjących ludzi.
- Drzewo ze spornymi rodzicami zapisuj tak, żeby wykres pokazał obie wersje: osobna relacja z `-alt` w `id` i własne twierdzenie z poziomem dla każdego kandydata. Po zmianach uruchamiaj `from-glx.mjs` i `render.mjs`, nadpisując jeden plik.
<!-- /agents -->

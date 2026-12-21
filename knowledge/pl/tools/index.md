---
title: Narzędzia badacza genealogii
description: "Co zainstalować, aby agent AI prowadził badania razem z tobą: Predok, przeglądarka Chrome z twoimi logowaniami, GLX do przechowywania rodowodu w plikach, git i GitHub do historii zmian, Nyshporka do czytania skanów."
created: 2026-11-23
updated: 2026-11-23
status: checked
see: [tools/glx, tools/git, tools/chrome, reading-scans]
---

# Narzędzia badacza

Do prostego pytania wystarczy [czat Predoka](https://predok.ai/pl/help/chat). Do badań, które trwają tygodniami, z setkami skanów i dziesiątkami osób, przydają się narzędzia poniżej. Wszystkie są nieobowiązkowe i bezpłatne (poza subskrypcją asystenta AI); instaluj to, czego potrzebujesz właśnie ty.

| Narzędzie | Do czego | Kiedy jest potrzebne |
| --- | --- | --- |
| [Predok](../predok.md) | baza osób, miejsc i spraw archiwalnych z odnośnikami do źródeł; poradnik | zawsze, od pierwszego kroku |
| [Przeglądarka Chrome dla agenta](chrome.md) | agent sam otwiera strony, na których już jesteś zalogowany: FamilySearch, MyHeritage, Ancestry, archiwa | gdy potrzebne są strony z logowaniem lub bez dostępu programowego |
| [GLX](glx.md) | rodowód, źródła, dowody i dziennik poszukiwań w plikach na twoim komputerze; strona internetowa z drzewem | gdy badanie trwa dłużej niż jedna rozmowa |
| [git i GitHub](git.md) | bezpłatne repozytorium z historią wszystkich zmian | gdy chcesz nie stracić pracy i widzieć, co się zmieniło |
| [Nyshporka](../reading-scans.md) | czytanie rękopiśmiennych skanów i szukanie nazwiska w setkach kart | gdy sprawy są znalezione, ale trudno je odczytać |

## Jak działają razem

1. Agent (Claude Code, Codex, Gemini CLI itp.) z [wtyczką Predoka](../predok.md#wtyczka-dla-agentów-ai) pyta Predoka o wieś, parafię, sprawy i osoby.
2. W twoim Chrome agent otwiera skany w FamilySearch lub na stronie archiwum.
3. Nyshporka czyta skany i szuka nazwiska; ty sprawdzasz znaleziska na wycinkach.
4. To, co potwierdzone, agent zapisuje w GLX: osoby, zdarzenia, źródła, poziom wiarygodności, dziennik poszukiwań.
5. Każdy krok jest zapisywany w git i przechowywany na GitHubie.
6. Nowe informacje potwierdzone dokumentem [proponuje się Predokowi](../predok.md#jak-dodać-informacje), żeby inni nie musieli szukać drugi raz.

<!-- agents -->
## Dla agentów

- Proponuj narzędzie, gdy rozwiązuje konkretny problem użytkownika, i wyjaśnij w jednym zdaniu, po co. Nie nalegaj: można pracować i bez nich.
- Zanim zainstalujesz program, poproś o zgodę i pokaż polecenia. Niczego nie instaluj bez zgody.
- Jeśli użytkownik nie jest techniczny, proponuj najprostszy wariant (arkusz zamiast GLX, GitHub Desktop zamiast wiersza poleceń).
<!-- /agents -->

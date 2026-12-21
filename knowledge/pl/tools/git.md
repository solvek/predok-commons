---
title: Git i GitHub do przechowywania badań
description: "Jak bezpłatnie przechowywać badania rodzinne w git na GitHubie: historia wszystkich zmian, kopia zapasowa, prywatne repozytorium, co przechowywać (w tym skany), jak pracuje z tym agent."
created: 2026-11-24
updated: 2026-11-24
status: checked
see: [tools/glx]
---

# Git i GitHub do przechowywania badań

**Git** to program, który zapamiętuje każdą zmianę w plikach folderu: co się zmieniło, kiedy i dlaczego. **GitHub** to strona, na której taki folder (repozytorium) można bezpłatnie przechowywać, także prywatnie. Dla badań genealogicznych oznacza to:

- **historię wszystkich zmian**: można zobaczyć, kiedy i na jakiej podstawie pojawił się fakt, i przywrócić to, co usunięto;
- **kopię zapasową** poza twoim komputerem;
- **wspólną pracę**: kilku krewnych lub agent pracują nad tym samym badaniem;
- **niezależność** od serwisów z drzewami: pliki są twoje, w otwartym formacie.

## Co przechowywać

```
rodovid/
  README.md            ← czego dotyczy badanie, główne pytania
  research-log.md      ← dziennik poszukiwań (albo tabela .csv)
  people/              ← notatki o osobach: fakty ze źródłami i poziomem wiarygodności
  sources/             ← wypisy i transkrypcje wpisów z sygnaturami
  media/               ← skany i zdjęcia dokumentów, do których odsyłają wypisy
  todo.md              ← otwarte zadania
```

Albo archiwum [GLX](glx.md): samo tworzy foldery i repozytorium git, a skany trzyma w folderze `media/files/`.

**Skany i zdjęcia** przechowuj w repozytorium obok wypisów i odsyłaj do nich z notatek. Skan jest dowodem, a strona, z której go pobrano, może zmienić adres lub zniknąć. Adres skanu, archiwum i sygnaturę zapisuj tak jak dotąd.

GitHub nie przyjmuje plików większych niż 100 MB i radzi utrzymywać repozytorium poniżej 1 GB ([ograniczenia GitHuba](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)). Gdy skanów zbierze się więcej, włącz [Git LFS](https://git-lfs.com) — magazyn na duże pliki: `git lfs track "media/files/*"`. Zrób to przed pierwszym commitem ze skanami, bo później trzeba będzie przepisywać historię ([wskazówka GLX](https://genealogix.io/guides/git-workflow.html)).

## Prywatność

- Twórz repozytorium jako **prywatne**, jeśli są w nim żyjący ludzie, kontakty krewnych, wyniki DNA.
- Publicznym można uczynić tylko to, co dotyczy zmarłych i pochodzi z otwartych źródeł.
- Skany w publicznym repozytorium — tylko wtedy, gdy pozwalają na to warunki strony lub archiwum, skąd je pobrano.
- Nie przechowuj w repozytorium haseł ani kluczy dostępu.

## Jak zacząć

Najprościej — bez wiersza poleceń:

1. Zarejestruj się na [GitHubie](https://github.com) i [utwórz prywatne repozytorium](https://github.com/new).
2. Zainstaluj [GitHub Desktop](https://desktop.github.com/) — program z przyciskami zamiast poleceń — i sklonuj repozytorium do folderu na komputerze.
3. Pracuj z plikami w tym folderze; po każdym kroku naciskaj „Commit” z krótkim opisem („Metryki Oleska 1885: znaleziono urodzenie Iwana”) i „Push”.

Jeśli pracuje z tobą agent AI w środowisku z dostępem do plików (Claude Code, Codex itp.), może to robić sam: potrzebne są tylko [git](https://git-scm.com/downloads) i zalogowanie do GitHuba na twoim komputerze.

## Dobre nawyki

- Jeden przejrzany dokument lub jeden krok — jeden commit ze zrozumiałym opisem.
- W opisie commitu — źródło: „DAZhO, zesp. 1, op. 78, spr. 94: chrzest Iwana”.
- Odrzuconej wersji nie usuwaj po cichu: oznacz ją jako obaloną i wyjaśnij ([hipotezy](../principles/hypotheses.md)).

<!-- agents -->
## Dla agentów

- Proponuj git, gdy użytkownik przechowuje badania w plikach i chce nie stracić pracy; instaluj i konfiguruj tylko za zgodą.
- Repozytorium z żyjącymi ludźmi — tylko prywatne. Przed utworzeniem publicznego zapytaj i sprawdź zawartość.
- Commituj małymi krokami z opisem źródła. Skany, z których wzięto fakty, przechowuj w repozytorium i odsyłaj do nich z notatek; jeśli skanów jest dużo, zaproponuj Git LFS przed pierwszym commitem ze skanami. Nie commituj haseł, tokenów, eksportów DNA.
- Nie rób `push` do cudzych repozytoriów i nie zmieniaj ustawień dostępu bez wyraźnego polecenia.
<!-- /agents -->

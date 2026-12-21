---
title: Dziennik poszukiwań i wyniki negatywne
description: "Jak zapisywać każde wyszukiwanie, i udane, i puste, żeby go nie powtarzać: pola dziennika, statusy wyniku, dlaczego „nie znaleziono” nie znaczy „nie było”."
created: 2026-11-26
updated: 2026-11-26
status: checked
see: [principles/strategies, tools/glx]
---

# Dziennik poszukiwań i wyniki negatywne

Dziennik poszukiwań to wykaz wszystkiego, czego już szukałeś: gdzie, czego, za które lata i z jakim wynikiem. Bez niego po miesiącu nie będziesz pamiętać, czy przeglądałeś spisy spowiedzi z lat 70. XIX wieku, i przejrzysz je drugi raz. A pustego wyszukiwania, którego nie zapisano w dzienniku, nie można użyć jako argumentu.

## Co zapisywać

Jeden wiersz — jedno wyszukiwanie:

| Pole | Przykład (umowny) |
| --- | --- |
| Data wyszukiwania | 2026-11-20 |
| Pytanie | rodzice Iwana Kowala, ur. ok. 1885, wieś N |
| Gdzie szukano | Predok; FamilySearch; DAZhO, zesp. 1, op. N, spr. N |
| Co dokładnie przejrzano | księgi metrykalne parafii N, urodzenia 1883–1887, k. 1–120 |
| Jak szukano | przeglądanie stron / wyszukiwanie po nazwisku Коваль, Kowal / indeks |
| Wynik | znaleziono / nie znaleziono / częściowo / niedostępne / nie przejrzano |
| Odnośnik | adres skanu, numer obrazu |
| Wniosek i następny krok | wpis z 1885, k. 34; dalej — spis spowiedzi z 1890 |

Nada się zwykła tabela (Google Sheets, Excel) lub plik Markdown. Do dużych badań — [GLX](../tools/glx.md): tam dziennik ma osobne pola dla każdego wyszukiwania, a wyniki to stałe wartości (`found`, `not_found`, `partial`, `unavailable`, `not_searched`…).

## Statusy wyniku

Rozróżniaj:

- **znaleziono** — wpis jest, odnośnik zapisany;
- **nie znaleziono** — źródło przejrzano w całości w podanych granicach, wpisu nie ma;
- **częściowo** — nie przejrzano wszystkiego (brakuje kart, wyszukiwanie ograniczyło się do pierwszej setki wyników, indeks jest niepełny);
- **niedostępne** — sprawa nie jest zdigitalizowana, strona wymaga logowania lub się nie otworzyła, skan jest zamknięty;
- **nie przejrzano** — źródło jest znane, ale jeszcze nie było na nie czasu.

Błąd strony, strona logowania, captcha, pusta strona — to **niedostępne**, a nie „nie znaleziono”. Wyszukiwanie przez Google w witrynie archiwum to nie jest wyszukiwanie w bazie tego archiwum.

Lata, z których ksiąg nie ma w żadnym archiwum (luka w zespole), to także **niedostępne**: nikt nie mógł tam znaleźć wpisu. Wyszukiwanie w bazie, w której źródło opracowano nie za wszystkie lata, to **częściowo**, dopóki nie przejrzano skanu.

## Dlaczego „nie znaleziono” nie znaczy „nie było”

Wpisu może nie być, ponieważ:

- księgi z tych lat zaginęły lub zespół zachował się niekompletnie;
- zdarzenie zapisano w innej parafii: sąsiedniej, w miejscu ślubu, w miejscu służby;
- rodzina była innego wyznania (grekokatolicy, rzymscy katolicy, luteranie, staroobrzędowcy, żydzi);
- wieś należała wtedy do innej parafii, powiatu lub państwa ([miejsca](../places.md));
- indeks pominął wpis lub odczytał nazwisko z błędem;
- nazwisko zapisano w innym języku lub w innej formie;
- szukałeś za niewłaściwe lata lub w niewłaściwym miejscu;
- wpis wprowadzono później — na marginesie lub na końcu księgi.

Dlatego pisz: „w księgach metrykalnych parafii N za lata 1883–1887 (DAZhO, zesp., op., spr.) wpisu nie znaleziono”, a nie „Iwan nie urodził się w N”.

## Kiedy brak staje się dowodem

Wynik negatywny ma wagę tylko wtedy, gdy:

1. źródło zachowało się w całości za potrzebne lata (sprawdź, czy nie brakuje kart i lat);
2. osoba na pewno powinna była się tam znaleźć (mieszkała w tej parafii, była tego wyznania);
3. sprawdzono wszystkie warianty pisowni;
4. wyszukiwanie przeprowadzono przez przeglądanie stron, a nie tylko w indeksie.

Na przykład pełny spis spowiedzi, w którym rodzina Petra jest, a Iwana w niej nie ma, to już argument. Brak aktu zgonu nie dowodzi, że osoba żyła dalej.

## Jak ustalić następny krok

Po każdym wpisie w dzienniku odpowiedz: co zmieniło się w tym, co wiadomo, i gdzie szukać dalej. Warto prowadzić osobną listę otwartych zadań z odnośnikiem do wiersza dziennika, z którego każde wynikło. Listę odrzuconych wersji z powodami trzymaj na początku badania — dzięki temu nie wrócisz do nich bez nowych faktów ([hipotezy](hypotheses.md)).

<!-- agents -->
## Dla agentów

- Prowadź dziennik sam, nie czekając na prośbę, jeśli badanie ma więcej niż jeden krok: pytanie, wykaz wyszukiwań (także pustych), otwarte zadania. Na końcu odpowiedzi pokazuj, czego szukałeś bez wyniku.
- „Szukałem” oznacza, że jest rzeczywista odpowiedź narzędzia. Zaplanowane lub wyobrażone wyszukiwanie to nie wyszukiwanie.
- „Nie znaleziono” pisz tylko z granicami: zasób, zapytanie, lata, miejsce. Błąd, logowanie, captcha, przekroczenie czasu, ucięty wynik — to „niedostępne” lub „częściowo”.
- Zanim zaproponujesz wyszukiwanie, sprawdź dziennik i notatki: być może już tego szukano.
- Jeśli użytkownik przechowuje badanie w plikach, zaproponuj [GLX](../tools/glx.md) albo tabelę w [git](../tools/git.md); w nich dziennik przetrwa koniec rozmowy.
<!-- /agents -->

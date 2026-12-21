---
title: Wachlarzowy wykres wiarygodności
description: "Jak na jednym wykresie zobaczyć, które gałęzie rodowodu są dowiedzione, a które słabe: co pokazuje wachlarzowy wykres, jego zasady, potrzebne dane i ograniczenia."
created: 2026-12-19
updated: 2026-12-21
status: checked
see: [principles/evidence, principles/proof-standard]
---

# Wachlarzowy wykres wiarygodności

Poziomy i stany zapisuje się w osobnych twierdzeniach, ale w tekście i tabelach nie widać obrazu całego drzewa: gdzie są słabe gałęzie, co dziedziczy słabość po ogniwie niżej, dokąd skierować kolejne poszukiwania. Ten obraz daje **wachlarzowy wykres przodków**: wycinek to jedna osoba, kolor — poziom jej związku z dzieckiem albo jej stan, odsetek — wynik [ważenia wersji](../hypotheses.md#ważenie-wersji). Wykres niczego nie dowodzi: pokazuje tylko to, co zapisał badacz, więc puste lub niedbałe twierdzenie da mylący kolor.

<!-- human -->
Poniżej — przykład na zmyślonym rodowodzie: imiona, daty, uwagi i wpisy są zmyślone, a budowa drzewa, większość poziomów i dwa rozwidlenia (jedno zważone) pochodzą z prawdziwego badania; dwie gałęzie-przypuszczenia dodano dla pełności. Najedź na osobę, aby zobaczyć podpowiedź; kliknij, aby uczynić ją środkiem i zobaczyć w panelu „Źródła” wpisy o niej; przełącz widok na „Drzewo” lub „Prostokąt” i kandydatów na rozwidleniu.

[Otwórz przykład na całą stronę](/demo/confidence-chart)
<!-- /human -->

## Do czego służy

- **Plan pracy.** Widać, które wycinki są jeszcze „przypuszczeniem” i gdzie jedno słabe ogniwo deprecjonuje całą gałąź nad sobą.
- **Obraz stanu.** Jeden plik na osobę główną, nadpisywany przy każdym generowaniu; data widnieje na samej stronie, a postęp widać w historii [git](../../tools/git.md). Kopii z datami się nie mnoży.
- **Porównanie wersji.** Tam, gdzie jest kilku kandydatów, przełącza się wykres na innego i widzi, co dokładnie zmieni się w drzewie.
- **Generator pytań.** Puste wycinki i powtórzenia imion same podsuwają kolejny krok. W badaniu jednego rodu puste wycinki nad matką drugiej kandydatki pokazały, że ta wersja jest zbadana gorzej; poszukiwania je wypełniły, a para przodków, która pojawiła się teraz i w gałęzi ojca, i w gałęzi matki, ujawniła, że w tej wersji rodzice osoby głównej są krewnymi. Porównanie z DNA wykryło błąd we wcześniejszym ważeniu i prawdopodobieństwo głównej wersji zmieniło się z 0,72 na 0,64. W tekście ani pustka, ani powtórzenie nie rzucają się w oczy.

## Co pokazuje wykres

1. **Poziom i stan.** Kolor to [poziom](../evidence.md#poziomy-wiarygodności): głęboka zieleń — potwierdzone, turkus — prawdopodobne, bladoniebieski — przypuszczenie. Jasność zmienia się w jednym kierunku, więc kolejność poziomów da się odczytać i bez koloru. Stany mają własne kolory: pomarańczowy — sprzeczność wpisów, żółty — niejednoznaczność. Kolor stanu zastępuje kolor poziomu, a poziom takiej osoby widać tylko w podpowiedzi. Dwa tryby: „łańcuch do środka” (najsłabsze ogniwo na ścieżce) i „pojedynczy związek” (tylko ogniwo do dziecka).
2. **Alternatywy.** Rozwidlenie stoi na osobie, której nie ustalono na pewno: pytanie nie brzmi „kim są rodzice Mariji”, tylko „która to Marija”. Każdy kandydat to osobna osoba z własnymi rodzicami i własną datą urodzenia, więc przycisk kandydata zaczyna się od jego roku („ur. 1889 · …”), a wycinek rozwidlenia pokazuje lata wybranego kandydata. Wykres ma przełącznik na każdego kandydata (przyciski nad wykresem i znaczek ⇄ na wycinku). Wycinki nad rozwidleniem zastępują przodkowie wybranego kandydata z ich poziomami; łańcuchy i liczniki są przeliczane. Sama osoba z rozwidleniem jest oznaczona jako niejednoznaczność.
3. **Prawdopodobieństwo wersji.** Jeśli wersje zważono, odsetek stoi na przycisku kandydata, w wycinkach jego rodziców i w podpowiedzi — razem z przedziałem i datą ważenia („64% (przedział 26–90%), ważenie 2026-11-27”). Kolor pozostaje kolorem poziomu: odsetek go nie podnosi.
4. **Lata życia** pod imieniem, pełne daty w podpowiedzi. Przybliżony rok oznaczono „~”.
5. **Nawigacja.** Kliknięcie osoby czyni ją środkiem: wykres rysuje się od niej na nowo, a łańcuchy i liczniki są liczone od początku. Pokazano pięć pokoleń od środka; środek i widok zapisują się w adresie strony, więc do osoby można podać bezpośredni link.
6. **Trzy widoki.** Wachlarz daje obraz całego drzewa jednym spojrzeniem. W dalszych pokoleniach jego wycinki są wąskie, a tekst obrócony, dlatego są jeszcze dwa widoki, w których pokolenia stoją w kolumnach od lewej do prawej, linia ojca u góry, matki u dołu. **Drzewo przodków** (wykres rodowodowy): każda osoba to osobna ramka z imieniem i latami życia, połączona liniami z dzieckiem. Kolor ramki to poziom, jak w innych widokach, a linia do ojca lub matki pokazuje samo powiązanie z dzieckiem: ciągła — potwierdzone lub prawdopodobne (potwierdzone grubsza), kreskowana — przypuszczenie, kropkowana — brak twierdzenia, kolor stanu — sprzeczność lub niejednoznaczność. Dzięki temu w trybie „łańcuch do środka” widać naraz najsłabsze ogniwo ścieżki (ramka) i własne powiązanie osoby (linia). **Prostokąt** to te same kolumny jako pełne komórki bez linii, najgęstszy widok. Drzewo i prostokąt są wygodniejsze od piątego pokolenia wzwyż i dla długich imion; wszystko inne (środek, rozwidlenia, odsetki, podpowiedzi, liczniki) działa tak samo we wszystkich widokach.
7. **Podpowiedź wycinka**: skrócona uwaga do twierdzenia (na czym opiera się ogniwo), poziom i stan, najsłabsze ogniwo łańcucha, inni kandydaci.

## Zasady

1. **Poziom należy do ogniwa „dziecko — ojciec/matka”, a nie do osoby.** Jeśli twierdzenie dotyczy tylko jednego z rodziców, działa tylko na to ogniwo; z kilku twierdzeń o ogniwie bierze się najsilniejsze.
2. **Wiarygodność łańcucha to najsłabsze ogniwo na drodze do środka.** Przodek za „potwierdzonym” ogniwem nad „przypuszczeniem” jest pokazywany jako przypuszczenie.
3. **Hipotez alternatywnych** domyślnie się nie rysuje. Każda staje się wariantem rozwidlenia z własnym twierdzeniem i własnym poziomem.
4. **Wspólni przodkowie kandydatów nie dziedziczą niejednoznaczności.** Biorą słabszą z dwóch ścieżek omijających niejednoznaczne ogniwo ([zasada hipotez](../hypotheses.md#kilku-kandydatów-bez-rozstrzygającego-dokumentu), tu w postaci graficznej). Dotyczy to każdego pokazanego wariantu. Tak samo nie dotyczy ich wątpliwość, która to osoba stoi na rozwidleniu: jeśli obie kandydatki są wnuczkami tego samego Stepana, to Stepan jest przodkiem osoby głównej przy każdym wyborze i nie dostaje oznaczenia niejednoznaczności.
5. **Alternatywa, która wskazuje tylko jednego z rodziców**, bierze drugiego z hipotezy głównej.
6. **Stan osobno od poziomu, a prawdopodobieństwo osobno od obu:** poziom i stan mają różne kolory (stany — ciepłe, pomarańczowy i żółty), odsetek to wynik ważenia. Wzory (kreskowanie, kropki) się nie nadają: źle się na nich czyta tekst.
7. **Data urodzenia to też twierdzenie.** Dokładną datę podaje się tylko wtedy, gdy wpis jest powiązany z osobą niezależnym świadectwem (rodzice w akcie urodzenia zgadzają się z rodzicami w akcie ślubu lub w aktach metrykalnych dzieci). Jedyny wpis z takim imieniem w potrzebnych latach to jeszcze nie tożsamość: jedyny kandydat w indeksie okazał się synem innego ojca niż wskazany w jego akcie ślubu. W takich przypadkach podaje się przybliżony rok, a kandydata zapisuje w uwadze.
8. **Data urodzenia kandydata jest częścią wariantu rozwidlenia.** Jeśli kandydaci na jedną osobę urodzili się w różnych latach (wpis z 1888 i wpis z 1889), każdy wariant niesie własną datę, a wykres pokazuje tę, która należy do wybranego kandydata. Kandydata zapisuje się jako osobne ogniwo do jego rodziców i jako osobne twierdzenie o dacie jego urodzenia.

## Jakie dane są potrzebne

Wykres nie wymaga określonego formatu przechowywania: wystarczy lista ogniw „dziecko — ojciec/matka” z poziomem, stanem i oznaczeniem „alternatywa”. Dane można zebrać z [GLX](../../tools/glx.md#wykres-wiarygodności), GEDCOM, tabeli lub drzewa w Markdown. Strona otrzymuje dwie tablice:

- **Wycinki:** numer według Sosy-Stradonitza (1 — osoba główna, 2n — ojciec osoby n, 2n+1 — matka; zawsze od osoby głównej), krótkie imię, daty urodzenia i śmierci (`ABT 1836` lub `BET 1867 AND 1868` dla przybliżonych), poziom ogniwa do dziecka (3 — potwierdzone, 2 — prawdopodobne, 1 — przypuszczenie, 0 — brak twierdzenia), stan (sprzeczność, niejednoznaczność), oznaczenie, że niejednoznaczność to wątpliwość, która to osoba (nie dziedziczą jej wspólni przodkowie kandydatów), uwaga, podpis o innych kandydatach i numer niejednoznacznego ogniwa, które ten wspólny przodek omija.
- **Rozwidlenia:** wycinek osoby budzącej wątpliwość, podpisy wariantów, dla każdego wariantu prawdopodobieństwo z przedziałem (lub puste) i własne daty kandydata (lub puste), a dla każdej alternatywy zestaw wycinków, który zastępuje wszystko nad tą osobą.

Gotowe skrypty (Node) są we [wtyczce dla agentów](https://github.com/solvek/predok/tree/main/skills/predok/scripts/fan-chart): `render.mjs` buduje stronę z tych danych, `from-glx.mjs` zbiera dane z archiwum GLX, `weigh.mjs` liczy ważenie wersji.

## Ograniczenia

- Wykres pokazuje poziom zapisany przez badacza, a nie niezależną weryfikację.
- Odsetki to oceny subiektywne: przedział w przykładzie to 26–90%, czyli same liczby kandydatek nie rozróżniają. Ważenie obsługuje dokładnie dwie hipotezy; dla trzech kandydatów odsetków nie będzie.
- Jeśli środkiem staje się osoba nad rozwidleniem lub w gałęzi alternatywnej, łańcuch liczy się tylko do niej: niejednoznaczności niżej w drzewie na takim wykresie nie widać. To słuszne dla pytania „jak pewni są przodkowie tej osoby”, ale wprowadza w błąd, jeśli zapomnieć, że związek samej tej osoby z osobą główną budzi wątpliwości.
- Rozwidlenie wewnątrz gałęzi alternatywnej się nie rozwija: gałąź pokazuje tylko wersję główną. Ta sama para przodków w dwóch gałęziach jest rysowana jako dwa osobne wycinki bez oznaczenia, że to te same osoby.
- Kolor stanu zastępuje kolor poziomu: „przypuszczenie” ze sprzecznością wygląda tak samo jak „prawdopodobne” ze sprzecznością, a różnicę widać tylko w podpowiedzi.
- Własna data kandydata jest obecnie powiązana tylko z pierwszą alternatywą osoby; dla trzech i więcej kandydatów z różnymi datami potrzebne jest jawne powiązanie daty z wariantem.
- Drzewo i prostokąt sprawdzono na pięciu–sześciu kolumnach; od siódmego pokolenia wzwyż są wysokie i stronę trzeba przewijać.
- Palety nie porównywano z symulacją daltonizmu: rozróżnianie poziomów opiera się tylko na jasności, która zmienia się w jednym kierunku.
- Sprawdzono na jednym drzewie (galicyjskie księgi metrykalne, do siedmiu pokoleń) i dwóch rozwidleniach po dwóch kandydatów.

---
title: "Przykład: imiennicy w jednej parafii na danych Predoka"
description: "Prawdziwy, przeanalizowany przykład: we wsi żyje kilku mężczyzn o tym samym imieniu i nazwisku, a wpisów o ich dzieciach są dziesiątki. Czytaj, gdy chcesz zobaczyć, jak rozdzielić imienników według patronimiku i żony, sprawdzić niemożliwość i nie scalić dwóch osób w jedną."
created: 2026-11-23
updated: 2026-11-23
status: checked
regions: [center-south]
confessions: [orthodox]
records: [metric-books]
places: [P2031]
see: [principles/identity, principles/hypotheses]
---

# Przykład: imiennicy w jednej parafii

Prawdziwy przykład z danych [Predoka](../predok.md): karty są otwarte na stronie, a wpisy oznaczono sygnaturą sprawy, kartą i numerem aktu. To metoda [identyfikacji osób](identity.md) zastosowana do prawdziwych wpisów, a nie gotowa genealogia: wnioski mają poziom „prawdopodobne”, ponieważ skanów spraw tu nie przeglądano, a indeks mógł się pomylić.

## Kiedy czytać

Masz ze wsi wpis o dziecku mężczyzny o potrzebnym imieniu i nazwisku i chcesz wiedzieć, czy to twój przodek, czy jeden z jego imienników. Wykaz cech i zasady niemożliwości — [imiennicy i identyfikacja osób](identity.md), poziomy — [standard dowodu](proof-standard/index.md).

## Dane wyjściowe i pytanie

[Politanki](https://predok.ai/e/P2031) (dziś obwód winnicki): parafia cerkwi św. Michała. Księgi metrykalne z lat 1883–1895 i 1896–1900 to sprawy Państwowego Archiwum Obwodu Winnickiego 904/26/73 i 904/26/139, indeks na [Koreni](https://koreni.org.ua/DAViO-904-26-73/1/). Wśród 87 urodzeń z lat 1883–1899, w których ojcem jest Małychatka, występuje około 30 różnych par „imię + patronimik” (według zapisu w indeksie 32, część z nich to warianty jednego imienia). Najczęstszy jest Wasyl, a we wpisach figuruje jako „Василий Малихатка” bez innych cech poza patronimikiem i imieniem żony.

**Pytanie:** czy to jeden Wasyl Małychatka, czy kilku, i czy Wasyl Matfejew, który ma dzieci z dwiema kobietami, to jeden mężczyzna?

## Kroki

1. **Zebrać wszystkie wpisy.** Zapytanie: ojciec Wasyl, nazwisko Małychatka, Politanki, 1883–1899. Predok daje 11 urodzeń; w jednym imię ojca jest nieczytelne („В…ий”).
2. **Sporządzić tabelę cech** (każda wzmianka w Predoku to osobna osoba, między wpisami nie ma scalenia):

| Patronimik | Żona | Dzieci (rok, wpis) | Chrzestni o tym samym patronimiku |
| --- | --- | --- | --- |
| Matfejew | Daria Jewfymowa | [1885](https://predok.ai/e/E78858), [1887](https://predok.ai/e/E79097), [1888](https://predok.ai/e/E79252), [1890](https://predok.ai/e/E79587) (imię ojca nieczytelne) | — |
| Matfejew | Ksenia Iłarionowa | [1894](https://predok.ai/e/E80147), [1896](https://predok.ai/e/E73973), [1898](https://predok.ai/e/E74141) | Jakiw Iłarionow Małychatka (1894, 1896) |
| Kyryłow | Afanasija Awhustynowa | [1893](https://predok.ai/e/E79892), [1895](https://predok.ai/e/E80230), [1897](https://predok.ai/e/E74031) | Josyp Kyryłow Małychatka (1893); Iwan Awhustynow Doskocz (1895, inne nazwisko) |
| Petrow | Anna Petrowa | [1887](https://predok.ai/e/E79092) | — |

3. **Rozdzielić według mocnych cech.** Patronimik i żona dzielą wpisy na trzy grupy, które nie pokrywają się co do imion kobiet. Chrzestny o tym samym patronimiku co ojciec lub żona tylko podsuwa myśl o pokrewieństwie: **przypuszczenie**, nie dowód.

## Test niemożliwości

- **Petrow czy Matfejew?** [7 listopada 1887](https://predok.ai/e/E79092) urodziło się dziecko Wasylowi Petrowowi i Annie, a [6 grudnia 1887](https://predok.ai/e/E79097) — Wasylowi Matfejewowi i Darii; oba akty są na tej samej karcie 165 (akty 72 i 77). Jeden mężczyzna nie mógł należeć do dwóch rodzin z różnymi żonami w ciągu miesiąca, więc to **różne osoby**: **prawdopodobne**, bo indeks nie wyklucza błędu pisarza lub indeksującego.
- **Jeden Matfejew czy dwóch?** [Daria zmarła 12 stycznia 1893](https://predok.ai/e/E79942), [Wasyl Matfejew ożenił się z Ksenią 2 maja 1893](https://predok.ai/e/E79941). Dzieci Darii pochodzą z lat 1885–1890, Kseni — z lat 1894–1898: nie nakładają się. Ślub niespełna cztery miesiące po śmierci Darii czyni z dwóch Matfejewów jednego wdowca: **prawdopodobne**. Predok ma jeszcze dziewięć urodzeń z lat 1900–1918 od Wasyla Matfejewa i Kseni, ostatnie [8 maja 1918](https://predok.ai/e/E77084) (dwoje dzieci urodziło się 5 października 1914: [pierwsze](https://predok.ai/e/E76704), [drugie](https://predok.ai/e/E76705)): to wzmacnia związek ze zgonem z 1919 r., ale go nie dowodzi. Drugiego imiennika-Matfejewa z taką samą historią wykluczyć nie można.
- **Łagodne rozbieżności.** Przy ślubie w 1893 r. Wasyl ma 44 lata, w [akcie zgonu z 17 lutego 1919](https://predok.ai/e/E75899) — 60: różnica około dziesięciu lat. W akcie zgonu Darii ma ona 23 lata, a pierwsze z dzieci urodziło się, gdy miałaby 15–16 lat. Takie rozbieżności to powód, by otworzyć skan, a nie by rozdzielić osobę: **sprzeczność**, nie wykluczono błędu w wieku. Odczyt „В…ий” (1890) według patronimiku i żony to ten sam Wasyl Matfejew: **prawdopodobne**.
- **Kyryłow.** W Predoku jest [ślub Wasyla Kyryłowa z Afanasiją Awhustynową 11 października 1887](https://predok.ai/e/E79112) (k. 169, akt 14; on ma 23 lata, ona w zapisie jako „Доскочь”) i [jego zgon 26 grudnia 1919](https://predok.ai/e/E75961) (sprawa 904/26/196, k. 161; 55 lat). Żona jest ta sama co we wpisach o dzieciach z lat 1893–1897, a wiek się zgadza (urodzony ok. 1864): **prawdopodobne**, jedna osoba. Chrzestny z 1895 r. Iwan Awhustynow Doskocz nosi patronimik i nazwisko panieńskie Afanasii: być może to jej brat — **przypuszczenie**.
- **Brak.** Wpisów o ślubie lub zgonie Wasyla Petrowa w Predoku nie ma; to tylko „nie znaleziono w tym indeksie” ([dziennik poszukiwań](research-log.md)).

## Wniosek

- Wasylowie Małychatkowie z patronimikami Matfejew, Kyryłow i Petrow to trzej różni mężczyźni: Matfejew i Petrow — **prawdopodobne**; Kyryłowa wyodrębnia inna żona i inny patronimik, a jego ślub i zgon w Predoku zgadzają się z dziećmi i wiekiem — **prawdopodobne**.
- Wasyl Matfejew, ojciec dzieci z lat 1885–1898, to jedna osoba, która owdowiała w 1893 r. i ożeniła się powtórnie: **prawdopodobne**; wiek we wpisach z 1893 i 1919 r. — **sprzeczność**.
- Jakiw Iłarionow Małychatka jest bratem Kseni: **przypuszczenie**.

Całego drzewa genealogicznego na tej podstawie nie buduj: tożsamość **nie jest ustalona**, dopóki skany aktów z lat 1885–1898, ślubu z 1893 r. i zgonu z 1919 r. nie zostaną porównane z indeksem.

## Co dalej

- Otworzyć skany spraw 904/26/73 (k. 165, 169, 251, 339, 341, 378), 904/26/139 (k. 37, 70) i 904/26/196 (k. 152, 161), odczytać wiek Wasyla i Darii, „В…ий” z 1890 r. oraz patronimiki.
- Szukać urodzenia Wasyla Matfejewa: wiek przy ślubie i przy zgonie daje dwa lata urodzenia (ok. 1848 i 1858), akt urodzenia pokaże, który jest właściwy.
- Wpisać poszukiwania, także puste, do [dziennika](research-log.md); podobne pary imienników w tej wsi (Hryhorij, Martyn, Semen) analizować w ten sam sposób.

## Jak pomoże Predok

Zapytaj: „Pokaż wszystkie urodzenia z lat 1883–1899 w Politankach, gdzie ojcem jest Wasyl Małychatka, z patronimikiem, żoną i chrzestnymi”. Predok odpowie kartami z sygnaturą sprawy, kartą i aktem; tabelę cech sporządzasz ty.

<!-- agents -->
## Dla agentów

- Nie scalaj wzmianek na podstawie zgodności imienia: pokaż tabelę cech (patronimik, żona, lata, chrzestni) i to, czego brakuje.
- Wiek z indeksu jest przybliżony: rozbieżność kilku lat nie rozdziela osoby, dziesięć lat to powód, by otworzyć skan.
- O tożsamości decyduje człowiek; ty wskazujesz cechę, która by ją dowiodła, i wpis, w którym jej szukać.
<!-- /agents -->

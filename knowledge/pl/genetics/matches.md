---
title: Dopasowania DNA i segmenty
description: "Gdy masz listę autosomalnych dopasowań DNA: jak czytać cM i segmenty, porównać platformy, przeprowadzić triangulację i nie uznać dopasowania za dowód."
created: 2026-11-23
updated: 2026-11-23
status: checked
see: [genetics, principles/hypotheses]
---

# Dopasowania DNA i segmenty

Ta strona dotyczy jednego kroku: zamienić listę dopasowań autosomalnych w hipotezę, którą można sprawdzić dokumentem. Rodzaje testów i granice dowodów z DNA — na [stronie ogólnej](index.md); tutaj — jak czytać dopasowania. Wynik DNA tylko podpowiada, gdzie szukać w metrykach czy rewizjach ([źródła](../sources/index.md)).

## Dopasowanie i segment

Dopasowanie autosomalne to wspólne z inną osobą odcinki (segmenty) DNA; ich długość mierzy się w centymorganach (cM), a firmy [MyHeritage, Ancestry, 23andMe i FTDNA](https://isogg.org/wiki/Centimorgan) podają rozmiar wspólnych segmentów w cM. W przybliżeniu 1 megabaza odpowiada mniej więcej 1 cM.

Dla genealogii interesujące są duże segmenty odziedziczone po wspólnym przodku (IBD) w obrębie około 10 pokoleń ([ISOGG](https://isogg.org/wiki/Identical_by_descent)). Małe segmenty są zawodne:

- segmentów poniżej 7 cM obecne testy nie wykrywają niezawodnie; ponad 67% segmentów 2–4 cM okazało się fałszywych w badaniu trójek 23andMe, a do 5 cM — około 86% fałszywych w innej analizie: takich segmentów zwykle nie używa się w analizie;
- dopasowań poniżej około 15 cM w większości nie da się sprowadzić do pary wspólnych przodków, bo wiele z nich dzieli przodka sprzed ponad 10 pokoleń;
- jeśli przetestowano tylko jedno z rodziców, pozostałych dopasowań nie można automatycznie przypisać drugiemu z rodziców.

## Ile cM — jakie pokrewieństwo

Według narzędzia [DNA Painter Shared cM](https://dnapainter.com/tools/sharedcmv4) (statystyki The DNA Geek) wartości średnie i zakresy (99. percentyl), cM:

| Pokrewieństwo | Średnia | Zakres |
| --- | --- | --- |
| kuzyni pierwszego stopnia (1C) | 866 | 396–1397 |
| kuzyni drugiego stopnia (2C) | 229 | 41–592 |
| 3C | 73 | 0–234 |
| 4C | 35 | 0–139 |

Zakresy się nakładają. Przykład umowny: dopasowanie na 70 cM pasuje według zakresów i do 2C, i do 3C, i do 4C, i do 5C (0–117), więc jedna liczba nie wskazuje pokrewieństwa. Narzędzie ostrzega, że mogą to być wspólni przodkowie sprzed 20 i więcej pokoleń, a obliczenie nie uwzględnia endogamii.

## Przeglądarka chromosomów

[Przeglądarka chromosomów](https://isogg.org/wiki/Chromosome_browser) pokazuje, które segmenty i gdzie są wspólne z jednym lub kilkoma dopasowaniami. Nie odróżnia chromosomu ojcowskiego od matczynego. Jest w FTDNA i MyHeritage (do 7 dopasowań naraz; właściciel dopasowania może wyłączyć pokazywanie segmentów), w bezpłatnych GEDmatch i LivingDNA; 23andMe miało ją do końca 2023 roku.

## Platformy

Tabela z [porównania ISOGG](https://isogg.org/wiki/Autosomal_DNA_testing_comparison_chart) (stan na 16.03.2026; liczebność baz — ze źródeł z różnych dat, 2021–2026):

| Platforma | Osób w bazie | Segmenty dla klienta | Minimum dopasowania |
| --- | --- | --- | --- |
| Ancestry | 29,9 mln | tylko liczba segmentów, łączne cM, najdłuższy segment; brak przeglądarki | 6 cM na segment przed algorytmem Timber, 8 cM łącznie po nim |
| 23andMe | 15 mln | tabela mówi „nie”, ale przeglądarka była do końca 2023 | 9 cM i 700 SNP albo 5 cM w dwóch segmentach |
| MyHeritage | 9,6 mln | są; pobieranie po jednym dopasowaniu | 8 cM pierwszy segment, 6 cM drugi (12 cM dla ≥50% aszkenazyjskiego pochodzenia) |
| FTDNA | 1,8 mln | dla wszystkich dopasowań | jeden segment 7 cM, dla Europejczyków efektywnie 9 cM |

Ile w bazach jest osób z Ukrainy, źródła nie podają, więc „najlepszej” platformy dla ukraińskiego rodu nie da się wskazać. Pliki wszystkich pięciu firm z tabeli (łącznie z Living DNA) można wgrać do [GEDmatch](https://www.gedmatch.com) (narzędzia One-to-Many i One-to-One; rejestracja bezpłatna), ale czytaj regulaminy serwisów. Nie łącz dopasowań z różnych platform w jedną listę: progi i dane segmentów są różne.

## Triangulacja

Według [ISOGG](https://isogg.org/wiki/Triangulation) w DNA autosomalnym to słowo ma dwa znaczenia:

1. **Triangulacja według drzew** — zebrać klaster dopasowań, które pasują i do ciebie, i do siebie nawzajem, porównać ich drzewa i znaleźć wspólnego przodka lub parę przodków.
2. **Triangulacja według segmentów** — znaleźć wspólny segment u kilku osób i przypisać go jednemu przodkowi. Potrzebne są dane segmentów, których Ancestry nie udostępnia; narzędzia — [GEDmatch, DNAGedcom, DNA Painter i inne](https://isogg.org/wiki/Autosomal_DNA_tools). Żeby wiedzieć, od którego przodka pochodzi segment, [testuje się kilku bliskich krewnych](https://isogg.org/wiki/Chromosome_mapping); przy segmentach poniżej 15 cM — ostrożnie.

Jeśli dwie osoby pasują do siebie genetycznie, a linie dokumentalne do wspólnego przodka się nie schodzą, to sytuacja „zgodne genetycznie, ale nie według dokumentów”: zapisz tę lukę, nie zamykaj jej przypuszczeniem.

## Endogamia

[Endogamia](https://isogg.org/wiki/Endogamy) to małżeństwa w obrębie jednej zamkniętej grupy; w takiej populacji dopasowań jest dużo, a pokrewieństwo jest zwykle dalsze, niż wskazują cM. FTDNA i 23andMe obniżają wagę dopasowań dla Aszkenazyjczyków. Źródeł o ukraińskich wsiach nie znaleziono; to przypuszczenie: we wsi z kilkoma nazwiskami jeden przodek może występować w drzewie kilka razy, więc sprawdzaj dokumentami obie linie.

## Kroki

1. Drzewo na trzy pokolenia ([rozpytywanie](../interviews.md)).
2. Dla każdego dopasowania zapisz platformę, cM, liczbę segmentów, wspólne nazwiska i wsie; segmenty poniżej 7 cM z reguły odrzuć.
3. Pogrupuj dopasowania, które pasują do siebie nawzajem, i porównaj ich drzewa.
4. Znajdź wspólną wieś lub parafię ([miejsca](../places.md)) i szukaj wpisów ([wyszukiwanie spraw](../archives/find-case.md)).
5. Do wniosku potrzebne są łańcuchy dokumentów obu osób do wspólnego przodka; inaczej to „przypuszczenie” ([poziomy wiarygodności](../principles/evidence.md#poziomy-wiarygodności)); sprzeczności — [hipotezy](../principles/hypotheses.md).
6. Wpisz krok i wynik do [dziennika poszukiwań](../principles/research-log.md), nazwij następny.

## Jak pomoże Predok

[Predok](../predok.md) pokaże, gdzie żyli nosiciele nazwiska wspólnego przodka i czy w dokumentach istnieje łańcuch między dwiema osobami: zapytaj, gdzie w źródłach Predoka zapisane jest nazwisko dopasowania.

<!-- agents -->
## Dla agentów

- Nie wskazuj wspólnego przodka ani stopnia pokrewieństwa na podstawie samych cM: podawaj zakres i poziom „przypuszczenie”.
- Nie wymyślaj cM, segmentów ani cudzych dopasowań; liczby bierz wyłącznie z danych użytkownika.
- Nie mieszaj platform; podawaj, skąd pochodzi dopasowanie. Nie proś o nazwiska żyjących bez zgody.
- Prośba „potwierdź pokrewieństwo za pomocą DNA” to pytanie o dokumenty, a nie o cM: zaproponuj krok 5.
<!-- /agents -->

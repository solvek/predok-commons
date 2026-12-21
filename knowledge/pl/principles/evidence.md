---
title: Ocena dowodów i poziomy wiarygodności
description: "Jak ocenić źródło, informację i dowód (oryginał czy kopia, pierwotna czy wtórna, bezpośredni czy pośredni) i jak oznaczać każdy wniosek: potwierdzone, prawdopodobne, przypuszczenie."
created: 2026-11-26
updated: 2026-11-26
status: checked
see: [principles/proof-standard, principles/identity, principles/hypotheses]
---

# Ocena dowodów i poziomy wiarygodności

Jeden i ten sam dokument może być mocnym dowodem jednego faktu i słabym dowodem innego. Akt zgonu wiarygodnie poświadcza datę śmierci, ale wiek i rodziców zmarłego podawał w nim krewny, który mógł ich nie znać. Dlatego ocenia się nie dokument w całości, lecz **każde twierdzenie** w nim.

## Trzy pytania do każdego twierdzenia

### 1. Jakie źródło: oryginalne, pochodne czy autorskie

| Rodzaj źródła | Co to jest | Przykłady |
| --- | --- | --- |
| **Oryginalne** | pierwszy zapis zdarzenia lub jego dokładny obraz | parafialna księga metrykalna, jej skan lub mikrofilm |
| **Pochodne** | przepisane, wyciągnięte lub zindeksowane z innego źródła | konsystorski egzemplarz ksiąg metrykalnych, wyciąg, zaświadczenie archiwalne, indeks, transkrypcja, baza danych |
| **Autorskie** | wnioski innej osoby oparte na źródłach | genealogia rodu, drzewo w serwisie internetowym, artykuł, książka o historii wsi |

Skan lub mikrofilm oryginału ocenia się jak oryginał, jeśli jest czytelny i kompletny. Indeks bez skanu to tylko źródło pochodne: zdarzają się w nim błędy odczytu i pominięcia. Drugi (konsystorski) egzemplarz ksiąg metrykalnych także jest przepisany i może zawierać błędy kopisty, ale powstał niezależnie od późniejszych indeksów.

### 2. Jaka informacja: pierwotna, wtórna czy nieokreślona

- **Pierwotna** — od kogoś, kto znał fakt na pewno: ojciec, który przyniósł dziecko do chrztu; duchowny, który udzielał ślubu.
- **Wtórna** — z cudzych słów lub z pamięci po latach: wiek zmarłego w akcie zgonu, miejsce urodzenia w radzieckim paszporcie.
- **Nieokreślona** — nie wiadomo, kto podał informacje: często w spisach spowiedzi i skazkach rewizyjnych.

Jeden wpis zawiera różne informacje: w akcie zgonu data śmierci jest pierwotna, a wiek — wtórny.

### 3. Jaki dowód: bezpośredni, pośredni czy negatywny

Dowód ocenia się względem **konkretnego pytania**:

- **Bezpośredni** — źródło samo odpowiada na pytanie: „Iwan, syn Petra”.
- **Pośredni** — odpowiedź wynika dopiero z połączenia kilku źródeł: Petro był chrzestnym wszystkich dzieci Semena, mieszkał po sąsiedzku, nosi ten sam przydomek.
- **Negatywny** — brak wpisu tam, gdzie powinien być: w kompletnym spisie spowiedzi z 1890 r. w domu Petra nie ma Iwana. Dowód negatywny ma wagę tylko wtedy, gdy źródło jest kompletne i na pewno zawierałoby ten wpis ([dziennik poszukiwań](research-log.md)).

Wniosek pośredni zawsze przedstawia się na piśmie: jakie źródła, jak są powiązane, dlaczego inne wyjaśnienia odpadają.

## Niezależność źródeł

Dwa źródła są niezależne, jeśli żadne nie mogło zostać przepisane z drugiego i nie stworzył ich ten sam informator. Niezależne nie są:

- parafialny i konsystorski egzemplarz jednej księgi;
- wpis i jego indeks lub transkrypcja;
- drzewa w różnych serwisach, które przepisały jedno od drugiego;
- dwie odpowiedzi AI dotyczące tego samego skanu.

Niezależne: akt urodzenia, spis spowiedzi i akt ślubu sporządzony 20 lat później.

## Typowe błędy pisarza i informatora

- Wiek „na oko”, zaokrąglony do 5 i 10 lat.
- Imię matki lub chrzestnego pomylone z sąsiednim wpisem.
- Pominięty wpis, dopisany później na marginesie lub na końcu roku.
- Nazwisko zapisane ze słuchu lub przetłumaczone na inny język.
- Kopista egzemplarza konsystorskiego opuścił wiersz lub pomylił się w dacie.

## Poziomy wiarygodności

Każdy wniosek oznacza się jednym z trzech poziomów. To skala pewności co do pojedynczego twierdzenia, a nie drzewa w całości.

| Poziom | Kiedy | GLX |
| --- | --- | --- |
| **Potwierdzone** | Spełniono [standard dowodu](proof-standard/index.md): jest dowód bezpośredni z oryginału lub kilka niezależnych źródeł, które są zgodne; imienników i alternatywy sprawdzono; sprzeczności nie ma | `confidence: high` |
| **Prawdopodobne** | Jedno źródło oryginalne bez sprzeczności; albo kilka pochodnych, które są zgodne; albo dobrze zestawione dowody pośrednie, ale poszukiwania nie są jeszcze wyczerpujące | `confidence: medium` |
| **Przypuszczenie** | Przekaz rodzinny, cudze drzewo, indeks bez skanu, wnioskowanie, dopasowanie DNA bez łańcucha dokumentów | `confidence: low` |

Trzy dodatkowe oznaczenia, niezależne od poziomu:

- **sprzeczność** — istnieje źródło, które przeczy wnioskowi, a sprzeczność nie została jeszcze rozstrzygnięta ([hipotezy i sprzeczności](hypotheses.md)); w GLX — `status: disputed`;
- **niejednoznaczność** — wpisy sobie nie przeczą, ale pasuje do nich dwoje lub więcej kandydatów (dwie imienniczki w tym samym wieku w jednej wsi), a żaden dokument jeszcze między nimi nie rozstrzygnął ([kilku kandydatów](hypotheses.md#kilku-kandydatów-bez-rozstrzygającego-dokumentu)); w GLX — `status: ambiguous`;
- **obalone** — wersję sprawdzono i odrzucono; nie usuwa się jej, lecz zachowuje z podaniem przyczyny, aby nie wracać do niej drugi raz; w GLX — `status: disproven`.

Sprzeczność i niejednoznaczność to różne stany. Sprzeczność rozstrzyga się, wyjaśniając, które źródło się myli; niejednoznaczność — szukając cechy, która odróżnia kandydatów.

Poziom można zmienić tylko na podstawie nowego źródła lub nowej analizy, a zmianę zapisuje się wraz z przyczyną. Kolumna GLX pokazuje, jak zapisywać te poziomy w plikach [GLX](../tools/glx.md).

### Jak oznaczać

W notatkach, tabelach i odpowiedziach poziom pisze się obok twierdzenia, razem ze źródłem (przykłady umowne, dane zmyślone):

> Iwan Kowal urodził się 3 (15) maja 1885 r. we wsi N — **potwierdzone** (metryka: archiwum, zesp., op., spr., k.; spis spowiedzi z 1890 r.: …).
> Ojciec Petra — Semen Kowal — **przypuszczenie** (przekaz rodzinny; dokumentu jeszcze nie znaleziono).
> Żona Iwana — Maria Petrenko — **prawdopodobne**, **sprzeczność**: w akcie ślubu z 1907 r. ma 19 lat, w spisie spowiedzi z 1910 r. — 25.

## Co sprawdzić przed wnioskiem

1. Czy przeczytano oryginał (skan), a nie tylko indeks?
2. Kto jest informatorem każdego potrzebnego faktu i czy mógł go znać?
3. Czy jest drugie niezależne źródło?
4. Czy w tym samym miejscu i czasie nie ma imiennika?
5. Czy nie ma niemożliwości biologicznych i chronologicznych (matka w wieku 60 lat przy narodzinach dziecka, dziecko rok po śmierci ojca)?
6. Czy zapisano, gdzie szukano bez rezultatu?

<!-- agents -->
## Dla agentów

- Oznaczaj poziom **każdego** wniosku w odpowiedzi dla człowieka. Po ukraińsku — «підтверджено», «ймовірно», «припущення»; po angielsku — `confirmed`, `probable`, `conjecture`; w innych językach — odpowiedniki tych słów.
- Znalezisko z Predoka to wpis ze źródła z sygnaturą. Jeśli skan otwarto i przeczytano — to oryginał; jeśli tylko indeks lub transkrypcję — źródło pochodne, i bez innego źródła najwyższy poziom to „prawdopodobne”.
- Dane z cudzych drzew, Geni, MyHeritage, FamilySearch Family Tree to zawsze „przypuszczenie”, dopóki nie znaleziono dokumentu.
- Twoje własne odczytanie rękopisu jest hipotezą, dopóki człowiek nie porówna go ze skanem. Fragmenty nieczytelne oznaczaj `[nieczytelne]`, nie zgaduj.
- Nie podnoś poziomu dlatego, że wersja brzmi przekonująco lub że chce jej użytkownik.
<!-- /agents -->

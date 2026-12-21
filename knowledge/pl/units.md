---
title: Zasady jednostek
description: "Jednostki Predoka: miesięczny limit 1000 jednostek na 30 dni, zgromadzone jednostki, kolejność pobierania, cena zapytań, ostrzeżenie i odmowa, co pozostaje bezpłatne. Czytaj, gdy pytają o jednostki lub wyczerpany limit."
created: 2026-12-01
updated: 2026-12-01
status: draft
see: [predok]
---

# Zasady jednostek

Jednostka to miara rozliczania zapytań do bazy [Predoka](predok.md). Każde zapytanie do bazy kosztuje określoną liczbę jednostek, zależnie od operacji. Strona jest bezpłatna: karty, wiki i pomoc można czytać bez jednostek. Jednostki zużywa asystent AI, gdy sięga do bazy: na [czacie na stronie](https://predok.ai/pl/help/chat), przez [konektor](https://predok.ai/pl/help/connector) lub [wtyczkę dla agentów](https://predok.ai/pl/help/agents).

Swój stan widzisz na [stronie jednostek w profilu](https://predok.ai/pl/account) (wymagane logowanie): pozostałą część limitu i datę jego odnowienia, zgromadzone jednostki, wykres za 30 dni i wyciąg.

## Miesięczny limit

- Każde konto za każdym razem otrzymuje **1000 jednostek na okres 30 dni**, bezpłatnie.
- Okres trwa dokładnie 720 godzin i zaczyna się od pierwszego zapytania, które kosztuje jednostki. Logowanie, podłączenie asystenta AI i bezpłatne zapytania okresu nie rozpoczynają.
- Gdy okres się skończy, następne płatne zapytanie rozpoczyna nowy okres z pełnym limitem.
- Niewykorzystana reszta **nie przechodzi** na nowy okres. To limit, a nie konto: nic nie „przepada”, limit po prostu się odnawia.

## Zgromadzone jednostki

Oprócz limitu na koncie mogą być zgromadzone jednostki, które daruje Predok.
<!-- awards -->
Tu trafiają też jednostki zarobione za wkład w bazę ([jak zarobić](#jak-zarobić-jednostki)).
<!-- /awards -->
Dla ciebie to jedna liczba: „Zgromadzone” na stronie jednostek. Zgromadzone jednostki nie są przypisane do okresu i nie znikają, gdy się on kończy.

Predok zastrzega sobie prawo do anulowania zgromadzonych bezpłatnych jednostek, jeśli na koncie przez **180 dni** nie było ruchu (żadnego pobrania ani naliczenia).

## Kolejność pobierania

Najpierw zużywany jest miesięczny limit, potem zgromadzone jednostki. Jeśli zapytanie kosztuje więcej, niż zostało w limicie, reszta jest pobierana ze zgromadzonych.

## Ile kosztuje zapytanie

Cena zależy od operacji, a nie od czasu jej trwania, więc jest znana z góry.

| Operacja | Jednostek |
| --- | --- |
| Karta osoby, rodziny, miejsca lub źródła; drzewo; krewni; cytaty; miejsca w pobliżu | 1 |
| Wyszukiwanie; listy osób, zdarzeń i źródeł; nazwisko; powiązania między osobami | 5 |
| Instrukcja dla asystenta AI; stan jednostek; słowniki; wyszukiwanie w innych serwisach | 0 |
| Zapytanie, które zakończyło się błędem lub przekroczyło czas | 0 |

## Ostrzeżenie i odmowa

- Gdy łącznie w limicie i zgromadzonych zostało **20%** limitu lub mniej, Predok ostrzega o tym w odpowiedziach dla asystenta AI, a strona jednostek — w profilu.
- Zapytanie, które kosztuje więcej, niż jest dostępne (reszta limitu plus zgromadzone), Predok odrzuca. W odpowiedzi jest informacja, ile kosztowało zapytanie, ile zostało, kiedy odnowi się limit, oraz link do strony jednostek. Takiego zapytania nie trzeba powtarzać: nie przejdzie, dopóki limit się nie odnowi albo nie pojawią się zgromadzone jednostki.
- **To, co bezpłatne, działa także wtedy, gdy jednostek nie zostało:** instrukcja dla asystenta AI (pomoc i wiki), profil i stan jednostek, słowniki.
- Z jednego konta wykonywane jest jednocześnie jedno zapytanie; kolejne czekają w kolejce. To techniczne zabezpieczenie serwera, a nie limit jednostek.

<!-- awards -->
## Jak zarobić jednostki

Jednostki nalicza się za wkład w bazę: zaindeksuj sprawę archiwalną aplikacją [Imennyk](https://github.com/solvek/imennyk) albo ręcznie w arkuszu według [szablonu](https://predok.ai/pl/w/indexing) i wyślij gotowy bank lub arkusz do Predoka — [jak wysłać wkład](https://predok.ai/pl/contribute).

- Jednostki nalicza się, gdy bank lub arkusz zostanie sprawdzony i przyjęty — za to, co rzeczywiście **utworzył** w bazie: nowa osoba — 2 jednostki, nowe zdarzenie — 3, nowe powiązanie — 1.
- Miejsca, źródła i cytowania nie dają jednostek: towarzyszą osobom i zdarzeniom.
- To, co już było w bazie (na przykład sprawę wcześniej zaindeksował ktoś inny), nie daje jednostek. Zwrócony lub odrzucony wkład — 0.
- Drzewa GEDCOM, propozycje poprawek i zgłoszenia problemów nie dają jednostek; za nie Predok może podarować jednostki.
- Naliczenie widać w wyciągu na stronie jednostek razem ze wzorem, na przykład: „412 osób × 2 + 130 zdarzeń × 3 + 390 powiązań × 1 = 1604”.

<!-- /awards -->
## Zmiany

Limit, ceny operacji i te zasady mogą się zmienić; nowa wersja pojawi się na tej stronie. Zasady korzystania z serwisu — w [warunkach korzystania](https://predok.ai/pl/terms).

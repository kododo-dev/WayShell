# System wyglądu rodziny Way

Punkt startowy każdego zadania dotyczącego wyglądu: panelu, stron Razor i maili.
Stan na 2026-12-05. Zmieniasz zasadę? Popraw ten plik w tym samym zadaniu.

## Skąd brać co

| Czego szukasz | Gdzie jest |
| --- | --- |
| Zasady | ten plik |
| Kolory i wymiary w CSS (strony Razor, maile) | [design-tokens.css](design-tokens.css) |
| Motyw panelu (MUI) | `src/way-shell/src/app/theme.ts` |
| Wspólne części panelu | `src/way-shell/src/parts.tsx`, `src/way-shell/src/layout.tsx` |
| Menu boczne | `src/way-shell/src/app/SideMenu.tsx` |
| Ustawienia hosta | `src/Way.Shell/ShellOptions.cs` |
| Makiety wspólne | [Rodzina Way](https://claude.ai/artifact/Jz5p1fWThJkkDArKenVAKD), strony "Jedna aplikacja" i "Zasady i części" |
| Makiety RunWay | [RunWay: pełny projekt](https://claude.ai/artifact/Xz7sP3nNqtu2p8U2BQnazF); oczekujące i przegląd zastępuje [propozycja z 2026-12-04](https://claude.ai/artifact/Y4Ry5JgzzcFGrWi5xaBPTV) |
| Makiety ConfigWay | [obecny układ w nowym stylu, drzewo sekcji](https://claude.ai/artifact/4hofk4RNwNt8UZDuf7Bm6e) (2026-12-04, wdrożona); wcześniejszy „pełny projekt” odrzucony, zostaje obecny UX |
| Makiety CultureWay | [drzewo jak w ConfigWay, brakujące tłumaczenia](https://claude.ai/artifact/QLMSgfFvPrEiva8uKNqsKE) (2026-12-04, wdrożona; klucze w przestrzeni bez jej nazwy zamiast wyszarzenia) |
| Makiety MonitorWay | [propozycje: wykres od początku danych, trasy do śladów, metryki z małymi wykresami](https://claude.ai/artifact/RVrKPcMBKmBaMWPK9qzmav) (2026-12-04, wdrożona) |
| Makieta strony kododo.dev | [nowa strona domowa](https://claude.ai/artifact/J9HbWV3aypBfwEBy4363MR) (propozycja 2026-12-04, czeka na decyzję) |
| Makiety Showcase | [sklep, logowanie i panel](https://claude.ai/artifact/GicbPvqjLHpRodM2EKGRbd) (2026-12-04, wdrożona lokalnie; potem sklep zastąpiony przez minimalną Demo App, makieta tego nie pokazuje) |
| Makiety AuthWay (80 ekranów) | [AuthWay: pełny projekt](https://claude.ai/artifact/M7gSuCRFTSHh9wLCuxbnao); poprawki spójności: [propozycja z 2026-12-04](https://claude.ai/artifact/55wua3xcpEHYxWKmzmLPb9) |

W projekcie "Rodzina Way" strony "Trzy kierunki" i "A rozwinięty" są odrzucone albo nieaktualne. Nie wzorować się na nich.
Makiety są prywatne, dostępne dla właściciela konta.

W panelu kolory pochodzą z motywu, nie z CSS. Gdy makieta różni się od kodu, patrz "Różnice między makietami a kodem".

## Decyzje

- Styl jest spokojny: jasne tło, białe karty, cienkie linie, mało koloru.
- Wyjątek (decyzja 2026-12-03): w RunWay stany zadań mają własne kolory, także przy liczbach w menu. Kolory są tylko w `RunWay.Dashboard/SPA/src/utils/jobStates.ts`.
- Wygląd listy zależy od treści: karty, oś czasu albo tabela. Tabela tam, gdzie porównuje się wartości w kolumnach.
- Menu każdego Way (`WayMenu`) ma pozycję z `path=""` prowadzącą do pierwszej strony. W panelu kliknięcie nazwy otwartego Way tylko zwija jego strony (to przycisk z `aria-expanded`, nie link), więc bez tej pozycji nie da się wrócić na początek ani otworzyć go w nowej karcie.
- Drzewo w menu (ConfigWay, CultureWay): strzałka po lewej, wcięcia, na start otwarta droga do bieżącej strony, „Zwiń wszystko” przy nagłówku grupy (decyzja 2026-12-04).
- Grupa drzewa w menu jest oddzielona tylko odstępem i małym nagłówkiem, bez linii. Nagłówek i tekst drzewa zaczynają się tam, gdzie tekst pozycji powyżej, a strzałka siedzi we wcięciu (`--way-menu-indent`) (decyzja 2026-12-04).
- Wykres czasu zaczyna się od pierwszych danych, gdy jest ich mniej niż zakres; pod nim dopisek „Dane od …, pokazane … z …” (decyzja 2026-12-04, MonitorWay).
- Oś czasu z linią łączącą tylko dla kroków jednej rzeczy (historia zadania). Niezależne elementy, np. zadania oczekujące, to tabela (decyzja 2026-12-04).
- Użytkownik widzi jedną aplikację. Logo, nazwa i kolor należą do aplikacji hosta.
- Way nie ma własnego logo ani koloru. Sekcje nazywają się jak funkcje, na przykład "Konta", nie "AuthWay".
- Wyjątek (decyzja 2026-12-04): demo może pokazać nazwę paczki małym podpisem pod nazwą sekcji (`ShellOptions.WayHints`). Używa tego tylko Showcase.
- Wszystkie ikony menu mają jeden kolor; aktywna ma kolor aplikacji.
- Bez buziek, strzałki pod tytułem i stopki "zbudowane z kododo".
- Komponenty panelu to nadal MUI.
- www nie wchodzi w zakres. Showcase: przykładowa aplikacja „Demo App” (minimalna: strona z kilkoma wartościami z panelu, celowo nie udaje produktu) ma własny wygląd, panel i strony kont idą za tym plikiem (kolor aplikacji `#0f766e`).

## Kolory

| Rola | Jasny | Ciemny |
| --- | --- | --- |
| Kolor aplikacji (domyślny) | `#1d5fd1` | `#a4bfec` |
| Tekst na kolorze aplikacji | `#ffffff` | `#14161a` |
| Tło zaznaczenia | `#e6edfa` | `#3a414e` |
| Tekst na tle zaznaczenia | `#1d5fd1` | `#a4bfec` |
| Tło strony | `#f5f5f5` | `#17191d` |
| Karta | `#ffffff` | `#1f2227` |
| Tekst | `#1c1f24` | `#eceef1` |
| Tekst pomocniczy | `#565d68` | `#a7aeb9` |
| Linia | `#e0e2e6` | `#33373e` |
| Ramka pola i przycisku | `#9aa1ab` | `#626975` |
| Błąd, blokada, usuwanie | `#a61b1b` | `#ffaaa3` |
| Tło błędu | `#fdecec` | `#432322` |
| Uwaga | `#7a4b00` | `#f3c878` |
| Tło uwagi | `#fff3dc` | `#3d311b` |
| Sukces (tylko w kodzie) | `#1b5e3a` | `#8fd3ab` |
| Wykres, pierwsza seria | `#1d5fd1` | `#3f8cff` |
| Wykres, druga seria | `#c2570c` | `#d97706` |
| Wykres, trzecia do szóstej serii | `#0e8a72`, `#8a4fd0`, `#b8860b`, `#c2388f` | `#1fa58a`, `#a77bf0`, `#b8952e`, `#e0609f` |

- Host ustawia kolor w `ShellOptions.AccentColor`. Funkcja `accentFor` przyciemnia go lub rozjaśnia, aż kontrast z tłem zaznaczonego wiersza wyniesie co najmniej 4,5. Tło zaznaczenia to kolor aplikacji z kryciem 11% (jasny) lub 20% (ciemny) na karcie, pod wskaźnikiem i przy fokusie o 6 punktów procentowych więcej; kontrast liczony jest z tym mocniejszym tłem. Tekst zaznaczonej pozycji ma kolor aplikacji.
- W Way używać `primary.main`, `text.secondary`, `divider` i podobnych. Nie wpisywać kolorów na stałe.
- Kolory wykresów nie zmieniają się z kolorem aplikacji.
- Kolor stanu zawsze idzie w parze z ikoną lub tekstem.

## Pismo

Inter, podawany przez aplikację. Kod i identyfikatory: IBM Plex Mono, zapasowo Consolas.

| Element | Rozmiar | Grubość |
| --- | --- | --- |
| Tytuł strony | 23 px | 600 |
| Tytuł okna | 18 px | 600 |
| Nagłówek karty | 16 px | 600 |
| Tekst, przycisk, etykieta pola | 14 px | 400, przycisk i etykieta 500 |
| Opis, podpowiedź, błąd pola | 13 px | 400 |

Przyciski bez wielkich liter. Liczby w tabelach wyrównane do prawej, z cyframi równej szerokości.

## Wymiary

- Odstępy: 4, 8, 12, 16, 20, 28 px.
- Zaokrąglenia: etykieta 6, przycisk i pole 8, karta i komunikat 10, okno 12 px.
- W panelu przycisk ma 40 px wysokości, mały 32 px. Na ekranie dotykowym oba mają co najmniej 44 px.
- Na stronach Razor przyciski i pola mają 44 px.
- Nie zmieniać `theme.shape.borderRadius`, bo zmieni to zaokrąglenia w istniejących Way.

## Wspólne części

Importować z `@kododo-dev/way-shell`. Nie robić własnych odpowiedników.

| Część | Do czego |
| --- | --- |
| `PageHeader` | tytuł strony i przyciski po prawej |
| `WayMenu`, `WayMenuItem` | strony Way w menu bocznym |
| `Section` | karta; `flush` dla list i tabel bez odstępu od krawędzi |
| `SearchField` | wyszukiwanie |
| `StatusTag` | krótki stan; `warning` i `error` tylko gdy coś wymaga uwagi |
| `ConfirmDialog` | pytanie przed działaniem; `danger`, gdy nie da się cofnąć |
| `EmptyState` | pusta lista i co z nią zrobić |
| `LoadingRows` | wczytywanie listy |
| `ListHead`, `ListLink`, `columnsSx`, `listSx`, `wideList` | tabela: nazwy kolumn, wiersz z linkiem, wspólne kolumny |
| `Fact` | nazwa i wartość w `<dl>` |
| `pageSx` | odstęp strony pod nagłówkiem |
| `codeSx` | kod i identyfikatory |
| `chartColors` | kolory serii wykresu |

MonitorWay ma swoje części do widoków na całą wysokość (`utils/card.ts`, `RowLink`, `SidePanel`, `Header`). Gdy przydadzą się drugiemu Way, przenieść je do Way.Shell.

`Row` i `UserAvatar` są na razie tylko w AuthWay (`AuthWay.UI/SPA/src/components/parts.tsx`). Gdy przydadzą się drugiemu Way, przenieść je do Way.Shell.

## Zachowanie

- Jeden główny przycisk na stronie. Jego nazwa mówi, co się stanie: "Usuń konto", nie "OK".
- Etykieta pola nad polem na stronach Razor. Podpowiedź i błąd pod polem; błąd z ikoną i instrukcją.
- Przy usuwaniu bez możliwości cofnięcia użytkownik wpisuje nazwę tego, co usuwa.
- Komunikat o błędzie mówi, co się stało, i daje przycisk naprawy.
- Pusta lista ma tytuł, krótką radę i przycisk.
- Nazwy z kodu nie trafiają na ekran. Nazwa pola z aplikacji pochodzi z `[Display]`, potem z tłumaczeń, na końcu jest rozbita na słowa. Tak samo szczegóły zdarzeń (`texts.ts` w AuthWay).
- Na telefonie obok tytułu zostaje jeden przycisk menu. Etykiety stanu są pod tytułem, a pozostałe działania w menu.
- Gdy lista jest tabelą: ta sama szerokość kolumn w każdym wierszu, nazwy kolumn u góry, puste miejsce tam, gdzie brak wartości. Nie układać wartości jedna za drugą w `flex`. Na wąskim ekranie wartości są jedna pod drugą. Części: `ListHead`, `columnsSx`, `listSx`.
- Podczas wczytywania widać szare wiersze.
- Na telefonie menu jest pod przyciskiem, a lista ma pełną szerokość. Nic nie może wychodzić poza ekran 390 px.
- Każdy ekran działa w trybie jasnym i ciemnym, z klawiatury i z czytnikiem ekranu.
- Teksty po polsku i angielsku, krótkie, bez żargonu, długich myślników i strzałek.

- Niezapisane zmiany: pasek na dole z liczbą zmian, „Odrzuć” i „Zapisz” (CultureWay, ConfigWay, AuthWay: ustawienia logowania i profil). Bez przycisku „Zapisz” w nagłówku. Przełączniki, z których każdy jest osobną decyzją (uprawnienia ról), zapisują się od razu.
- Ktoś inny zapisał to samo pole w międzyczasie: zapis nie nadpisuje jego zmiany. Strona sama wczytuje świeże dane i zachowuje moje zmiany. Pole w konflikcie ma wyróżnione tło, pod nim „Zapisane przez kogoś innego: …” i link „Użyj tej wartości”. Podczas zapisu pola są tylko do odczytu (CultureWay).
- Pole z wartością domyślną (np. z pliku `.resx`): puste pole oznacza wartość domyślną i pokazuje ją jako podpowiedź. Pod polem link „Przywróć”, a gdy jest nadpisanie, zdanie, że po zapisie wróci wartość domyślna (CultureWay).
- Wartość dziedziczona w edytorze tłumaczeń (z języka nadrzędnego, np. `pl` dla `pl-PL`, albo z pliku `.resx` bez języka): pole zostaje puste i liczy się jako brak (tło uwagi, licznik braków, „Tylko brakujące”). Dziedziczony tekst jest podpowiedzią w polu, a pod polem zdanie „Brak tłumaczenia. Widać tekst z: polski.” i link „Użyj tego tekstu”, który wpisuje go do pola. Wartość domyślna z własnego pliku języka ma pierwszeństwo przed dziedziczoną (decyzja 2026-12-05, CultureWay).
- Czas zdarzenia: względny („5 min temu”), dokładna data w podpowiedzi; po tygodniu sama data.
- Lista z wyborem po lewej (grupy, role, metryki) od razu pokazuje pierwszą pozycję, bez pustego „Wybierz”.
- Wykresy: kolory z `chartColors` po kolei, bez powtarzania (najwyżej 6 serii, dalsze szare). Błędy kolorem `error` z motywu. Linie 2 px, legenda od dwóch serii, godziny 24-godzinne. Tekst zwykłym kolorem, kolor tylko na znaczniku.
- Gdy w nagłówku jest kilka pól, na telefonie przechodzą do osobnego wiersza pod tytułem.
- Języki tłumaczeń pokazujemy nazwą, nie kodem.

## Układy poza panelem

- Logowanie: karta na środku, najwyżej 420 px, odstęp 28 px. Nad nią logo i nazwa aplikacji, pod nią link pomocniczy.
- Moje konto: pasek z nazwą i wylogowaniem u góry, jedna kolumna do 720 px, bez menu bocznego. Karty z wierszami: nazwa i opis z lewej, przycisk z prawej.
- Mail: jedna karta do 560 px, logo i nazwa, krótki tekst, jeden przycisk, pod kartą zdanie, czego dotyczy wiadomość. W mailu wartości kolorów wpisać bezpośrednio, bo wiele programów pocztowych nie obsługuje zmiennych CSS.

## Różnice między makietami a kodem

| Temat | Makieta | Kod | Co robić |
| --- | --- | --- | --- |
| RunWay: nagłówki kart, liczba prób | bez linii, „po 5 próbach” | `Section` z linią, „liczba prób: 5” | zostawić kod (wspólna część, bez odmiany) |
| Szerokość menu | 232 px | 280 px | zostaje kod (decyzja 2026-12-03) |
| Przyciski panelu | 44 px | 40 px, dotyk 44 px | zostaje kod (decyzja 2026-12-03) |
| "Zmiany zapisane" | niebieski komunikat | zielony w MUI | zostaje kod (decyzja 2026-12-03) |
| Tła komunikatów | stałe kolory | przezroczysty kolor stanu | zostawić kod |
| Zaznaczenie i ciemny kolor aplikacji | stałe kolory | wyliczane z koloru hosta | zostawić kod |
| IBM Plex Mono | używany | niedołączony | dziś zadziała czcionka zapasowa |
| Pasek na cudzym koncie w innych Way | jest | tylko AuthWay, Moje konto i strony ze skryptem | dodać do Way.Shell |
| Ustawienia: Ogólne i Poczta, kody emailem i SMS | są | brak funkcji | robić z kolejnymi etapami AuthWay |
| Maile: miasto logowania, imię w powitaniu, mail z kodem | są | adres IP, bez imienia, brak kodów | robić z kolejnymi etapami AuthWay |
| „To nie ja”: zmiana hasła od razu na stronie | jest | link do hasła w osobnym mailu | zostaje kod (bezpieczeństwo) |
| Panel aplikacji: ikony wierszy, zakres „Grupy”, wyłącznik automatycznej wymiany klucza, nowy klucz od razu | są | brak ikon i grup, wymiana zawsze włączona, nowy klucz po 2 dniach | zostawić kod (bezpieczniejsze dla API i kilku instancji) |
| Panel aplikacji: adres powiadomienia o wylogowaniu | nie ma | trzeci rodzaj w oknie „Dodaj adres” | zostawić kod |
| Panel aplikacji: zakładka „Zakresy” | lista zakresów | „API i zakresy”, karta na API z trybem uprawnień | zostawić kod |
| Aplikacje z dostępem: ikona aplikacji, wartości pod opisem zgody | są | brak ikony, wartość po dwukropku | zostawić kod |
| Moje konto: imię i nazwisko, aktywność, zmiana nazwy klucza, jedno pytanie o hasło | są | brak funkcji | robić z kolejnymi etapami AuthWay |

## Stan wdrożenia

| Część | Stan |
| --- | --- |
| Way.Shell | zrobione lokalnie, bez wydania |
| Panel AuthWay | zrobione lokalnie, bez wydania |
| Strony logowania i Moje konto | zrobione lokalnie 2026-12-03 na istniejących funkcjach, bez wydania |
| Panel AuthWay: cudze konto, ponowne hasło, podgląd, ustawienia logowania | zrobione lokalnie 2026-12-03, bez wydania |
| Panel AuthWay: administrator grupy | zrobione lokalnie 2026-12-03, bez wydania (osobny Way „Moje grupy”; osoby dodaje się po pełnej nazwie lub emailu, bez przeglądania kont) |
| Maile AuthWay, „To nie ja” | zrobione lokalnie 2026-12-03, bez wydania (`AccountMail.cs`) |
| AuthWay: strona błędu żądania (`/account/request-error`) | zrobione lokalnie 2026-12-03, bez wydania |
| AuthWay: ekran zgody i aplikacje z dostępem | zrobione lokalnie 2026-12-03, bez wydania |
| AuthWay: panel aplikacji, API i kluczy | zrobione lokalnie 2026-12-03, bez wydania |
| RunWay (panel) | drugi wygląd, według makiet RunWay, zrobiony lokalnie 2026-12-03, bez wydania |
| RunWay: oczekujące jako tabela ze słupkami najbliższej godziny i widokiem według typu, przegląd bez wykresu od otwarcia strony | zrobione lokalnie 2026-12-04, bez wydania (`GetPendingSummary`, `IJobStore.GetCountByTypeAsync`, `PendingParts.tsx`) |
| CultureWay, ConfigWay, MonitorWay (panele) | zrobione lokalnie 2026-12-03, bez wydania |
| MonitorWay: wykresy od pierwszych danych z dopiskiem, małe wykresy w kafelkach (błędy prowadzą do strony błędów), pasek p95 w trasach, metryki z małymi wykresami na liście, pierwsza metryka od razu, ostatnia/min./maks. pod wykresem | zrobione lokalnie 2026-12-04, bez wydania (`GetMetricTrends` tylko dla panelu, nie w MCP; `utils/fromData.ts`) |
| CultureWay: przestrzenie jako drzewo jak w ConfigWay z liczbą kluczy i braków, „Tylko brakujące”, braki w nagłówku języka i w polu, klucze bez nazwy przestrzeni z kopiowaniem pełnego klucza | zrobione lokalnie 2026-12-04, bez wydania (`SideMenu.tsx`, `NamespaceContext.tsx`, `TranslationsPage.tsx`); 2026-12-05 konflikt przy zapisie, pusta komórka z wartością domyślną i wartość dziedziczona jako brak z podpowiedzią (`utils/translationEdits.ts`) |
| ConfigWay: sekcje jako drzewo w menu, zmiany wspólne dla stron, pasek zmian na dole | zrobione lokalnie 2026-12-04, bez wydania (`utils/tree.ts`, `DraftContext.tsx`); demo: Storage i Webhooks pod `Integrations` |
| AuthWay: Przegląd (kafelki, logowania z 24 h, ostatnie zdarzenia, konta do sprawdzenia), grupy jako drzewo z pierwszą grupą od razu, pasek zmian w ustawieniach i profilu, czas względny w zdarzeniach | zrobione lokalnie 2026-12-04, bez wydania (`OverviewPage.tsx`, `SaveBar.tsx`, `time.ts`, `GetActivity`); konta są teraz pod `#/users` |
| AuthWay: role programów bez użytkownika (sekcja Role na stronie aplikacji, aplikacje w „Kto ma tę rolę”, role ze wszystkimi uprawnieniami wyłączone) | zrobione lokalnie 2026-12-04, bez wydania |
| Showcase: minimalna Demo App z przewodnikiem w 5 krokach, AuthWay (logowanie z kontem demo, panel tylko dla Admin), podpisy paczek w menu, monitor bez ruchu panelu | zrobione lokalnie 2026-12-04, bez wdrożenia; 2026-12-05 bez rejestracji, a konta demo nie zmieniają zabezpieczeń (strona „Niedostępne w demo” w wyglądzie stron kont, `DemoAccountGuard` w `Accounts.cs`), a w panelu nie da się zmienić kont demo, ról Admin i User ani ustawień logowania (`DemoPanelGuard`, 403 z komunikatem) |
| Polyglot: strony panelu i logowanie | zrobione lokalnie 2026-12-03, bez wydania; strony logowania po polsku i angielsku |
| Zrzuty ekranu w README i na www | do zrobienia po wydaniu |

Way, który zaczyna używać części dodanej w nowszym Way.Shell (`WayMenuItem`, `Section`, `ListLink` i inne), musi podnieść wersję `Kododo.Way.Shell` w swoich zależnościach. Biblioteki bierze z mapy importów hosta, więc ze starszym Way.Shell nie wczyta się, a powłoka pokaże prośbę o aktualizację paczek.

Way budowany z niewydanym Way.Shell wymaga `UseLocalWayShell=true` i skopiowania `dist` paczki way-shell do `SPA/node_modules`.

## Lista kontrolna

1. Znajdź ekran w makietach i sprawdź, czy pasuje do decyzji wyżej.
2. Użyj wspólnych części; brakującą dodaj do Way.Shell tylko, gdy potrzebują jej co najmniej dwa Way.
3. Sprawdź tryb jasny i ciemny, szerokość 390 px oraz inny kolor aplikacji, na przykład `#08695f`.
4. Sprawdź stan pusty, wczytywanie i błąd.
5. Na telefonie przyciski nagłówka schodzą pod tytuł, gdy się nie mieszczą (robi to `PageHeader`); długi opis dawaj pod nagłówkiem, nie w `subtitle`.
6. Popraw ten plik, jeśli zmieniła się zasada lub stan wdrożenia.

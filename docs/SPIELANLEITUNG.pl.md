# Exo-Manager – Przewodnik po grze i dokumentacja

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · **Polski** · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

W tym przewodniku opisano, jak grać w Exo-Manager, jakie zasady obowiązują i jak zorganizowany jest interfejs.

![Zdjęcie tytułowe: Nocna kolonia na Kepler-442 b](../images/titelbild.jpg)

## 1. Cel gry

Prowadzisz kolonię na obcej planecie. Walcząc z głodem, niedoborami wody, niedoborami tlenu, niedoborami prądu, chorobami i dzikimi zwierzętami, Twoja osada rozrasta się z rundy na rundę.

- **Kampania:** trzy misje, które odblokowują się jedna po drugiej.
  - **Lądowanie** (samouczek): docelowo 60 mieszkańców, krótkie wprowadzenie do terenu, złóż i połączeń.
  - **Przebicie:** obierz za cel 75 mieszkańców, zacznij od przygotowanych budynków i ogrodzenia.
  - **Wytrzymałość:** obiera za cel 90 mieszkańców, duża kolonia żyjąca w trudnych warunkach.
- **Darmowa gra:** piaskownica bez celu misji. Od 100 mieszkańców cel uznaje się za osiągnięty, ale możesz budować dalej.
- **Multiplayer:** 2–4 graczy na wspólnej planecie. Liczba rund wynika z trybu gry (Szybki 8, Standardowy 16, Trudny 24) Potem gracie razem i nie ma jednego zwycięzcy.

Misję wygrywa się w momencie osiągnięcia populacji docelowej. Przepada, gdy nie żyje już żaden mieszkaniec.

## 2. Ekran startowy

Otworzy się ekran startowy z małym „Witamy”. Następnie wybierz język za pomocą przycisków języka (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). W języku arabskim i hebrajskim interfejs przebiega od prawej do lewej. Jeżeli przeglądarka nie zgłasza żadnego obsługiwanego języka, domyślnie wybierany jest język angielski.

Następnie wybierz jedną z trzech opcji:

- **Nowy pojedynczy gracz:** otwiera konfigurację nowej kolonii. Tam ustawiasz swoje imię i nazwisko oraz nazwę kolonii, wybierasz planetę i tryb gry dla swobodnej rozgrywki oraz rozpoczynasz kampanię lub grę swobodną. W przypadku braku konta najpierw pojawia się logowanie lub utworzenie konta.
- **Kontynuuj grę jednoosobową:** otwiera zapisane gry z funkcją automatycznego zapisywania i maksymalnie 10 własnymi miejscami na zapisywanie na konto. Gra zapisuje się automatycznie po niemal każdej akcji. Za pomocą opcji „Zapisz” tworzysz swój własny slot. Bez konta logowanie pojawia się jako pierwsze.
- **Tryb wieloosobowy:** otwiera stronę dla wielu graczy. Tam tworzysz pokój lub dołączasz za pomocą kodu pokoju. Gospodarz wybiera tryb gry podczas tworzenia pokoju. Na opublikowanej stronie tryb wieloosobowy działa bez własnego serwera; lokalnie potrzebujesz `node server.js`.

Więcej informacji:

- **Konta:** utwórz konto lub zaloguj się przy użyciu nazwy użytkownika i kodu. Kod jest wyświetlany jednorazowo i działa jako hasło. Zadbaj o bezpieczeństwo. Konta i zapisy istnieją tylko w przeglądarce (localStorage). Jeśli usuniesz dane przeglądarki, znikną one. Gra wieloosobowa nie wymaga konta.
- **Kampania:** lista misji z postępem. Misja odblokowuje się dopiero po wygraniu poprzedniej.
- **Tryb gry:** w grze swobodnej i trybie wieloosobowym wybierasz Szybki, Standardowy lub Trudny. Tryb określa początkowe zasoby i zużycie, a w trybie wieloosobowym także liczbę rund; kampania ma stałe wartości.
- **Przewodnik na stronie startowej:** przycisk „Przeczytaj przewodnik po grze” znajdujący się pomiędzy wyborem języka a trzema opcjami gry otwiera przewodnik w wybranym języku bez rozpoczynania gry.
- **Przewodnik w grze:** przycisk „Przewodnik” u góry nagłówka otwiera przewodnik po grze w wybranym języku bez konieczności wychodzenia z gry. Zamknij go za pomocą „Zamknij”, `Esc` lub klikając obok niego.
- **Język:** ekran startowy pokazuje 44 przyciski językowe; w przypadku języka arabskiego i hebrajskiego interfejs przebiega od prawej do lewej. W grze możesz zmienić język w prawym górnym rogu. „Wstecz” powoduje powrót z dowolnego podokna do ekranu startowego.

## 3. Planety

Każda planeta ma swój własny teren, własne złoża i własne źródło wody.

| Planeta | Atmosfera | Woda | Zwierzęta | Funkcje specjalne |
| --- | --- | --- | --- | --- |
| Kepler-442 ur | cienki, z tlenem | lód | Tak | turbiny wiatrowe działają, potrzebne ogrodzenie, zbilansowane złoża |
| Gaja-7 | oddychający | stawy | Tak | pompy stawowe na płytkach stawowych, nieco bogatsze osady, mniej kraterów |
| Erebus-9 | gęsty, bez tlenu | głębokie studnie | NIE | pompy głębinowe, wiele kraterów, bogate złoża rudy, bez ogrodzenia |
| Nyks-4 | nic | lód | NIE | turbiny wiatrowe zamknięte, prąd pochodzi tylko z bazy i paneli słonecznych, bogate złoża krzemu, nie potrzeba ogrodzenia |

Typy terenu: **skała**, **regolit**, **piasek**, **krater** i na Gaia-7 **staw**. Kratery są zawsze zamknięte. Złoża to **ruda**, **krzem** i **lód** (tylko na planetach lodowych). Każde złoże można zbudować tylko raz; liczba złóż na mapie jest ograniczona.

## 4. Jak kontrolować grę

- **Mysz lub palec:** na pasku budowy wybierz kategorię, następnie kliknij kartę budowy, a następnie kliknij kafelek na mapie. Kliknięcie istniejącego budynku powoduje otwarcie informacji o budynku.
- **Anuluj:** `Esc` lub kolejne kliknięcie tej samej karty budowy.
- **Skróty klawiszowe:** `1` do `6` wybierz karty budowy z kategorii otwartej. `N` rozpoczyna następną rundę.
- **Mapa za pomocą klawiatury:** naciśnij `Tab`, aby ustawić ostrość mapy, użyj klawiszy strzałek, aby przesunąć kursor, oraz `Enter` lub `Space`, aby budować lub wybierać kafelek. Naciśnij `M` lub użyj przycisku „Przejdź do mapy”, aby wrócić do mapy z dowolnego miejsca.
- **Czytnik ekranu i fokus:** `Tab` dociera do wszystkich przycisków, pól i mapy; pierwszym celem jest „Przeskocz do głównej treści”. Widoczne kontury fokusu pokazują aktualną pozycję. Paski postępu, komunikaty o stanie i pole pod kursorem mapy są oznaczone etykietami dla czytników ekranu. Kiedy mapa zostanie aktywowana i przy każdym ruchu kursora, kafelek jest odczytywany w osobnym komunikacie. Kategorie planet i budynków można zmieniać za pomocą klawiszy strzałek.
- **Urządzenia mobilne:** na wąskich ekranach pasek kompilacji znajduje się bezpośrednio pod mapą; balans i pasek boczny poniżej. Tekst i przyciski są większe, co zapewnia lepszą czytelność i kontrolę dotykową. W samouczku (misja lądowania) asystent samouczka znajduje się na wąskich ekranach bezpośrednio pod mapą, pomiędzy mapą a paskiem budowy; na dużych ekranach pozostaje na pasku bocznym.
- Skróty klawiszowe działają tylko podczas uruchomionej gry, a nie podczas pisania w polu wprowadzania.
- **Powiększanie i przesuwanie mapy:** Mapa ma wymiary 22 × 18 płytek; przy 100% widzisz 16 × 12 płytek i musisz poruszać się po mapie. Użyj kółka myszy, gestu dwóch palców lub klawiszy `+` i `−`, aby powiększać i pomniejszać mapę (do 300%). Przeciągnij mapę lewym, prawym lub środkowym przyciskiem myszy (lub jednym palcem), aby przesunąć widok, także o 100%. Przezroczyste przyciski strzałek na górze, dole, lewej i prawej krawędzi przesuwają mapę o jedno pole. Przyciski w prawym dolnym rogu mapy pokazują stopień powiększenia i resetują go do 100% jednym kliknięciem (klawisz `0`).

## 5. Jak działa runda

Runda przebiega w ustalonej kolejności, gdy tylko naciśniesz „Następna runda” lub wpiszesz `N`:

1. Budynki produkują i zużywają surowce, energię i wodę.
2. Zużywa się żywność i tlen; niedobory obniżają satysfakcję i zdrowie. Lek stosuje się wyłącznie podczas infekcji.
3. Mogą wystąpić zdarzenia (ataki zwierząt, infekcje, nieoczekiwane korzyści, incydenty i pandemie).
4. Wiek i urodzenia: dorośli starzeją się i umierają ze starości; dzieci stają się dorosłe po 3 rundach, a następnie zakładają rodziny. Porody trwają nawet przy pełnych mieszkaniach.
5. Utrzymanie: każdy budynek płaci 1 metal co dwie rundy, rozłożone w czasie: połowa budynków płaci w tej rundzie, druga połowa w następnej. Bez metalu budynek zużywa się i staje się ruiną przy 0%.
6. Runda zwiększa się o jeden.

**Prognoza** i **bilans** po prawej stronie pokazują, co będzie się działo przed rundą. Linia podpowiedzi pod mapą wyjaśnia błędy i konsekwencje.

## 6. Surowce i wskaźniki

**Tryby gry (gra darmowa i wieloosobowa):** tryb skaluje zasoby początkowe i zużycie na osobę. Liczba rund obowiązuje tylko w trybie wieloosobowym; darmowa gra nie ma limitu rund. W kampanii używane są stałe wartości.

| Tryb | Rundy (tryb wieloosobowy) | Zasoby początkowe | Zużycie na osobę |
| --- | --- | --- | --- |
| Szybko | 8 | × 1,5 (270 O₂, 390 żywności, 360 wody, 120 energii, 90 metalu, 12 półprzewodników) | ×1,0 |
| Standard | 16 | × 1,0 (180 O₂, 260 żywności, 240 wody, 80 energii, 60 metalu, 8 półprzewodników) | ×0,6 |
| Twardy | 24 | × 0,8 (144 O₂, 208 żywności, 192 wody, 64 energii, 48 metalu, 6 półprzewodników) | ×0,6 |

Początkowy współczynnik zasobów dotyczy także leków, rudy, krzemu i lodu (standard: 4 / 2 / 2 / 2). Zużycie na osobę dotyczy żywności, wody i tlenu i jest zaokrąglane w górę; Utrzymanie budynków i wykorzystanie siedlisk pozostają niezmienione. W kampanii zastosowano ×1.0.

- **O₂ (tlen):** każdy mieszkaniec wdycha 1 O₂ na rundę (krotność współczynnika trybu), a każde siedlisko potrzebuje dodatkowego 1 O₂. Jeżeli wartość akcji spadnie do 0, mieszkaniec umiera.
- **Jedzenie:** dorośli jedzą 2, dzieci 1 jedzenie na rundę (krotność współczynnika trybu). Niedobór obniża satysfakcję i zdrowie.
- **Woda:** dorośli potrzebują 2 wody, dzieci 1 wody na rundę (krotność współczynnika trybu). Woda dociera tylko do mieszkańców podstawy i połączonych siedlisk. Każde siedlisko potrzebuje 1 wody, a szklarnie i kliniki również ją zużywają. Jeśli woda nie wystarczy, najpierw zaopatruje się ludzi, potem domy, potem szklarnie i kliniki.
- **Energia:** baza dostarcza 20 energii na rundę. W czasie niedoborów energii urządzenia pracują na połowie mocy. Po uderzeniu komety pył zaciemnia niebo na 3 rundy: panele słoneczne nie wytwarzają wówczas energii, a kolonię zasilają jedynie turbiny wiatrowe i siedliska (na planetach bez atmosfery robią to tylko baza i siedliska).
- **Medycyna i zdrowie:** klinika produkuje leki i podnosi zdrowie. Medycyna chroni przed infekcjami.
- **Ruda, krzem, lód:** wydobywane w kopalniach oraz w ekstraktorze lodu i przetwarzane w hucie, zakładach półprzewodników i zakładach wodnych.
- **Metale i półprzewodniki:** materiał budowlany do prawie wszystkich budynków i do napraw.
- **Ścieki i odpady:** ścieki pochodzą od ludzi i domów, odpady od ludzi i działających obiektów. Zbyt dużo ścieków zwiększa ryzyko infekcji, zbyt dużo odpadów obniża higienę.

## 7. Zabudowania

Budynki odblokowuje się poprzez grę: na początku darmowe jest jedynie Siedlisko Tlenowe (plus płytki połączeń). Pierwsza kompilacja odblokowuje kolejne budynki; ruiny pozostają otwarte. Siedlisko tlenowe → Siedlisko, Szklarnia, Ogrodzenie zabezpieczające, Układ paneli słonecznych, Stacja uzdatniania wody, Ekstraktor lodu/Pompa głębinowa/Pompa wody stawowej; Układ paneli słonecznych → Turbina wiatrowa; Siedlisko → Kopalnia rudy; Kopalnia rudy → Kopalnia krzemu, Huta; Kopalnia krzemu + Huta → Fabryka półprzewodników; Siedlisko + Szklarnia → Klinika i laboratorium; Stacja uzdatniania wody + Siedlisko → Oczyszczalnia ścieków; Szklarnia + Stacja uzdatniania wody → Stacja recyklingu; Fabryka półprzewodników + Klinika i laboratorium → Laboratorium badawcze.

Wszystkie budynki wymagają połączenia z bazą, z wyjątkiem samej bazy. Budynki znajdujące się bezpośrednio obok bazy lub obok połączonego budynku są łączone automatycznie. W przypadku szczelin należy ułożyć **płytki łączące** (2 metalowe). Płytka łącząca łączy ścieżkę, kabel zasilający i rurę wodną. Budynki przekazują połączenie dalej. Budynki nigdy nie są burzone; w stanie 0% są ruiną i nadają się do naprawy.

Wartości obowiązują na rundę. „Niedobór” oznacza niedobór energii (połowa mocy).

| Budynek | Koszt | Pracownicy | Efekt | Konsumpcja | Teren |
| --- | --- | --- | --- | --- | --- |
| Siedlisko | 6 metali, 1 półprzewodnik | 0 | +15 energii, +10 mieszkania, +2 satysfakcji | 1 O₂, 1 woda | skała, regolit |
| Siedlisko tlenowe | 6 metali, 2 półprzewodniki | 2 | +40 O₂ (niedobór: +20) | 6 energii | głaz |
| Szklarnia | 5 metali, 1 półprzewodnik | 2 | +40 żywności, +3 O₂ (niedobór: +20, +0) | 10 wody, 6 energii | regolit, piasek |
| Klinika i laboratorium | 8 metali, 2 półprzewodniki | 2 | +2 lekarstwa, +3 zdrowie (brak: +0) | 4 woda, 4 energia | skała, regolit |
| Układ paneli słonecznych | 4 metale, 2 półprzewodniki | 1 | +25 energii | – | piasek, regolit |
| Turbina wiatrowa | 5 metali, 1 półprzewodnik | 1 | +20 energii (tylko z atmosferą) | – | skała, regolit |
| Kopalnia rudy | 6 metalu | 2 | +8 rudy (brak: +4) | 6 energii | skała, regolit z rudą |
| Kopalnia krzemu | 6 metalu | 2 | +3 krzem (brak: +2) | 6 energii | piasek, regolit z krzemem |
| Ekstraktor lodu | 5 metalu | 2 | +4 lód (brak: +2) | 6 energii | skała, regolit z lodem |
| Huta | 6 metalu | 2 | do 5 runów: 4 rudy → 6 metalu (niedobór: 2 rudy → 3 metalu) | 6 energii | skała, regolit |
| Fabryka półprzewodników | 8 metalu | 2 | do 5 przebiegów: 4 krzem → 1 półprzewodnik | 6 energii | skała, regolit |
| Stacja uzdatniania wody | 6 metali, 1 półprzewodnik | 2 | do 5 biegów: +20 wody na bieg (brak: +10); lód: 2 kostki lodu na bieg; płynne planety: 1 cykl na pompę | 6 energii | skała, regolit |
| Pompa głębinowa | 5 metalu | 2 | dostarcza 1 partię surowej wody dla Zakładu Wodnego | 6 energii | skała, regolit, piasek (Erebus-9) |
| Pompa wody stawowej | 5 metalu | 2 | dostarcza 1 partię surowej wody dla Zakładu Wodnego | 6 energii | tylko kafelek stawu (Gaia-7) |
| Oczyszczalnia ścieków | 8 metali, 1 półprzewodnik | 2 | oczyszcza 120 ścieków → 80 wody (niedobór: 60 → 40) | 6 energii | głaz |
| Stacja recyklingu | 8 metali, 1 półprzewodnik | 2 | czyści 60 odpadów → 2 metali (brak: 30 odpadów → 0 metali) | 6 energii | skała, regolit |
| Połączenie | 2 metalowe | 0 | ścieżka, kabel i rura na jednym kafelku | – | ani krateru, ani stawu |
| Ogrodzenie zabezpieczające | 4 metalowe | 0 | zamyka kolonię płytkami płotu, budynkami i krawędzią pola | – | darmowa płytka (bez krateru, bez stawu) lub budynek (również na stawie) |

Utrzymanie: każdy działający budynek płaci 1 metal co dwie rundy. Bez metalu zużycie wzrasta. Naprawa kosztuje 1 metal za każde rozpoczęte 20% brakującego stanu, maksymalnie 5 metali.

### Zasady ogrodzeń

- Płytki ogrodzeniowe łączą się z sąsiednimi płytkami ogrodzeniowymi oraz z budynkami.
- Dopuszczalne jest ogrodzenie na budynku i budynek na płytce ogrodzeniowej. Obydwa liczą się jako ściana.
- Ogrodzenie kończące się na skraju pola jest tam zamknięte.
- Kolonia jest bezpieczna, gdy baza i wszystkie budynki znajdują się na zamkniętym terenie, a na zewnątrz jest jeszcze wolny teren. Pojedynczy płot na rogu niczego nie zamyka.
- Na planetach bez zwierząt (Erebus-9, Nyx-4) ogrodzenie nie jest potrzebne.

## 8. Ludność i pracownicy

- **Mieszkanie:** baza oferuje 50 miejsc, każde siedlisko +10. Wyświetlacz pokazuje obłożenie i higienę. 80–100% dostarczonej wydajności liczy się jako optymalne i daje satysfakcję. Powyżej znajduje się przeludnienie, które obniża satysfakcję, zdrowie i higienę.
- **Woda i mieszkania:** niepodłączone siedlisko nie liczy się jako dostarczone. Zapotrzebowanie mieszkańców na wodę zależy od zaopatrzonej ludności.
- **Dzieci, wiek i urodzenia:** dorośli starzeją się o 1 rok w każdej rundzie i umierają ze starości po 30 rundach (populacja początkowa jest równomiernie rozłożona w tym okresie). Porody zawsze trwają – nawet bez bezpłatnego mieszkania; mieszkanie ich nie ogranicza. Przed każdą rundą prognoza pokazuje, ilu urodzeń można się spodziewać, a ilu dorosłych umrze ze starości. Dzieci stają się dorosłe po 3 rundach. Porody wstrzymują się tylko w czasie niedoborów, przy satysfakcji poniżej 50, zdrowiu poniżej 40 lub w czasie pandemii.
- **Przeludnienie:** narodziny bez nowych mieszkań powodują przeludnienie. Kosztuje satysfakcję, zdrowie i higienę; skrajne przeludnienie prowadzi do załamania zdrowotnego. Pomagają nowe siedliska lub polityka ograniczająca liczbę urodzeń.
- **Zrównoważona śmiertelność:** celem jest zrównoważenie urodzeń i zgonów w starszym wieku. Rodzina rodzi narodziny; Segregacja płciowa i kontrola urodzeń je obniżają.
- **Pracownicy:** każdy budynek potrzebuje pracowników (patrz tabela). Jeśli dorosłych nie starczy na wszystkie stanowiska pracy, wszystkie placówki pracują proporcjonalnie słabiej (wydajność = dorośli ÷ miejsca pracy). Polityka kwarantanny obniża wydajność wszystkich obiektów do 45%. Informacje o budynku pokazują rzeczywistą wydajność i wartość procentową.
- **Odpady i higiena:** ludzie i działające obiekty wytwarzają odpady. Stacja recyklingu go czyści. Powyżej 100 odpadów spada higiena; przy bardzo dużej ilości odpadów spada również zdrowie.

## 9. Polityka

W dowolnym momencie wybierasz jedną polisę. Ma to natychmiastowe zastosowanie w następnej rundzie.

| Polityka | Efekt |
| --- | --- |
| Zrównoważony | Żadnych zalet i wad |
| Podaż | +2 do jedzenia, +2 do wody, +1 O₂ na rundę |
| Rozszerzenie | +25% rudy, krzemu, lodu, metalu i półprzewodników (zaokrąglone w górę) |
| Bezpieczeństwo | +2 do zdrowia, ataki zwierząt 2 poziomy słabsze, infekcje wymagają 1 leku mniej (co najmniej 1) |
| Rodzina | +50% postępu porodu, +1 satysfakcja na rundę |
| Segregacja płciowa | −50% postępu porodu, −2 satysfakcji na rundę (odpowiednik Rodziny) |
| Kontrola urodzeń | −75% postępu urodzeń, −3 zadowolenie na rundę (narzędzie polityczne przeciwko przeludnieniu) |
| Kwarantanna | −55% wydajności (wszystkie obiekty pracują z wydajnością 45%), −4 zadowolenie na rundę; spowalnia pandemie i skraca epidemie |

## 10. Wydarzenia

Na planetach ze zwierzętami zwierzęta mogą atakować. Zamknięte ogrodzenie chroni je przed dostępem. Infekcje kosztują lekarstwa i zdrowie; kliniki i pomoc w higienie. Misje mają stałe wydarzenia w niektórych rundach; prognoza pokazuje, co grozi w bieżącej rundzie.

Drobne historie mogą uderzyć w kolonię w dowolnym momencie: wypadek w pracy, niebezpieczna gra, morderca, eksplodujący budynek lub wyciek tlenu. Niektóre z nich zabijają mieszkańców. Polityka bezpieczeństwa zmniejsza ryzyko incydentów, a strażnicy łapią mordercę. Pandemia wybucha bez szczepionki i trwa kilka rund. Bez izolacji zabija mieszkańców co rundę. Polityka kwarantanny spowalnia rozprzestrzenianie się, skraca epidemię i zmniejsza liczbę zgonów do ułamka – ale wszystkie placówki pracują wtedy z wydajnością jedynie 45% (-55% produktywności), a zadowolenie spada o 4 na rundę. Porody zostają wstrzymane w czasie pandemii.

Uderzenie komety zaciemnia niebo na 3 rundy: panele słoneczne nie wytwarzają energii, a energię dostarczają jedynie turbiny wiatrowe i siedliska (na planetach bez atmosfery robią to tylko baza i siedliska). Trzęsienie ziemi niszczy wiele budynków na raz; niektóre popadają w ruinę i należy je naprawić. Polityka bezpieczeństwa zmniejsza ryzyko obu.

Zdarzenia związane ze szczęściem są pozytywnym odpowiednikiem incydentów. W każdej rundzie może wystąpić maksymalnie jedno szczęście i nigdy w tej samej rundzie, w której występuje incydent, atak zwierzęcia, infekcja lub pandemia. Frachtowiec z Ziemi przywozi żywność, wodę i słodycze – satysfakcja rośnie. Błogosławieństwo żniw przynosi więcej jedzenia. Deszcz meteorów daje metal i półprzewodniki. Boom ślubny zwiększa satysfakcję i postęp urodzeń. Spontaniczny festiwal budzi satysfakcję i kosztuje trochę jedzenia. Zespół medyczny z Ziemi przynosi lekarstwa i poprawia zdrowie. Panel zagrożeń pokazuje szansę we własnym wpisie o nazwie szczęście; w tutorialu nie ma szczęścia.

## 11. Tryb wieloosobowy

1. Otwórz opublikowaną stronę internetową <https://exo-manager.freebuff.site>. Serwer dla wielu graczy jest już tam zawarty. Lokalnie uruchom ją z `node server.js` i otwórz grę poprzez adres serwera (np. `http://localhost:3000`).
2. Na ekranie startowym w sekcji „Multiplayer” wpisz swoje imię i nazwisko, wybierz planetę, liczbę graczy (2–4) i tryb gry, a następnie naciśnij „Utwórz pokój”. Otrzymujesz 5-znakowy kod do pokoju.
3. Pozostali gracze przyłączają się podając kod pokoju.
4. Gospodarz rozpoczyna grę.

Zasady w trybie wieloosobowym:

- Wszyscy grają na tej samej planecie. Z każdej płytki i każdego depozytu może korzystać tylko jeden gracz. Złoża mają wspólne zasoby i są wydobywane wspólnie przez wszystkich graczy.
- Każdy gracz ma swoją własną bazę i stan gry. Budujesz na swoim terenie; serwer sprawdza każdą akcję.
- **Handel:** oferuj surowce lub przyjmij ofertę. Możliwe jest maksymalnie 5 otwartych ofert na gracza. Uczciwe wymiany dają +3 zadowolenia obu stronom; jednostronne oferty kosztują nadawcę 5 zadowolenia.
- **Rundy:** kiedy skończysz, naciśnij „Gotowy do następnej rundy”. Runda rozpoczyna się, gdy wszyscy będą gotowi. Gracz, który nie daje znaku życia przez dłużej niż 15 sekund (np. z powodu zamkniętej przeglądarki) liczy się jako gotowy i nie blokuje rundy. Jeśli wszyscy gracze są nieobecni, żadna runda nie jest kontynuowana.
- Liczba rund wynika z trybu gry: Szybki 8, Standardowy 16, Trudny 24. Po ostatniej rundzie kolonie są oceniane razem; nie ma jednego zwycięzcy.
- Konto nie jest potrzebne: tryb wieloosobowy zapamiętuje Twoje miejsce w przeglądarce. Po ponownym załadowaniu (F5) automatycznie powracasz do tego samego pokoju i na swoje miejsce, dopóki gra jest uruchomiona.
- **Link do sesji:** w lobby i podczas gry opcja „Kopiuj link do sesji” kopiuje link zawierający kod pokoju i Twój osobisty dostęp. Otwórz go w tej samej lub innej przeglądarce (np. na innej karcie lub urządzeniu), aby kontynuować jako ten sam gracz. Dostęp znajduje się we fragmencie adresu URL po `#` i nie jest wysyłany do serwera jako część adresu; gra wysyła go tylko w nagłówku `Authorization` lub treści żądania. Nie udostępniaj linku innym graczom, w przeciwnym razie przejmą oni Twoje miejsce.

## 12. Zapisywanie gier i kont

- Gra automatycznie zapisuje się w przeglądarce po każdej akcji.
- Za pomocą opcji „Zapisz” możesz także utworzyć własny zapis (do 10).
- Konta są powiązane lokalnie z przeglądarką: nazwa użytkownika i 8-znakowy kod (format `XXXX-XXXX`). Kod traktowany jest jako hasło i pokazywany tylko raz.
- Pokoje wieloosobowe i stany gier przechowywane są na serwerze (lokalnie w folderze `data/`, na stronie internetowej w bazie D1); przeglądarka pamięta tylko Twoje miejsce i sesję.

## 13. Wskazówki na pierwsze kroki

1. Najpierw zbuduj siedlisko, aby uzyskać więcej mieszkań i satysfakcji.
2. Zapewnij energię ( panel słoneczny lub turbinę wiatrową ) i źródło wody za pomocą elektrowni wodnej.
3. Zbuduj szklarnię na żywność i siedlisko tlenowe, zanim zapasy się wyczerpią.
4. Połącz budynki w łańcuch lub umieść je bezpośrednio obok siebie.
5. Zachowaj metal do celów konserwacji i napraw.
6. Na planetach ze zwierzętami zbuduj zamknięte ogrodzenie wokół bazy i wszystkich budynków, zanim nadejdą pierwsze ataki zwierząt.
7. Przed każdą rundą sprawdź prognozę i linię podpowiedzi.
8. Zachowaj rezerwy na wypadek pandemii: Kwarantanna spowalnia chorobę, ale kosztuje dużo produkcji. Polityka bezpieczeństwa zmniejsza ryzyko incydentów.
9. Na planetach posiadających atmosferę buduj turbiny wiatrowe jako rezerwę mocy: podczas pyłu komety panele słoneczne są bezczynne przez 3 rundy. Zachowaj metal do naprawy po trzęsieniu ziemi.

## 14. Struktura techniczna (dla programistów)

- `js/logic.js` zawiera reguły i obliczenia, a także działa w węźle (dla serwera i testów).
- `js/render.js` rysuje mapę. Powolne animacje uruchamiane są za pomocą timera, a nie każdej klatki.
- `js/main.js` łączy interfejs, wejście, stan gry i tryb wieloosobowy.
- `server.js` wykorzystuje tylko wbudowane rozwiązania Node (`http`, `fs`, `path`, `crypto`, `zlib`) i dostarcza nagłówki zabezpieczeń, w tym Politykę Bezpieczeństwa Treści. Przeznaczony jest do lokalnych zabaw i testów.
- `worker.js` przenosi tę samą grę i ten sam interfejs API dla wielu graczy do witryn Freebuff (Cloudflare Worker). Pokoje przechowywane są tam w bazie danych D1 `DB`.
- Punkty końcowe trybu wieloosobowego: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Wiadomości dotyczące aktualizacji na żywo są uruchamiane za pośrednictwem zdarzeń wysyłanych przez serwer (strumień), a token trafia do nagłówka `Authorization`.
- Lokalizacja przechowywania danych lokalnego trybu wieloosobowego: `data/multiplayer.json` (można zmienić za pomocą `EXO_DATA_DIR`).
- `scripts/build.js` łączy skrypty z `js/` do `js/app.bundle.js` bez zależności i usuwa komentarze, wcięcia i puste linie; ciągi znaków, ciągi szablonów, wyrażenia regularne i podziały wierszy pozostają niezmienione. Pakiety językowe w `js/lang/` nie są dołączone; są one ładowane pojedynczo na początku i po zmianie języka. Uruchom `node scripts/build.js` po każdej zmianie skryptów lub tekstów.
- Przewodnik w grze i przycisk na ekranie startowym „Przeczytaj przewodnik po grze” (pomiędzy wyborem języka a opcjami gry) ładują pliki Markdown z `docs/` (na stronie internetowej pod `/docs/`); mały moduł renderujący w `js/main.js` zamienia je w bezpieczny kod HTML.
- Wersjonowanie: `VERSION`, `CHANGELOG.md` i tagi Git `vMAJOR.MINOR.PATCH` (patrz README).

## 15. Licencja

Exo-Manager – Prawa autorskie © 2026 Digiseb. Wolne oprogramowanie na licencji GNU General Public License, wersja 3 (`GPL-3.0-only`). Zobacz [`LICENSE`](../LICENSE).

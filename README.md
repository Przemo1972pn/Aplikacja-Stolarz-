# Aplikacja Stolarz - kalkulator wyceny mebli

Cyfrowy pomocnik stolarza: z wymiarów szafek liczy formatki, rozkrój płyt, obrzeże, listę okuć,
robocizna i marżę, a na końcu podaje cenę netto/brutto do przedstawienia klientowi.

## Funkcje

- lista szafek (dolne, górne, słupki, komody) z wymiarami, półkami, szufladami i frontami,
- automatyczna lista formatek z oznaczeniem oklejanych krawędzi,
- optymalizacja rozkroju płyt (algorytm gilotynowy z uwzględnieniem rzazu piły) z podglądem arkuszy,
- automatyczne zamówienie okuć (zawiasy, prowadnice, uchwyty, nogi, konfirmaty) + eksport CSV,
- kalkulacja robocizny wg stawki godzinowej oraz marża i VAT,
- wydruk oferty (`Drukuj ofertę`) i zapis projektu w przeglądarce.

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja: http://localhost:3000

## Struktura

- `src/lib/cabinet.ts` - generowanie formatek i okuć z definicji szafki,
- `src/lib/cutting.ts` - optymalizacja rozkroju arkuszy,
- `src/lib/quote.ts` - kalkulacja kosztów, marży i ceny,
- `src/lib/catalog.ts` - cennik płyt, okuć i domyślne stawki,
- `src/components/*` - interfejs kalkulatora.

Ceny w katalogu są przykładowe - do podmiany na cennik własnej hurtowni.

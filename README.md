# Gaj Kreta

Strona, do której prowadzi kod QR z butelki oliwy. Pokazuje gaj, zbiór, smak, miejsce sprzedaży i kontakt do producenta. Po grecku i angielsku, bez konta i bez backendu.

## Pliki

- `index.html` — szkielet strony.
- `styles.css` — wygląd, wersja mobilna i do druku.
- `app.js` — teksty greckie i angielskie, wybór języka, rysowanie strony.
- `groves.js` — dane producentów (gaj, zbiór, smak, kontakt).
- `make-qr.mjs` — robi kody QR do `qr/`.
- `grove.jpg` — zdjęcie gaju.

## Uruchomienie

```
python3 -m http.server 3000
```

Wejdź na `http://localhost:3000/?grove=armeni`. Inne kody: `viannos`, `messara`.

## Kody QR

```
npm install
node make-qr.mjs https://twoja-domena.pl/
```

Skrypt zapisze `qr/armeni.svg`, `qr/viannos.svg`, `qr/messara.svg`. Wydrukuj kod i naklej na butelkę.

## Nowy producent

Dodaj wpis do `groves.js` (skopiuj istniejący), nadaj mu krótki `id`, potem zrób kod QR. Strona sama znajdzie gaj po adresie `?grove=id`.

## Zdjęcie gaju

Plik `grove.jpg` dodaj osobno: na GitHubie wybierz **Add file → Upload files** i wgraj zdjęcie z folderu. Bez zdjęcia strona pokaże zielone tło i nadal będzie działać.

## Uwaga

Dane w `groves.js` są przykładowe. Przed drukiem podmień je na prawdziwe.

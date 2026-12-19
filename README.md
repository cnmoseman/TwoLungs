# Two Lungs

**Catholic Prayers, East and West**

A prayer app for the Byzantine and Western traditions. Pray either Rosary bead by bead, open a single prayer and repeat it
for as long as you like, or follow the prayers of the Mass and the Divine Liturgy. A woman's or a man's voice can pray along,
lighting up each word as it is spoken.

The name comes from St. John Paul II: "the Church must breathe with her two lungs!" (*Ut Unum Sint*, 54).

![The main page: a pair of lungs filled with sacred art, Western on the left and Eastern on the right](docs/screenshot.png)

## What is in it

| | East | West |
|---|---|---|
| **Rosary** | The Byzantine Rosary | The Western Rosary |
| **Single prayers** | Rejoice, O Virgin Theotokos; Our Father; Jesus Prayer; Sinner's Prayer; Prayer Before Communion; Nicene Creed | Hail Mary; Our Father; Glory Be; Act of Contrition; Hail, Holy Queen; Soul of Christ; Apostles' Creed |
| **Liturgy** | Prayers of the Divine Liturgy (St. John Chrysostom and St. Basil the Great) | Prayers of the Mass |
| **Art** | Historic icons | Historic Western paintings |

- Remembers your place, and opens each day with that day's mysteries
- Designed for the keyboard, screen readers, large text and small phones
- No account, no tracking, no network requests beyond the app's own files

## Run it

It is a static site with no dependencies and no build step. Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server
```

To make a single file that works offline and can be passed on:

```sh
python tools/build.py
```

This writes `dist/Two Lungs.html` with the pictures, fonts and voices embedded.

## Project layout

```
index.html        page structure, settings and credits
css/style.css     all styles
js/app.js         prayers, rosary drawing, voice and navigation
assets/art/       icons (east) and paintings (west)
assets/audio/     voice clips and word timing (woman, man)
assets/brand/     the Two Lungs picture, cross, favicons and share image
assets/fonts/     Alegreya, Alegreya Sans and Marcellus SC, with their licences
tools/build.py    builds the offline edition
```

The voice clips are looked up by the exact words of each prayer. If a prayer's text changes, its clips need to be made again.

## Credits and rights

Sources for every picture, prayer text, voice and font are in [CREDITS.md](CREDITS.md). The prayer texts and some photographs
belong to their own rights holders and keep their own terms.

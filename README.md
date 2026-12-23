# Two Lungs

**Catholic Prayers, East and West**

A prayer website for the Eastern and Western traditions. Pray either Rosary bead by bead, open a single prayer and repeat it
for as long as you like, or follow the prayers of the Mass and the Divine Liturgy. A woman's or a man's voice can pray along,
lighting up each word as it is spoken.

The name comes from St. John Paul II: "the Church must breathe with her two lungs!" (*Ut Unum Sint*, 54).

![The main page: a pair of lungs filled with sacred art, Western on the left and Eastern on the right](docs/screenshot.png)

## What is in it

| | East | West |
|---|---|---|
| **Rosary** | The Eastern Rosary | The Western Rosary |
| **Single prayers** | Rejoice, O Virgin Theotokos; Our Father; Jesus Prayer; Sinner's Prayer; Prayer Before Communion; Nicene Creed | Hail Mary; Our Father; Glory Be; Act of Contrition; Hail, Holy Queen; Soul of Christ; Apostles' Creed |
| **Liturgy** | Prayers of the Divine Liturgy (St. John Chrysostom and St. Basil the Great) | Prayers of the Mass |
| **Calendar** | Feasts, fasts and seasons of the Byzantine Catholic year | Feasts, fasts and seasons of the Roman Catholic year in the United States |
| **Art** | Historic icons | Historic Western paintings |

- Short Learn pages, each with its Catholic sources: a first Rosary, East and West side by side, visiting the other tradition,
  where the prayers came from, sacred art, and why there are two lungs
- Prayers for hard moments: anxiety, sickness, grief, a loved one who is dying, and thanksgiving
- Short on Time: a prayer for one minute, or one to three decades of the Rosary in five, ten or twenty minutes
- Morning and evening prayers for each tradition
- A prayer rope of 33, 50 or 100 knots for the Jesus Prayer
- The day's feast in its own icon or painting, links to the day's readings, and a daily reminder for your own calendar
- About this prayer: the Scripture and history behind each separate prayer, with sources
- Large print: large words and buttons, with less around them
- Remembers your place, and opens each day with that day's mysteries
- Designed for the keyboard, screen readers, large text and small phones

## Project layout

A static site, served by GitHub Pages as it is, with no build step.

```
index.html        page structure, settings and credits
css/style.css     all styles
js/app.js         prayers, rosary drawing, voice and navigation
js/calendar.js    feast and fast dates, worked out for any year
js/learn.js       the Learn pages and their sources
js/moments.js     the Hard Moments pages and their sources
js/short.js       the Short on Time pages
js/count.js       GoatCounter page-view counter
assets/art/       icons (east) and paintings (west)
assets/audio/     voice clips and word timing (woman, man)
assets/brand/     the Two Lungs picture, logo, icons and share image
assets/fonts/     IM Fell English SC, Libre Caslon Text and Source Sans 3, with their licences
```

The voice clips are looked up by the exact words of each prayer. If a prayer's text changes, its clips need to be made again.

## Credits and rights

Sources for every picture, prayer text, voice and font are in [CREDITS.md](CREDITS.md). The prayer texts and some photographs
belong to their own rights holders and keep their own terms.

This repository is public because it hosts the website. No licence is given to reuse the site's own code; the pictures, fonts
and prayer texts keep the terms listed in CREDITS.md.

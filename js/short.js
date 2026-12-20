/* Short on Time: what each page offers on each side, [East, West] as in app.js.
   [[key]] is filled in by the app with that prayer and a button to hear it; {{part}} with the ways to begin that part of the Rosary (PARTS in app.js).
   The minutes come from the length of the recordings, at Normal speed. */
(() => {
  const p = (...t) => t.map((x) => `<p>${x}</p>`).join("");
  const KEPT = "If you have begun a whole Rosary, your place in it is kept.";
  window.BRIEF = [
    {
      id: "one",
      title: "One Minute",
      sub: "A single prayer.",
      ic: ["pantocrator", "w_lamb"],
      html: [
        p("Choose one. Each takes less than a minute.") +
          "[[jesus]][[rejoice]][[flee]]" +
          p("The voice repeats the Jesus Prayer and Rejoice until you stop it."),
        p("Choose one. Each takes less than a minute.") +
          "[[wglory]][[hailmary]][[memorare]]" +
          p("The voice repeats the Glory Be and the Hail Mary until you stop it."),
      ],
    },
    {
      id: "five",
      title: "Five Minutes",
      sub: "One decade of the Rosary.",
      ic: ["vladimir", "w_annunciation"],
      html: [
        p("One decade: the Our Father, ten times Rejoice, O Virgin Theotokos, and Glory be.") + "{{decade}}" + p(KEPT),
        p("One decade: the Our Father, ten Hail Marys and the Glory Be.") + "{{decade}}" + p(KEPT),
      ],
    },
    {
      id: "ten",
      title: "Ten Minutes",
      sub: "One decade, with opening and closing prayers.",
      ic: ["trinity", "w_trinity"],
      html: [
        p(
          "One decade, with the prayers on the cross and the three small beads before it and the closing prayers after it. The Creed is left out to save time. With the voice it takes about 12 minutes.",
        ) +
          "{{ten}}" +
          p(KEPT),
        p("One decade, with the Apostles’ Creed and the opening prayers before it and the Hail, Holy Queen after it.") +
          "{{ten}}" +
          p(KEPT),
      ],
    },
    {
      id: "twenty",
      title: "Twenty Minutes",
      sub: "Three decades, or begin the whole Rosary.",
      ic: ["glorification", "w_coronation"],
      html: ["{{twenty}}", "{{twenty}}"],
    },
  ];
  for (const a of window.BRIEF) a.of = (rite) => ({ html: a.html[rite], look: [], links: [], src: [] });
})();

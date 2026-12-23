/* The Learn pages. Each is the same on both sides except where a list has two entries: [East, West], as in app.js.
   {{jesus}} and {{flee}} are filled in with the site's own prayers by renderLearn().
   "src" names the Catholic source of every fact on the page. */
(() => {
  const SRC = {
    oe: [
      "Second Vatican Council, Decree on the Eastern Catholic Churches, 3 and 6",
      "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decree_19641121_orientalium-ecclesiarum_en.html",
    ],
    uus: [
      "St. John Paul II, Ut Unum Sint, 54",
      "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_25051995_ut-unum-sint.html",
    ],
    leo: [
      "Pope Leo XIV, General Audience, December 16, 2026",
      "https://www.vatican.va/content/leo-xiv/en/audiences/2026/documents/20261216-udienza-generale.html",
    ],
    protection: [
      "St. John Paul II, General Audience, November 5, 1997",
      "https://www.vatican.va/content/john-paul-ii/en/audiences/1997/documents/hf_jp-ii_aud_05111997.html",
    ],
    papyrus: [
      "Roger Pearse, a review of the scholarship on the age of the papyrus",
      "https://www.roger-pearse.com/weblog/2023/08/24/theotokos-a-review-of-the-scholarship-on-the-paleographical-date-of-p-ryl-iii-407-sub-tuum-praesidium/",
    ],
    images: [
      "St. John Paul II, Duodecimum Saeculum, on sacred images",
      "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1987/documents/hf_jp-ii_apl_19871204_duodecimum-saeculum.html",
    ],
    ccc: [
      "Catechism of the Catholic Church, 2667 and 2676 to 2678",
      "https://www.vatican.va/archive/ENG0015/__P9F.HTM",
    ],
    c916: [
      "Code of Canon Law, canons 916, 919 and 923",
      "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
    ],
    who: [
      "US Conference of Catholic Bishops, Guidelines for the Reception of Communion",
      "https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-eucharist/guidelines-for-the-reception-of-communion",
    ],
    mouth: [
      "Catholic Philly, on the Byzantine Catholic Church",
      "https://catholicphilly.com/2017/03/catholic-spirituality/the-differences-and-distinctions-of-the-byzantine-catholic-church",
    ],
    mouth2: [
      "EWTN News, on Communion in the Ukrainian Greek Catholic Church",
      "https://www.ewtnnews.com/world/europe/catholic-and-orthodox-churches-in-ukraine-consider-how-to-distribute-communion",
    ],
    liturgy: [
      "Metropolitan Cantor Institute, Pittsburgh, on the Divine Liturgy",
      "https://mci.archpitt.org/liturgy/Divine_Liturgy.html",
    ],
    akathist: [
      "Metropolitan Cantor Institute, Pittsburgh, on the Akathist",
      "https://mci.archpitt.org/liturgy/Akathist.html",
    ],
    c1248: [
      "Code of Canon Law, canons 1248 and 1251",
      "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
    ],
    rosary: [
      "US Conference of Catholic Bishops, How to Pray the Rosary",
      "https://www.usccb.org/how-to-pray-the-rosary",
    ],
    receive: [
      "US Conference of Catholic Bishops, The Reception of Holy Communion at Mass",
      "https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-eucharist/the-reception-of-holy-communion-at-mass",
    ],
    edmonton: ["Ukrainian Catholic Eparchy of Edmonton, Praying the Rosary (Byzantine)", "https://eeparchy.com"],
    nw: ["Ukrainian Catholic Eparchy of New Westminster, Our Eparchy", "https://nweparchy.ca/our-eparchy/"],
    actions: [
      "Metropolitan Cantor Institute, Pittsburgh, on gestures and posture",
      "https://mci.archpitt.org/liturgy/Actions.html",
    ],
    spoon: [
      "Metropolitan Cantor Institute, Pittsburgh, on Holy Communion",
      "https://mci.archpitt.org/liturgy/Divine_Liturgy_Communion.html",
    ],
    fast: [
      "Byzantine Catholic Archeparchy of Pittsburgh, rules for the Great Fast",
      "https://archpitt.org/in-preparation-for-the-great-fast-2023/",
    ],
    cross: ["Catholic Encyclopedia, Sign of the Cross", "https://www.newadvent.org/cathen/13785a.htm"],
    halo: ["Catholic Encyclopedia, Nimbus", "https://www.newadvent.org/cathen/11080b.htm"],
    lamb: ["Catholic Encyclopedia, The Lamb", "https://www.newadvent.org/cathen/08755b.htm"],
    dove: ["Catholic Encyclopedia, Dove", "https://www.newadvent.org/cathen/05144b.htm"],
  };
  const p = (...t) => t.map((x) => `<p>${x}</p>`).join(""),
    h = (t) => `<h3>${t}</h3>`,
    ul = (...t) => `<ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul>`,
    ol = (...t) => `<ol>${t.map((x) => `<li>${x}</li>`).join("")}</ol>`,
    open = (k, t) => `<button type="button" class="fit" data-open="${k}">${t}</button>`;
  /* topic, West, East */
  const SIDES = [
    [
      "Sign of the Cross",
      "Left shoulder first, then right",
      "Right shoulder first, then left, with the thumb and first two fingers together for the Trinity",
    ],
    ["Communion bread", "Unleavened", "Leavened"],
    ["Receiving Communion", "In the hand or on the tongue", "From the chalice, on a spoon"],
    ["Baptism, Confirmation and First Communion", "For children, at separate times", "All three together"],
    ["Lent begins", "Ash Wednesday", "Clean Monday, two days before Ash Wednesday"],
    [
      "Strictest fast days",
      "Ash Wednesday and Good Friday: fasting, and no meat",
      "Clean Monday and Great Friday: no meat, eggs or dairy",
    ],
    ["Art in church", "Statues and stained glass", "Icons, and a screen of icons before the altar"],
    [
      "Prayer to Mary",
      "The Rosary",
      "The Akathist, a long hymn sung standing, and the Paraclesis, a service asking for her help. Some also pray the Rosary",
    ],
  ];
  const table = `<div class="sides" role="table" aria-label="East and West side by side">
 <div role="row" class="top"><span role="columnheader">Topic</span><b role="columnheader">West</b><b role="columnheader">East</b></div>
 ${SIDES.map(([t, w, e]) => `<div role="row"><div role="rowheader"><h3>${t}</h3></div><p role="cell"><b>West</b> ${w}</p><p role="cell"><b>East</b> ${e}</p></div>`).join("")}
</div>`;
  const how = (press) =>
    h("Using this site") +
    p(
      `The site shows the bead you are on and the prayer that goes with it. ${press}`,
      "You can stop at any time. The site remembers your place for the rest of the day, and offers an unfinished Rosary again on the next.",
    );

  /* look: pictures to show, each with what to look for. ic: the small picture in the list */
  window.LEARN = [
    {
      id: "first",
      title: "Your First Rosary",
      sub: "What to do, bead by bead.",
      ic: ["glorification", "w_annunciation"],
      html: [
        p(
          "In the Rosary you pray the same few prayers on a loop of beads while you think about moments in the lives of Christ and His Mother. Those moments are called mysteries. You do not need your own beads to begin.",
          "This is the Byzantine form used by Ukrainian Catholics, from a guide by their Eparchy (diocese) of Edmonton, Canada. With the voice it takes about 30 to 40 minutes.",
        ) +
          h("The beads, in order") +
          ol(
            "<b>The cross:</b> the opening prayers, beginning with the sign of the cross and “Heavenly King”.",
            "<b>The first big bead:</b> the Creed.",
            "<b>Three small beads:</b> praise to the Father, then the Son, then the Holy Spirit, each with “Rejoice, O Virgin Theotokos”. Theotokos is Greek for Mother of God.",
            "<b>The loop:</b> five groups of ten beads, called decades. Pray the Our Father on the big bead, “Rejoice, O Virgin Theotokos” on each of the ten small ones, and “Glory be” at the end.",
            "<b>The medal:</b> the closing prayers, beginning with “It is truly right”.",
          ) +
          h("The mysteries") +
          p(
            "Each decade has its own mystery. That guide names none, so this site offers the usual four sets: Joyful, Sorrowful, Glorious and Luminous. It picks one for the day, and you can change it on the first step.",
          ) +
          how("Press Pray aloud for a voice that prays with you, or Next to go at your own pace.") +
          open("rosary", "Open the Eastern Rosary"),
        p(
          "In the Rosary you pray the same few prayers on a loop of beads while you think about moments in the lives of Christ and His Mother. Those moments are called mysteries. You do not need your own beads to begin.",
          "With the voice it takes about 30 minutes.",
        ) +
          h("The beads, in order") +
          ol(
            "<b>The crucifix:</b> the sign of the cross and the Apostles’ Creed.",
            "<b>The first big bead:</b> the Our Father.",
            "<b>Three small beads:</b> a Hail Mary on each, then the Glory Be.",
            "<b>The loop:</b> five groups of ten beads, called decades. Name the mystery, pray the Our Father on the big bead, a Hail Mary on each of the ten small ones, and the Glory Be at the end. This site then adds “O my Jesus”, as many people do. You can turn it off in Settings.",
            "<b>The medal:</b> Hail, Holy Queen, the closing prayer and the sign of the cross.",
          ) +
          h("The mysteries") +
          ul(
            "<b>Joyful:</b> Monday and Saturday, and the Sundays of Advent",
            "<b>Sorrowful:</b> Tuesday and Friday, and the Sundays of Lent",
            "<b>Glorious:</b> Wednesday, and the other Sundays",
            "<b>Luminous:</b> Thursday",
          ) +
          p(
            "The site picks the set for the day of the week. On the Sundays of Advent and Lent, choose Joyful or Sorrowful yourself on the first step.",
          ) +
          how("Press Pray aloud for a voice that prays with you, or Next to go at your own pace.") +
          open("rosary", "Open the Western Rosary"),
      ],
      src: [["edmonton"], ["rosary"]],
    },
    {
      id: "sides",
      title: "East and West Side by Side",
      sub: "The same faith, prayed in two ways.",
      ic: ["supper", "w_supper"],
      html:
        p(
          "Both are fully Catholic, and both are in communion with the Pope. These are the differences you are most likely to notice. East here means the Byzantine tradition.",
        ) +
        table +
        p("Fasting rules differ from one Eastern Catholic Church to another, so ask your own parish."),
      src: ["nw", "cross", "actions", "receive", "spoon", "c1248", "fast", "ccc", "akathist", "edmonton"],
    },
    {
      id: "visit",
      title: "Visiting the Other Lung",
      sub: "What to expect at a Divine Liturgy or a Roman Mass.",
      ic: ["heavenly", "w_centurion"],
      html:
        p(
          "Catholics can pray at either one. The Divine Liturgy is the Byzantine celebration of the Eucharist, as the Mass is the Roman one. Guests who are not Catholic are welcome too.",
        ) +
        h("Who receives Communion") +
        ul(
          "<b>Catholics</b> may receive at either one. As always, do not receive if you are aware of a grave sin you have not confessed, and have nothing but water or medicine for an hour before.",
          "<b>Other Christians</b> are welcome to come and pray, but ordinarily do not receive. Orthodox Christians are asked to follow the rules of their own Church.",
          "<b>If you are not Christian</b>, you are welcome, but you cannot receive Communion.",
          "<b>If you are not receiving</b>, you can stay in your place and pray.",
        ) +
        h("At a Divine Liturgy") +
        ul(
          "People usually stand to pray. By ancient custom they do not kneel in church on Sundays or in the Easter season.",
          "The priest or deacon gives Communion from the chalice on a spoon, and says your name, so tell him your name if he does not know you.",
          "Open your mouth wide and keep still. Do not close your lips on the spoon or touch it with your tongue.",
        ) +
        h("At a Roman Mass in the United States") +
        ul(
          "People usually stand for Communion, and bow before receiving. You may kneel if you wish.",
          "You choose whether to receive in the hand or on the tongue. The minister says “The Body of Christ”, and you answer “Amen”.",
        ) +
        h("Good to know") +
        p(
          "If you are Roman Catholic, a Sunday Divine Liturgy in a Catholic church counts for your Sunday obligation, on the day itself or the evening before. Eastern Catholics have their own Church law, so ask your priest about yours.",
          "When to stand, sit or kneel varies from parish to parish. For that, follow the people around you. For questions about Communion, ask the priest before the service begins.",
        ),
      src: ["who", "c916", "c1248", "liturgy", "actions", "spoon", "mouth", "mouth2", "receive"],
    },
    {
      id: "prayers",
      title: "Where the Prayers Came From",
      sub: "Three old prayers and the Rosary.",
      ic: ["annunciation", "w_visitation"],
      html: ["rejoice", "hailmary"].map(
        (k, rite) =>
          h("Hail Mary, or Rejoice") +
          p(
            "It opens with the angel Gabriel’s greeting to Mary. The Catechism gives both ways of saying it: “Hail Mary” or “Rejoice, Mary”.",
          ) +
          open(k, rite ? "Pray the Hail Mary" : "Pray Rejoice, O Virgin Theotokos") +
          h("The Jesus Prayer") +
          "{{jesus}}" +
          p(
            "It was handed down by spiritual writers of Sinai, Syria and Mount Athos. It joins a hymn to Christ from the Letter to the Philippians with the cry of the tax collector and the blind men in the Gospels, who begged for mercy and light.",
          ) +
          (rite ? "" : open("jesus", "Pray the Jesus Prayer")) +
          h("Under Your Protection") +
          "{{flee}}" +
          p(
            "St. John Paul II said that this, the first known prayer that calls on Mary, goes back to the third century. Scholars disagree about how old the oldest copy is. Both East and West still pray it. These are the words used in the Eastern Rosary on this site.",
          ) +
          h("The Rosary") +
          p(
            "It grew up in the West in the Middle Ages, as the people’s form of the Liturgy of the Hours, the daily prayer of monks and clergy. In the Byzantine East, people prayed to Mary with the Akathist, a long hymn sung standing, and the Paraclesis, a service asking for her help.",
          ),
      ),
      src: ["ccc", "protection", "papyrus", "akathist"],
    },
    {
      id: "art",
      title: "How to Look at Sacred Art",
      sub: "What to look for in some of the pictures on this site.",
      ic: ["pantocrator", "w_resurrection"],
      html:
        p(
          "Catholics do not worship pictures. The Second Council of Nicaea taught in 787 that worship belongs to God alone, and that honor shown to an image goes to the person in it. St. Gregory the Great said that paintings let people who could not read books read the walls instead.",
        ) +
        h("Halos") +
        p(
          "A halo is a sign of light and great dignity. A halo with a cross inside it usually marks Christ, so it is a quick way to find Him in a crowded scene.",
        ),
      look: [
        [
          [
            "pantocrator",
            "Find the cross inside the halo. Christ blesses with one hand and holds the Gospels in the other.",
          ],
          [
            "trinity",
            "Three visitors sit at Abraham’s table, as in Genesis 18. The icon shows them as a sign of the Father, the Son and the Holy Spirit.",
          ],
          [
            "baptism",
            "Look at the top, where a ray comes down from heaven. In it is a dove, the sign of the Holy Spirit.",
          ],
          [
            "transfiguration",
            "Christ stands in circles of light between Elijah and Moses. Below, Peter, James and John have fallen to the ground, as in Matthew 17.",
          ],
          ["dormition", "Mary lies on her bed. The small white figure in Christ’s arms is her soul."],
        ],
        [
          ["w_crucifixion", "Find the cross inside Christ’s halo. The others have plain ones."],
          [
            "w_lamb",
            "The Lamb on the altar is Christ, whom John the Baptist called the Lamb of God. The Lamb and the Cross together are signs of His sacrifice.",
          ],
          ["w_trinity", "The Father stands behind the Cross and holds it up. Mary and St. John stand below."],
          [
            "w_resurrection",
            "The women look into the empty tomb while the angel tells them that Christ has risen. Behind them He appears in light.",
          ],
          [
            "w_annunciation",
            "The angel bows and Mary folds her arms. Nothing else in the plain room draws the eye away.",
          ],
        ],
      ],
      src: [
        ["images", "halo", "dove"],
        ["images", "halo", "lamb"],
      ],
    },
    {
      id: "lungs",
      title: "Why There Are Two Lungs",
      sub: "One Church, East and West.",
      ic: ["glory", "w_madonna"],
      html:
        p(
          "St. John Paul II often said that “the Church must breathe with her two lungs!” He meant her Eastern and Western traditions. For the first thousand years, he wrote, that meant above all Byzantium (now Istanbul) and Rome.",
        ) +
        h("Equal in dignity") +
        p(
          "The Second Vatican Council taught that the Churches of East and West are equal in dignity, and that no rite, or tradition of worship, is above another. It asked Eastern Catholics to keep their own liturgy and way of life, and to know them better.",
        ) +
        h("Five Eastern traditions") +
        p(
          "The West came to be known by the Latin rite. The East has five major traditions: Byzantine, Alexandrian, Syriac, Armenian and East Syriac. This site covers the Byzantine one.",
        ),
      src: ["uus", "oe", "leo"],
    },
  ];
  for (const a of window.LEARN) {
    const two = (v, i) => (Array.isArray(v) && Array.isArray(v[0]) ? v[i] : v);
    a.of = (rite) => ({
      html: Array.isArray(a.html) ? a.html[rite] : a.html,
      look: a.look?.[rite] || [],
      src: two(a.src, rite).map((k) => SRC[k]),
    });
  }
})();

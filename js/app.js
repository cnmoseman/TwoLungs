{
  const R = (t) => ({ r: t }),
    L = (l, t) => ({ l, t }),
    T = (t) => ({ t });
  const glory = L("Glory be", " to the Father and to the Son and to the Holy Spirit, now and forever and ever. Amen.");
  const ourFather = L(
    "Our Father,",
    " who art in heaven, hallowed be Thy name. Thy kingdom come, Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us, and lead us not into temptation, but deliver us from evil.",
  );
  const rejoice = L(
    "Rejoice, O Virgin Theotokos,",
    " Mary, full of grace, the Lord is with you. Blessed are you among women, and blessed is the fruit of your womb, for you have borne Christ, the Saviour and Redeemer of our souls.",
  );
  const lhm3 = L("Lord, have mercy.", " (3 times)");
  const sign3 = L("In the name", " of the Father and the Son and the Holy Spirit. (3 times) Amen.");
  const fatima = L(
    "O my Jesus,",
    " forgive us our sins. Save us from the fires of hell. Lead all souls to heaven, especially those who are in most need of Your mercy.",
  );

  const MYS = {
    joyful: [
      "The Annunciation|Luke 1:26–38|annunciation",
      "The Visitation|Luke 1:39–56|visitation",
      "The Nativity of Christ|Luke 2:1–20|nativity",
      "The Presentation in the Temple|Luke 2:22–38|presentation",
      "The Finding in the Temple|Luke 2:41–52|finding",
    ],
    sorrowful: [
      "The Agony in the Garden|Matthew 26:36–46|agony",
      "The Scourging at the Pillar|John 19:1|scourging",
      "The Crowning with Thorns|Matthew 27:27–31|mocking",
      "The Carrying of the Cross|John 19:16–17|carrying",
      "The Crucifixion|Luke 23:33–46|crucifixion",
    ],
    glorious: [
      "The Resurrection|Mark 16:1–8|resurrection",
      "The Ascension|Acts 1:6–11|ascension",
      "The Descent of the Holy Spirit|Acts 2:1–4|pentecost",
      "The Dormition of the Mother of God|Her falling asleep and passing into heaven|dormition",
      "The Glorification of the Mother of God|Revelation 12:1|glorification",
    ],
    luminous: [
      "The Baptism in the Jordan|Matthew 3:13–17|baptism",
      "The Wedding at Cana|John 2:1–11|cana",
      "The Proclamation of the Kingdom|Mark 1:14–15|deesis",
      "The Transfiguration|Matthew 17:1–8|transfiguration",
      "The Mystical Supper|Luke 22:14–20|supper",
    ],
  };
  /* the Western (Roman) Rosary: traditional English wording. Same names as above where possible, so recordings are shared */
  const WMYS = {
    joyful: MYS.joyful,
    sorrowful: MYS.sorrowful,
    glorious: [
      ...MYS.glorious.slice(0, 3),
      "The Assumption of Mary|Taken up, body and soul, into heaven|assumption",
      "The Coronation of Mary|Revelation 12:1|coronation",
    ],
    luminous: [...MYS.luminous.slice(0, 4), "The Institution of the Eucharist|Luke 22:14–20|supper"],
  };
  /* the same mysteries, each with its Western painting */
  for (const k in WMYS)
    WMYS[k] = WMYS[k].map((m) => m.replace(/\|(\w+)$/, (_, p) => "|w_" + (p === "deesis" ? "sermon" : p)));
  const mysteries = () => (S.rite ? WMYS : MYS)[S.set];
  const signW = L("In the name", " of the Father, and of the Son, and of the Holy Spirit. Amen.");
  const hailMary = [
    L(
      "Hail Mary,",
      " full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus.",
    ),
    T("Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."),
  ];
  const gloryW = L(
    "Glory be",
    " to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.",
  );
  const APOSTLES = [
    L("I believe", " in God, the Father Almighty, Creator of heaven and earth;"),
    T(
      "and in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell; the third day He arose again from the dead; He ascended into heaven, sitteth at the right hand of God, the Father Almighty; from thence He shall come to judge the living and the dead.",
    ),
    T(
      "I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    ),
  ];
  const QUEEN = [
    L(
      "Hail, Holy Queen,",
      " Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears.",
    ),
    T(
      "Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.",
    ),
    T("Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen."),
  ];
  /* Short on Time: parts of the Rosary. n = how many decades, ends = which prayers stand before and after them, time = [East, West] */
  const PARTS = {
    decade: { n: 1, time: ["about 5 minutes", "about 5 minutes"] },
    ten: { n: 1, ends: true, time: ["about 12 minutes", "about 10 minutes"] },
    twenty: { n: 3, ends: true, time: ["a little over 20 minutes", "about 20 minutes"] },
  };
  const decadeOf = (s) => (s.bead === "p2" ? 0 : /^(big|d)\d/.test(s.bead) ? +s.bead.match(/\d/)[0] : -1);
  /* is this step in the part being prayed? */
  function inPart(s, i, all) {
    const { k, d } = S.part,
      at = decadeOf(s);
    if (at >= 0) return at >= d && at < d + PARTS[k].n;
    if (!PARTS[k].ends) return i === 0 || i === all.length - 1;
    return S.rite || s.bead !== "p1"; /* in the East the Creed is left out */
  }
  /* S.part = { k, d, keep }: the part being prayed, its first decade, and the whole Rosary's place, which comes back afterwards */
  function endPart() {
    if (!S.part) return;
    const { keep } = S.part;
    S.part = null;
    Object.assign(S, keep);
    build();
  }
  const ORD = ["First", "Second", "Third", "Fourth", "Fifth"];
  const DAY = ["glorious", "joyful", "sorrowful", "glorious", "luminous", "sorrowful", "joyful"];

  let S = { rite: 0, i: 0, done: false, set: DAY[new Date().getDay()], fat: false, fs: 19, auto: true, rate: 0.9 };
  let steps = [];
  /* S.rite: 0 = Eastern, 1 = Western. Each Rosary keeps its own place; the one not in use waits in S.other */
  function swap() {
    const { i, set, done, prev, last } = S,
      o = S.other || { i: 0, set: DAY[new Date().getDay()], done: false, prev: null };
    S.other = { i, set, done, prev, last };
    Object.assign(S, { last: null }, o);
    S.rite = S.rite ? 0 : 1;
    build();
  }
  const fat = () =>
    S.rite ? S.fatw !== false : S.fat; /* "O my Jesus": usual in the Western Rosary, optional in the Eastern */

  /* the Creed: prayed on the first big bead, and on its own */
  const CREED = [
    L(
      "I believe",
      " in One God, the Father Almighty, creator of heaven and earth, of all things visible and invisible.",
    ),
    T(
      "And in one Lord Jesus Christ, Son of God, the only-begotten, born of the Father before all ages. Light of Light, true God of true God, begotten, not made, one in essence with the Father, through Whom all things were made. For us and for our salvation, he came down from heaven, and was incarnate from the Holy Spirit and the Virgin Mary, and became man. He was crucified for us under Pontius Pilate, and suffered, and was buried. He rose on the third day, according to the Scriptures. He ascended into heaven, and is seated at the right hand of the Father, and He is coming again with glory, to judge the living and the dead, and of His kingdom will have no end.",
    ),
    T(
      "And in the Holy Spirit, the Lord, and Creator of Life, Who proceeds from the Father, Together with the Father and the Son He is worshiped and glorified; He spoke through the prophets.",
    ),
    T(
      "In one, holy, catholic, and apostolic Church. I profess one baptism for the remission of sins. I expect the resurrection of the dead and the life of the world to come. Amen.",
    ),
  ];

  /* said in more than one place */
  const HEAVENLY = L(
    "Heavenly King,",
    " Advocate, Spirit of Truth, Who are everywhere present and fill all things, Treasury of Blessings, Bestower of Life, come and dwell within us; cleanse us of all that defiles us, and, O Good One, save our souls.",
  );
  const HOLYGOD = L("Holy God,", " Holy and Mighty, Holy and Immortal, have mercy on us. (3 times)");
  const SAINTS = L(
    "Through the prayers",
    " of the Mother of God and of all the Saints, Lord, Jesus Christ our God, have mercy on us. Amen.",
  );
  const CONTRITION = [
    L(
      "O my God,",
      " I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love.",
    ),
    T("I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen."),
  ];
  const SIMEON = [
    L(
      "Now",
      " thou dost dismiss thy servant, O Lord, according to thy word in peace: because my eyes have seen thy salvation, which thou hast prepared before the face of all peoples: a light to the revelation of the Gentiles and the glory of thy people Israel.",
    ),
  ];
  const FLEE = [
    L(
      "We flee",
      " to the shelter of your mercy, O Virgin Mother of God. Do not reject our prayers of anguish, but free us from tribulations, O only pure and blessed one.",
    ),
    T(
      "Most glorious, ever-virgin, Mother of God, receive our prayers and bring them to your Son and our God, that through you, He may save our souls.",
    ),
  ];
  /* hymn to the Mother of God: at the medal, and in the Liturgy of St. John Chrysostom */
  const TRULY = [
    L(
      "It is truly",
      " right to bless you, O God-bearing One, as the ever-blessed and immaculate Mother of our God. More honourable than the cherubim and by far more glorious than the seraphim; ever a virgin, you gave birth to God the Word, O true Mother of God, we magnify you.",
    ),
  ];

  function western(add) {
    const W1 = "Beginning, on the crucifix",
      WE = "End of the Rosary, at the medal";
    add("cross", W1, "Sign of the Cross", [R("Make the sign of the cross."), signW], null, "w_trinity");
    add("cross", W1, "The Apostles’ Creed", APOSTLES, null, "w_trinity");
    add("p1", "First big bead", "Our Father", [ourFather], null, "w_sermon");
    ["First small bead, for faith", "Second small bead, for hope", "Third small bead, for charity"].forEach((w, k) =>
      add("s" + (k + 1), w, "Hail Mary", hailMary, null, "w_sermon"),
    );
    add("s3", "After the three small beads", "Glory Be", [gloryW], null, "w_sermon");
    decades(add, hailMary, "Hail Mary", "Glory Be", gloryW);
    add("medal", WE, "Hail, Holy Queen", QUEEN, null, "w_madonna");
    add(
      "medal",
      WE,
      "Let us pray",
      [
        L(
          "O God,",
          " whose only-begotten Son, by His life, death, and resurrection, has purchased for us the rewards of eternal life,",
        ),
        T(
          "grant, we beseech Thee, that meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.",
        ),
      ],
      null,
      "w_madonna",
    );
    add("medal", WE, "Sign of the Cross", [R("Make the sign of the cross."), signW], null, "w_madonna");
  }
  function decades(add, hail, hailTitle, endTitle, end) {
    mysteries().forEach((m, d) => {
      const [name, ref, ic] = m.split("|"),
        big = d === 0 ? "p2" : "big" + d;
      add(
        big,
        `${ORD[d]} decade, big bead`,
        name,
        [{ ref }, R(`${ORD[d]} mystery. Announce it, and keep it before your eyes through the decade.`), ourFather],
        null,
        ic,
      );
      for (let k = 0; k < 10; k++) add(`d${d}n${k}`, `${ORD[d]} decade: ${name}`, hailTitle, hail, { k }, ic);
      add(`d${d}n9`, `${ORD[d]} decade, ending`, endTitle, fat() ? [end, fatima] : [end], null, ic);
    });
  }
  function build() {
    const st = [];
    const add = (bead, where, title, paras, extra, ic) => st.push({ bead, where, title, paras, extra, ic });
    S.rite ? western(add) : eastern(add);
    say(S.part ? st.filter(inPart) : st);
  }
  function eastern(add) {
    const W1 = "Beginning, on the cross";
    add(
      "cross",
      W1,
      "Sign of the Cross",
      [R("Make the sign of the cross three times."), sign3, L("Glory be", " to You, our God, glory be to You!")],
      null,
      "trinity",
    );
    add("cross", W1, "Heavenly King", [HEAVENLY], null, "trinity");
    add("cross", W1, "Holy God", [HOLYGOD, glory], null, "trinity");
    add(
      "cross",
      W1,
      "Trinity Most Holy",
      [
        L(
          "Trinity most holy,",
          " have mercy on us. Cleanse us of our sins, O Lord; pardon our transgressions, O Master; look upon our weaknesses and heal them, O Holy One; for the sake of Your name.",
        ),
        lhm3,
        glory,
      ],
      null,
      "trinity",
    );
    add("cross", W1, "Our Father", [ourFather], null, "trinity");
    add(
      "cross",
      W1,
      "Come, let us bow",
      [
        L("Come,", " let us bow in worship before the King our God!"),
        L("Come,", " let us bow in worship before Christ, the King, our God!"),
        L("Come,", " let us bow in worship and fall down before the very Lord Jesus Christ, our King and God!"),
      ],
      null,
      "trinity",
    );
    add("p1", "First big bead", "The Creed", CREED, null, "pantocrator");
    add(
      "s1",
      "First small bead",
      "Glory to the Father",
      [L("Glory be", " to the Father Who created us, now and for ever and ever. Amen."), rejoice],
      null,
      "pantocrator",
    );
    add(
      "s2",
      "Second small bead",
      "Glory to the Son",
      [L("Glory be", " to the Son Who redeemed us, now and for ever and ever. Amen."), rejoice],
      null,
      "pantocrator",
    );
    add(
      "s3",
      "Third small bead",
      "Glory to the Holy Spirit",
      [
        L(
          "Glory be",
          " to the Holy Spirit Who sanctifies us, and confirms us in the holy catholic and orthodox faith, now and for ever and ever. Amen.",
        ),
        rejoice,
        glory,
      ],
      null,
      "pantocrator",
    );
    decades(add, [rejoice], "Rejoice, O Virgin Theotokos", "Glory be", glory);
    const WE = "End of the Rosary, at the icon";
    add("medal", WE, "It is truly right", TRULY, null, "vladimir");
    add("medal", WE, "We flee to your mercy", FLEE, null, "vladimir");
    add(
      "medal",
      WE,
      "All you heavenly powers",
      [
        L("All you heavenly powers,", " holy angels and archangels, pray to God for us sinners."),
        T(
          "Holy, glorious, and all-praiseworthy apostles, prophets, martyrs and all you saints, pray to God for us sinners.",
        ),
      ],
      null,
      "vladimir",
    );
    add(
      "medal",
      WE,
      "The Father is our hope",
      [
        L(
          "The Father",
          " is our hope, the Son our refuge, the Holy Spirit our protection: O Holy Trinity, glory be to you.",
        ),
        glory,
        lhm3,
      ],
      null,
      "vladimir",
    );
    add("medal", WE, "Through the prayers", [SAINTS, sign3], null, "vladimir");
  }
  function say(st) {
    steps = st;
    /* what the voice says at each step: p = paragraph to light up (-1 = the title), off = words spoken before it */
    const seen = {};
    for (const s of steps) {
      s.say = [];
      const add = (t, p, off) => {
        s.say.push({ t, p, off, n: (seen[t] = (seen[t] ?? -1) + 1) });
      };
      if (s.paras.some((p) => /mystery/i.test(p.r || "")))
        add(s.where.split(",")[0].replace("decade", "mystery") + ": " + s.title + ".", -1, 2);
      s.paras.forEach((p, i) => {
        if (p.r || p.ref) return;
        const m = ((p.l || "") + (p.t || "")).trim().split("(3 times)"),
          a = m[0].trim();
        if (m.length > 1) {
          add(a, i, 0);
          add(a, i, 0);
          add((a + " " + m[1].trim()).trim(), i, 0);
        } else add(a, i, 0);
      });
    }
  }
  const words = (t) =>
    t
      .split("(3 times)")
      .map((x) => x.replace(/\S+/g, '<span class="w">$&</span>'))
      .join('<span class="nb">(3 times)</span>');

  /* Prayers outside the Rosary, opened from step 1 or "Go to". In the one before Communion the priest's words are always in the man's voice. */
  const COMMUNION = {
    title: "Prayer Before Communion",
    where: "St. John Chrysostom. Prayed just before receiving Communion.",
    ic: "supper",
    paras: [
      R("Priest"),
      L("O Lord,", ""),
      R("All"),
      L(
        "I believe",
        " and profess that you are truly Christ, the Son of the living God, who came into the world to save sinners, of whom I am the first.",
      ),
      L(
        "Accept me today",
        " as a partaker of your mystical supper, O Son of God, for I will not reveal your mystery to your enemies, nor will I give you a kiss as did Judas, but like the thief I profess you:",
      ),
      L("Remember me,", " O Lord, when you come in your kingdom."),
      L("Remember me,", " O Master, when you come in your kingdom."),
      L("Remember me,", " O Holy One, when you come in your kingdom."),
      L(
        "May the partaking",
        " of your holy mysteries, O Lord, be not for my judgment or condemnation, but for the healing of my soul and body.",
      ),
      L(
        "O Lord,",
        " I also believe and profess that this, which I am about to receive, is truly your most precious Body and your life-giving Blood, which, I pray, make me worthy to receive for the remission of all my sins and for life everlasting. Amen.",
      ),
      L("O God,", " be merciful to me, a sinner."),
      L("O God,", " cleanse me of my sins and have mercy on me."),
      L("O Lord,", " forgive me, for I have sinned without number."),
    ],
  };
  const NICENE = {
    title: "The Nicene Creed",
    where: "The Creed of the Divine Liturgy, also prayed on the first big bead.",
    ic: "transfiguration",
    paras: CREED,
  };
  /* rep = how often the voice prays it unless changed on the page (0 = until stopped) */
  const OTHER = {
    rejoice: {
      title: "Rejoice, O Virgin Theotokos",
      where: "The prayer of the small beads.",
      ic: "vladimir",
      rep: 0,
      paras: [rejoice],
    },
    father: { title: "Our Father", where: "The Lord’s Prayer.", ic: "trinity", rep: 0, paras: [ourFather] },
    jesus: {
      title: "The Jesus Prayer",
      where: "Traditionally repeated on a prayer rope.",
      ic: "pantocrator",
      rep: 0,
      paras: [L("Lord Jesus Christ,", " Son of God, have mercy on me, a sinner.")],
    },
    sinner: {
      title: "The Sinner’s Prayer",
      where: "The prayer of the tax collector, Luke 18:13.",
      ic: "deesis",
      rep: 0,
      paras: [COMMUNION.paras.at(-3)],
    },
    sinnerfull: {
      title: "The Sinner’s Prayer, Full Form",
      where: "Three lines, often said with a bow at each.",
      ic: "crucifixion",
      rep: 0,
      paras: COMMUNION.paras.slice(-3),
    },
    communion: COMMUNION,
    creed: NICENE,
    /* Western: the traditional English wording */
    hailmary: {
      title: "Hail Mary",
      where: "The prayer of the small beads.",
      ic: "w_annunciation",
      rep: 0,
      paras: hailMary,
    },
    wfather: { title: "Our Father", where: "The Lord’s Prayer.", ic: "w_sermon", rep: 0, paras: [ourFather] },
    wglory: {
      title: "Glory Be",
      where: "Praise to the Holy Trinity, after each decade.",
      ic: "w_trinity",
      rep: 0,
      paras: [gloryW],
    },
    contrition: {
      title: "Act of Contrition",
      where: "Sorrow for sin, often prayed at confession.",
      ic: "w_crucifixion",
      paras: CONTRITION,
    },
    queen: {
      title: "Hail, Holy Queen",
      where: "The Salve Regina, also prayed at the end of the Rosary.",
      ic: "w_coronation",
      paras: QUEEN,
    },
    anima: {
      title: "Soul of Christ",
      where: "The Anima Christi, a prayer for Holy Communion.",
      ic: "w_supper",
      paras: [
        L(
          "Soul of Christ,",
          " sanctify me. Body of Christ, save me. Blood of Christ, inebriate me. Water from the side of Christ, wash me. Passion of Christ, strengthen me.",
        ),
        T(
          "O good Jesus, hear me. Within Thy wounds hide me. Suffer me not to be separated from Thee. From the malignant enemy defend me.",
        ),
        T(
          "In the hour of my death call me, and bid me come unto Thee, that with Thy saints I may praise Thee forever and ever. Amen.",
        ),
      ],
    },
    apostles: {
      title: "The Apostles’ Creed",
      where: "The baptismal creed, also prayed on the crucifix.",
      ic: "w_ascension",
      paras: APOSTLES,
    },
    /* prayers of the Mass: English of the Roman Missal, third edition (ICEL 2010) */
    confiteor: {
      title: "I Confess",
      where: "The Confiteor, in the Penitential Act.",
      ic: "w_agony",
      paras: [
        L(
          "I confess",
          " to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do,",
        ),
        R("Strike your breast."),
        T("through my fault, through my fault, through my most grievous fault;"),
        T(
          "therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.",
        ),
      ],
    },
    gloria: {
      title: "Glory to God",
      where: "The Gloria, on Sundays outside Advent and Lent, and on feasts.",
      ic: "w_nativity",
      paras: [
        L(
          "Glory to God",
          " in the highest, and on earth peace to people of good will. We praise you, we bless you, we adore you, we glorify you, we give you thanks for your great glory, Lord God, heavenly King, O God, almighty Father.",
        ),
        T(
          "Lord Jesus Christ, Only Begotten Son, Lord God, Lamb of God, Son of the Father, you take away the sins of the world, have mercy on us; you take away the sins of the world, receive our prayer; you are seated at the right hand of the Father, have mercy on us.",
        ),
        T(
          "For you alone are the Holy One, you alone are the Lord, you alone are the Most High, Jesus Christ, with the Holy Spirit, in the glory of God the Father. Amen.",
        ),
      ],
    },
    wcreed: {
      title: "The Nicene Creed",
      where: "The Creed of the Mass, on Sundays and solemnities.",
      ic: "w_transfiguration",
      paras: [
        L(
          "I believe",
          " in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible.",
        ),
        T(
          "I believe in one Lord Jesus Christ, the Only Begotten Son of God, born of the Father before all ages. God from God, Light from Light, true God from true God, begotten, not made, consubstantial with the Father; through him all things were made. For us men and for our salvation he came down from heaven,",
        ),
        R("Bow, up to the words “became man.”"),
        T("and by the Holy Spirit was incarnate of the Virgin Mary, and became man."),
        T(
          "For our sake he was crucified under Pontius Pilate, he suffered death and was buried, and rose again on the third day in accordance with the Scriptures. He ascended into heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead and his kingdom will have no end.",
        ),
        T(
          "I believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son, who with the Father and the Son is adored and glorified, who has spoken through the prophets.",
        ),
        T(
          "I believe in one, holy, catholic and apostolic Church. I confess one Baptism for the forgiveness of sins and I look forward to the resurrection of the dead and the life of the world to come. Amen.",
        ),
      ],
    },
    sanctus: {
      title: "Holy, Holy, Holy",
      where: "The Sanctus, at the start of the Eucharistic Prayer.",
      ic: "w_entry",
      paras: [
        L("Holy, Holy, Holy", " Lord God of hosts. Heaven and earth are full of your glory. Hosanna in the highest."),
        T("Blessed is he who comes in the name of the Lord. Hosanna in the highest."),
      ],
    },
    agnus: {
      title: "Lamb of God",
      where: "The Agnus Dei, before Communion.",
      ic: "w_lamb",
      paras: [
        L("Lamb of God,", " you take away the sins of the world, have mercy on us."),
        L("Lamb of God,", " you take away the sins of the world, have mercy on us."),
        L("Lamb of God,", " you take away the sins of the world, grant us peace."),
      ],
    },
    worthy: {
      title: "Lord, I Am Not Worthy",
      where: "Just before receiving Communion, from Matthew 8:8.",
      ic: "w_centurion",
      paras: [
        L(
          "Lord, I am not worthy",
          " that you should enter under my roof, but only say the word and my soul shall be healed.",
        ),
      ],
    },
    /* prayers of the Divine Liturgy: the Ukrainian Catholic booklet of the Liturgy of St. Basil (ukrcatholic.org) */
    onlybegotten: {
      title: "Only-begotten Son",
      where: "Hymn near the beginning of both Liturgies.",
      ic: "resurrection",
      paras: [
        L(
          "Only-begotten Son",
          " and Word of God, You are immortal, and You willed for our salvation to be made flesh of the holy Mother of God and ever-virgin Mary, and without change You became man.",
        ),
        T(
          "You were crucified, O Christ our God, and trampled death by death. You are one of the Holy Trinity, glorified with the Father and the Holy Spirit, save us.",
        ),
      ],
    },
    trisagion: {
      title: "Holy God",
      where: "The Thrice-holy Hymn, before the readings in both Liturgies.",
      ic: "baptism",
      paras: [
        HOLYGOD,
        glory,
        T("Holy and Immortal, have mercy on us."),
        L("Holy God,", " Holy and Mighty, Holy and Immortal, have mercy on us."),
      ],
    },
    cherubic: {
      title: "The Cherubic Hymn",
      where: "As the gifts are carried to the altar, in both Liturgies.",
      ic: "heavenly",
      paras: [
        L(
          "Let us",
          " who mystically represent the cherubim, and sing the Thrice-holy Hymn to the life-giving Trinity, now lay aside all cares of life.",
        ),
        T("That we may receive the King of all, escorted invisibly by ranks of angels. Alleluia, alleluia, alleluia."),
      ],
    },
    sabaoth: {
      title: "Holy, Holy, Holy",
      where: "In the Eucharistic Prayer of both Liturgies.",
      ic: "glory",
      paras: [
        L("Holy, holy, holy", " Lord of Sabaoth! Heaven and earth are full of Your glory! Hosanna in the highest!"),
        T("Blessed is He Who comes in the name of the Lord. Hosanna in the highest!"),
      ],
    },
    truly: {
      title: "It Is Truly Right",
      where: "St. John Chrysostom’s Liturgy: hymn to the Mother of God.",
      ic: "glorification",
      paras: TRULY,
    },
    rejoices: {
      title: "In You, O Full of Grace",
      where: "St. Basil’s Liturgy: hymn to the Mother of God.",
      ic: "rejoices",
      paras: [
        L("In you, O Full of Grace,", " all creation rejoices: the angelic ranks and all the human race."),
        T(
          "Sanctified temple and spiritual paradise, virgins’ pride and boast, from whom God is made flesh and became a little Child; and He who is our God before the ages, He made your womb a throne, and He made it wider than all the heavens.",
        ),
        T("In you, O Full of Grace, all creation rejoices. Glory be to you."),
      ],
    },
    truelight: {
      title: "We Have Seen the True Light",
      where: "After Communion, in both Liturgies.",
      ic: "pentecost",
      paras: [
        L(
          "We have seen",
          " the true light. We have received the heavenly Spirit. We have found the true faith. We worship the undivided Trinity for having saved us.",
        ),
      ],
    },
    mouths: {
      title: "May Our Mouths Be Filled",
      where: "Thanksgiving after Communion, in both Liturgies.",
      ic: "presentation",
      paras: [
        L(
          "May our mouths be filled",
          " with Your praise, O Lord, that we may sing of Your glory. For You made us worthy to partake of Your holy, divine, immortal and life-giving Mysteries.",
        ),
        T(
          "Preserve us in Your holiness that we may meditate all the day upon Your justice. Alleluia, alleluia, alleluia.",
        ),
      ],
    },
    /* for hard moments: the pages are in moments.js */
    /* morning and evening. East: Archeparchy of Winnipeg (First Hour, Vespers) and St. Josaphat Cathedral, Edmonton. West: A Manual of Prayers (1889) and usccb.org */
    morning: {
      title: "Morning Prayers",
      where: "To begin the day with God.",
      ic: "entrance",
      rep: 1,
      paras: [
        R("Make the sign of the cross three times."),
        sign3,
        HEAVENLY,
        HOLYGOD,
        glory,
        L(
          "O Christ, the true Light",
          " who enlightens and sanctifies everyone in the world, mark us with the light of Your countenance so that we may see the unapproachable radiance. Let our life be straight along the path of Your commandments, through the prayers of Your most pure Mother and of all Your saints. Amen.",
        ),
        L(
          "Angel of God,",
          " my holy guardian, given to me for my protection! I implore you to enlighten me this day, to protect me from all evil, to urge me on to do good deeds and to guide me on the path of salvation. Amen.",
        ),
        L(
          "O Heavenly Father,",
          " I surrender myself to You this day. I give You my heart, my will, my whole life. May Your holy will be accomplished in me, today and for all eternity. Amen.",
        ),
        SAINTS,
        R("Make the sign of the cross three times."),
        sign3,
      ],
    },
    evening: {
      title: "Evening Prayers",
      where: "Thanks at sunset, and peace for the night.",
      ic: "marybirth",
      rep: 1,
      paras: [
        R("Make the sign of the cross three times."),
        sign3,
        L(
          "O joyful Light!",
          " Light and holy Glory of the Father immortal, the heavenly, holy, the blessed One, O Jesus Christ! Now that we have reached the setting of the sun, and see the evening light, we sing to God, Father, Son, and Holy Spirit. It is fitting at all times to raise a song of praise in measured melody to You, O Son of God, the Giver of Life. Behold, the universe sings Your glory.",
        ),
        L(
          "Deign, O Lord,",
          " to keep us this evening without sin. Blessed are You, O Lord God of our Fathers, and praised and glorified is Your name forever. Amen.",
        ),
        T("Let Your mercy, O Lord, be upon us because we have set our hope in You."),
        L(
          "Grant",
          " that this evening and the coming night may be spent in peace; clothe us with the armor of light; save us from the fears of the night and from things that lurk in darkness. Grant that the sleep You have given to refresh us from our fatigue may be free from every evil.",
        ),
        T(
          "Yes, O Lord and Giver of all good things, grant that, having found favor in Your sight, we may lie down to rest, remembering Your name throughout the night; and enlightened by the practice of Your commandments, may we rise in gladness of soul to praise Your goodness.",
        ),
        T(
          "For You are a gracious Lord Who loves all humanity, and we glorify You, Father, Son, and Holy Spirit, now and forever and ever. Amen.",
        ),
        ...SIMEON,
        ...FLEE,
        R("Make the sign of the cross three times."),
        sign3,
      ],
    },
    wmorning: {
      title: "Morning Prayers",
      where: "To begin the day with God.",
      ic: "w_sacredheart",
      rep: 1,
      paras: [
        R("Make the sign of the cross."),
        signW,
        L(
          "My God,",
          " I most humbly thank Thee for all the favors Thou hast bestowed upon me up to the present moment. I give Thee thanks from the bottom of my heart that Thou hast created me after Thine own image and likeness, that Thou hast redeemed me by the precious blood of Thy dear Son, and that Thou hast preserved me and brought me safe to the beginning of another day.",
        ),
        L(
          "O Jesus,",
          " through the Immaculate Heart of Mary, I offer you my prayers, works, joys and sufferings of this day for all the intentions of your Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world, for the salvation of souls, the reparation for sins, the reunion of all Christians, and in particular for the intentions of the Holy Father this month. Amen.",
        ),
        L(
          "Angel of God,",
          " my guardian dear, to whom God’s love commits me here, ever this day be at my side, to light and guard, to rule and guide. Amen.",
        ),
        L(
          "May the power",
          " of the Father govern and protect me! May the wisdom of the Son teach and enlighten me! May the influence of the Holy Ghost renew and quicken me! May the blessing of the All-holy Trinity, the Father, the Son, and the Holy Ghost, be with me, now and for evermore. Amen.",
        ),
      ],
    },
    wevening: {
      title: "Evening Prayers",
      where: "A look back over the day, and rest.",
      ic: "w_joseph",
      rep: 1,
      paras: [
        R("Make the sign of the cross."),
        signW,
        L(
          "O my God,",
          " I present myself before Thee at the end of another day, to offer Thee anew the homage of my heart. I humbly adore Thee, my Creator, my Redeemer, and my Judge! I believe in Thee, because Thou art Truth itself; I hope in Thee, because Thou art faithful to Thy promises; I love Thee with my whole heart, because Thou art infinitely worthy of being loved; and for Thy sake I love my neighbor as myself.",
        ),
        R("Look back over the day for a moment. Give thanks for what was good, and be sorry for what was not."),
        ...CONTRITION,
        L(
          "Visit, we beseech Thee,",
          " O Lord, this habitation, and drive far from it all snares of the enemy: let Thy holy Angels dwell therein to keep us in peace: and may Thy blessing be upon us always. Through our Lord Jesus Christ. Amen.",
        ),
        L(
          "Bless, O Lord,",
          " the repose I am about to take, that, my bodily strength being renewed, I may be the better enabled to serve Thee. Amen.",
        ),
        L(
          "O Blessed Virgin Mary,",
          " Mother of mercy, pray for me, that I may be preserved this night from all evil, whether of body or soul. Blessed St. Joseph, and all ye saints and angels of Paradise, especially my guardian angel and my chosen patron, watch over me. I commend myself to your protection now and always. Amen.",
        ),
        R("Make the sign of the cross."),
        signW,
      ],
    },
    /* meal prayers: East from the Eparchy of Edmonton (the noonday meal), West from the U.S. Catechism for Adults, p. 331 */
    meal: {
      title: "Before Meals",
      where: "Blessing the food, as at the noonday meal.",
      ic: "loaves",
      rep: 1,
      paras: [
        ourFather,
        R("Make the sign of the cross."),
        glory,
        lhm3,
        T("Christ, God, give the blessing."),
        L(
          "Through the prayers",
          " of our holy Fathers, we ask You, Christ God, to bless this food and drink for Your servants, for You are holy, always, now and for ever and ever. Amen.",
        ),
      ],
    },
    aftermeal: {
      title: "After Meals",
      where: "Thanks after eating.",
      ic: "abraham",
      rep: 1,
      paras: [
        L(
          "We give thanks,",
          " O Christ our God, for You have satisfied us with Your earthly gift; deprive us not of Your heavenly kingdom, but as You came among Your disciples and gave them peace, come to us and save us.",
        ),
        R("Make the sign of the cross."),
        glory,
        lhm3,
        T("Christ, God, give the blessing."),
        L(
          "Blessed be God,",
          " Who shows us mercy and nourishes us with his abundant gifts through His grace and loving kindness, always now and for ever and ever. Amen.",
        ),
      ],
    },
    wmeal: {
      title: "Grace Before Meals",
      where: "Blessing the food.",
      ic: "w_duccana",
      rep: 1,
      paras: [
        L(
          "Bless us, O Lord,",
          " and these thy gifts, which we are about to receive from thy bounty, through Christ our Lord. Amen.",
        ),
      ],
    },
    waftermeal: {
      title: "Grace After Meals",
      where: "Thanks after eating.",
      ic: "w_lastsupper",
      rep: 1,
      paras: [L("We give thee thanks,", " for all thy benefits, Almighty God, who live and reign for ever. Amen.")],
    },
    flee: {
      title: "We Flee to Your Mercy",
      where: "To the Mother of God, also prayed in the Eastern Rosary.",
      ic: "annunciation",
      rep: 1,
      paras: FLEE,
    },
    psalm90: {
      title: "Psalm 90",
      where:
        "He that dwelleth in the aid of the most High. Psalm 91 in most modern Bibles; verses 1, 2, 4, 5, 10, 11 and 14 to 16.",
      ic: "agony",
      rep: 1,
      paras: [
        L(
          "He that dwelleth",
          " in the aid of the most High, shall abide under the protection of the God of Jacob. He shall say to the Lord: Thou art my protector, and my refuge: my God, in him will I trust.",
        ),
        T(
          "He will overshadow thee with his shoulders: and under his wings thou shalt trust. His truth shall compass thee with a shield: thou shalt not be afraid of the terror of the night.",
        ),
        T(
          "There shall no evil come to thee: nor shall the scourge come near thy dwelling. For he hath given his angels charge over thee; to keep thee in all thy ways.",
        ),
        T(
          "Because he hoped in me I will deliver him: I will protect him because he hath known my name. He shall cry to me, and I will hear him: I am with him in tribulation, I will deliver him, and I will glorify him. I will fill him with length of days; and I will shew him my salvation.",
        ),
      ],
    },
    psalm142: {
      title: "Psalm 142",
      where: "Hear, O Lord, my prayer. Psalm 143 in most modern Bibles; verses 1, 4, 6 to 8, 10 and 11.",
      ic: "carrying",
      rep: 1,
      paras: [
        L("Hear, O Lord,", " my prayer: give ear to my supplication in thy truth: hear me in thy justice."),
        T("And my spirit is in anguish within me: my heart within me is troubled."),
        T(
          "I stretched forth my hands to thee: my soul is as earth without water unto thee. Hear me speedily, O Lord: my spirit hath fainted away. Turn not away thy face from me, lest I be like unto them that go down into the pit.",
        ),
        T(
          "Cause me to hear thy mercy in the morning; for in thee have I hoped. Make the way known to me, wherein I should walk: for I have lifted up my soul to thee. Teach me to do thy will, for thou art my God. Thy good spirit shall lead me into the right land: for thy name’s sake, O Lord, thou wilt quicken me in thy justice. Thou wilt bring my soul out of trouble.",
        ),
      ],
    },
    psalm129: {
      title: "Psalm 129",
      where: "Out of the depths. Psalm 130 in most modern Bibles.",
      ic: "ascension",
      rep: 1,
      paras: [
        L(
          "Out of the depths",
          " I have cried to thee, O Lord: Lord, hear my voice. Let thy ears be attentive to the voice of my supplication.",
        ),
        T(
          "If thou, O Lord, wilt mark iniquities: Lord, who shall stand it. For with thee there is merciful forgiveness: and by reason of thy law, I have waited for thee, O Lord. My soul hath relied on his word: my soul hath hoped in the Lord.",
        ),
        T("From the morning watch even until night, let Israel hope in the Lord."),
        T(
          "Because with the Lord there is mercy: and with him plentiful redemption. And he shall redeem Israel from all his iniquities.",
        ),
      ],
    },
    simeon: {
      title: "The Canticle of Simeon",
      where: "Luke 2:29 to 32.",
      ic: "dormition",
      rep: 1,
      paras: SIMEON,
    },
    psalm117: {
      title: "Psalm 117",
      where: "Give praise to the Lord. Psalm 118 in most modern Bibles; verses 1, 5, 6, 13, 14, 24, 28 and 29.",
      ic: "cana",
      rep: 1,
      paras: [
        L("Give praise", " to the Lord, for he is good: for his mercy endureth for ever."),
        T(
          "In my trouble I called upon the Lord: and the Lord heard me, and enlarged me. The Lord is my helper: I will not fear what man can do unto me.",
        ),
        T(
          "Being pushed I was overturned that I might fall: but the Lord supported me. The Lord is my strength and my praise: and he is become my salvation.",
        ),
        T("This is the day which the Lord hath made: let us be glad and rejoice therein."),
        T(
          "Thou art my God, and I will praise thee: thou art my God, and I will exalt thee. I will praise thee, because thou hast heard me, and art become my salvation. O praise ye the Lord, for he is good: for his mercy endureth for ever.",
        ),
      ],
    },
    memorare: {
      title: "The Memorare",
      where: "To the Virgin Mary, for her help.",
      ic: "w_madonna",
      rep: 1,
      paras: [
        L(
          "Remember,",
          " O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession, was left unaided.",
        ),
        T(
          "Inspired by this confidence I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen.",
        ),
      ],
    },
    protection: {
      title: "Under Your Protection",
      where: "The oldest known prayer to Mary for help.",
      ic: "w_cana",
      rep: 1,
      paras: [
        L(
          "We fly",
          " to thy protection, O holy Mother of God. Despise not our petitions in our necessities, but deliver us always from all dangers, O glorious and blessed Virgin.",
        ),
      ],
    },
    psalm22: {
      title: "Psalm 22",
      where: "The Lord ruleth me. Psalm 23 in most modern Bibles.",
      ic: "w_baptism",
      rep: 1,
      paras: [
        L(
          "The Lord",
          " ruleth me: and I shall want nothing. He hath set me in a place of pasture. He hath brought me up, on the water of refreshment: he hath converted my soul. He hath led me on the paths of justice, for his own name’s sake.",
        ),
        T(
          "For though I should walk in the midst of the shadow of death, I will fear no evils, for thou art with me. Thy rod and thy staff, they have comforted me.",
        ),
        T(
          "Thou hast prepared a table before me against them that afflict me. Thou hast anointed my head with oil; and my chalice which inebriateth me, how goodly is it! And thy mercy will follow me all the days of my life. And that I may dwell in the house of the Lord unto length of days.",
        ),
      ],
    },
    eternalrest: {
      title: "Eternal Rest",
      where: "For those who have died.",
      ic: "w_resurrection",
      rep: 1,
      paras: [
        L(
          "Eternal rest",
          " grant unto them, O Lord, and let perpetual light shine upon them. May they rest in peace. Amen.",
        ),
      ],
    },
    holyfamily: {
      title: "Jesus, Mary, and Joseph",
      where: "For a peaceful death.",
      ic: "w_presentation",
      rep: 1,
      paras: [
        L("Jesus, Mary, and Joseph,", " I give you my heart and my soul."),
        T("Jesus, Mary, and Joseph, assist me in my last agony."),
        T("Jesus, Mary, and Joseph, may I breathe forth my soul in peace with you."),
      ],
    },
    magnificat: {
      title: "The Magnificat",
      where: "Mary’s song of praise, Luke 1:46 to 55.",
      ic: "w_visitation",
      rep: 1,
      paras: [
        L("My soul", " doth magnify the Lord. And my spirit hath rejoiced in God my Saviour."),
        T(
          "Because he hath regarded the humility of his handmaid: for behold from henceforth all generations shall call me blessed. Because he that is mighty hath done great things to me: and holy is his name.",
        ),
        T(
          "And his mercy is from generation unto generations, to them that fear him. He hath shewed might in his arm: he hath scattered the proud in the conceit of their heart.",
        ),
        T(
          "He hath put down the mighty from their seat and hath exalted the humble. He hath filled the hungry with good things: and the rich he hath sent empty away.",
        ),
        T(
          "He hath received Israel his servant, being mindful of his mercy. As he spoke to our fathers: to Abraham and to his seed for ever.",
        ),
      ],
    },
  };
  for (const o of Object.values(OTHER)) {
    const seen = {},
      v = (i) => (o.paras[i - 1]?.r === "Priest" ? "man" : "");
    o.say = o.paras.flatMap((p, i) => {
      if (p.r) return [];
      const m = ((p.l || "") + p.t).split("(3 times)"),
        t = m[0].trim();
      return (m.length > 1 ? [t, t, (t + " " + m[1].trim()).trim()] : [t]).map((t) => ({
        t,
        p: i,
        off: 0,
        n: (seen[t] = (seen[t] ?? -1) + 1),
        v: v(i),
      }));
    });
  }
  let front = true; /* while home is showing: the main page with the lungs, or else the page of one tradition */
  let home = false,
    from = ""; /* home = the list of all prayers is showing; from = "home" when the separate prayer was opened there */
  let cal = false /* the church calendar of one tradition, opened from its page */,
    day = 0 /* the day chosen there, as counted in calendar.js */,
    learn =
      "" /* the Learn, Hard Moments and Short on Time pages: "all", "hard" or "short" is their list, or the id of the open one */,
    via =
      ""; /* the open prayer was opened from the calendar ("cal") or a Learn page (its id), so leaving it goes back there */
  let aside = ""; /* the key of the one that is open; the place in the Rosary is kept */
  const here = () => OTHER[aside] || steps[S.i];
  /* the separate prayers that are also part of a Rosary show the beads, the Jesus Prayer its rope, the others just the picture */
  const ONBEADS = new Set(
    "jesus rejoice father creed trisagion truly flee hailmary wfather wglory queen apostles".split(" "),
  );
  const plain = () => !!aside && !ONBEADS.has(aside);
  /* repeating a separate prayer: rounds prayed so far, and whether the chosen number has been reached */
  let rounds = 0,
    full = false,
    heard = false; /* heard: the voice has prayed some of them */
  const times = () => S.rep?.[aside] ?? OTHER[aside].rep ?? 1;
  const counted = () =>
    !rounds
      ? ""
      : times() > 1 && !full
        ? `${rounds} of ${times()}`
        : rounds === 1
          ? "Prayed once"
          : `Prayed ${rounds} times`;
  /* the badge, the beads and the buttons of a separate prayer: the beads, where shown, count fifty to a round, the rope its knots */
  const LEARN = window.LEARN,
    MOMENTS = window.MOMENTS,
    BRIEF = window.BRIEF,
    PAGES = [...LEARN, ...MOMENTS, ...BRIEF];
  const LISTS = { all: "Learn", hard: "Hard Moments", short: "Short on Time" };
  const isList = (k) => k in LISTS,
    listOf = (k) => (MOMENTS.some((a) => a.id === k) ? "hard" : BRIEF.some((a) => a.id === k) ? "short" : "all");
  const homeLabel = () => {
    const to = home ? !isList(learn) && learn : (aside || !S.done) && via;
    if (to === "cal") return "Calendar";
    const m =
      !home &&
      [...MOMENTS, ...BRIEF].find((a) => a.id === to); /* a prayer leads back to its page, the page to its list */
    if (to) return m ? m.short || m.title : LISTS[listOf(to)];
    return home && !cal && !learn ? "Home" : "All prayers";
  };
  function showRounds() {
    const one = times() === 1;
    $("count").hidden = !rounds;
    $("count").textContent = counted();
    $("next").textContent = one
      ? from === "home"
        ? homeLabel()
        : "Return to the Rosary"
      : full
        ? "Start again"
        : "Count one";
    $("next").classList.toggle("quiet", one);
    $("counting").hidden = one;
    $("voice").classList.toggle("main", one);
    $("kept").hidden = from === "home" || one;
    $("keptat").textContent = S.i > 0 && !S.done ? `Your place in the Rosary is kept: ${place(S.i, S.set)}.` : "";
    paint();
    save();
  }
  /* one prayer more or less, by hand; with the voice on, it goes on to the next one */
  function count(n) {
    if (times() === 1) return;
    if (full && n > 0) {
      rounds = 0;
      full = false;
    } else {
      rounds = Math.max(0, rounds + n);
      full = times() > 0 && rounds >= times();
      held = null;
      if (V.on && full) setVoice(false);
      else if (V.on && n > 0 && cur) pray(here());
    }
    if (!V.on) $("vlab").textContent = idleLabel();
    showRounds();
    $("say").textContent = rounds ? counted() + "." : "The count starts again.";
  }

  /* rope geometry */
  const CX = 150,
    CY = 140,
    RAD = 122,
    N = 55;
  const beads = [
    { id: "cross", x: CX, y: 408, cross: 1 },
    { id: "p1", x: CX, y: 368, r: 8 },
    { id: "s1", x: CX, y: 347, r: 5.5 },
    { id: "s2", x: CX, y: 329, r: 5.5 },
    { id: "s3", x: CX, y: 311, r: 5.5 },
    { id: "p2", x: CX, y: 289, r: 8 },
    { id: "medal", x: CX, y: CY + RAD, medal: 1 },
  ];
  const ang = (s) => ((90 + (s * 360) / N) * Math.PI) / 180;
  const loop = [];
  for (let d = 0; d < 5; d++) {
    if (d > 0) {
      const s = d * 11;
      beads.push({ id: "big" + d, x: CX + RAD * Math.cos(ang(s)), y: CY + RAD * Math.sin(ang(s)), r: 7.5 });
      loop.push("big" + d);
    }
    for (let k = 0; k < 10; k++) {
      const s = 1 + d * 11 + k;
      beads.push({ id: `d${d}n${k}`, x: CX + RAD * Math.cos(ang(s)), y: CY + RAD * Math.sin(ang(s)), r: 5 });
      loop.push(`d${d}n${k}`);
    }
  }
  const seq = ["cross", "p1", "s1", "s2", "s3", "p2", ...loop, "medal"];
  /* the prayer rope of the Jesus Prayer: 33, 50 or 100 knots, with a gold bead after every ten (eleven of the 33) */
  const ROPE = "jesus",
    KNOTS = { 33: { by: 11, r: 8 }, 50: { by: 10, r: 6 }, 100: { by: 10, r: 3.3 } };
  const onKnots = () => aside === ROPE,
    round = () => (onKnots() ? S.knots : 50); /* how many prayers fill the beads once */
  let knots = [];
  function tie() {
    const { by, r } = KNOTS[S.knots],
      slots = S.knots + S.knots / by;
    knots = [];
    for (let s = 0; s < slots; s++) {
      const a = ((90 + (s * 360) / slots) * Math.PI) / 180,
        at = { x: CX + RAD * Math.cos(a), y: CY + RAD * Math.sin(a) };
      knots.push(
        s % (by + 1) ? { ...at, r, id: "k" + knots.filter((k) => k.id).length } : { ...at, r: Math.min(r, 4.5) },
      );
    }
  }
  /* the beads in use: all of them, or those of the part being prayed */
  const onRope = () => (S.part ? seq.filter((b) => steps.some((s) => s.bead === b)) : seq);

  /* w_… = the Western side's own paintings (assets/art/west/) */
  const IMG = {
    /* the great feasts */
    marybirth: "assets/art/east/marybirth.jpg",
    holycross: "assets/art/east/holycross.jpg",
    palms: "assets/art/east/palms.jpg",
    lamentation: "assets/art/east/lamentation.jpg",
    w_joseph: "assets/art/west/joseph.jpg",
    w_peterpaul: "assets/art/west/peterpaul.jpg",
    w_immaculate: "assets/art/west/immaculate.jpg",
    w_lamentation: "assets/art/west/lamentation.jpg",
    w_sacredheart: "assets/art/west/sacredheart.jpg",
    entrance: "assets/art/east/entrance.jpg",
    w_epiphany: "assets/art/west/epiphany.jpg",
    w_john: "assets/art/west/john.jpg",
    w_allsaints: "assets/art/west/allsaints.jpg",
    w_king: "assets/art/west/king.jpg",
    w_lamb: "assets/art/west/lamb.jpg",
    w_centurion: "assets/art/west/centurion.jpg",
    w_entry: "assets/art/west/entry.jpg",
    heavenly: "assets/art/east/heavenly.jpg",
    glory: "assets/art/east/glory.jpg",
    rejoices: "assets/art/east/rejoices.jpg",
    w_annunciation: "assets/art/west/annunciation.jpg",
    w_visitation: "assets/art/west/visitation.jpg",
    w_nativity: "assets/art/west/nativity.jpg",
    w_presentation: "assets/art/west/presentation.jpg",
    w_finding: "assets/art/west/finding.jpg",
    w_agony: "assets/art/west/agony.jpg",
    w_scourging: "assets/art/west/scourging.jpg",
    w_mocking: "assets/art/west/mocking.jpg",
    w_carrying: "assets/art/west/carrying.jpg",
    w_crucifixion: "assets/art/west/crucifixion.jpg",
    w_resurrection: "assets/art/west/resurrection.jpg",
    w_ascension: "assets/art/west/ascension.jpg",
    w_pentecost: "assets/art/west/pentecost.jpg",
    w_assumption: "assets/art/west/assumption.jpg",
    w_coronation: "assets/art/west/coronation.jpg",
    w_baptism: "assets/art/west/baptism.jpg",
    w_cana: "assets/art/west/cana.jpg",
    w_duccana: "assets/art/west/duccio-cana.jpg",
    w_lastsupper: "assets/art/west/lastsupper.jpg",
    w_sermon: "assets/art/west/sermon.jpg",
    w_transfiguration: "assets/art/west/transfiguration.jpg",
    w_supper: "assets/art/west/supper.jpg",
    w_trinity: "assets/art/west/trinity.jpg",
    w_madonna: "assets/art/west/madonna.jpg",
    vladimir: "assets/art/east/vladimir.jpg",
    annunciation: "assets/art/east/annunciation.jpg",
    visitation: "assets/art/east/visitation.jpg",
    nativity: "assets/art/east/nativity.jpg",
    presentation: "assets/art/east/presentation.jpg",
    finding: "assets/art/east/finding.jpg",
    agony: "assets/art/east/agony.jpg",
    scourging: "assets/art/east/scourging.jpg",
    crucifixion: "assets/art/east/crucifixion.jpg",
    resurrection: "assets/art/east/resurrection.jpg",
    ascension: "assets/art/east/ascension.jpg",
    pentecost: "assets/art/east/pentecost.jpg",
    dormition: "assets/art/east/dormition.jpg",
    glorification: "assets/art/east/glorification.jpg",
    baptism: "assets/art/east/baptism.jpg",
    transfiguration: "assets/art/east/transfiguration.jpg",
    supper: "assets/art/east/supper.jpg",
    mocking: "assets/art/east/mocking.jpg",
    cana: "assets/art/east/cana.jpg",
    loaves: "assets/art/east/loaves.jpg",
    abraham: "assets/art/east/abraham.jpg",
    carrying: "assets/art/east/carrying.jpg",
    pantocrator: "assets/art/east/pantocrator.jpg",
    trinity: "assets/art/east/trinity.jpg",
    deesis: "assets/art/east/deesis.jpg",
  };
  /* round medallion: [centre x, centre y, radius] of the part shown, as fractions of the picture's width */
  const CROP = {
    marybirth: [0.33, 0.6, 0.3],
    holycross: [0.47, 0.45, 0.35],
    palms: [0.35, 0.62, 0.3],
    lamentation: [0.27, 0.47, 0.26],
    w_joseph: [0.6, 0.3, 0.3],
    w_peterpaul: [0.45, 0.35, 0.35],
    w_immaculate: [0.5, 0.35, 0.3],
    w_lamentation: [0.3, 0.66, 0.25],
    w_sacredheart: [0.5, 0.65, 0.5],
    entrance: [0.52, 0.31, 0.3],
    w_epiphany: [0.6, 0.6, 0.3],
    w_john: [0.4, 0.68, 0.3],
    w_allsaints: [0.5, 0.375, 0.3],
    w_king: [0.5, 0.375, 0.3],
    w_lamb: [0.5, 0.33, 0.32],
    w_centurion: [0.33, 0.32, 0.3],
    w_entry: [0.4, 0.42, 0.3],
    heavenly: [0.5, 0.58, 0.32],
    glory: [0.49, 0.42, 0.36],
    rejoices: [0.5, 0.56, 0.3],
    w_annunciation: [0.55, 0.365, 0.34],
    w_visitation: [0.52, 0.62, 0.38],
    w_nativity: [0.31, 0.5, 0.29],
    w_presentation: [0.55, 0.47, 0.33],
    w_finding: [0.55, 0.58, 0.33],
    w_agony: [0.66, 0.42, 0.33],
    w_scourging: [0.45, 0.52, 0.33],
    w_mocking: [0.5, 0.45, 0.29],
    w_carrying: [0.66, 0.52, 0.32],
    w_crucifixion: [0.49, 0.3, 0.29],
    w_resurrection: [0.5, 0.33, 0.3],
    w_ascension: [0.55, 0.26, 0.25],
    w_pentecost: [0.5, 0.55, 0.34],
    w_assumption: [0.525, 0.68, 0.33],
    w_coronation: [0.51, 0.38, 0.3],
    w_baptism: [0.53, 0.52, 0.33],
    w_cana: [0.55, 0.55, 0.36],
    w_duccana: [0.33, 0.27, 0.22],
    w_lastsupper: [0.16, 0.53, 0.15],
    w_sermon: [0.53, 0.42, 0.33],
    w_transfiguration: [0.51, 0.4, 0.38],
    w_supper: [0.42, 0.42, 0.26],
    w_trinity: [0.48, 0.78, 0.4],
    w_madonna: [0.49, 0.42, 0.38],
    agony: [0.56, 0.193, 0.193],
    annunciation: [0.507, 0.487, 0.487],
    ascension: [0.51, 0.5, 0.46],
    baptism: [0.45, 0.594, 0.396],
    cana: [0.35, 0.55, 0.347],
    loaves: [0.3, 0.4, 0.3],
    abraham: [0.62, 0.38, 0.3],
    carrying: [0.427, 0.5, 0.417],
    crucifixion: [0.49, 0.45, 0.42],
    deesis: [0.507, 0.36, 0.35],
    dormition: [0.507, 0.483, 0.467],
    finding: [0.525, 0.627, 0.449],
    glorification: [0.512, 0.439, 0.427],
    mocking: [0.507, 0.373, 0.353],
    nativity: [0.5, 0.633, 0.417],
    pantocrator: [0.465, 0.554, 0.455],
    pentecost: [0.5, 0.533, 0.383],
    presentation: [0.443, 0.633, 0.417],
    resurrection: [0.51, 0.327, 0.307],
    scourging: [0.44, 0.533, 0.433],
    supper: [0.527, 0.307, 0.3],
    transfiguration: [0.498, 0.371, 0.359],
    trinity: [0.5, 0.533, 0.483],
    visitation: [0.493, 0.473, 0.373],
    vladimir: [0.417, 0.5, 0.413],
  };
  function medal(k) {
    const [x, y, r] = CROP[k],
      w = 94 / r;
    return { x: CX - x * w, y: CY - y * w, width: w, height: w * 3, href: IMG[k] };
  }
  const icon = `
<defs><clipPath id="med"><circle cx="${CX}" cy="${CY}" r="94"/></clipPath></defs>
<circle cx="${CX}" cy="${CY}" r="100" fill="var(--maroon)" stroke="var(--gold)" stroke-width="2.5"/>
<circle cx="${CX}" cy="${CY}" r="97" fill="none" stroke="var(--gold2)" stroke-width="1.6" stroke-dasharray="0.1 4.2" stroke-linecap="round"/>
<g clip-path="url(#med)"><image id="medimg" preserveAspectRatio="xMinYMin meet"/></g>
<circle cx="${CX}" cy="${CY}" r="94" fill="none" stroke="var(--goldd)" stroke-width="1.2"/>`;
  const svg = document.getElementById("svg");
  /* a knot of wool: round, with its strands crossing */
  const knot = ({ x, y, r, id }, turn = 0) => {
    const q = r * 0.62,
      ball = `<circle class="bd" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="var(--wool)" stroke="var(--soft)" stroke-width=".8"/>`,
      weave = `<path class="weave" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn})" d="M${-q} ${-q}L${q} ${q}M${q} ${-q}L${-q} ${q}" stroke-width="${(r * 0.17).toFixed(2)}"/>`;
    return `<g${id ? ` data-b="${id}"` : ""}>${ball}${weave}</g>`;
  };
  function drawKnots() {
    tie();
    const cord = `fill="none" stroke="var(--soft)" stroke-width="1.6"`,
      cross = [
        [0, 281],
        [0, 291.5],
        [-10.5, 302],
        [0, 302],
        [10.5, 302],
        [0, 312.5],
        [0, 323],
      ];
    let h = `<circle class="chain" cx="${CX}" cy="${CY}" r="${RAD}" ${cord}/><path class="chain" d="M${CX} ${CY + RAD}V330" ${cord}/>`;
    h += icon + `<circle id="halo" r="13" fill="var(--gold2)" opacity=".35"/>`;
    for (const k of knots)
      h += k.id
        ? knot(k, (Math.atan2(k.y - CY, k.x - CX) * 180) / Math.PI)
        : `<circle cx="${k.x.toFixed(1)}" cy="${k.y.toFixed(1)}" r="${k.r}" fill="var(--pearl2)" stroke="var(--maroon)" stroke-width=".9"/>`;
    for (const [x, y] of cross) h += knot({ x: CX + x, y, r: 5.6 });
    /* the tassel */
    for (let i = -4; i <= 4; i++)
      h += `<path d="M${CX + i * 0.7} 332Q${CX + i * 1.5} 344 ${CX + i * 2.1} ${366 - Math.abs(i)}" fill="none" stroke="var(${i % 2 ? "--bead" : "--red"})" stroke-width="1.7" stroke-linecap="round"/>`;
    svg.innerHTML = h + `<rect x="${CX - 4.5}" y="328.5" width="9" height="5" rx="1.5" fill="var(--pearl2)"/>`;
  }
  function drawRope() {
    if (onKnots()) return drawKnots();
    let h = `<defs><radialGradient id="bg" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="var(--pearl1)"/><stop offset=".45" stop-color="var(--pearl2)"/><stop offset="1" stop-color="var(--goldd)"/></radialGradient></defs>`;
    h += `<circle class="chain" cx="${CX}" cy="${CY}" r="${RAD}" fill="none" stroke="var(--goldd)" stroke-width="1.3"/>`;
    h += `<line class="chain" x1="${CX}" y1="${CY + RAD}" x2="${CX}" y2="394" stroke="var(--goldd)" stroke-width="1.3"/>`;
    h += icon;
    h += `<circle id="halo" r="13" fill="var(--gold2)" opacity=".35"/>`;
    for (const b of beads) {
      const lab = b.cross
        ? "Cross: opening prayers"
        : b.medal
          ? "Medal: closing prayers"
          : b.id === "p1"
            ? "First big bead: " + (S.rite ? "Our Father" : "the Creed")
            : /^s\d/.test(b.id)
              ? `Small bead ${b.id[1]} of 3`
              : b.id === "p2"
                ? "First decade, big bead"
                : b.id.startsWith("big")
                  ? `${ORD[+b.id[3]]} decade, big bead`
                  : `${ORD[+b.id[1]]} decade, bead ${+b.id[3] + 1} of 10`;
      h += `<g data-b="${b.id}" tabindex="-1" role="button" aria-label="${lab}">`;
      if (b.cross)
        h += `<rect x="${CX - 20}" y="380" width="40" height="56" fill="transparent"/><g class="bd">${
          S.rite
            ? `<rect x="${CX - 3.5}" y="383" width="7" height="51" rx="1.5"/><rect x="${CX - 15}" y="397" width="30" height="6" rx="1"/>`
            : `<path d="M147.3 381h5.4v5.8h5.8v5.1h-5.8v5.7h11.5v5.2h-11.5v18.8l5.4 2.6v5.6l-5.4-2.6v7.8h-5.4v-10.3l-5.4-2.6v-5.6l5.4 2.6v-16.3h-11.5v-5.2h11.5v-5.7h-5.8v-5.1h5.8z"/>`
        }</g>`;
      else if (b.medal)
        h += `<g class="bd"><ellipse cx="${b.x}" cy="${b.y}" rx="9.5" ry="12"/></g><ellipse cx="${b.x}" cy="${b.y}" rx="5.5" ry="8" fill="none" stroke="var(--maroon)" stroke-width="1.4"/>`;
      else h += `<circle class="bd" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r}" stroke-width=".9"/>`;
      h += "</g>";
    }
    svg.innerHTML = h;
  }

  const $ = (id) => document.getElementById(id);
  const LUNGS = "assets/brand/two-lungs.webp";
  for (const e of document.querySelectorAll("[data-lungs]")) e.src = LUNGS;
  /* under every picture: what it shows, then what it is, where and when it was made (sources in CREDITS.md) */
  const ABOUT = {
    marybirth: ["St. Anna rests after the birth of Mary, the Mother of God", "Icon, central Russia, 16th century"],
    holycross: ["The Holy Cross is raised before the people", "Icon, Palekh, Russia, mid 19th century"],
    palms: ["Christ rides into Jerusalem, met by the people", "Icon, Annunciation Cathedral, Moscow, 15th century"],
    lamentation: ["Mary and John mourn over the body of Christ", "Wall painting, Nerezi, North Macedonia, 1164"],
    w_joseph: [
      "St. Joseph at his work, with the child Jesus holding the light",
      "Painting by Georges de La Tour, France, about 1642",
    ],
    w_peterpaul: ["The apostles Peter and Paul", "Painting by El Greco, Spain, about 1592"],
    w_immaculate: [
      "Mary, conceived without sin, stands above the serpent",
      "Painting by Giovanni Battista Tiepolo, Spain, 1767 to 1768",
    ],
    w_lamentation: ["Mary holds the body of Christ as His friends mourn", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_sacredheart: ["Christ shows His Sacred Heart", "Painting by Pompeo Batoni, Rome, about 1767"],
    entrance: ["The child Mary is brought to the priest in the Temple", "Mosaic, Chora Church, Istanbul, about 1320"],
    w_epiphany: ["The wise men kneel before the child Jesus", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_john: [
      "Zechariah writes the name of his newborn son, John",
      "Painting by Fra Angelico, Florence, Italy, 15th century",
    ],
    w_allsaints: ["The saints in heaven, row upon row", "Painting by Fra Angelico, Fiesole, Italy, about 1424"],
    w_king: ["The risen Christ in glory among the angels", "Painting by Fra Angelico, Fiesole, Italy, about 1424"],
    w_lamb: [
      "The Lamb of God on the altar, adored by angels and saints",
      "Painting by Jan van Eyck, Ghent, Belgium, 1432",
    ],
    w_centurion: [
      "The centurion kneels before Christ: “Lord, I am not worthy”",
      "Painting by Paolo Veronese, Venice, Italy, about 1571",
    ],
    w_entry: ["Christ enters Jerusalem to cries of “Hosanna”", "Fresco by Giotto, Padua, Italy, about 1305"],
    heavenly: [
      "Christ celebrates the Liturgy of heaven, served by angels",
      "Icon by Michael Damaskinos, Crete, Greece, 16th century",
    ],
    glory: ["Christ in glory, surrounded by the powers of heaven", "Icon, Russia, 1408"],
    rejoices: [
      "“In you all creation rejoices”: angels and people around the Mother of God",
      "Icon, Russia, about 1530",
    ],
    w_annunciation: [
      "The Archangel Gabriel brings the good news to Mary",
      "Fresco by Fra Angelico, Florence, Italy, about 1440",
    ],
    w_visitation: ["Mary and Elizabeth embrace", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_nativity: ["Mary lays the newborn Christ in the manger", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_presentation: ["Simeon holds the child Jesus in the Temple", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_finding: ["The young Christ among the teachers in the Temple", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_agony: ["Christ prays in the garden of Gethsemane", "Painting by Duccio, Siena, Italy, about 1310"],
    w_scourging: ["Christ is scourged at the pillar before Pilate", "Painting by Duccio, Siena, Italy, about 1310"],
    w_mocking: [
      "Christ, crowned with thorns and blindfolded, is mocked",
      "Fresco by Fra Angelico, Florence, Italy, about 1440",
    ],
    w_carrying: ["Christ carries His Cross to Calvary", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_crucifixion: [
      "Christ on the Cross, with Mary Magdalene at His feet",
      "Fresco by Giotto, Padua, Italy, about 1305",
    ],
    w_resurrection: [
      "The risen Christ above the women at the empty tomb",
      "Fresco by Fra Angelico, Florence, Italy, about 1440",
    ],
    w_ascension: ["Christ rises to heaven above Mary and the apostles", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_pentecost: ["The Holy Spirit comes upon the apostles", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_assumption: [
      "Mary is taken up to heaven among the angels",
      "Painting by Fra Angelico, Florence, Italy, about 1430",
    ],
    w_coronation: ["Christ crowns His Mother in heaven", "Fresco by Fra Angelico, Florence, Italy, about 1440"],
    w_baptism: ["John baptizes Christ in the Jordan", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_cana: ["Christ and Mary at the wedding in Cana", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_duccana: ["Christ and Mary at the wedding feast in Cana", "Panel by Duccio, Siena, Italy, 1308 to 1311"],
    w_lastsupper: ["Christ at the Last Supper with the apostles", "Fresco by Giotto, Padua, Italy, about 1305"],
    w_sermon: ["Christ teaches His disciples on the mountain", "Fresco by Fra Angelico, Florence, Italy, about 1440"],
    w_transfiguration: [
      "Christ shines in glory before Peter, James and John",
      "Fresco by Fra Angelico, Florence, Italy, about 1440",
    ],
    w_supper: ["Christ gives Holy Communion to the apostles", "Fresco by Fra Angelico, Florence, Italy, about 1440"],
    w_trinity: [
      "The Holy Trinity: the Father holds up the Cross of His Son",
      "Fresco by Masaccio, Florence, Italy, about 1427",
    ],
    w_madonna: [
      "Mary enthroned with the child Jesus, among angels",
      "Painting by Giotto, Florence, Italy, early 14th century",
    ],
    trinity: [
      "Three angels visit Abraham, a sign of the Holy Trinity",
      "Icon by Andrei Rublev, Russia, early 15th century",
    ],
    pantocrator: ["Christ the Ruler of All, blessing and holding the Gospels", "Icon, Sinai, Egypt, 6th century"],
    vladimir: ["The Mother of God and Christ, cheek to cheek", "The Vladimir icon, 12th century"],
    annunciation: ["The Archangel Gabriel brings the good news to Mary", "Mosaic, St. Sophia, Kyiv, about 1040"],
    visitation: ["Mary and Elizabeth embrace", "Wall painting, Delphi, Greece, 1751"],
    nativity: ["Mary rests beside the newborn Christ", "Icon, Moscow, 15th century"],
    presentation: ["Simeon receives the child Jesus in the Temple", "Icon, northern Russia, early 18th century"],
    finding: ["The young Christ teaches in the Temple", "Icon, Russia, 15th century"],
    agony: ["Christ prays in Gethsemane while the disciples sleep", "Wall painting, Mount Athos, Greece, 1547"],
    scourging: ["Christ is bound to the pillar and scourged", "Icon, Novgorod, Russia, 15th century"],
    mocking: ["The soldiers mock Christ as a king", "Wall painting, Platanistasa, Cyprus, 1494"],
    carrying: ["Christ is led to Golgotha", "Wall painting, Mount Athos, Greece, about 1546"],
    crucifixion: ["Christ on the Cross, His Mother and St. John beside Him", "Icon, Novgorod, Russia, about 1360"],
    resurrection: ["Christ raises Adam and Eve from their tombs", "Wall painting, Chora Church, Istanbul, about 1320"],
    ascension: ["Christ rises to heaven above His Mother and the apostles", "Icon, Russia, early 15th century"],
    pentecost: ["The Holy Spirit comes upon Mary and the apostles", "Icon, Russia, 18th century"],
    dormition: ["Christ receives the soul of His Mother", "Icon by Theophanes the Greek, Russia, about 1392"],
    glorification: [
      "The Mother of God in prayer, with Christ before her",
      "Icon, Yaroslavl, Russia, early 13th century",
    ],
    baptism: ["John baptizes Christ in the Jordan", "Icon, 16th century"],
    cana: ["Christ at the wedding in Cana, beside the jars of water", "Mosaic, Chora Church, Istanbul, about 1320"],
    loaves: ["Christ blesses the loaves to feed the crowd", "Mosaic, Chora Church, Istanbul, about 1320"],
    abraham: ["Abraham serves the three angels at his table", "Mosaic, San Vitale, Ravenna, Italy, 6th century"],
    deesis: [
      "Christ blessing, from a scene with Mary and John the Baptist",
      "Mosaic, Hagia Sophia, Istanbul, 13th century",
    ],
    transfiguration: ["Christ shines in glory between Elijah and Moses", "Icon, Novgorod, Russia, 15th century"],
    supper: ["Christ at the Mystical Supper with the apostles", "Wall painting, Pskov, Russia, about 1140"],
  };
  const caption = (k) => `${ABOUT[k][0]}<small>${ABOUT[k][1]}</small>`;
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const today = () => new Date().toDateString();
  function save() {
    S.day = today();
    S.n = rounds;
    S.aside = aside;
    S.home = home;
    S.front = front;
    S.cal = cal;
    S.learn = learn;
    S.via = via;
    S.calday = day;
    S.from = from;
    try {
      localStorage.setItem("byzRosary", JSON.stringify(S));
    } catch {}
    trail();
  }
  const TITLE = document.title;
  /* the browser's Back button goes up one page, like the button in the header: one history entry per level */
  const depth = () => {
    if (home) return front ? 0 : cal || isList(learn) ? 2 : learn ? 3 : 1;
    return (via === "cal" ? 3 : via ? 4 : 2) + (aside && from !== "home" ? 1 : 0);
  };
  let rising = false /* while Back is being answered */,
    going = false; /* while the history catches up with a button */
  function trail() {
    if (rising || going) return;
    const s = history.state?.levels,
      d = depth();
    if (!s) history.replaceState({ levels: [d] }, "");
    else if (d > s.at(-1)) history.pushState({ levels: [...s, d] }, "");
    else if (d < s.at(-1)) {
      const to = Math.max(
        0,
        s.findLastIndex((x) => x <= d),
      );
      if (to === s.length - 1) history.replaceState({ levels: [d] }, "");
      else {
        going = true;
        history.go(to - s.length + 1);
      }
    }
  }
  addEventListener("popstate", (e) => {
    if (going) {
      going = false;
      trail();
      return;
    }
    const d = e.state?.levels?.at(-1);
    if (d == null) return;
    const open = document.querySelector("dialog[open]");
    if (open && d < depth()) {
      open.close();
      history.forward();
      return;
    }
    if (d > depth() && e.state.levels.length > 1) {
      history.back(); /* Forward: the page is not kept */
      return;
    }
    rising = true;
    for (let n = 0; depth() > d && n < 6; n++) up();
    rising = false;
    if (depth() !== d) history.replaceState({ levels: [...e.state.levels.slice(0, -1), depth()] }, "");
  });
  /* the strip above the prayer: an offer to go back, or a message */
  let warned = false;
  let ret = null; /* where a jump started, so a second jump can still go back there */
  function offer(text, label, fn) {
    ret = null;
    warned = false;
    $("offertext").textContent = text || "";
    $("offerbtn").hidden = !label;
    $("offerbtn").textContent = label || "";
    $("offerbtn").onclick = fn
      ? () => {
          offer();
          fn();
          $("card").focus({ preventScroll: true });
        }
      : null;
    $("offer").hidden = !text;
  }
  const LARGE = 29;
  const size = () => {
    $("large").checked = !!S.large;
    document.documentElement.classList.toggle("large", !!S.large);
    document.documentElement.style.setProperty("--fs", S.fs + "px");
    document.documentElement.classList.toggle("big", S.fs >= 29);
    const a = $("smaller"),
      b = $("bigger"),
      f = document.activeElement;
    a.disabled = S.fs <= 15;
    b.disabled = S.fs >= 39;
    if (f === a && a.disabled) b.focus();
    if (f === b && b.disabled) a.focus();
  };
  let shown = false,
    stopBead = "cross",
    byMouse = false;
  const pageScrolls = () => getComputedStyle($("card")).overflowY === "visible";
  /* a place in the words of the prayer, not a step number */
  function place(i, set) {
    const now = S.set;
    if (set !== now) {
      S.set = set;
      build();
    }
    const s = steps[i],
      d = /^(\w+) decade/.exec(s.where),
      o = d && d[1].toLowerCase();
    const t =
      s.extra && s.extra.k != null
        ? `the ${o} decade, bead ${s.extra.k + 1} of 10`
        : d
          ? /ending/.test(s.where)
            ? `the end of the ${o} decade`
            : `the start of the ${o} decade`
          : s.bead === "cross"
            ? "the opening prayers"
            : s.bead === "p1"
              ? S.rite
                ? "the first Our Father"
                : "the Creed"
              : s.bead === "medal"
                ? "the closing prayers"
                : "the three small beads";
    if (set !== now) {
      S.set = now;
      build();
    }
    return t;
  }
  /* home: the main page (front), and one page per tradition (S.rite) with its Rosary, its single prayers and those of its liturgy */
  const TRADITIONS = [
    {
      title: "Eastern Prayers",
      calendar: "Eastern Calendar",
      dates:
        "These are the dates of the Byzantine Catholic Church in the United States, where Pascha falls on the same day as Easter in the West. A few parishes keep the older date. The tone is which of the eight sets of church melodies is sung that week. The page shows the main days, not every saint.",
      fasts:
        "The marked days are those of the Byzantine Catholic Metropolia of Pittsburgh: the first day of the Great Fast and Great Friday without meat, eggs or dairy, and no meat on the Wednesdays and Fridays of the Great Fast. Other Eastern Catholic Churches differ, so ask your parish.",
      rosary: "The Eastern Rosary",
      time: "About 30 to 40 minutes with the voice.",
      now: ["morning", "jesus", "evening"],
      groups: [
        { title: "Every day", prayers: ["morning", "evening", "meal", "aftermeal"] },
        { title: "Prayers to know", prayers: ["rejoice", "father", "jesus", "sinner", "sinnerfull", "creed"] },
      ],
      more: {
        title: "Prayers of the Divine Liturgy",
        note: "St. John Chrysostom’s Liturgy is the usual one; St. Basil’s is prayed about ten times a year, mostly in Lent and Holy Week. The people’s prayers are the same except where marked. The Our Father and Nicene Creed above belong to both.",
        prayers: [
          "onlybegotten",
          "trisagion",
          "cherubic",
          "sabaoth",
          "truly",
          "rejoices",
          "communion",
          "truelight",
          "mouths",
        ],
      },
      hard: {
        title: "Prayers for hard moments",
        prayers: ["flee", "psalm90", "psalm142", "psalm129", "simeon", "psalm117"],
      },
    },
    {
      title: "Western Prayers",
      calendar: "Western Calendar",
      dates:
        "These are the dates kept in the United States. Most dioceses keep the Ascension on a Sunday; those of the provinces of Boston, Hartford, New York, Omaha and Philadelphia keep it on the Thursday before. The page shows the main days, not every saint.",
      fasts:
        "Ash Wednesday and Good Friday are days of fasting, for ages 18 to 59. Those days and the Fridays of Lent are without meat, from age 14.",
      rosary: "The Western Rosary",
      time: "About 30 minutes with the voice.",
      now: ["wmorning", "hailmary", "wevening"],
      groups: [
        { title: "Every day", prayers: ["wmorning", "wevening", "wmeal", "waftermeal"] },
        { title: "Prayers to know", prayers: ["hailmary", "wfather", "wglory", "queen", "apostles"] },
        { title: "Confession and Communion", prayers: ["contrition", "anima"] },
      ],
      more: {
        title: "Prayers of the Mass",
        note: "In the order they are prayed. The Our Father and the Apostles’ Creed above are also prayed at Mass.",
        prayers: ["confiteor", "gloria", "wcreed", "sanctus", "agnus", "worthy"],
      },
      hard: {
        title: "Prayers for hard moments",
        prayers: ["memorare", "protection", "psalm22", "eternalrest", "holyfamily", "magnificat"],
      },
    },
  ];
  /* the large picture on each page, by mysteries: never the same on both sides, and never one of the small ones on its own page. The Western ones all show Jesus */
  const ART = [
    { joyful: "nativity", sorrowful: "agony", glorious: "ascension", luminous: "cana" },
    { joyful: "w_presentation", sorrowful: "w_carrying", glorious: "w_resurrection", luminous: "w_baptism" },
  ];
  const tradOf = (k) => TRADITIONS.findIndex((t) => [...t.groups, t.more, t.hard].some((l) => l.prayers.includes(k)));
  /* a feast with a picture of its own: that picture is the large one on its day */
  const feast = () =>
    YEAR.of(S.rite, YEAR.parts(todayNum()).y)
      .on.get(todayNum())
      ?.find((e) => e.pic);
  /* on such a day a prayer with the same small picture takes the one the feast replaced */
  const rows = (ks, big, spare) =>
    `<ul class="singles">${ks.map((k) => `<li><button type="button" data-open="${k}">${thumb(OTHER[k].ic === big ? spare : OTHER[k].ic)}<span><b>${OTHER[k].title}</b><small>${OTHER[k].where}</small></span></button></li>`).join("")}</ul>`;
  const group = (g, big, spare, c = "group") =>
    `<section class="${c}"><h3>${g.title}</h3>${g.note ? `<p>${g.note}</p>` : ""}${rows(g.prayers, big, spare)}</section>`;
  /* the time of day: 0 morning, 1 afternoon, 2 evening until 4 a.m. */
  const dayPart = (h = new Date().getHours()) => (h < 4 || h >= 17 ? 2 : h < 12 ? 0 : 1);
  /* one prayer to suggest for it; a Rosary that was begun today comes first */
  function nowBar(t, big, spare) {
    const mid = S.i > 0 && !S.done,
      h = new Date().getHours(),
      j = dayPart(),
      k = mid ? "rosary" : t.now[j],
      o = OTHER[k];
    return `<button type="button" class="nowbar" data-open="${k}">${thumb(mid ? big : o.ic === big ? spare : o.ic)}<span class="what"><small>${mid ? `You are at ${place(S.i, S.set)}` : ["For this morning", "For this afternoon", h < 4 ? "For tonight" : "For this evening"][j]}</small><b>${mid ? t.rosary : o.title}</b></span><span class="go">${mid ? "Continue" : "Pray now"}</span></button>`;
  }
  function thumb(k) {
    const [x, y, q] = CROP[k],
      w = 48 / (2 * q);
    return `<span class="thumb" aria-hidden="true"><img src="${IMG[k]}" alt="" style="width:${w.toFixed(1)}px;left:${(-(x - q) * w - 1).toFixed(1)}px;top:${(-(y - q) * w - 1).toFixed(1)}px"></span>`;
  }
  /* where a 4:3 frame needs another centre than the round medallion */
  const FRAME = { annunciation: [0.507, 0.375] };
  function frameIcon(img, k) {
    const [x, y] = FRAME[k] || CROP[k],
      W = img.naturalWidth,
      H = img.naturalHeight,
      z = Math.max(4 / W, 3 / H),
      at = (c, full, box) =>
        full - box < 0.01 ? 50 : Math.max(0, Math.min(100, ((c - box / 2) / (full - box)) * 100));
    /* a tall picture whose top and bottom both matter is shown whole */
    img.classList.toggle("whole", k === "w_sacredheart");
    img.style.objectPosition = `${at(x * W * z, W * z, 4)}% ${at(y * W * z, H * z, 3)}%`;
  }
  function renderHome() {
    const n = S.rite,
      t = TRADITIONS[n],
      mid = S.i > 0 && !S.done,
      p = S.prev,
      prayed = !mid && S.last?.day === today() ? S.last.set : "";
    const art = ART[n][S.set],
      fest = feast(),
      ic = fest?.pic || art;
    const h = $("home");
    if (!h.firstChild)
      h.innerHTML = `<h2 id="hometitle" tabindex="-1"></h2>
 <div class="which" role="group" aria-labelledby="hometitle">${[1, 0].map((j) => `<button type="button" data-trad="${j}"><span class="lung"><img src="${LUNGS}" alt=""></span><span><span class="name">${TRADITIONS[j].title}</span><small></small></span></button>`).join("")}</div>
 <div class="trad"></div><div class="calendar"></div><div class="learn"></div>`;
    h.classList.toggle("front", front);
    h.classList.toggle("learning", !!learn);
    h.querySelector(".which").hidden = !front;
    h.querySelector(".trad").hidden = front || cal || !!learn;
    h.querySelector(".calendar").hidden = !cal;
    h.querySelector(".learn").hidden = !learn;
    $("hometitle").textContent = front
      ? "Choose Western or Eastern prayers"
      : cal
        ? t.calendar
        : learn
          ? LISTS[learn] || PAGES.find((a) => a.id === learn).title
          : t.title;
    h.querySelector(".calendar").innerHTML = h.querySelector(".learn").innerHTML = "";
    if (learn) {
      h.querySelector(".trad").innerHTML = "";
      renderLearn();
      return;
    }
    if (cal) {
      h.querySelector(".trad").innerHTML = "";
      renderCalendar();
      return;
    }
    if (front) {
      for (const b of h.querySelectorAll("[data-trad]")) {
        const o = +b.dataset.trad === n ? S : S.other;
        b.querySelector("small").textContent = o && ((o.i > 0 && !o.done) || o.prev) ? "Rosary to continue" : "";
      }
      h.querySelector(".trad").innerHTML = "";
      return;
    }
    const now = YEAR.of(n, YEAR.parts(todayNum()).y);
    h.querySelector(".trad").innerHTML =
      `${nowBar(t, ic, art)}<div class="guides"><button type="button" class="opencal" data-cal>${CALICON}<span><b>${t.calendar}</b><small>Today: ${cap((now.on.get(todayNum())?.[0].t || now.season(todayNum())).split(":")[0])}</small></span></button><button type="button" class="opencal" data-learn="all">${BOOKICON}<span><b>Learn</b><small>First Rosary, sacred art, East and West</small></span></button><button type="button" class="opencal" data-learn="short">${CLOCKICON}<span><b>Short on Time</b><small>From one minute to twenty</small></span></button><button type="button" class="opencal" data-learn="hard">${HEARTICON}<span><b>Hard Moments</b><small>Anxiety, sickness, grief and dying</small></span></button></div>
 <div class="feat"><figure><div class="frame"><span><img src="${IMG[ic]}" alt=""></span></div><figcaption>${caption(ic)}</figcaption></figure>
 <div>${fest ? `<p class="fest">Today: ${fest.t}</p>` : ""}<h3>${t.rosary}</h3><p>${mid ? `The ${cap(S.set)} mysteries. You are at ${place(S.i, S.set)}.` : prayed ? `You prayed the ${cap(prayed)} mysteries today.` : `The ${cap(S.set)} mysteries. ${t.time}`}</p></div>
 <div class="acts"><button type="button" class="main" data-open="rosary">${mid ? "Continue the Rosary" : prayed ? "Pray again" : "Begin the Rosary"}</button>${p ? `<button type="button" data-open="prev">Continue your earlier Rosary (${cap(p.set)}), ${place(p.i, p.set)}</button>` : ""}</div></div>
 <div class="daily">${t.groups
   .slice(0, 2)
   .map((g) => group(g, ic, art))
   .join("")}</div>
 ${t.groups
   .slice(2)
   .map((g) => group(g, ic, art, "liturgy"))
   .join("")}
 ${group(t.more, ic, art, "liturgy")}`;
    const im = h.querySelector(".feat img"),
      fit = () => frameIcon(im, ic);
    im.complete && im.naturalWidth ? fit() : (im.onload = fit);
  }
  /* the calendar page: a month, the chosen day, the month's feasts and the next great ones */
  const YEAR = window.CHURCH_YEAR;
  const todayNum = () => {
    const d = new Date();
    return YEAR.num(d.getFullYear(), d.getMonth() + 1, d.getDate());
  };
  const CALICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.5h16M8 3v5M16 3v5M12 12.5v5M9.8 14.4h4.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const BOOKICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 4.7v13.6c3.5-.2 6.5.3 8.5 1.8 2-1.5 5-2 8.5-1.8V4.7C17 4.5 14 5 12 6.5zM12 6.5v13.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  const HEARTICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 20C6 15.5 3.5 12.3 3.5 8.9A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 8.5 1.7C20.5 12.3 18 15.5 12 20z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  const said = (n, o) => new Date(n * 864e5).toLocaleDateString("en-US", { timeZone: "UTC", ...o });
  const LONG = { weekday: "long", month: "long", day: "numeric", year: "numeric" },
    SHORT = { weekday: "short", month: "short", day: "numeric" };
  /* the readings of a day, on other sites, whose pages are named by date: [address, name], or null where none is likely to be there yet */
  function readings(rite, n) {
    const ahead = n - todayNum();
    if (ahead < -300 || ahead > (rite ? 60 : 7)) return null;
    const { y, m, d } = YEAR.parts(n),
      two = (x) => String(x).padStart(2, "0");
    return rite
      ? [
          `https://bible.usccb.org/bible/readings/${two(m)}${two(d)}${two(y % 100)}.cfm`,
          "U.S. Catholic bishops’ website",
        ]
      : [
          `https://byzantinecatholicdailyreadings.substack.com/p/${said(n, LONG).toLowerCase().replace(/\W+/g, "-")}`,
          "Byzantine Catholic Daily Readings, an independent website",
        ];
  }
  /* from last year to five years ahead */
  const calRange = () => {
    const y = new Date().getFullYear();
    return [YEAR.num(y - 1, 1, 1), YEAR.num(y + 5, 12, 31)];
  };
  function renderCalendar() {
    const rite = S.rite,
      now = todayNum(),
      [lo, hi] = calRange(),
      of = (n) => YEAR.of(rite, YEAR.parts(n).y);
    day = Math.max(lo, Math.min(hi, day || now));
    const { y, m } = YEAR.parts(day),
      c = of(day),
      first = YEAR.num(y, m, 1),
      last = (m === 12 ? YEAR.num(y + 1, 1, 1) : YEAR.num(y, m + 1, 1)) - 1,
      month = said(day, { month: "long" });
    const tag = (n) => (n === now ? "Today" : n === now + 1 ? "Tomorrow" : "");
    const cell = (n) => {
      const ev = c.on.get(n) || [],
        fast = c.fast(n)?.must,
        kind = ev[0]?.rank >= 2 ? "great" : ev[0]?.rank === 1 ? "feast" : "";
      return `<td><button type="button" data-day="${n}" class="${kind}${YEAR.parts(n).w ? "" : " sun"}${fast ? " fast" : ""}" tabindex="${n === day ? 0 : -1}" aria-pressed="${n === day}"${n === now ? ' aria-current="date"' : ""} aria-label="${[said(n, LONG), ...ev.map((e) => e.t), fast ? c.fast(n).t : ""].filter(Boolean).join(". ")}">${YEAR.parts(n).d}</button></td>`;
    };
    let weeks = "";
    for (let s = first - YEAR.parts(first).w; s <= last; s += 7)
      weeks += `<tr>${[0, 1, 2, 3, 4, 5, 6].map((i) => (s + i < first || s + i > last ? "<td></td>" : cell(s + i))).join("")}</tr>`;
    const line = (n, e, more) =>
      `<li><button type="button" data-day="${n}" data-show><span class="when">${said(n, SHORT)}</span><span><b${e.rank >= 2 ? ' class="great"' : ""}>${e.t}</b>${more ? `<small>${more}</small>` : ""}</span></button></li>`;
    let feasts = "",
      soon = "",
      found = 0;
    for (let n = first; n <= last; n++) for (const e of c.on.get(n) || []) if (e.rank) feasts += line(n, e);
    for (let n = now; found < 4; n++) {
      const e = of(n).on.get(n)?.[0];
      if (!(e?.rank >= 2)) continue;
      found++;
      soon += line(n, e, tag(n) || `In ${n - now} days`);
    }
    const ev = c.on.get(day) || [],
      fast = c.fast(day),
      pic = ev.find((e) => e.pic)?.pic,
      k = c.pray(day),
      read = readings(rite, day),
      color = c.color?.(day),
      nav = (d, to, label) =>
        `<button type="button" data-go="${d}" aria-label="${label}"${to < lo || to > hi ? " disabled" : ""}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    $("home").querySelector(".calendar").innerHTML = `<section class="month">
  <div class="turn">${nav(-1, first - 1, "Month before")}<h3 id="calmonth">${month} ${y}</h3>${nav(1, last + 1, "Month after")}<button type="button" class="totoday" data-go="0"${day === now ? " disabled" : ""}>Today</button></div>
  <table aria-labelledby="calmonth"><thead><tr>${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => `<th scope="col" abbr="${d}">${d.slice(0, 3)}</th>`).join("")}</tr></thead><tbody>${weeks}</tbody></table>
  <ul class="key"><li><i class="great"></i>Great feast or holy day</li><li><i class="feast"></i>Other feast or named day</li><li><i class="fast"></i>Fasting or no meat</li></ul>
 </section>
 <div class="side"><section class="day" aria-labelledby="calday">
  ${pic ? `<figure><div class="frame"><span><img src="${IMG[pic]}" alt=""></span></div><figcaption>${caption(pic)}</figcaption></figure>` : ""}
  <h3 id="calday" tabindex="-1">${(tag(day) ? tag(day) + ", " + said(day, { month: "long", day: "numeric" }) : said(day, { weekday: "long", month: "long", day: "numeric" })).replace(/ (\d+)$/, "&nbsp;$1")}</h3>
  <p class="season">${c.season(day)}</p>
  ${ev.map((e) => `<p class="fest${e.rank >= 2 ? " great" : ""}">${e.t}</p>`).join("")}
  ${ev.some((e) => e.holy) ? "<p>Holy day of obligation</p>" : ""}
  ${fast ? `<p class="${fast.must ? "must" : ""}">${fast.t}</p>` : ""}
  ${color ? `<p class="vest"><i class="v-${color.split(" ")[0]}"></i>Vestments: ${color}</p>` : ""}
  ${c.detail(day) ? `<p>${c.detail(day)}</p>` : ""}
  <button type="button" class="fit" data-open="${k}">Pray: ${OTHER[k].title}</button>
  ${read ? `<p class="read"><a href="${read[0]}" target="_blank" rel="noopener">${day === now ? "Today’s readings" : "Readings of this day"}</a><small>${read[1]}. Opens in a new tab.</small></p>` : ""}
 </section>
 <section class="feasts"><h3>Coming up</h3><ul>${soon}</ul></section></div>
 <div class="jump"><label for="calyear">Go to ${rite ? "Easter" : "Pascha"} in</label><select id="calyear">${Array.from(
   { length: 7 },
   (_, i) => YEAR.parts(now).y - 1 + i,
 )
   .map((v) => `<option${v === y ? " selected" : ""}>${v}</option>`)
   .join("")}</select></div>
 <section class="feasts all"><h3>${month} feasts</h3><ul>${feasts}</ul></section>
 <section class="notes"><h3>About these dates</h3><p>${TRADITIONS[rite].dates}</p><p>${TRADITIONS[rite].fasts}</p></section>`;
    const im = $("home").querySelector(".day img"),
      fit = () => frameIcon(im, pic);
    if (im) im.complete && im.naturalWidth ? fit() : (im.onload = fit);
  }
  const CLOCKICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM12 7.5V12l3.2 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SOUNDICON =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  /* the Learn pages: their list, or one of them with its pictures and sources */
  function renderLearn() {
    const list = isList(learn) ? learn : listOf(learn),
      all = { hard: MOMENTS, short: BRIEF, all: LEARN }[list],
      at = all.findIndex((a) => a.id === learn),
      box = $("home").querySelector(".learn"),
      row = (a) =>
        `<li><button type="button" data-learn="${a.id}">${thumb(a.ic[S.rite])}<span><b>${a.title}</b><small>${a.sub}</small></span></button></li>`;
    if (at < 0) {
      box.innerHTML = `<ul class="singles">${all.map(row).join("")}</ul>`;
      return;
    }
    const a = all[at].of(S.rite),
      hard = list !== "all" /* the pages of prayers: a narrower column, and quieter sources */,
      next = hard ? all.find((x) => x.id === all[at].then) : all[at + 1],
      sources = `<p>These open in a new tab.</p><ul>${a.src.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul>`;
    const text = (ps) =>
      `<blockquote>${ps.map((x) => `<p>${x.l ? `<span class="lead">${x.l}</span>` : ""}${x.t}</p>`).join("")}</blockquote>`;
    box.innerHTML = `<article${hard ? ' class="hard"' : ""}>${a.html
      .replace("{{jesus}}", text(OTHER.jesus.paras))
      .replace("{{flee}}", text(FLEE))
      .replace(/\{\{(decade|ten|twenty)\}\}/, (_, k) => parts(k))
      .replace(
        /\[\[(\w+)\]\]/g,
        (_, k) =>
          `<h3>${OTHER[k].title}</h3><p class="where">${OTHER[k].where}</p>${text(OTHER[k].paras)}<button type="button" class="fit hear" data-open="${k}" data-hear>${SOUNDICON}<span>Hear it prayed<span class="sr">: ${OTHER[k].title}</span></span></button>`,
      )}${a.look
      .map(
        ([k, t]) =>
          `<figure class="look"><div class="frame"><span><img src="${IMG[k]}" alt=""></span></div><figcaption><p>${t}</p>${caption(k)}</figcaption></figure>`,
      )
      .join("")}
 ${hard && next ? `<nav aria-label="Another moment"><ul class="singles">${row(next)}</ul></nav>` : ""}
 ${a.links?.length ? `<section class="src"><h3>More prayers on other sites</h3><p>These open in a new tab.</p><ul>${a.links.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul></section>` : ""}
 ${hard ? (a.src.length ? `<details class="src"><summary>Sources</summary>${sources}</details>` : "") : `<section class="src"><h3>Sources</h3>${sources}</section>${next ? `<nav aria-label="More to read"><h3>Read next</h3><ul class="singles">${row(next)}</ul></nav>` : `<button type="button" class="fit" data-open="rosary">Pray the Rosary</button>`}`}</article>`;
  }
  /* the ways to begin a part of the Rosary: a decade of one's choice, or the first three */
  let partSet = ""; /* the mysteries chosen on these pages; a Rosary already begun keeps its own */
  function parts(k) {
    const now = partSet || S.set,
      set = cap(now),
      ms = (S.rite ? WMYS : MYS)[now].map((m) => m.split("|")),
      pick = `<p class="pick"><label for="partset">Mysteries</label><select id="partset">${Object.keys(MYS)
        .map((x) => `<option value="${x}"${x === now ? " selected" : ""}>${cap(x)}</option>`)
        .join("")}</select></p>`;
    if (k === "twenty")
      return `<h3>Three decades</h3>${pick}<p>The first three ${set} mysteries: ${ms[0][0]}, ${ms[1][0]} and ${ms[2][0]}. With opening and closing prayers${S.rite ? "" : ", but without the Creed, to save time"}.</p><button type="button" class="fit" data-part="${k}" data-d="0">Begin three decades</button>
 <h3>The whole Rosary, a little at a time</h3><p>Begin the whole Rosary and stop when you need to. Your place is kept until you come back.</p><button type="button" class="fit" data-open="rosary">${S.i > 0 && !S.done ? "Continue" : "Begin"} the Rosary</button>`;
    return `<h3>Choose a mystery</h3>${pick}<div><ul class="singles">${ms
      .map(
        ([t, ref, ic], d) =>
          `<li><button type="button" data-part="${k}" data-d="${d}">${thumb(ic)}<span><b>${t}</b><small>${ref}</small></span></button></li>`,
      )
      .join("")}</ul></div>`;
  }
  function openPart(k, d) {
    const { i, set, done, prev, last } = S;
    via = learn;
    home = cal = false;
    learn = "";
    S.part = { k, d, keep: { i, set, done, prev, last } };
    if (partSet) S.set = partSet;
    S.prev = null;
    S.i = 0;
    S.done = false;
    build();
    offer();
    render();
  }
  function openLearn(k) {
    const was = learn;
    learn = k;
    render();
    $("home").scrollTop = 0;
    scrollTo(0, 0);
    const b = $("home").querySelector(
      k ? (was && isList(k) ? `[data-learn="${was}"]` : "#hometitle") : `[data-learn="${was}"]`,
    );
    (b || $("hometitle")).focus({ preventScroll: !(was && isList(k)) });
  }
  /* choose a day, and keep the keyboard where it was */
  function toDay(n, focus) {
    const [lo, hi] = calRange();
    day = Math.max(lo, Math.min(hi, n));
    renderCalendar();
    const e = $("home").querySelector(focus || `table [data-day="${day}"]`);
    (e?.disabled ? $("home").querySelector(`table [data-day="${day}"]`) : e)?.focus({ preventScroll: true });
    save();
  }
  const showDay = () => $("calday").parentElement.scrollIntoView({ block: "nearest" });
  function turnMonth(d) {
    const { y, m } = YEAR.parts(day),
      now = YEAR.parts(todayNum()),
      to = YEAR.parts(YEAR.num(y, m + d, 1));
    toDay(!d || (to.y === now.y && to.m === now.m) ? todayNum() : YEAR.num(to.y, to.m, 1), d ? `[data-go="${d}"]` : "");
    $("say").textContent = $("calmonth").textContent; /* told to screen readers; the page itself is drawn anew */
  }
  function openCalendar(on) {
    cal = on;
    day = 0;
    render();
    $("home").scrollTop = 0;
    scrollTo(0, 0);
    (on ? $("hometitle") : $("home").querySelector("[data-cal]")).focus({ preventScroll: true });
  }
  const LENGTH = [
    "With the voice, the whole Rosary takes about 30 to 40 minutes.",
    "With the voice, the whole Rosary takes about 30 minutes.",
  ];
  /* put a picture in the round medallion */
  function hang(ic) {
    const mi = $("medimg");
    for (const [a, v] of Object.entries(medal(ic))) mi.setAttribute(a, v);
    mi.dataset.k = ic;
  }
  function render() {
    document.body.classList.toggle("west", !!S.rite);
    document.body.classList.toggle("aside", !!aside);
    document.body.classList.toggle("plain", plain());
    svg.setAttribute(
      "viewBox",
      plain() ? "48 38 204 204" : onKnots() ? "0 0 300 372" : "0 0 300 436",
    ); /* only the round picture, or all of the rosary or the prayer rope */
    const drawn = onKnots() ? "knots" + S.knots : String(S.rite);
    if (svg.dataset.drawn !== drawn) {
      drawRope();
      svg.dataset.drawn = drawn;
    }
    const was = $("pray").hidden;
    $("home").hidden = !home;
    $("pray").hidden = document.querySelector("footer").hidden = $("bar").hidden = home;
    $("gohome").hidden = home && front;
    $("gohome").textContent = homeLabel();
    if (home) {
      $("say").textContent = "";
      $("mys").value = S.set;
      $("fat").checked = fat();
      $("auto").checked = S.auto !== false;
      $("rate").value = String(S.rate || 0.9);
      $("lead").value = String(lead());
      quietUI();
      nightUI();
      renderHome();
      document.title = front ? TITLE : `${$("hometitle").textContent} | Two Lungs`;
      save();
      return;
    }
    document.title = TITLE;
    if (was) shown = false;
    S.i = Math.max(0, Math.min(S.i, steps.length - 1));
    const s = here(),
      n = steps.length,
      done = !aside && !!S.done,
      ic = done ? (S.rite ? "w_madonna" : "vladimir") : s.ic;
    /* during a decade the mystery is the heading: the prayer's own name already opens its text */
    const bead = s.extra && s.extra.k != null && !done,
      [decade, mystery] = bead ? s.where.split(": ") : [];
    const prayed = mysteries().filter((m, d) => !S.part || (d >= S.part.d && d < S.part.d + PARTS[S.part.k].n));
    const title = done ? (S.part ? "Your prayer is complete" : "Your Rosary is complete") : bead ? mystery : s.title,
      where = done
        ? `You prayed ${S.part ? (prayed.length > 1 ? "three of " : "one of ") : ""}the ${cap(S.set)} mysteries`
        : bead
          ? decade
          : s.where;
    $("where").textContent = where;
    $("title").innerHTML = done ? title : words(title);
    const big = done || aside || S.i === 0 || steps[S.i - 1].ic !== s.ic;
    $("fig").hidden = !big;
    if (big) {
      $("figimg").src = IMG[ic];
      $("figcap").innerHTML = caption(ic);
      $("figimg").style.transform = ic === "pantocrator" ? "scale(1.05)" : "";
    }
    /* the picture inside the rosary: its caption stands beside the cross, or below the prayer on small screens */
    for (const e of document.querySelectorAll(".medcap")) e.innerHTML = caption(ic);
    document.body.classList.toggle("bigpic", big);
    if ($("medimg").dataset.k !== ic) hang(ic);
    const k = done ? null : s.extra && s.extra.k;
    $("count").hidden = k == null;
    if (k != null) $("count").textContent = `${k + 1} of 10`;
    if ((done || aside || S.i > 0) && $("begin").contains(document.activeElement))
      $("card").focus({ preventScroll: true });
    $("begin").hidden = $("more").hidden = done || !!aside || S.i > 0;
    $("kept").hidden = !aside;
    $("mys2").value = S.set;
    const mute1 = !REC || !(aside ? [s] : steps).every((x) => x.say.every(clip)); /* not recorded yet */
    $("novoice").hidden = !REC || !mute1 || done || (!aside && S.i > 0);
    $("novoice").textContent =
      `The voice has not been recorded for ${aside ? "this prayer" : "the Western Rosary"} yet.`;
    $("how").textContent = mute1
      ? "Press Next after each prayer."
      : S.quiet
        ? "Press Pray silently and the words light up by themselves, or Next to pray on your own."
        : "Press Pray aloud for a voice, or Next to pray on your own.";
    $("long").textContent = S.part ? `With the voice, this takes ${PARTS[S.part.k].time[S.rite]}.` : LENGTH[S.rite];
    $("reprow").hidden = !aside || !REC || mute1;
    if (aside) $("rep").value = String(times());
    $("knotrow").hidden = !onKnots();
    $("knots").value = String(S.knots);
    $("text").innerHTML = done
      ? `<p class="r">Rest a moment in quiet before you go.</p><ol${S.part ? ` start="${S.part.d + 1}"` : ""}>${prayed
          .map((m) => `<li>${m.split("|")[0]}</li>`)
          .join("")}</ol>`
      : s.paras
          .map((p) =>
            p.r
              ? `<p class="r">${p.r}</p>`
              : p.ref
                ? `<p class="ref">${p.ref}</p>`
                : p.l
                  ? `<p><b>${words(p.l)}</b>${words(p.t)}</p>`
                  : `<p>${words(p.t)}</p>`,
          )
          .join("") +
        (!aside && !S.rite && s.bead === "s1"
          ? '<p class="tip">Theotokos means Mother of God.</p>'
          : !aside && s.bead === "p2"
            ? '<p class="tip">A decade is ten beads: the same prayer on each one, while you keep one mystery in mind.</p>'
            : "");
    about();
    if (held && held.k !== key()) held = null;
    if (!V.on) $("vlab").textContent = idleLabel();
    $("card").scrollTop = 0;
    if (pageScrolls() && shown) scrollTo(0, $("title").parentElement.offsetTop);
    shown = true;
    $("step").textContent = aside || done ? "Go to" : `${S.i + 1} of ${n}`;
    $("goopen").setAttribute(
      "aria-label",
      aside || done ? "Go to another prayer" : `Step ${S.i + 1} of ${n}. Go to another part`,
    );
    $("prog").style.width = ((S.i + 1) / n) * 100 + "%";
    $("bar").style.visibility = aside ? "hidden" : ""; /* a separate prayer is not a part of the Rosary */
    $("bar").setAttribute("aria-valuemax", n);
    $("bar").setAttribute("aria-valuenow", S.i + 1);
    $("bar").setAttribute("aria-valuetext", `Step ${S.i + 1} of ${n}`);
    const off = S.i === 0 && !done && !aside;
    if (off && document.activeElement === $("back")) $("next").focus();
    $("back").disabled = off;
    $("back").hidden = !!aside;
    $("back").textContent = done ? "Pray again" : "Back";
    $("next").classList.remove("quiet");
    $("voice").classList.remove("main");
    $("next").textContent = done ? "All prayers" : S.i === n - 1 ? "Amen" : "Next";
    if (done && document.activeElement === $("voice")) $("next").focus();
    $("voice").hidden = done || !REC || mute1;
    $("mys").value = S.set;
    $("fat").checked = fat();
    $("auto").checked = S.auto !== false;
    $("rate").value = String(S.rate || 0.9);
    $("lead").value = String(lead());
    quietUI();
    nightUI();
    aside ? showRounds() : paint();
    save();
    /* for screen readers: the whole prayer, unless the voice is already praying it */
    $("say").textContent = V.on
      ? ""
      : done
        ? title + "."
        : [
            where,
            k != null ? `${k + 1} of 10` : aside ? counted() : "",
            title,
            ...s.paras.map((p) => p.r || p.ref || (p.l || "") + p.t),
          ]
            .filter(Boolean)
            .map((t) => (/[.!?:]$/.test(t) ? t : t + "."))
            .join(" ");
    if (V.on && !done) speak(s);
  }
  /* Scripture and history under a separate prayer (notes.js), closed until asked for */
  function about() {
    const box = $("about"),
      a = window.NOTES?.[aside];
    box.hidden = !a;
    if (!a || box.dataset.k === aside) return;
    box.dataset.k = aside;
    box.open = false;
    const part = (h, t) => (t ? `<h3>${h}</h3><p>${t}</p>` : "");
    $("aboutin").innerHTML =
      part("Scripture", a.verse) +
      part("History", a.history) +
      (a.src.length
        ? `<p class="from">Source: ${a.src.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("; ")}</p>`
        : "");
  }
  /* the beads: red for what has been prayed, bright for the one being prayed */
  function paint() {
    const at = steps[S.i].bead,
      done = !!S.done,
      used = onRope(),
      /* the Creed's bead is passed over in an Eastern part, but fills with the others */
      list = onKnots()
        ? knots.filter((k) => k.id).map((k) => k.id)
        : aside
          ? loop
          : S.part && !S.rite && PARTS[S.part.k].ends
            ? seq.filter((b) => b === "p1" || used.includes(b))
            : used;
    let gone, now; /* how many beads of the list are prayed, and which one is next */
    if (aside) {
      const m = round(),
        c = rounds && rounds % m === 0 ? m : rounds % m,
        big = (n) => (onKnots() ? 0 : Math.floor(n / 10)); /* the big beads between the tens fill with them */
      gone = c + big(Math.max(0, c - 1));
      now = full || c === m || times() === 1 ? -1 : c + big(c);
    } else now = gone = done ? list.length : list.indexOf(at);
    svg.querySelectorAll("[data-b]").forEach((el) => {
      const idx = list.indexOf(el.dataset.b),
        t = el.querySelector(".bd"),
        red = idx >= 0 && idx < gone,
        lit = idx >= 0 && idx === now;
      t.setAttribute("fill", lit ? "var(--now)" : red ? "var(--bead)" : onKnots() ? "var(--wool)" : "url(#bg)");
      el.classList.toggle("done", red);
      t.setAttribute("stroke", red ? "var(--gold)" : onKnots() ? "var(--soft)" : "var(--maroon)");
      t.setAttribute("opacity", lit || red ? "1" : idx < 0 ? ".4" : ".75");
      lit && !aside ? el.setAttribute("aria-current", "step") : el.removeAttribute("aria-current");
    });
    stopBead = seq[Math.min(seq.indexOf(at), seq.length - 1)];
    beadMode();
    const b = now >= 0 && (onKnots() ? knots : beads).find((x) => x.id === list[now]),
      halo = $("halo");
    if (b) {
      halo.setAttribute("cx", b.x);
      halo.setAttribute("cy", b.y);
      halo.setAttribute("r", b.cross ? 24 : b.medal ? 18 : onKnots() ? b.r + 5 : 13);
    }
    halo.setAttribute("visibility", b ? "visible" : "hidden");
  }
  /* recorded voices: clips and word timing from assets/audio/woman/voice.js (the default) and assets/audio/man/voice.js */
  const REC = window.ROSARY_VOICE || null,
    MAN = window.ROSARY_VOICE_MAN || null,
    AU = new Audio();
  const V = { on: false, tok: 0 };
  let lit = null,
    raf = 0,
    wait = 0,
    scrolled = 0;
  const chosen = () => (S.vname === "man" && MAN) || REC;
  const clip = (x) => {
    const c = ((x.v === "man" && MAN) || chosen())?.[x.t];
    return c && c[x.n % c.length];
  };
  function light(el) {
    if (el === lit) return;
    lit?.classList.remove("now");
    lit = el || null;
    if (!el) return;
    el.classList.add("now");
    if (pageScrolls()) {
      const b = el.getBoundingClientRect();
      if ((b.top < 8 || b.bottom > innerHeight - 64) && Date.now() - scrolled > 4000)
        el.scrollIntoView({ block: "center" });
      return;
    }
    const c = $("card"),
      a = c.getBoundingClientRect(),
      b = el.getBoundingClientRect();
    if ((b.top < a.top + 8 || b.bottom > a.bottom - 24) && Date.now() - scrolled > 4000)
      c.scrollTo({
        top: c.scrollTop + b.top - a.top - a.height * 0.3,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
      });
  }
  for (const e of ["wheel", "touchmove"])
    addEventListener(
      e,
      () => {
        scrolled = Date.now();
      },
      { passive: true },
    );
  /* where the voice was stopped: the prayer (k), the part of it (i) and the first word of the sentence (j), so it can go on from there */
  let held = null,
    cur = null,
    seek = 0; /* seek: where a clip is about to start, until it gets there */
  const key = () => (aside ? aside : [S.rite, S.set, S.i, S.part ? S.part.k + S.part.d : ""].join("|"));
  function mark() {
    if (!cur) return;
    const { x, i, c, n } = cur,
      t = seek || AU.currentTime,
      ws = x.t.split(/\s+/);
    let j = c.w.findIndex((w) => t < w[1]);
    if (j < 0) {
      held = i + 1 < n ? { k: key(), i: i + 1, j: 0 } : null;
      return;
    }
    while (j > 0 && !/[.;:!?]$/.test(ws[j - 1])) j--;
    held = { k: key(), i, j };
  }
  const idleLabel = () =>
    (aside && heard && rounds && !full) || (held && held.k === key() && held.i + held.j > 0)
      ? "Resume voice"
      : S.quiet
        ? "Pray silently"
        : "Pray aloud";
  function hush() {
    cur = null;
    seek = 0;
    AU.onloadedmetadata = null;
    clearTimeout(wait);
    cancelAnimationFrame(raf);
    AU.onended = AU.onerror = null;
    AU.pause();
    light(null);
  }
  function play(c, spans, done, fail, from) {
    seek = from || 0;
    AU.onloadedmetadata = from
      ? () => {
          AU.currentTime = from;
          seek = 0;
        }
      : null;
    AU.onended = done;
    AU.onerror = fail;
    AU.src = c.f;
    AU.playbackRate = speed();
    AU.muted = !!S.quiet; /* Silent mode: the clip runs only to light the words */
    AU.play().catch((e) => {
      if (e.name !== "AbortError") fail();
    });
    const tick = () => {
      const t = AU.currentTime,
        i = c.w.findIndex((w) => t < w[1]);
      if (spans && i >= 0 && t >= c.w[i][0]) light(spans(i));
      else if (i < 0) light(null);
      raf = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(raf);
    if (spans) tick();
  }
  function pray(s) {
    const from = held && held.k === key() && held.i < s.say.length ? held : { i: 0, j: 0 };
    held = null;
    const tok = ++V.tok;
    hush();
    const live = () => tok === V.tok && V.on;
    const ps = $("text").children;
    const next = (i) => {
      if (!live()) return;
      const x = s.say[i],
        box = x.p < 0 ? $("title") : ps[x.p],
        sp = box.querySelectorAll(".w");
      const c = clip(aside ? { ...x, n: x.n + rounds } : x),
        j = i === from.i ? from.j : 0;
      cur = { x, i, c, n: s.say.length };
      play(
        c,
        (k) => sp[k - x.off],
        () => {
          if (!live()) return;
          cancelAnimationFrame(raf);
          light(null);
          if (i < s.say.length - 1) wait = setTimeout(() => next(i + 1), 800);
          else after(live, 1400);
        },
        () => {
          if (!live()) return;
          hush();
          mute();
        },
        j ? c.w[j][0] : 0,
      );
    };
    next(from.i);
  }
  /* when a step has been prayed: go on to the next bead, or stop after the last */
  function after(live, gap) {
    cur = null;
    if (S.night && Date.now() >= stopAt) {
      setVoice(false);
      $("say").textContent = "The voice has stopped for the night. Your place is kept.";
      return;
    }
    if (aside) {
      rounds++;
      showRounds();
      if (!times() || rounds < times())
        wait = setTimeout(() => {
          if (live()) pray(here());
        }, gap);
      else {
        full = true;
        setVoice(false);
        showRounds();
        $("say").textContent = counted() + ".";
      }
      return;
    }
    if (S.i >= steps.length - 1)
      wait = setTimeout(() => {
        if (live()) finish();
      }, gap);
    else if (S.auto !== false)
      wait = setTimeout(() => {
        if (live()) go(1);
      }, gap);
  }
  /* Wireless headphones and monitor speakers sleep when nothing is playing and can swallow the first seconds.
   So wake them with a sound too faint to hear, count down, then begin. Only the voice buttons start it; it rests 2 minutes after the voice stops. */
  const QUIET = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==";
  const lead = () => S.lead ?? (matchMedia("(pointer:coarse)").matches ? 0 : 6);
  let wakeCtx = null,
    since = 0,
    idle = 0;
  function wake() {
    /* returns how long to wait, in ms */
    if (!lead() || S.quiet) return 0;
    try {
      if (!wakeCtx) {
        wakeCtx = new AudioContext();
        const b = wakeCtx.createBuffer(1, wakeCtx.sampleRate * 2, wakeCtx.sampleRate),
          d = b.getChannelData(0),
          n = wakeCtx.createBufferSource();
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() - 0.5) * 0.0004;
        n.buffer = b;
        n.loop = true;
        n.connect(wakeCtx.destination);
        n.start();
      }
      wakeCtx.onstatechange = () => {
        since = wakeCtx.state === "running" ? since || Date.now() : 0;
      };
      if (wakeCtx.state !== "running") wakeCtx.resume().catch(() => {});
    } catch {
      return 0;
    }
    clearTimeout(idle);
    idle = setTimeout(function rest() {
      if (V.on) idle = setTimeout(rest, 12e4);
      else wakeCtx.suspend();
    }, 12e4);
    return Math.max(0, lead() * 1000 - (since ? Date.now() - since : 0));
  }
  navigator.mediaDevices?.addEventListener?.("devicechange", () => {
    if (since) since = Date.now();
  });
  /* counts down in the button, then calls done; stops by itself if the voice is stopped or moved on */
  function countdown(el, ms, ok, done) {
    const end = Date.now() + ms;
    const step = () => {
      if (!ok()) return;
      const left = end - Date.now();
      if (left <= 0) {
        done();
        return;
      }
      el.innerHTML = `Starts in ${Math.ceil(left / 1000)} s${el.id === "vlab" ? '<span class="keys">. Click to cancel</span>' : ""}`;
      wait = setTimeout(step, Math.min(left, left % 1000 || 1000));
    };
    step();
  }
  function unlock() {
    AU.src = QUIET;
    AU.play().catch(() => {});
  } /* keeps the permission to play after the wait */
  function speak(s) {
    const left = wake(),
      say = () => {
        $("vlab").textContent = stopLabel();
        speakNow(s);
      };
    if (!left) {
      say();
      return;
    }
    const tok = ++V.tok;
    hush();
    unlock();
    countdown($("vlab"), left, () => tok === V.tok && V.on, say);
  }
  function speakNow(s) {
    if (s.say.every(clip)) pray(s);
    else mute();
  }
  function mute() {
    setVoice(false);
    offer("The voice could not play on this device. You can keep praying with Next.");
    warned = true;
  }
  /* keep the screen on while the voice is praying, and let headphone and lock-screen buttons work */
  let lock = null;
  async function awake(on) {
    if (!on) {
      lock?.release().catch(() => {});
      lock = null;
      return;
    }
    try {
      const l = await navigator.wakeLock?.request("screen");
      if (V.on) lock = l || null;
      else l?.release();
    } catch {}
  }
  let left = 0; /* when the page was last hidden */
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") {
      left = Date.now();
      return;
    }
    /* left open since an earlier day: begin this day afresh, but never in the middle of a prayer */
    const stale = S.day !== today() && (home || Date.now() - left > 36e5);
    if (V.on) awake(true);
    else if (stale) location.reload();
    else {
      /* the suggested prayer follows the hour, also on a page left open */
      const bar = home && $("home").querySelector(".nowbar");
      const next = bar && TRADITIONS[S.rite].now[dayPart()];
      if (bar && bar.dataset.open !== "rosary" && bar.dataset.open !== next) renderHome();
    }
  });
  if ("mediaSession" in navigator) {
    const set = (a, f) => {
      try {
        navigator.mediaSession.setActionHandler(a, f);
      } catch {}
    };
    set("play", () => {
      if (!$("voice").hidden && !V.on && !S.done && !home) setVoice(true);
    });
    set("pause", () => {
      if (V.on) setVoice(false);
    });
    set("nexttrack", () => step(1));
    set("previoustrack", () => step(-1));
  }
  function setVoice(on) {
    V.on = on;
    if (on && "mediaSession" in navigator && window.MediaMetadata)
      navigator.mediaSession.metadata = new MediaMetadata({
        title: OTHER[aside]?.title || TRADITIONS[S.rite].rosary,
        artist: "Two Lungs",
      });
    $("voice").classList.toggle("on", on);
    if (!on) mark();
    else if (warned) offer();
    $("vlab").textContent = on ? stopLabel() : idleLabel();
    awake(on);
    if (on) sleepAt();
    if (on && aside) heard = true;
    if (on && full) {
      rounds = 0;
      full = false;
      showRounds();
    }
    if (on) {
      $("say").textContent = "";
      speak(here());
    } else {
      V.tok++;
      hush();
    }
  }
  if (REC) {
    $("voice").addEventListener("click", () => setVoice(!V.on));
  } else $("vset").hidden = $("vhint").hidden = true;
  $("vsel").addEventListener("change", (e) => {
    S.vname = e.target.value;
    save();
    if (V.on) {
      mark();
      speak(here());
    }
  });
  $("vtest").addEventListener("click", () => {
    if (V.on) setVoice(false);
    const b = $("vtest"),
      tok = ++V.tok,
      take = clip({ t: rejoice.l + rejoice.t, n: 0 }),
      ok = () => tok === V.tok;
    const fail = () => {
      b.textContent = "Hear a sample";
      if (ok()) $("vmsg").textContent = "The sample could not play on this device.";
    };
    const start = () => {
      b.textContent = "Hear a sample";
      take ? play(take, null, null, fail) : fail();
    };
    hush();
    $("vmsg").textContent = "";
    const left = wake();
    if (!left) {
      start();
      return;
    }
    unlock();
    countdown(b, left, ok, start);
  });

  /* moving through the Rosary */
  function go(n) {
    offer();
    if (n > 0 && S.i === steps.length - 1) {
      finish();
      return;
    }
    S.i += n;
    render();
  }
  /* keys and headphone buttons: they never close a separate prayer or the closing screen */
  function step(n) {
    if (home || (S.done && !aside)) return;
    aside ? count(n) : go(n);
  }
  /* a prayer outside the Rosary, and back to the same bead */
  function leave() {
    if (V.on) setVoice(false);
    aside = "";
  }
  function exit() {
    if (from === "home") goHome();
    else {
      leave();
      offer();
      render();
    }
  }
  let byBar = false; /* the prayer was opened from the bar, not from the list */
  function goHome() {
    const k = aside || "rosary",
      part = !aside && S.part,
      back = aside || !S.done ? via : ""; /* a finished Rosary goes to the list of prayers */
    cal = back === "cal";
    learn = cal ? "" : back;
    via = "";
    if (V.on) setVoice(false);
    leave();
    offer();
    endPart();
    home = true;
    front = false;
    render();
    $("home").scrollTop = 0;
    scrollTo(0, 0);
    if (cal) {
      $("home").querySelector(".day .fit").focus();
      return;
    }
    if (learn) {
      const b = $("home").querySelector(
        part ? `[data-part="${part.k}"][data-d="${part.d}"]` : `.learn [data-open="${k}"]`,
      );
      (b || $("hometitle")).focus();
      return;
    }
    const q = (c) => $("home").querySelector(`${c}[data-open="${k}"]`);
    ((k !== "rosary" && from === "home" && ((byBar && q(".nowbar")) || q(".singles "))) || $("hometitle")).focus();
  }
  function goFront() {
    front = true;
    render();
    $("home").scrollTop = 0;
    scrollTo(0, 0);
    $("home").querySelector(`[data-trad="${S.rite}"]`).focus();
  }
  function openRosary() {
    via = learn;
    home = cal = false;
    learn = "";
    if (S.done) begin();
    else render();
  }
  function openOther(k) {
    if (V.on) setVoice(false);
    offer();
    if (!aside) {
      from = home ? "home" : "";
      if (home) via = cal ? "cal" : learn;
    }
    home = cal = false;
    learn = "";
    if (k !== aside) {
      rounds = 0;
      full = heard = false;
    }
    aside = k;
    render();
  }
  function finish() {
    if (V.on) setVoice(false);
    S.done = true;
    S.prev = null;
    S.last = { day: today(), set: S.set };
    offer();
    render();
    $("card").focus({ preventScroll: true });
  }
  function begin() {
    S.i = 0;
    S.done = false;
    if (!S.part) S.set = DAY[new Date().getDay()];
    build();
    render();
  }
  function put(p) {
    if (aside) leave();
    home = cal = false;
    learn = "";
    S.done = false;
    S.i = p.i;
    if (S.set !== p.set) {
      S.set = p.set;
      build();
    }
    render();
  }
  function jumpTo(i) {
    const was = ret || { i: S.i, set: S.set, done: S.done, aside, from, via, rounds, full };
    put({ i, set: S.set });
    if (!was.aside && (was.i === i || was.done)) {
      offer();
      return;
    }
    offer(
      was.aside ? `You were praying ${OTHER[was.aside].title}.` : `You were at ${place(was.i, was.set)}.`,
      "Go back there",
      () => {
        if (!was.aside) {
          put(was);
          return;
        }
        if (V.on) setVoice(false);
        S.i = was.i;
        S.done = was.done;
        S.set = was.set;
        build();
        openOther(was.aside);
        ({ from, via, rounds, full } = was);
        render();
      },
    );
    ret = was;
  }
  /* S.prev: an unfinished Rosary from an earlier day. Kept until it is continued or another is finished; also in "Go to". */
  function resume() {
    const p = S.prev,
      now = { i: S.i, set: S.set };
    if (!p) return;
    S.prev = !S.done && now.i > 6 ? now : null;
    offer();
    put(p);
  }
  $("next").addEventListener("click", () => (aside ? (times() === 1 ? exit() : count(1)) : S.done ? goHome() : go(1)));
  $("back").addEventListener("click", () => (S.done ? begin() : go(-1)));
  $("keptgo").addEventListener("click", () => {
    exit();
    $("card").focus({ preventScroll: true });
  });

  /* settings: none of these interrupt the prayer unless its words change */
  const SET = $("set"),
    GO = $("goto");
  for (const [d, x] of [
    [SET, "setdone"],
    [GO, "godone"],
  ]) {
    $(x).addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => {
      if (e.target === d) d.close();
    }); /* the dimmed page behind */
  }
  SET.addEventListener("close", () => {
    if (!V.on) {
      V.tok++;
      hush();
    }
    $("vtest").textContent = "Hear a sample";
    $("vmsg").textContent = "";
  });
  $("setopen").addEventListener("click", () => SET.showModal());
  const goUp = () =>
    cal
      ? openCalendar(false)
      : home && learn
        ? openLearn(isList(learn) ? "" : listOf(learn))
        : home
          ? goFront()
          : goHome();
  $("gohome").addEventListener("click", goUp);
  /* the cross in the header: the main page, from anywhere. The place in the Rosary is kept */
  $("gofront").addEventListener("click", () => {
    if (!home) goHome();
    cal = false;
    learn = "";
    goFront();
  });
  function up() {
    !home && aside && from !== "home" ? exit() : goUp();
  }
  $("home").addEventListener("click", (e) => {
    const tb = e.target.closest("[data-trad]");
    if (tb) {
      if (+tb.dataset.trad !== S.rite) swap();
      front = false;
      render();
      $("home").scrollTop = 0;
      scrollTo(0, 0);
      $("hometitle").focus({ preventScroll: true });
      return;
    }
    if (e.target.closest("[data-cal]")) {
      openCalendar(true);
      return;
    }
    const part = e.target.closest("[data-part]");
    if (part) {
      openPart(part.dataset.part, +part.dataset.d);
      $("card").focus({ preventScroll: true });
      return;
    }
    const l = e.target.closest("[data-learn]");
    if (l) {
      openLearn(l.dataset.learn);
      return;
    }
    const turn = e.target.closest("[data-go]"),
      d = e.target.closest("[data-day]");
    if (turn) {
      turnMonth(+turn.dataset.go);
      return;
    }
    if (d) {
      const far = d.hasAttribute("data-show");
      toDay(+d.dataset.day, far ? "#calday" : "");
      /* one column: the day's details are below the month, so bring them up after a tap */
      if (far || (e.detail && matchMedia("(max-width: 759px)").matches)) showDay();
      return;
    }
    const open = e.target.closest("[data-open]"),
      k = open?.dataset.open;
    if (!k) return;
    byBar = open.matches(".nowbar");
    k === "rosary" ? openRosary() : k === "prev" ? resume() : openOther(k);
    $("card").focus({ preventScroll: true });
    if (open.hasAttribute("data-hear") && !$("voice").hidden) setVoice(true);
  });
  $("home").addEventListener("change", (e) => {
    if (e.target.id === "partset") {
      partSet = e.target.value;
      renderHome();
      $("partset").focus();
      return;
    }
    if (e.target.id !== "calyear") return;
    toDay(YEAR.easter(+e.target.value), "#calyear");
    $("say").textContent = $("calday").textContent + ", " + $("calyear").value;
    showDay();
  });
  /* the month is one tab stop: arrow keys move by day and week, Page Up and Page Down by month */
  $("home").addEventListener("keydown", (e) => {
    const at = e.target.closest("table [data-day]");
    if (!at || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = +at.dataset.day,
      { y, m, d, w } = YEAR.parts(n),
      by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -w, End: 6 - w }[e.key],
      page = { PageUp: -1, PageDown: 1 }[e.key];
    if (by == null && !page) return;
    e.preventDefault();
    toDay(page ? Math.min(YEAR.num(y, m + page, d), YEAR.num(y, m + page + 1, 1) - 1) : n + by);
  });
  const resize = (d) => {
    S.fs = Math.max(15, Math.min(39, S.fs + d));
    size();
    save();
  };
  $("smaller").addEventListener("click", () => resize(-2));
  $("bigger").addEventListener("click", () => resize(2));
  /* Large print: large words and buttons, and less around them. The size used before comes back when it is turned off */
  $("large").addEventListener("change", (e) => {
    S.large = e.target.checked;
    if (S.large) S.small = S.fs;
    S.fs = S.large ? Math.max(LARGE, S.fs) : +S.small || 19;
    size();
    save();
    beadMode();
  });
  $("auto").addEventListener("change", (e) => {
    S.auto = e.target.checked;
    save();
  });
  $("rate").addEventListener("change", (e) => {
    S.rate = +e.target.value;
    save();
    AU.playbackRate = speed();
  });
  /* Night mode: a dim screen, the slow voice, and a voice that stops by itself once its time is up */
  const speed = () => (S.night ? 0.75 : +S.rate || 0.9) / 0.9; /* 0.9 is "Normal" */
  let stopAt = 0;
  const sleepAt = () => (stopAt = Date.now() + (+S.sleep || 20) * 6e4);
  function nightUI() {
    $("night").checked = !!S.night;
    $("sleep").value = String(S.sleep || 20);
    document.body.classList.toggle("night", !!S.night);
    document.querySelectorAll("[data-night]").forEach((el) => (el.hidden = !S.night));
    document.querySelectorAll("[data-day]").forEach((el) => (el.hidden = !!S.night));
  }
  $("night").addEventListener("change", (e) => {
    S.night = e.target.checked;
    AU.playbackRate = speed();
    if (V.on) sleepAt();
    save();
    nightUI();
  });
  $("sleep").addEventListener("change", (e) => {
    S.sleep = +e.target.value;
    if (V.on) sleepAt();
    save();
  });
  /* Silent mode: the settings for sound are hidden, and a voice already praying goes on without sound */
  const stopLabel = () => (S.quiet ? "Stop" : "Stop voice");
  function quietUI() {
    $("quiet").checked = !!S.quiet;
    document.body.classList.toggle("quiet", !!S.quiet); /* no speaker on the button */
    document.querySelectorAll("[data-loud]").forEach((el) => (el.hidden = !!S.quiet));
  }
  $("quiet").addEventListener("change", (e) => {
    S.quiet = e.target.checked;
    AU.muted = S.quiet;
    save();
    quietUI();
    render();
    if (V.on) $("vlab").textContent = stopLabel();
  });
  $("lead").addEventListener("change", (e) => {
    S.lead = +e.target.value;
    save();
  });
  for (const m of ["mys", "mys2"])
    $(m).addEventListener("change", (e) => {
      const at = S.i;
      S.set = e.target.value;
      build();
      if (aside) {
        if (S.done) {
          S.done = false;
          S.i = 0;
        }
        showRounds();
        return;
      } /* the separate prayer goes on */
      offer();
      if (S.done) {
        S.done = false;
        S.i = 0;
      } else S.i = at;
      render();
      if (m === "mys2" && byMouse) $("card").focus({ preventScroll: true });
    });
  $("mys2").addEventListener("pointerdown", () => {
    byMouse = true;
  });
  $("mys2").addEventListener("keydown", () => {
    byMouse = false;
  });
  $("rep").addEventListener("change", (e) => {
    S.rep = { ...S.rep, [aside]: +e.target.value };
    if (full || (times() && rounds >= times())) {
      rounds = 0;
      full = false;
    }
    if (!V.on) $("vlab").textContent = idleLabel();
    showRounds();
  });
  $("knots").addEventListener("change", (e) => {
    S.knots = +e.target.value;
    const ic = $("medimg").dataset.k;
    drawRope();
    svg.dataset.drawn = "knots" + S.knots;
    hang(ic);
    paint();
    save();
  });
  $("fat").addEventListener("change", (e) => {
    const before = JSON.stringify(steps[S.i].paras);
    S[S.rite ? "fatw" : "fat"] = e.target.checked;
    build();
    if (JSON.stringify(steps[S.i].paras) !== before && !S.done && !aside) render();
    else save();
  });
  /* a daily reminder: an event for the person's own calendar, which does the reminding. Its hour has no time zone, so it follows them */
  function reminder() {
    const [h, m] = ($("remtime").value || "12:00").split(":").map(Number),
      d = new Date(),
      two = (x) => String(x).padStart(2, "0"),
      stamp = (min) => {
        const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m + min);
        return `${t.getFullYear()}${two(t.getMonth() + 1)}${two(t.getDate())}T${two(t.getHours())}${two(t.getMinutes())}00`;
      };
    return { from: stamp(0), to: stamp(5), title: $("remwhat").value, url: location.origin + location.pathname };
  }
  $("remics").addEventListener("click", () => {
    const { from, to, title, url } = reminder(),
      now = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
    const text = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Two Lungs//Daily reminder//EN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@two-lungs`,
      `DTSTAMP:${now}`,
      `DTSTART:${from}`,
      `DTEND:${to}`,
      "RRULE:FREQ=DAILY",
      `SUMMARY:${title}`,
      `DESCRIPTION:${url}`,
      `URL:${url}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${title}`,
      "TRIGGER:PT0M",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
    a.download = "prayer-reminder.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
    $("remmsg").textContent = "Saved. Open the file “prayer-reminder.ics” to add it to your calendar.";
  });
  $("remgoogle").addEventListener("click", () => {
    const { from, to, title, url } = reminder();
    window.open(
      "https://calendar.google.com/calendar/render?" +
        new URLSearchParams({
          action: "TEMPLATE",
          text: title,
          dates: `${from}/${to}`,
          details: url,
          recur: "RRULE:FREQ=DAILY",
        }),
      "_blank",
      "noopener",
    );
    $("remmsg").textContent = "Press Save in Google Calendar to keep it.";
  });
  $("restart").addEventListener("click", () => {
    SET.close();
    jumpTo(0);
  });

  /* go to a part of the Rosary: the list, and the beads */
  const starts = () =>
    [
      ["cross", "Opening prayers"],
      ["p1", S.rite ? "Our Father, on the first big bead" : "The Creed, on the first big bead"],
      ["s1", "Three small beads"],
      ["p2"],
      ["big1"],
      ["big2"],
      ["big3"],
      ["big4"],
      ["medal", "Closing prayers"],
    ]
      .map(([b, t]) => ({ t, i: steps.findIndex((s) => s.bead === b) }))
      .filter((x) => x.i >= 0)
      .map(({ t, i }) => ({ i, t: t || steps[i].where.split(",")[0] + ": " + steps[i].title }));
  $("goopen").addEventListener("click", openList);
  function openList() {
    const l = starts(),
      at = S.done || aside ? -1 : l.findLastIndex((x) => x.i <= S.i);
    $("golist").innerHTML =
      (S.prev
        ? `<li class="prev"><button type="button" data-i="prev"><span>Continue your earlier Rosary (${cap(S.prev.set)}), ${place(S.prev.i, S.prev.set)}</span></button></li>`
        : "") +
      l
        .map(
          (x, j) =>
            `<li><button type="button" data-i="${x.i}"${j === at ? ' aria-current="true"' : ""}><span>${x.t}</span><small>${j === at ? "you are here" : ""}</small></button></li>`,
        )
        .join("") +
      [
        ...TRADITIONS[S.rite].groups.map((g) => [g.title, g.prayers]),
        [TRADITIONS[S.rite].more.title, TRADITIONS[S.rite].more.prayers],
        [TRADITIONS[S.rite].hard.title, TRADITIONS[S.rite].hard.prayers],
      ]
        .map(([h, ks]) =>
          ks
            .map(
              (k, j) =>
                `${j ? "" : `<li class="sub">${h}</li>`}<li><button type="button" data-i="${k}"${aside === k ? ' aria-current="true"' : ""}><span>${OTHER[k].title}</span><small>${aside === k ? "you are here" : ""}</small></button></li>`,
            )
            .join(""),
        )
        .join("");
    GO.showModal();
    $("golist").querySelector("[aria-current]")?.focus();
  }
  $("golist").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      GO.close();
      b.dataset.i === "prev" ? resume() : OTHER[b.dataset.i] ? openOther(b.dataset.i) : jumpTo(+b.dataset.i);
    }
  });
  /* beads too close together to hit one: the whole rosary is then a single button that opens the list */
  const tiny = () => {
    const m = svg.getScreenCTM();
    return !m || m.a * 14 < (matchMedia("(pointer:coarse)").matches ? 24 : 12);
  };
  function beadMode() {
    const one = !!aside || tiny(),
      at = aside ? "" : place(S.i, S.set);
    plain() ? svg.setAttribute("aria-hidden", "true") : svg.removeAttribute("aria-hidden"); /* its caption says it */
    svg.setAttribute("role", aside ? "img" : one ? "button" : "group");
    one && !aside ? svg.setAttribute("tabindex", "0") : svg.removeAttribute("tabindex");
    svg.setAttribute(
      "aria-label",
      aside
        ? `Prayer rope${onKnots() ? ` of ${S.knots} knots` : ""}. ${rounds ? counted() : "Nothing counted yet"}`
        : one
          ? `Rosary${at && !S.done ? ", at " + at : ""}. Go to another part`
          : "Rosary beads. Arrow keys move between beads, Enter goes to one.",
    );
    svg.querySelectorAll("[data-b]").forEach((el) => {
      one ? el.setAttribute("aria-hidden", "true") : el.removeAttribute("aria-hidden");
      one
        ? el.removeAttribute("tabindex") /* a picture or a single button holds nothing to focus */
        : el.setAttribute("tabindex", el.dataset.b === stopBead ? "0" : "-1");
    });
  }
  addEventListener("resize", beadMode);
  const toBead = (id) => {
    const i = steps.findIndex((s) => s.bead === id);
    if (i < 0) return; /* not in the part being prayed */
    jumpTo(i);
    $("card").focus({ preventScroll: true });
  }; /* so the arrow keys move between prayers again */
  svg.addEventListener("mousedown", (e) => e.preventDefault());
  function nearest(e) {
    /* the bead closest to the pointer */
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let best = null,
      d = 20;
    const used = onRope();
    for (const b of beads) {
      if (!used.includes(b.id)) continue;
      const q = Math.hypot(p.x - b.x, b.cross ? Math.max(0, Math.abs(p.y - b.y) - 18) : p.y - b.y);
      if (q < d) {
        d = q;
        best = b;
      }
    }
    return best?.id;
  }
  /* show which bead a click would choose */
  const hover = (id) => {
    svg.querySelector(".hov")?.classList.remove("hov");
    if (id) svg.querySelector(`[data-b="${id}"]`).classList.add("hov");
    svg.style.cursor = id ? "pointer" : "";
  };
  svg.addEventListener("pointermove", (e) => hover(e.pointerType === "mouse" && !aside && !tiny() ? nearest(e) : ""));
  svg.addEventListener("pointerleave", () => hover(""));
  svg.addEventListener("click", (e) => {
    if (aside) return;
    if (tiny()) {
      openList();
      return;
    }
    const id =
      (e.detail === 0 && e.target.closest("[data-b]")?.dataset.b) ||
      nearest(e); /* detail 0: pressed by assistive technology */
    if (id) toBead(id);
  });
  svg.addEventListener("keydown", (e) => {
    if (e.target === svg && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      e.stopPropagation();
      openList();
      return;
    }
    const el = e.target.closest("[data-b]");
    if (!el) return;
    const used = onRope(),
      at = used.indexOf(el.dataset.b),
      d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const to = e.key === "Home" ? 0 : e.key === "End" ? used.length - 1 : d ? at + d : null;
    if (to != null) {
      e.preventDefault();
      svg.querySelector(`[data-b="${used[to]}"]`)?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toBead(el.dataset.b);
    }
  });
  addEventListener("keydown", (e) => {
    if (home || SET.open || GO.open || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("[data-b]")) return;
    if (e.key === " " && e.target.closest?.("button, summary")) return;
    /* on the closed mysteries menu, Left and Right still move between prayers; Up and Down choose */
    const menu = e.target.closest?.("select");
    if (menu?.id === "rep" || menu?.id === "knots") return;
    if (menu) {
      let open = false;
      try {
        open = menu.matches(":open");
      } catch {}
      if (open || !/^Arrow(Left|Right)$/.test(e.key)) return;
    }
    const dir = { ArrowRight: 1, ArrowLeft: -1, PageDown: 1, PageUp: -1, " ": e.shiftKey ? -1 : 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    /* Page Down and Space read on to the end of a long prayer before moving to the next one */
    if (!e.key.startsWith("Arrow")) {
      const c = pageScrolls() ? document.scrollingElement : $("card");
      if (dir > 0 ? c.scrollTop + c.clientHeight < c.scrollHeight - 4 : c.scrollTop > 4) {
        scrolled = Date.now();
        c.scrollBy({ top: dir * c.clientHeight * (pageScrolls() ? 0.6 : 0.85) });
        return;
      }
    }
    if (e.repeat && (aside || !e.key.startsWith("Arrow"))) return; /* a held key stops at the end of the prayer */
    if (aside && e.key.startsWith("Page")) return;
    step(dir);
  });

  /* open where you were today; on a new day, or after finishing, begin that day's Rosary */
  function start(d) {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem("byzRosary") || "null");
    } catch {}
    const live = d && typeof d.i === "number",
      given = live ? d : saved;
    let src = given;
    if (src) S = { ...S, ...src };
    S.rite = S.rite === 1 ? 1 : 0;
    S.fs = Math.max(15, Math.min(39, +S.fs || 19));
    if (!KNOTS[S.knots]) S.knots = 100;
    if (!MYS[S.other?.set]) S.other = null; /* a damaged save */
    const same = src?.day === today();
    const part = S.part;
    if (part && !(PARTS[part.k] && part.d >= 0 && part.d <= 5 - PARTS[part.k].n && MYS[part.keep?.set])) S.part = null;
    else if (part && (!same || S.done || S.home)) {
      /* a part that was finished, or left open on an earlier day, gives way to the whole Rosary's own place */
      S.part = null;
      Object.assign(S, part.keep);
      src = { ...src, ...part.keep, home: true };
    }
    let open = (src && (src.aside === true ? "communion" : OTHER[src.aside] ? src.aside : "")) || "";
    home = src ? src.home === true : true;
    from = src?.from === "home" ? "home" : "";
    if (open && tradOf(open) !== S.rite) {
      open = "";
      home = true;
    }
    if (!live && src && (src.done || !same)) home = true;
    aside = live || same ? open : "";
    front = home && !(same && src.front === false);
    cal = home && !front && src?.cal === true;
    const topic = (k) => (PAGES.some((a) => a.id === k) ? k : "");
    learn = home && !front && !cal ? (isList(src?.learn) ? src.learn : topic(src?.learn)) : "";
    via = same && !home ? (src.via === "cal" ? "cal" : topic(src.via)) : "";
    day = same && Number.isInteger(src.calday) ? src.calday : 0;
    const tidy = () => {
      if (!MYS[S.set]) S.set = DAY[new Date().getDay()];
      build();
      S.i = Math.max(0, Math.min(+S.i || 0, steps.length - 1));
      if (!live && src && (S.done || !same)) {
        const old = !S.done && S.i > 0 && S.i < steps.length - 1 ? { i: S.i, set: S.set } : null;
        if (old && (!S.prev || old.i > 6)) S.prev = old; /* the newest one, unless it had hardly begun */
        if (S.done && same) S.last ??= { day: src.day, set: S.set };
        S.i = 0;
        S.done = false;
        S.set = DAY[new Date().getDay()];
        build();
      }
      if (!S.prev || !MYS[S.prev.set] || !steps[S.prev.i]) S.prev = null;
    };
    if (aside) {
      rounds = Math.max(0, +src.n || 0);
      full = times() > 0 && rounds >= times();
    }
    tidy();
    if (S.other) {
      swap();
      tidy();
      swap();
    }
    S.vname = S.vname === "man" && MAN ? "man" : "";
    $("vsel").value = S.vname; /* only the two recorded voices */
    size();
    drawRope();
    render();
    if (home) $("home").focus({ preventScroll: true }); /* so the scrolling keys work at once */
  }
  start({});
}

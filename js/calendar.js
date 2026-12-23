/* The church year, worked out for any year. Days are whole numbers (days since January 1, 1970).
   West: the General Roman Calendar as kept in the United States. East: the Byzantine Catholic calendar, with Pascha on the Western date. */
(() => {
  const num = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
  const parts = (n) => {
    const d = new Date(n * 864e5);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() };
  };
  const onOrAfter = (n, w) => n + ((w - parts(n).w + 7) % 7);
  const easter = (y) => {
    const a = y % 19,
      b = Math.floor(y / 100),
      c = y % 100,
      h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30,
      l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7,
      m = Math.floor((a + 11 * h + 22 * l) / 451),
      t = h + l - 7 * m + 114;
    return num(y, Math.floor(t / 31), (t % 31) + 1);
  };
  const ONES =
      "First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth".split(
        " ",
      ),
    TENS = { 2: ["Twentieth", "Twenty"], 3: ["Thirtieth", "Thirty"] };
  const nth = (n) =>
    n < 20
      ? ONES[n - 1]
      : n % 10
        ? `${TENS[Math.floor(n / 10)][1]}-${ONES[(n % 10) - 1].toLowerCase()}`
        : TENS[n / 10][0];

  /* on: day -> its celebrations, the greatest first. rank 2 = great feast, 1 = other feast or named day, 0 = an ordinary Sunday */
  const book = () => {
    const on = new Map();
    const add = (n, t, rank = 1, more = {}) => {
      const l = on.get(n) || [];
      l.push({ t, rank, ...more });
      l.sort((a, b) => b.rank - a.rank);
      on.set(n, l);
    };
    return { on, add };
  };

  function east(y) {
    const P = easter(y),
      { on, add } = book(),
      f = (m, d, ...r) => add(num(y, m, d), ...r),
      p = (k, ...r) => add(P + k, ...r);
    const mary = { pray: "rejoice" },
      basil = { pray: "rejoices" };
    f(1, 1, "Circumcision of the Lord; St. Basil the Great", 1, basil);
    f(1, 5, "Vigil of Theophany", 1, basil);
    f(1, 6, "Theophany of Our Lord", 2, { pic: "baptism" });
    f(1, 7, "Synaxis of St. John the Baptist");
    const all1 = P - 57;
    f(1, all1 === num(y, 1, 30) ? 29 : 30, "The Three Holy Hierarchs: Basil, Gregory and John Chrysostom");
    f(2, 2, "Meeting of Our Lord with Simeon and Anna", 2, { pic: "presentation" });
    f(3, 25, "Annunciation of the Theotokos", 2, { pic: "annunciation", ...mary });
    const george = num(y, 4, 23);
    if (george < P - 8 || george > P) add(george, "St. George the Great Martyr");
    f(6, 24, "Birth of St. John the Baptist");
    f(6, 29, "The Holy Apostles Peter and Paul");
    f(7, 20, "Holy Prophet Elijah");
    f(7, 25, "Dormition of St. Anna, mother of the Theotokos");
    f(8, 1, "Procession of the Holy Cross");
    f(8, 6, "Transfiguration of the Lord", 2, { pic: "transfiguration" });
    f(8, 15, "Dormition of the Theotokos", 2, { pic: "dormition", ...mary });
    f(8, 29, "Beheading of St. John the Baptist");
    f(9, 1, "Beginning of the Church Year");
    f(9, 8, "Nativity of the Theotokos", 2, { pic: "marybirth", ...mary });
    f(9, 14, "Exaltation of the Holy Cross", 2, { pic: "holycross", pray: "trisagion" });
    f(9, 26, "Dormition of St. John the Theologian");
    f(10, 1, "Protection of the Theotokos", 1, mary);
    f(10, 26, "St. Demetrius the Great Martyr");
    f(10, 31, "Blessed Theodore Romzha, Bishop of Mukachevo and Martyr");
    f(11, 8, "St. Michael and all the Angelic Powers");
    f(11, 21, "Entrance of the Theotokos into the Temple", 2, { pic: "entrance", ...mary });
    f(12, 6, "St. Nicholas, Archbishop of Myra");
    f(12, 8, "Maternity of St. Anna", 1, mary);
    f(12, 24, "Vigil of the Nativity", 1, basil);
    f(12, 25, "Nativity of Our Lord Jesus Christ", 2, { pic: "nativity" });
    if (parts(num(y, 12, 26)).w) f(12, 26, "Synaxis of the Theotokos", 1, mary);
    f(12, 27, "St. Stephen the First Martyr");

    p(-70, "Sunday of the Publican and the Pharisee", 1, { pray: "sinner" });
    p(-63, "Sunday of the Prodigal Son");
    p(-57, "First All Souls’ Saturday");
    p(-56, "Meatfare Sunday");
    p(-50, "Cheesefare Saturday");
    p(-49, "Cheesefare Sunday");
    p(-48, "Clean Monday: the Great Fast begins");
    p(-43, "St. Theodore’s Saturday");
    p(-42, "First Sunday of the Great Fast: Sunday of Orthodoxy", 1, basil);
    p(-36, "Second All Souls’ Saturday");
    p(-35, "Second Sunday of the Great Fast: St. Gregory Palamas", 1, basil);
    p(-29, "Third All Souls’ Saturday");
    p(-28, "Third Sunday of the Great Fast: Veneration of the Holy Cross", 1, basil);
    p(-22, "Fourth All Souls’ Saturday");
    p(-21, "Fourth Sunday of the Great Fast: St. John Climacus", 1, basil);
    p(-17, "The Great Canon of St. Andrew of Crete", 1, { pray: "sinnerfull" });
    p(-15, "Akathistos Saturday", 1, mary);
    p(-14, "Fifth Sunday of the Great Fast: St. Mary of Egypt", 1, basil);
    p(-8, "Lazarus Saturday");
    p(-7, "Palm Sunday: the Entrance of Our Lord into Jerusalem", 2, { pic: "palms" });
    p(-6, "Great and Holy Monday");
    p(-5, "Great and Holy Tuesday");
    p(-4, "Great and Holy Wednesday");
    p(-3, "Great and Holy Thursday: the Mystical Supper", 2, { pic: "supper", ...basil });
    p(-2, "Great and Holy Friday", 2, { pic: "crucifixion", pray: "trisagion" });
    p(-1, "Great and Holy Saturday", 2, { pic: "lamentation", ...basil });
    p(0, "Pascha: the Resurrection of Our Lord", 3, { pic: "resurrection", pray: "onlybegotten" });
    p(7, "Thomas Sunday");
    p(14, "Sunday of the Myrrh-bearing Women");
    p(21, "Sunday of the Paralytic");
    p(24, "Mid-Pentecost", 1, { pic: "finding" });
    p(28, "Sunday of the Samaritan Woman");
    p(35, "Sunday of the Man Born Blind");
    p(38, "Leave-taking of Pascha");
    p(39, "Ascension of Our Lord", 2, { pic: "ascension" });
    p(42, "Sunday of the Fathers of the First Council of Nicaea", 1, { pray: "creed" });
    p(48, "Fifth All Souls’ Saturday");
    p(49, "Pentecost: the Descent of the Holy Spirit", 2, { pic: "pentecost" });
    p(55, "Leave-taking of Pentecost");
    p(56, "Sunday of All Saints");

    /* Sundays named by the calendar date; the rest are counted from Pentecost */
    const named = [
      [num(y, 1, 2), num(y, 1, 5), "Sunday before Theophany"],
      [num(y, 1, 7), num(y, 1, 13), "Sunday after Theophany"],
      [P - 77, P - 77, "Sunday of Zacchaeus"],
      [num(y, 7, 13), num(y, 7, 19), "Sunday of the Fathers of the First Six Councils"],
      [num(y, 9, 7), num(y, 9, 13), "Sunday before the Exaltation of the Holy Cross"],
      [num(y, 9, 15), num(y, 9, 21), "Sunday after the Exaltation of the Holy Cross"],
      [num(y, 10, 11), num(y, 10, 17), "Sunday of the Fathers of the Seventh Council"],
      [num(y, 12, 11), num(y, 12, 17), "Sunday of the Forefathers"],
      [num(y, 12, 18), num(y, 12, 24), "Sunday before the Nativity: the Ancestors of Christ"],
      [num(y, 12, 26), num(y, 12, 31), "Sunday after the Nativity: Saints Joseph, James and David"],
    ];
    for (let s = onOrAfter(num(y, 1, 1), 0); s <= num(y, 12, 31); s += 7) {
      if (s >= P - 70 && s <= P + 56) continue;
      const n = named.find(([a, b]) => s >= a && s <= b),
        from = (s < P ? easter(y - 1) : P) + 49;
      n ? add(s, n[2]) : add(s, `${nth((s - from) / 7)} Sunday after Pentecost`, 0);
    }

    const season = (n) => {
      const k = n - P,
        { m, d } = parts(n);
      if (k >= -70 && k < -48) return "Getting ready for the Great Fast";
      if (k >= -48 && k <= -9) return "The Great Fast";
      if (k === -8 || k === -7) return "Lazarus Saturday and Palm Sunday";
      if (k >= -6 && k <= -1) return "Great and Holy Week";
      if (k >= 0 && k <= 6) return "Bright Week";
      if (k >= 7 && k <= 38) return "The Paschal season";
      if (k >= 39 && k <= 48) return "From Ascension to Pentecost";
      if (k >= 49 && k <= 55) return "The week of Pentecost";
      if (k >= 57 && n < num(y, 6, 29)) return "The Apostles’ Fast";
      if (m === 8 && d <= 14) return "The Dormition Fast";
      if ((m === 11 && d >= 15) || (m === 12 && d <= 24)) return "St. Philip’s Fast";
      if (m === 12 && d >= 25) return "The Nativity of Our Lord";
      return "The season after Pentecost";
    };
    const fast = (n) => {
      const k = n - P,
        { w } = parts(n);
      if (k === -48 || k === -2) return { must: true, t: "Strict fast: no meat, eggs or dairy." };
      if (k > -48 && k < 0 && (w === 3 || w === 5)) return { must: true, t: "No meat today." };
      if (w === 5 && !(k > 0 && k < 7) && !(on.get(n)?.[0].rank >= 2))
        return { t: "Friday: no meat, or another penance in its place." };
      return null;
    };
    /* the eight tones turn week by week from Thomas Sunday */
    const detail = (n) => {
      if (parts(n).w || n === P || n === P - 7 || n === P + 49) return "";
      const k = (n - (n > P ? P : easter(y - 1))) / 7;
      return `Tone ${((k - 1) % 8) + 1}`;
    };
    const pray = (n) => on.get(n)?.find((e) => e.pray)?.pray || (n >= P - 48 && n < P ? "sinnerfull" : "jesus");
    return { on, season, fast, detail, pray };
  }

  function west(y) {
    const E = easter(y),
      { on, add } = book(),
      f = (m, d, ...r) => add(num(y, m, d), ...r),
      p = (k, ...r) => add(E + k, ...r);
    const advent = num(y, 12, 25) - 21 - (parts(num(y, 12, 25)).w || 7),
      king = advent - 7,
      epiphany = onOrAfter(num(y, 1, 2), 0),
      late = parts(epiphany).d > 6,
      baptism = late ? epiphany + 1 : epiphany + 7,
      ash = E - 46;
    const W = "white",
      R = "red",
      V = "violet",
      mary = { pray: "hailmary", c: W };
    /* All Saints, the Assumption and January 1 do not bind on a Saturday or Monday */
    const bound = (m, d) => (/[16]/.test(parts(num(y, m, d)).w) ? {} : { holy: true });

    f(1, 1, "Mary, the Holy Mother of God", 2, { pic: "w_madonna", ...mary, ...bound(1, 1) });
    add(epiphany, "The Epiphany of the Lord", 2, { c: W, pic: "w_epiphany", pray: "gloria" });
    add(baptism, "The Baptism of the Lord", 1, { c: W, pic: "w_baptism", pray: "wcreed" });
    f(2, 2, "The Presentation of the Lord", 1, { c: W, pic: "w_presentation" });
    const chair = num(y, 2, 22);
    if (parts(chair).w && chair !== ash) add(chair, "The Chair of St. Peter", 1, { c: W });
    let joseph = num(y, 3, 19),
      ann = num(y, 3, 25);
    if (joseph >= E - 7 && joseph <= E) joseph = E - 8;
    else if (!parts(joseph).w) joseph++;
    if (ann >= E - 7 && ann <= E + 7) ann = E + 8;
    else if (!parts(ann).w) ann++;
    add(joseph, "St. Joseph, Spouse of the Blessed Virgin Mary", 2, { c: W, pic: "w_joseph" });
    add(ann, "The Annunciation of the Lord", 2, { pic: "w_annunciation", ...mary });
    const visit = num(y, 5, 31);
    if (parts(visit).w && visit !== E + 50) add(visit, "The Visitation of Mary", 1, { pic: "w_visitation", ...mary });
    const john = num(y, 6, 24);
    add(john === E + 68 ? john - 1 : john, "The Nativity of St. John the Baptist", 2, { c: W, pic: "w_john" });
    f(6, 29, "Saints Peter and Paul, Apostles", 2, { c: R, pic: "w_peterpaul" });
    f(8, 6, "The Transfiguration of the Lord", 1, { c: W, pic: "w_transfiguration" });
    f(8, 15, "The Assumption of the Blessed Virgin Mary", 2, { pic: "w_assumption", ...mary, ...bound(8, 15) });
    if (parts(num(y, 9, 8)).w) f(9, 8, "The Nativity of the Blessed Virgin Mary", 1, mary);
    f(9, 14, "The Exaltation of the Holy Cross", 1, { c: R, pray: "anima" });
    f(11, 1, "All Saints", 2, { c: W, pic: "w_allsaints", ...bound(11, 1) });
    f(11, 2, "All Souls’ Day", 1, { c: V });
    f(11, 9, "The Dedication of the Lateran Basilica", 1, { c: W });
    const imm = num(y, 12, 8);
    add(parts(imm).w ? imm : imm + 1, "The Immaculate Conception", 2, { pic: "w_immaculate", ...mary, holy: true });
    if (parts(num(y, 12, 12)).w) f(12, 12, "Our Lady of Guadalupe", 1, mary);
    f(12, 25, "The Nativity of the Lord: Christmas", 2, { c: W, pic: "w_nativity", pray: "gloria", holy: true });
    const xmas = num(y, 12, 25);
    add(parts(xmas).w ? onOrAfter(xmas + 1, 0) : xmas + 5, "The Holy Family of Jesus, Mary and Joseph", 1, { c: W });

    add(ash, "Ash Wednesday", 1, { c: V, pray: "contrition" });
    for (let i = 1; i <= 5; i++)
      p(-49 + 7 * i, `${nth(i)} Sunday of Lent`, 1, { c: i === 4 ? "rose or violet" : V, pray: "apostles" });
    p(-7, "Palm Sunday of the Lord’s Passion", 2, { c: R, pic: "w_entry" });
    p(-3, "Holy Thursday: the Mass of the Lord’s Supper", 2, { c: W, pic: "w_supper", pray: "anima" });
    p(-2, "Good Friday: the Passion of the Lord", 2, { c: R, pic: "w_crucifixion", pray: "contrition" });
    p(-1, "Holy Saturday: the Easter Vigil at night", 2, { c: W, pic: "w_lamentation", pray: "apostles" });
    p(0, "Easter Sunday: the Resurrection of the Lord", 3, { c: W, pic: "w_resurrection", pray: "apostles" });
    p(7, "Second Sunday of Easter: Divine Mercy Sunday", 1, { c: W });
    for (let i = 3; i <= 6; i++) p(7 * i - 7, `${nth(i)} Sunday of Easter`, 1, { c: W });
    p(39, "The Ascension of the Lord, in some dioceses", 1, { c: W, pic: "w_ascension" });
    p(42, "The Ascension of the Lord", 2, { c: W, pic: "w_ascension" });
    p(49, "Pentecost Sunday", 2, { c: R, pic: "w_pentecost" });
    p(50, "Mary, Mother of the Church", 1, mary);
    p(56, "The Most Holy Trinity", 2, { c: W, pic: "w_trinity", pray: "wglory" });
    p(63, "The Most Holy Body and Blood of Christ", 2, { c: W, pic: "w_lamb", pray: "anima" });
    p(68, "The Most Sacred Heart of Jesus", 2, { c: W, pic: "w_sacredheart", pray: "anima" });
    if (E + 69 !== num(y, 6, 29)) p(69, "The Immaculate Heart of Mary", 1, mary);
    add(king, "Our Lord Jesus Christ, King of the Universe", 2, { c: W, pic: "w_king" });
    for (let i = 0; i < 4; i++)
      add(advent + 7 * i, `${nth(i + 1)} Sunday of Advent`, 1, { c: i === 2 ? "rose or violet" : V });

    const week = (n) => {
      const s = n - parts(n).w;
      return n < ash ? (s - (late ? epiphany : baptism)) / 7 + 1 : 34 - (king - s) / 7;
    };
    const ordinary = (n) => (n > baptism && n < ash) || (n > E + 49 && n < advent);
    for (let s = onOrAfter(num(y, 1, 1), 0); s <= num(y, 12, 31); s += 7)
      if (ordinary(s) && !on.get(s)?.some((e) => e.c))
        add(s, `${nth(week(s))} Sunday in Ordinary Time`, 0, { c: "green" });

    const season = (n) => {
      if (n <= baptism || n >= num(y, 12, 25)) return "The Christmas season";
      if (n >= advent) return `Advent, ${nth(Math.floor((n - advent) / 7) + 1).toLowerCase()} week`;
      if (n >= ash && n < E - 42) return "Lent begins";
      if (n >= ash && n < E - 7) return `Lent, ${nth(Math.floor((n - E + 42) / 7) + 1).toLowerCase()} week`;
      if (n >= E - 7 && n < E) return "Holy Week";
      if (n >= E && n < E + 7) return "The Easter Octave";
      if (n >= E && n < E + 49) return `The Easter season, ${nth(Math.floor((n - E) / 7) + 1).toLowerCase()} week`;
      if (n === E + 49) return "The Easter season ends today";
      return `Ordinary Time, ${nth(week(n)).toLowerCase()} week`;
    };
    const fast = (n) => {
      if (n === ash || n === E - 2) return { must: true, t: "A day of fasting, and no meat." };
      if (parts(n).w !== 5 || on.get(n)?.[0].rank >= 2 || (n >= E && n < E + 7)) return null;
      return n > ash && n < E ? { must: true, t: "No meat today." } : { t: "Friday: a day of penance." };
    };
    const base = (n) => (n >= advent && n < num(y, 12, 25) ? V : n >= ash && n < E ? V : ordinary(n) ? "green" : W);
    const color = (n) => on.get(n)?.find((e) => e.c)?.c || base(n);
    /* the three-year cycle of Sunday readings turns on the First Sunday of Advent */
    const detail = (n) => (parts(n).w ? "" : `Sunday readings: Year ${"CAB"[(n >= advent ? y + 1 : y) % 3]}`);
    const pray = (n) => on.get(n)?.find((e) => e.pray)?.pray || (n >= ash && n < E ? "contrition" : "hailmary");
    return { on, season, fast, detail, pray, color };
  }

  const kept = {};
  window.CHURCH_YEAR = {
    num,
    parts,
    easter,
    /* rite: 0 East, 1 West, as in app.js */
    of: (rite, y) => (kept[`${rite}${y}`] ??= (rite ? west : east)(y)),
  };
})();

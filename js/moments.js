/* Prayers for hard moments: what each page says on each side, [East, West] as in app.js.
   [[key]] is filled in by the app with that prayer and a button to hear it. "short": the name on the button that leads back from a prayer. "then": the moment that often follows. "links": prayers that are still under copyright, on their own sites. */
(() => {
  const COMP = [
      "Compendium of the Catechism, Appendix A",
      "https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html",
    ],
    BIBLE = ["The Holy Bible, Douay-Rheims version", "https://www.gutenberg.org/ebooks/1581"],
    SICK = [
      "Catechism of the Catholic Church, 1514 to 1516, on the Anointing of the Sick",
      "https://www.vatican.va/archive/ENG0015/__P4L.HTM",
    ],
    EDMONTON = ["Ukrainian Catholic Eparchy of Edmonton, Praying the Rosary (Byzantine)", "https://eeparchy.com"],
    mci = (t, u) => [
      `Metropolitan Cantor Institute, Pittsburgh, on ${t}`,
      `https://mci.archpitt.org/liturgy/${u}.html`,
    ],
    ILLNESS = "https://thomasmorecollege.edu/2020/03/byzantine-prayers-in-times-of-illness/",
    STEPHEN = "https://saintstephenbyzantine.church/wp-content/uploads/2022/04/Byzantine-Catholic-Prayers.pdf";
  const p = (...t) => t.map((x) => `<p>${x}</p>`).join(""),
    h = (t) => `<h3>${t}</h3>`,
    help = (t, more = "") => `<div class="help"><p>${t}</p>${more}</div>`;
  const CALLS =
    '<p class="calls"><a href="tel:988">Call 988</a><a href="sms:988">Text 988</a><a href="tel:911">Call 911</a></p>';
  const LINE =
    "If you are thinking of harming yourself, you do not have to face it alone. In the United States and Canada, call or text 988 at any hour. If anyone is in danger now, call 911. Elsewhere, call your local emergency number.";
  const CRISIS = help(LINE, CALLS),
    PRIEST = help("If the illness is serious, call your parish and ask for a priest.");
  const ANOINTING =
    h("The Anointing of the Sick") +
    p(
      "The Anointing of the Sick is not only for the dying. It can be received when a serious illness begins, before a serious operation, and again if the illness gets worse.",
    );
  const BEDSIDE =
    h("Short lines to say at the bedside") +
    p("Say one slowly, then leave a silence.") +
    "<ul><li>Lord, remember me when thou shalt come into thy kingdom. <small>Luke 23:42</small></li><li>Father, into thy hands I commend my spirit. <small>Luke 23:46</small></li><li>Lord Jesus, receive my spirit. <small>Acts 7:58, or 7:59 in most modern Bibles</small></li></ul>";
  const CALL =
    "Call a priest now, even if you are not sure it is time. If you are in a hospital, ask the staff to call one. You do not need to wait until the last moment.";

  window.MOMENTS = [
    {
      id: "fear",
      title: "Anxiety and Fear",
      short: "Anxiety",
      sub: "When your mind will not rest.",
      ic: ["annunciation", "w_madonna"],
      html: [
        p("Take one line at a time. You can stop after any of them.") +
          CRISIS +
          "[[flee]][[psalm90]]" +
          p("Psalm 90 is one of the psalms of Compline, the Byzantine prayer before sleep."),
        p("Take one line at a time. You can stop after any of them.") + CRISIS + "[[memorare]][[protection]]",
      ],
      links: [
        [
          ["Beneath Your Compassion (on page 2)", STEPHEN],
          ["Prayer of the Hours (on page 1)", STEPHEN],
        ],
        [],
      ],
      src: [[EDMONTON, BIBLE, mci("Compline", "Compline")], [COMP]],
    },
    {
      id: "sick",
      then: "dying",
      title: "Sickness",
      sub: "For yourself, or for someone you love.",
      ic: ["carrying", "w_baptism"],
      html: [
        PRIEST +
          "[[psalm142]]" +
          p("Byzantine Catholics sing Psalm 142 at a Moleben, a service that asks God for help.") +
          ANOINTING,
        PRIEST + "[[psalm22]]" + ANOINTING,
      ],
      links: [
        [
          ["Prayer for the Sick, with a place for a name", ILLNESS],
          ["Prayer for a Sick Child", ILLNESS],
        ],
        [["Prayer for Renewed Strength", "https://www.usccb.org/prayers/prayers-health-and-dignity-sick"]],
      ],
      src: [
        [BIBLE, mci("the Moleben", "Moleben"), SICK],
        [BIBLE, SICK],
      ],
    },
    {
      id: "grief",
      title: "Grief",
      sub: "When someone has died.",
      ic: ["ascension", "w_resurrection"],
      html: [
        help(
          "When someone has just died, call the priest. By Byzantine tradition he comes to pray a short service beside the body.",
        ) +
          "[[psalm129]]" +
          CRISIS +
          p("Byzantine Catholics sing Psalm 129 at Vespers, the evening prayer."),
        "[[eternalrest]]" + p("For one person, say “him” or “her” in place of “them”.") + CRISIS,
      ],
      links: [
        [
          [
            "O God of Spirits and Eternal Memory, the Byzantine prayers for the dead",
            "https://mci.archpitt.org/liturgy/Services_for_the_departed.html",
          ],
        ],
        [],
      ],
      src: [[BIBLE, mci("Vespers", "Vespers"), mci("services for the departed", "Services_for_the_departed")], [COMP]],
    },
    {
      id: "dying",
      then: "grief",
      title: "When Someone Is Dying",
      short: "Back",
      sub: "Prayers to say beside them.",
      ic: ["dormition", "w_presentation"],
      html: [
        help(CALL) +
          BEDSIDE +
          "[[simeon]]" +
          p(
            "These are the words of Simeon when he held the child Jesus and was ready to die in peace. Byzantine Catholics pray them in the evening.",
          ),
        help(CALL) + BEDSIDE + "[[holyfamily]]" + p("You can say these for someone who can no longer speak."),
      ],
      links: [[], [["Go Forth, Christian Soul", "https://www.usccb.org/prayers/prayers-death-and-dying"]]],
      src: [
        [BIBLE, SICK, ["Byzantine Catholic prayers, Cincinnati", "https://www.byzantinecinci.org/prayers"]],
        [
          BIBLE,
          SICK,
          ["General Catholic Devotions, Rev. Bonaventure Hammer, O.F.M.", "https://www.gutenberg.org/ebooks/33676"],
        ],
      ],
    },
    {
      id: "thanks",
      title: "Thanksgiving",
      sub: "When the hard moment has passed.",
      ic: ["cana", "w_visitation"],
      html: [
        "[[psalm117]]" + p("Psalm 117 opens the Moleben of Thanksgiving, the Byzantine service of thanks."),
        "[[magnificat]]" + p("Mary said these words when she visited her cousin Elizabeth."),
      ],
      links: [[["Thanksgiving for Recovery", ILLNESS]], []],
      src: [
        [
          BIBLE,
          [
            "Metropolitan Cantor Institute, Pittsburgh, Moleben of Thanksgiving",
            "https://mci.archpitt.org/Publications.html",
          ],
        ],
        [BIBLE],
      ],
    },
  ];
  for (const a of window.MOMENTS)
    a.of = (rite) => ({ html: a.html[rite], look: [], links: a.links[rite], src: a.src[rite] });
})();

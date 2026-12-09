/* =====================================================================
   SITE CONFIG — the one file to edit.
   Copy, cast, image paths, gallery list and links all live here.
   Nothing in this file is a spoiler; keep it that way (see ASSET_MANIFEST.md).
   ===================================================================== */
window.SITE_CONFIG = {

  /* ---------- Links & credits (fill these in before launch) ---------- */
  // Paste the published OOC.ai story URL here. While empty, the site shows a
  // non-clickable "Coming soon to OOC.ai" status instead of a Play button.
  OOC_STORY_URL: "",
  // Final public address of this site, e.g. "https://you.github.io/popular-girl/".
  // Only used for the footer; canonical/OG tags live in index.html <head>.
  SITE_URL: "",
  // Display credit, e.g. "Story & art by Yourname". Empty = credit line hidden.
  CREATOR_NAME: "",
  // Optional footer links: { label: "Bluesky", url: "https://..." }
  CREATOR_LINKS: [],

  /* ---------- Hero ---------- */
  hero: {
    kicker: "Student Council • School Romcom",
    // Two lines, each made of chunks that never break internally; the title only
    // wraps BETWEEN chunks. A trailing ♀/♂ becomes a decorative, aria-hidden accent
    // (screen readers and search get the plain words). The last chunk is boxed.
    titleLines: [
      ["The Popular Girl♀", "at School"],
      ["Isn’t a Girl♂", "at All"]
    ],
    subhead: "The president needs a cover story. Apparently, you’re it.",
    description:
      "A badly timed encounter leaves you with the student council president’s biggest secret. " +
      "Now the most popular person at school keeps finding reasons to have you around, and the " +
      "treasurer wants to know why. Between club disputes, ridiculous cover stories, and a childhood " +
      "friend who can tell when something’s off, keeping a low profile is looking like a lot of work.",
    ctaLabel: "Play on OOC.ai",
    ctaPending: "Coming soon to OOC.ai",
    poster: {
      src: "assets/img/hero/poster.webp",
      width: 1080, height: 1440,
      alt: "Illustrated story poster: the student council cast in their school uniforms beneath the title lettering."
    }
  },

  /* ---------- Section 2: What You're Walking Into ---------- */
  pitch: {
    heading: "What You’re Walking Into",
    beats: [
      { stamp: "Item 1", title: "An Awful Cover Story",
        text: "The president has decided you two are seen together for official reasons. Nobody asked you. Nobody asked anyone." },
      { stamp: "Item 2", title: "Actual Council Business",
        text: "Room bookings, club feuds, a treasurer who audits sticky notes. The paperwork is real, and it keeps coming." },
      { stamp: "Item 3", title: "Friendship Gets Complicated",
        text: "Cooperate, push back, stay friends, or fall for someone. Your childhood friend has noticed you’re busy lately." }
    ],
    image: {
      src: "assets/img/scenes/rei-kaito-argument.webp",
      width: 1600, height: 900,
      alt: "The council president and the treasurer face off across a desk covered in forms.",
      caption: "Standard council procedure."
    }
  },

  /* ---------- Section 3: Cast ---------- */
  // Leads get full cards. `expressions` is optional: if the files are missing
  // the strip shows a placeholder; set to [] to hide it entirely.
  // nameJa is phonetic katakana (decorative, aria-hidden). Swap in canon kanji if you have them, or "" to hide.
  leads: [
    {
      id: "rei",
      name: "Takamine Rei", nameJa: "タカミネ・レイ",
      role: "Student Council President",
      blurb: "Impeccable manners, immaculate reputation, and a suspicious number of reasons for you to stop by the council room.",
      file: "Status: Untouchable (officially)",
      accent: "#701B30",
      portrait: { src: "assets/img/cast/takamine-rei.webp", width: 1080, height: 1440,
        alt: "Takamine Rei: very long plum-black hair with blunt bangs and a gold barrette, wine-red eyes, a black blazer with brass piping and a wine bow." },
      expressions: [
        { label: "Idle",     src: "assets/img/expressions/rei-idle.webp" },
        { label: "Joy",      src: "assets/img/expressions/rei-joy.webp" },
        { label: "Talking",  src: "assets/img/expressions/rei-talking.webp" },
        { label: "Focused",  src: "assets/img/expressions/rei-focused.webp" }
      ]
    },
    {
      id: "shiori",
      name: "Mizuno Shiori", nameJa: "ミズノ・シオリ",
      role: "Vice President",
      blurb: "Knows which form you need, where it’s filed, and why she thinks it’s her fault you couldn’t find it.",
      file: "Status: Has the form. Sorry.",
      accent: "#4F7776",
      portrait: { src: "assets/img/cast/mizuno-shiori.webp", width: 1080, height: 1440,
        alt: "Mizuno Shiori: chestnut side braid with two clips, round glasses, an oatmeal cardigan, holding tabbed files." },
      expressions: [
        { label: "Idle",     src: "assets/img/expressions/shiori-idle.webp" },
        { label: "Joy",      src: "assets/img/expressions/shiori-joy.webp" },
        { label: "Talking",  src: "assets/img/expressions/shiori-talking.webp" },
        { label: "Focused",  src: "assets/img/expressions/shiori-focused.webp" }
      ]
    },
    {
      id: "makoto",
      name: "Aizawa Makoto", nameJa: "アイザワ・マコト",
      role: "Your Childhood Friend",
      blurb: "Easygoing until feelings come up. Can turn a walk to the school gate into a race without warning.",
      file: "Status: Already halfway to the gate",
      accent: "#A0522D",
      portrait: { src: "assets/img/cast/aizawa-makoto.webp", width: 1080, height: 1440,
        alt: "Aizawa Makoto: short scruffy auburn-brown hair, loose wine tie, open blazer, sneakers and a sports bag." },
      expressions: [
        { label: "Idle",     src: "assets/img/expressions/makoto-idle.webp" },
        { label: "Joy",      src: "assets/img/expressions/makoto-joy.webp" },
        { label: "Talking",  src: "assets/img/expressions/makoto-talking.webp" },
        { label: "Focused",  src: "assets/img/expressions/makoto-focused.webp" }
      ]
    }
  ],

  // "Around the Council": calm viewer-facing *_TALKING art (landscape).
  support: [
    { id: "kaito", name: "Kuroda Kaito", nameJa: "クロダ・カイト", role: "Treasurer", accent: "#2E3A5C",
      blurb: "The first to challenge a suspicious appointment and the last to forgive an unaccounted-for pack of sticky notes.",
      image: { src: "assets/img/cast/kaito-talking.webp", width: 1600, height: 900,
        alt: "Kuroda Kaito: navy-black side-parted hair, slim rectangular glasses, a neat tie, holding a ledger." } },
    { id: "rika", name: "Hoshino Rika", nameJa: "ホシノ・リカ", role: "Secretary", accent: "#C46A4A",
      blurb: "Takes excellent minutes right up until something starts sounding like the plot of a manga.",
      image: { src: "assets/img/cast/rika-talking.webp", width: 1600, height: 900,
        alt: "Hoshino Rika: flippy auburn bob with peach clips, an apricot vest, holding a lilac notebook." } },
    { id: "reiko", name: "Tachibana Reiko", nameJa: "タチバナ・レイコ", role: "Disciplinary Committee", accent: "#9B1B1B",
      blurb: "The rules apply to everyone. That includes the person writing you up.",
      image: { src: "assets/img/cast/reiko-talking.webp", width: 1600, height: 900,
        alt: "Tachibana Reiko: dark high ponytail, severe eyes, a crimson armband and a clipboard." } },
    { id: "haruka", name: "Morita Haruka", nameJa: "モリタ・ハルカ", role: "Homeroom Teacher", accent: "#6E7F67",
      blurb: "Would love to get through one afternoon without the council inventing more paperwork.",
      image: { src: "assets/img/cast/haruka-talking.webp", width: 1600, height: 900,
        alt: "Morita Haruka: brown shoulder-length hair, a sage-grey jacket and reading glasses, carrying a tote." } }
  ],

  /* ---------- Section 4: Scenes (public allowlist only!) ---------- */
  scenes: [
    { title: "Point of Order", caption: "Form 7-B, subsection: absolutely not.",
      src: "assets/img/scenes/rei-kaito-argument.webp", width: 1600, height: 900,
      alt: "The council president and the treasurer argue over a single form." },
    { title: "Off the Record", caption: "The minutes have taken a creative turn.",
      src: "assets/img/scenes/rei-rika-fed-up.webp", width: 1600, height: 900,
      alt: "The council president stares, thoroughly unimpressed, at the secretary’s notebook." },
    { title: "Budget Talks", caption: "She brought the receipts. Literally.",
      src: "assets/img/scenes/shiori-kaito-negotiates.webp", width: 1600, height: 900,
      alt: "Shiori lays out tabbed files while Kaito checks his ledger." },
    { title: "Under Review", caption: "No rule exempts the president. She checked.",
      src: "assets/img/scenes/reiko-rei-eye-on-you.webp", width: 1600, height: 900,
      alt: "Reiko watches the council president closely, clipboard ready." },
    { title: "Volume Exchange", caption: "A fair trade, by somebody’s standards.",
      src: "assets/img/scenes/makoto-rika-manga-swap.webp", width: 1600, height: 900,
      alt: "Makoto and Rika hand manga volumes to each other mid-swap." },
    { title: "Delivery Received", caption: "Signed for it. Regrets it.",
      src: "assets/img/scenes/haruka-rei-admin-headache.webp", width: 1600, height: 900,
      alt: "Haruka holds a tall stack of council paperwork while the president smiles politely." }
  ],

  /* ---------- Eye candy copy ---------- */
  // Noticeboard ticker. Keep every line spoiler-free.
  rumors: [
    "NOTICE: The council room is not a waiting room. Please stop waiting in it.",
    "TREASURER: One (1) pack of sticky notes remains unaccounted for. The investigation continues.",
    "DISCIPLINARY: Racing to the gate counts as running in the corridor if the corridor is on the way.",
    "SECRETARY: Tuesday’s minutes have been withdrawn pending a less dramatic rewrite.",
    "VICE PRESIDENT: Form 12 has moved to the second cabinet. Sorry. Sorry.",
    "STAFF ROOM: Please stop delivering council paperwork after 4 pm.",
    "RUMOR CONTROL: There is no such post as “ordinary-student liaison.” Probably.",
    "LOST: One reputation for keeping a low profile. Last seen near the council room."
  ],

  // The "Council Request Desk" gag. Each outcome: stamp, verdict, signed.
  requestDesk: {
    heading: "Council Request Desk",
    intro: "Submit a perfectly reasonable request. See what the council does with it.",
    requests: {
      "Book a club room": [
        { stamp: "PENDING",  text: "The vice president has your form. She’s apologising to it.", by: "— Office of the Vice President" },
        { stamp: "DENIED",   text: "The room is booked by the council for “reasons.” Do not ask what reasons.", by: "— Office of the President" },
        { stamp: "AUDIT",    text: "Approved, subject to the treasurer confirming the room exists.", by: "— Treasurer’s Office" }
      ],
      "Increase my club budget": [
        { stamp: "DENIED",   text: "Itemised justification required for the paperclip. Yes, that one.", by: "— Treasurer’s Office" },
        { stamp: "RETURNED", text: "Form filled in pencil. The rules apply to everyone.", by: "— Disciplinary Committee" },
        { stamp: "APPROVED", text: "Approved instantly and graciously. The treasurer finds this suspicious.", by: "— Office of the President" }
      ],
      "Excuse my lateness": [
        { stamp: "REJECTED", text: "“I was racing a friend” is an admission, not an excuse.", by: "— Disciplinary Committee" },
        { stamp: "NOTED",    text: "Logged. The minutes now describe it as “a fateful morning.”", by: "— Secretary" },
        { stamp: "SIGHED",   text: "Fine. Just don’t bring me another form about it.", by: "— Morita, Homeroom" }
      ],
      "Request a meeting with the president": [
        { stamp: "APPROVED", text: "Approved suspiciously quickly. Please come by. Often.", by: "— Office of the President" },
        { stamp: "FLAGGED",  text: "Third meeting this week. The treasurer would like a word.", by: "— Treasurer’s Office" },
        { stamp: "NOTED",    text: "The secretary has begun a second notebook.", by: "— Secretary" }
      ]
    }
  }
};

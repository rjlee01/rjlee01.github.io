/* ─────────────────────────────────────────────────────────────
   EDIT ME — everything personal on the page lives here.
   Swap the placeholders (marked TODO) and you're done.
   {pup}, {couple} and {from} get filled in automatically in any text.
   ───────────────────────────────────────────────────────────── */
window.GIFT = {
  couple: "Raindy & Em",
  pup: "Noki",
  from: "Rayner",

  // SHA-256 of the password, lowercased with everything except a–z removed.
  // Current password: notagrinchthischristmas
  // New one:  printf %s "yournewpassword" | shasum -a 256
  passwordHash: "40e2aa4cf6ed06f8b2e701e579c2cc184cb0531a57be820bed6aa4485a2a4af7",
  hint: "Ho-ho-hint: what are you not this Christmas?",

  // Weather: an early estimate (Open-Meteo, Dec 28). The page also fetches a live forecast when opened.
  nights: [
    { id: "fri", date: "2027-01-08", weather: { code: 1, hi: 40, lo: 29, pop: 24 } },
    { id: "sat", date: "2027-01-09", weather: { code: 53, hi: 42, lo: 33, pop: 35 } },
  ],
  weatherAsOf: "Dec 28",
  weatherAt: { lat: 42.3601, lon: -71.0589, place: "Boston" },
  datePill: "Ready for a {pup}-less night?",   // the pill under "Save the Date"
  nightNote: "Either works on my end. I'll be at your door before you leave.",

  // Each option: where it is, what it is, one thing to try, and a photo. `url` is optional
  // (without it, "Look it up" opens a Google Maps search). `custom: true` = they type their own spot.
  restaurants: [
    {
      id: "prima",
      name: "Prima",
      area: "Charlestown · City Square",
      cuisine: "Italian steakhouse",
      blurb: "Big steaks, warm bread and cheese, and a dining room that glows. Close to the museum, too.",
      try: "The chicken parm, famously big as your face",
      img: "assets/img/places/prima.jpg?v=4",
      url: "https://www.primaboston.com/",
    },
    {
      id: "oleana",
      name: "Oleana",
      area: "Cambridge · Inman Square",
      cuisine: "Eastern Mediterranean",
      blurb: "Ana Sortun's spice-packed small plates, made for sharing.",
      try: "Spinach falafel, then the famous baked Alaska",
      img: "assets/img/places/oleana.jpg?v=4",
      url: "https://www.oleanarestaurant.com/",
    },
    {
      id: "custom",
      name: "Your pick",
      area: "Anywhere you like",
      cuisine: "Wild card",
      blurb: "Not feeling these? Pick any spot you want.",
      try: "Whatever you're craving",
      custom: true,
      placeholder: "Where?",
      // "Smart" suggestions. (They're all KBBQ.)
      suggest: ["KBBQ", "Korean BBQ", "K-BBQ", "Also KBBQ"],
    },
  ],
  restaurantNote: "Pick your spot and I'll handle the reservation.",

  // The last present: it unlocks once every pick is made.
  giftCard: {
    title: "Dinner's on me",
    goodFor: "Good for dinner or anything else",
    amount: "",               // TODO (optional): e.g. "$150". Leave empty to hide it.
    stamps: ["$$$"],
  },

  // Background music: plays in this order, then starts over from the top.
  music: {
    volume: 0.35,
    tracks: [
      { src: "assets/audio/mariah-sneeze.mp3", title: "Mariah Sneeze" },
      { src: "assets/audio/sleigh-ride.mp3", title: "Sleigh Ride" },
      { src: "assets/audio/redneck-jingle.mp3", title: "Redneck Jingle" },
      { src: "assets/audio/o-holy-night.mp3", title: "O Holy Night" },
      { src: "assets/audio/dominick-the-donkey.mp3", title: "Dominick the Donkey" },
    ],
  },

  // The afternoon is a surprise they unwrap, not a choice.
  activity: {
    id: "mos",
    name: "Museum of Science",
    area: "Science Park",
    kind: "Museum",
    blurb: "Lightning, dinosaurs, the planetarium, and a lot of buttons to press. Play scientist for the afternoon, then head to dinner.",
    url: "",
  },
  activityNote: "Tickets are on me. Check the hours before you go.",

  // The gap between the museum (exhibits close at 5) and dinner.
  golden: [
    {
      id: "axes",
      name: "Axe throwing",
      area: "Somerville · Union Square",
      cuisine: "Urban Axes",
      blurb: "A coach gets you throwing in minutes, then it's bullseyes and bragging rights.",
      try: "Loser picks the first round at dinner",
      img: "assets/img/places/axes.jpg?v=4",
      url: "https://urbanaxesboston.com/",
    },
    {
      id: "skate",
      name: "Skating at Frog Pond",
      area: "Boston Common",
      cuisine: "Ice skating",
      blurb: "Lace up under the lights on the Common, then walk to dinner with cold cheeks.",
      try: "Hot chocolate rinkside",
      img: "assets/img/places/frogpond.jpg?v=4",
      url: "https://www.bostonfrogpond.com/",
    },
    {
      id: "fade",
      name: "Fade",
      area: "",
      cuisine: "Skip it",
      blurb: "Skip the in-between. Take a breather and recharge.",
      try: "Doing absolutely nothing",
    },
  ],
  goldenNote: "The museum's exhibits close at 5. Here's what to do before dinner (or don't).",

  // After dinner: one more round.
  bars: [
    {
      id: "wusong",
      name: "Wusong Road",
      area: "Cambridge · Harvard Square",
      cuisine: "Tiki bar",
      blurb: "Kitschy, cozy tiki paradise: “the land of rangoons and rum.”",
      try: "The Mai Tai (and crab rangoons)",
      img: "assets/img/places/wusong.jpg?v=4",
      url: "https://www.wusongroad.com/",
    },
    {
      id: "darling",
      name: "Darling",
      area: "Cambridge · Central Square",
      cuisine: "Cocktail bar",
      blurb: "A small, moody room with a Hong Kong-inspired menu that keeps changing.",
      try: "Whatever's newest on the list",
      img: "assets/img/places/darling.jpg?v=4",
      url: "https://www.darlingcambridge.com/",
    },
    {
      id: "satellite",
      name: "Remnant Satellite",
      area: "Cambridge · East Cambridge",
      cuisine: "Beer on tap",
      blurb: "Remnant Brewing's warm wood taproom, pouring their own beer.",
      try: "A flight of whatever Remnant's brewing",
      img: "assets/img/places/satellite.jpg?v=4",
      url: "https://www.remnantsomerville.com/satellite",
    },
  ],

  // Shown at the bottom of the "All done" page.
  donePhoto: { src: "assets/img/noki-sign.jpg?v=8", alt: "Noki wearing a sign: please leave me at home with enen. i want to play with him" },

  // The puppy's night in
  pupPhoto: "",               // optional: e.g. "assets/img/pup.jpg" (shows a polaroid instead of the drawing)
  pupIntro: "You two have fun. {pup} and I have plans of our own.",
  pupPlan: [
    { title: "Hand-off", text: "Say “be right back” to {pup}." },
    { title: "A long walk", text: "Around Avalon and avoiding homeless people." },
    { title: "Best dinner", text: "I'll take pictures of it." },
    { title: "Couch + movie time", text: "Get cozy." },
    { title: "Photo updates", text: "Every 15 minutes. Every detail about his night." },
  ],

  letter: {
    hello: "Merry Belated Christmas… I guess?",
    body: [
      "I think you both deserve a night for just you two. Lol. So have fun!",
      "The gift is one evening without thinking about {pup} or picking up his shit.",
      "OK BYE.",
    ],
    signoff: "",              // optional line above the signature, e.g. "With love,"
  },
};

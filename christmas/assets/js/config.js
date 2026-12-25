/* ─────────────────────────────────────────────────────────────
   EDIT ME — everything personal on the page lives here.
   Swap the placeholders (marked TODO) and you're done.
   {pup}, {couple} and {from} get filled in automatically in any text.
   ───────────────────────────────────────────────────────────── */
window.GIFT = {
  couple: "You Two",          // TODO: e.g. "Alex & Sam" — shown on the gift tags
  pup: "Noki",
  from: "Rayner",

  // SHA-256 of the password, lowercased with everything except a–z removed.
  // Current password: notagrinchthischristmas
  // New one:  printf %s "yournewpassword" | shasum -a 256
  passwordHash: "40e2aa4cf6ed06f8b2e701e579c2cc184cb0531a57be820bed6aa4485a2a4af7",
  hint: "Ho-ho-hint: what are you not this Christmas?",

  // Where their RSVP goes. Leave phone empty to hide the "Text" button.
  contact: {
    phone: "",                // TODO: e.g. "+16175551234"
    email: "raynerjlee@gmail.com",
  },

  nights: [
    { id: "fri", date: "2027-01-08" },
    { id: "sat", date: "2027-01-09" },
  ],
  datePill: "Ready for a {pup}-less night?",   // the pill under "Save the Date"
  nightNote: "Either works on my end. I'll be at your door before you leave.",

  // `url` is optional: without it, "Look it up" opens a Google Maps search for the name.
  restaurants: [
    {
      id: "prima",
      name: "Prima",
      area: "Charlestown",
      cuisine: "Italian steakhouse",
      blurb: "Big steaks, warm bread and cheese, and a chicken parm the size of your face, right on City Square. Close to the museum, too.",
      url: "",
    },
    // TODO: placeholders until Rayner sends his other picks.
    {
      id: "r1",
      name: "Contessa",
      area: "Back Bay",
      cuisine: "Italian · rooftop",
      blurb: "Glass-roofed dining room over the Public Garden. Candlelight, handmade pasta, city lights.",
      url: "",
    },
    {
      id: "r2",
      name: "Toro",
      area: "South End",
      cuisine: "Spanish tapas",
      blurb: "Loud, warm, and made for sharing: grilled corn, paella, too many small plates.",
      url: "",
    },
  ],
  restaurantNote: "Pick your spot and I'll handle the reservation.",

  // The last present: it unlocks once every pick is made.
  giftCard: {
    title: "Dinner's on me",
    amount: "",               // TODO (optional): e.g. "$150". Leave empty to hide it.
    stamps: ["No takebacks", "U gotta use it up"],
  },

  // Background music: plays in this order, then starts over from the top.
  music: {
    volume: 0.35,
    tracks: [
      { src: "assets/audio/dominick-the-donkey.mp3", title: "Dominick the Donkey" },
      { src: "assets/audio/mariah-sneeze.mp3", title: "Mariah Sneeze" },
      { src: "assets/audio/sleigh-ride.mp3", title: "Sleigh Ride" },
      { src: "assets/audio/redneck-jingle.mp3", title: "Redneck Jingle" },
      { src: "assets/audio/o-holy-night.mp3", title: "O Holy Night" },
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
  // TODO: these are my suggestions; swap freely. Check hours/bookings for your night.
  golden: [
    {
      id: "g1",
      name: "Skating at Frog Pond",
      area: "Boston Common",
      cuisine: "Ice skating",
      blurb: "Lace up under the lights on the Common, then walk to dinner with cold cheeks.",
      url: "https://www.bostonfrogpond.com/",
    },
    {
      id: "g2",
      name: "Hecate",
      area: "Back Bay",
      cuisine: "Speakeasy",
      blurb: "A candlelit cocktail bar behind an unmarked door in an alley. Walk-in only, and it opens at 5.",
      url: "",
    },
    {
      id: "g3",
      name: "Igloo at Lookout Rooftop",
      area: "Seaport",
      cuisine: "Rooftop igloo",
      blurb: "Your own heated igloo on a hotel rooftop, with hot drinks and the harbor below.",
      url: "",
    },
  ],
  goldenNote: "The museum's exhibits close at 5. Pick something for before dinner.",

  // The puppy's night in
  pupPhoto: "",               // optional: e.g. "assets/img/pup.jpg" (shows a polaroid instead of the drawing)
  pupPlan: [
    { title: "Hand-off", text: "You head out the door. No guilt allowed." },
    { title: "A long walk", text: "Around the block, at whatever speed they set." },
    { title: "Dinner, on time", text: "Exactly the way you do it. I'll follow the rules." },
    { title: "Couch + a Christmas movie", text: "Zoomies first, then cuddles." },
    { title: "Photo updates", text: "As many or as few as you want. Your call." },
  ],
  pupNeeds: ["Food + portions", "Walk routine", "House rules", "Favorite toy", "Vet's number"],

  letter: {
    hello: "Merry Christmas, you two",
    body: [
      "You give {pup} the best life, and you deserve a night that's only about the two of you.",
      "So here's my gift: one evening this January. A surprise afternoon, a table somewhere lovely, and zero worrying about who's home with {pup}.",
      "Pick your night, pick your spot, and leave the rest to me.",
    ],
    signoff: "With love,",
  },
};

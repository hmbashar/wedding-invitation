/* ------------------------------------------------------------------
   All editable content lives here (config + Bangla/English strings).
   Nothing else in the project needs to change to re-use the template.
   Later in WordPress these become post-meta / plugin options.
------------------------------------------------------------------- */
window.INVITE = {
  config: {
    // Wedding start (used by the countdown and the "add to calendar" file)
    dateISO: "2027-02-12T18:00:00+06:00",
    durationHours: 4,
    // Optional: put an mp3 here. If the file is missing, the music button hides itself.
    music: "assets/audio/music.mp3",
    // WhatsApp number for RSVP in international format without "+", e.g. "8801XXXXXXXXX".
    // Left empty = WhatsApp opens its contact picker with the message pre-filled.
    whatsapp: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dhaka",
    defaultLang: "bn"
  },

  i18n: {
    bn: {
      "toggle.label": "ভাষা",
      "music.label": "গান",

      "hero.eyebrow": "শুভ বিবাহ",
      "hero.title": "আমাদের বিয়ে!",
      "hero.names": "রাহাত ও মিম",
      "hero.date": "১২ ফেব্রুয়ারি ২০২৭ · ঢাকা",
      "hero.hint": "স্ক্রল করুন",

      "invite.kicker": "আমন্ত্রণ",
      "invite.l1": "জীবনের সবচেয়ে সুন্দর এই দিনে",
      "invite.l2": "আপনার উপস্থিতি আমাদের আনন্দকে",
      "invite.l3": "পূর্ণতা দেবে",
      "invite.names": "রাহাত ও মিম",
      "invite.l4": "আমরা পরিবারের সবার সাথে আপনার অপেক্ষায় থাকব।",

      "events.title": "অনুষ্ঠানসূচি",
      "ev1.name": "গায়ে হলুদ",
      "ev1.date": "বৃহস্পতিবার, ১১ ফেব্রুয়ারি",
      "ev1.time": "বিকাল ৪টা",
      "ev1.place": "কনের বাড়ি, ধানমন্ডি",
      "ev2.name": "বিয়ে",
      "ev2.date": "শুক্রবার, ১২ ফেব্রুয়ারি",
      "ev2.time": "সন্ধ্যা ৬টা",
      "ev2.place": "গ্র্যান্ড কমিউনিটি সেন্টার, গুলশান",
      "ev3.name": "বৌভাত",
      "ev3.date": "শনিবার, ১৩ ফেব্রুয়ারি",
      "ev3.time": "দুপুর ১টা",
      "ev3.place": "বরের বাড়ি, উত্তরা",

      "count.title": "আর কতদিন বাকি",
      "count.d": "দিন",
      "count.h": "ঘণ্টা",
      "count.m": "মিনিট",
      "count.s": "সেকেন্ড",
      "count.done": "আজই সেই শুভ দিন!",

      "venue.title": "বিয়ের স্থান",
      "venue.name": "গ্র্যান্ড কমিউনিটি সেন্টার",
      "venue.addr": "রোড ১২, গুলশান-২, ঢাকা",
      "venue.map": "ম্যাপে দেখুন",
      "venue.cal": "ক্যালেন্ডারে যোগ করুন",

      "rsvp.title": "আপনি আসছেন তো?",
      "rsvp.sub": "নিচের ফর্মটি পূরণ করলে আমরা হোয়াটসঅ্যাপে আপনার উত্তর পাব।",
      "rsvp.name": "আপনার নাম",
      "rsvp.guests": "কতজন আসবেন",
      "rsvp.yes": "হ্যাঁ, আসছি",
      "rsvp.no": "দুঃখিত, পারব না",
      "rsvp.msg": "শুভেচ্ছা বার্তা (ঐচ্ছিক)",
      "rsvp.send": "হোয়াটসঅ্যাপে পাঠান",
      "rsvp.needName": "আপনার নামটি লিখুন",
      "rsvp.msgYes": "আসসালামু আলাইকুম/নমস্কার! আমি {name}, মোট {guests} জন আপনাদের বিয়েতে আসছি।",
      "rsvp.msgNo": "আমি {name}, দুঃখিত — বিয়েতে আসতে পারছি না। অনেক শুভকামনা রইল।",

      "footer.l1": "ভালোবাসা ও দোয়া নিয়ে",
      "footer.l2": "রাহাত ও মিমের পরিবার",

      "ics.title": "রাহাত ও মিমের বিয়ে",
      "ics.location": "গ্র্যান্ড কমিউনিটি সেন্টার, গুলশান-২, ঢাকা"
    },

    en: {
      "toggle.label": "Language",
      "music.label": "Music",

      "hero.eyebrow": "Shubho Bibaho",
      "hero.title": "We're getting married!",
      "hero.names": "Rahat & Mim",
      "hero.date": "12 February 2027 · Dhaka",
      "hero.hint": "Scroll",

      "invite.kicker": "Invitation",
      "invite.l1": "On the most beautiful day of our lives",
      "invite.l2": "your presence will make our joy",
      "invite.l3": "complete",
      "invite.names": "Rahat & Mim",
      "invite.l4": "Together with our families, we look forward to celebrating with you.",

      "events.title": "The Celebrations",
      "ev1.name": "Gaye Holud",
      "ev1.date": "Thursday, 11 February",
      "ev1.time": "4:00 PM",
      "ev1.place": "Bride's home, Dhanmondi",
      "ev2.name": "Wedding",
      "ev2.date": "Friday, 12 February",
      "ev2.time": "6:00 PM",
      "ev2.place": "Grand Community Center, Gulshan",
      "ev3.name": "Reception",
      "ev3.date": "Saturday, 13 February",
      "ev3.time": "1:00 PM",
      "ev3.place": "Groom's home, Uttara",

      "count.title": "Counting down",
      "count.d": "Days",
      "count.h": "Hours",
      "count.m": "Minutes",
      "count.s": "Seconds",
      "count.done": "Today is the day!",

      "venue.title": "Wedding Venue",
      "venue.name": "Grand Community Center",
      "venue.addr": "Road 12, Gulshan-2, Dhaka",
      "venue.map": "View on map",
      "venue.cal": "Add to calendar",

      "rsvp.title": "Will you join us?",
      "rsvp.sub": "Fill this in and your reply reaches us on WhatsApp.",
      "rsvp.name": "Your name",
      "rsvp.guests": "Number of guests",
      "rsvp.yes": "Yes, I'll be there",
      "rsvp.no": "Sorry, can't make it",
      "rsvp.msg": "A wish for us (optional)",
      "rsvp.send": "Send on WhatsApp",
      "rsvp.needName": "Please enter your name",
      "rsvp.msgYes": "Hello! This is {name} — {guests} of us will be at your wedding.",
      "rsvp.msgNo": "This is {name}. Sorry, I can't make it to the wedding. Wishing you both the very best!",

      "footer.l1": "With love and blessings",
      "footer.l2": "The families of Rahat & Mim",

      "ics.title": "Rahat & Mim's Wedding",
      "ics.location": "Grand Community Center, Gulshan-2, Dhaka"
    }
  }
};

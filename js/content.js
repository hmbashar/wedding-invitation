/* ------------------------------------------------------------------
   All editable content lives here (config + Bangla/English strings).
   Nothing else in the project needs to change to re-use the template.
   Later in WordPress these become post-meta / plugin options.

   NOTE: names, dates, venues and wishes below are sample data.
------------------------------------------------------------------- */
window.INVITE = {
  config: {
    // Main wedding moment — drives the countdown.
    dateISO: "2027-02-12T14:00:00+06:00",
    // Optional: put an mp3 here. The music button stays hidden until a track loads.
    music: "assets/audio/music.mp3",
    // WhatsApp number for RSVP, international format without "+": "8801XXXXXXXXX".
    // Empty = WhatsApp opens its contact picker with the message pre-filled.
    whatsapp: "",
    defaultLang: "bn",

    // One entry per celebration. `art` picks the illustration, `map` is any maps link.
    events: [
      { id: "holud",     art: "holud",     start: "2027-02-10T16:00:00+06:00", hours: 3, map: "https://www.google.com/maps/search/?api=1&query=Dhanmondi+Dhaka" },
      { id: "mehedi",    art: "mehedi",    start: "2027-02-11T17:00:00+06:00", hours: 3, map: "https://www.google.com/maps/search/?api=1&query=Mohammadpur+Dhaka" },
      { id: "aqd",       art: "aqd",       start: "2027-02-12T14:00:00+06:00", hours: 2, map: "https://www.google.com/maps/search/?api=1&query=Gulshan+2+Dhaka" },
      { id: "reception", art: "reception", start: "2027-02-12T19:00:00+06:00", hours: 3, map: "https://www.google.com/maps/search/?api=1&query=Gulshan+2+Dhaka" },
      { id: "boubhat",   art: "boubhat",   start: "2027-02-13T13:00:00+06:00", hours: 3, map: "https://www.google.com/maps/search/?api=1&query=Uttara+Dhaka" }
    ],

    // Photo URLs for "Moments". Leave empty to show illustrated placeholders.
    photos: []
  },

  i18n: {
    bn: {
      "gate.title": "আপনার জন্য একটা চিঠি এসেছে",
      "gate.hint": "সিলটা ছুঁয়ে খামটা খুলুন",
      "gate.seal": "খাম খুলুন",
      "music.label": "গান",
      "scroll.more": "নিচে আরও আছে",

      "hero.eyebrow": "শুভ বিবাহ",
      "hero.title": "আমাদের বিয়ে!",
      "hero.names": "অর্ণব ও নীলা",
      "hero.date": "১২ ফেব্রুয়ারি ২০২৭ · ঢাকা",

      "invite.kicker": "আমন্ত্রণ",
      "invite.l1": "জীবনের সবচেয়ে সুন্দর এই দিনে",
      "invite.l2": "আপনার উপস্থিতি আমাদের আনন্দকে",
      "invite.l3": "পূর্ণতা দেবে",
      "invite.names": "অর্ণব ও নীলা",
      "invite.l4": "পরিবারের সবার সাথে আমরা আপনার অপেক্ষায় থাকব।",

      "count.title": "আর কিছুদিন বাকি",
      "count.d": "দিন",
      "count.h": "ঘণ্টা",
      "count.m": "মিনিট",
      "count.s": "সেকেন্ড",
      "count.tag": "অপেক্ষা যে আর সইছে না!",
      "count.done": "আজই সেই শুভ দিন!",

      "events.title": "কবে, কোথায়",
      "events.sub": "৫টি আয়োজনে আপনার নিমন্ত্রণ",
      "ev.map": "ম্যাপে দেখুন",
      "ev.cal": "ক্যালেন্ডারে যোগ করুন",
      "ev.holud.name": "গায়ে হলুদ",
      "ev.holud.date": "বুধবার, ১০ ফেব্রুয়ারি ২০২৭",
      "ev.holud.time": "বিকাল ৪টা",
      "ev.holud.place": "কনের বাড়ি, ধানমন্ডি",
      "ev.holud.note": "হলুদ রঙের কিছু পরে এলে ছবি আরও সুন্দর আসবে",
      "ev.mehedi.name": "মেহেদি",
      "ev.mehedi.date": "বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭",
      "ev.mehedi.time": "সন্ধ্যা ৫টা",
      "ev.mehedi.place": "কমিউনিটি সেন্টার, মোহাম্মদপুর",
      "ev.mehedi.note": "হাতে মেহেদি লাগাতে চাইলে আগে আসুন",
      "ev.aqd.name": "আকদ",
      "ev.aqd.date": "শুক্রবার, ১২ ফেব্রুয়ারি ২০২৭",
      "ev.aqd.time": "দুপুর ২টা",
      "ev.aqd.place": "গ্র্যান্ড কমিউনিটি সেন্টার, গুলশান-২",
      "ev.aqd.note": "জুমার নামাজের পর, সময়মতো উপস্থিত হলে খুশি হব",
      "ev.reception.name": "রিসেপশন",
      "ev.reception.date": "শুক্রবার, ১২ ফেব্রুয়ারি ২০২৭",
      "ev.reception.time": "সন্ধ্যা ৭টা",
      "ev.reception.place": "গ্র্যান্ড কমিউনিটি সেন্টার, গুলশান-২",
      "ev.reception.note": "উপহারের বদলে আপনার দোয়াই আমাদের কাছে বড় উপহার",
      "ev.boubhat.name": "বউভাত",
      "ev.boubhat.date": "শনিবার, ১৩ ফেব্রুয়ারি ২০২৭",
      "ev.boubhat.time": "দুপুর ১টা",
      "ev.boubhat.place": "বরের বাড়ি, উত্তরা",
      "ev.boubhat.note": "দুপুরের খাবারটা আমাদের সাথেই সারবেন",

      "story.title": "আমাদের গল্প",
      "story.p1": "প্রথম দেখা বইমেলার এক বিকেলে। একই বইয়ের দিকে হাত বাড়িয়েছিলাম দুজন।",
      "story.p2": "বইটা ও-ই পেল, আমি পেলাম এক কাপ চা আর অনেক গল্পের সঙ্গী। বাকিটা আজকের এই আমন্ত্রণ।",

      "moments.title": "কিছু মুহূর্ত",
      "moments.alt": "ছবি",
      "lightbox.close": "বন্ধ করুন",
      "lightbox.prev": "আগের ছবি",
      "lightbox.next": "পরের ছবি",

      "rsvp.title": "আপনি আসছেন তো?",
      "rsvp.sub": "চিঠিটা ডাকে ফেললেই আমাদের হোয়াটসঅ্যাপে পৌঁছে যাবে।",
      "rsvp.name": "আপনার নাম",
      "rsvp.yes": "হ্যাঁ, আসছি",
      "rsvp.no": "দুঃখিত, পারব না",
      "rsvp.guests": "কতজন আসবেন",
      "rsvp.msg": "আমাদের জন্য দু'কথা (ঐচ্ছিক)",
      "rsvp.send": "চিঠিটা ডাকে ফেলুন",
      "rsvp.needName": "আপনার নামটি লিখুন",
      "rsvp.thanks": "ধন্যবাদ! চিঠি রওনা দিয়েছে।",
      "rsvp.msgYes": "আমি {name}, মোট {guests} জন আপনাদের বিয়েতে আসছি।",
      "rsvp.msgNo": "আমি {name}, দুঃখিত — বিয়েতে আসতে পারছি না। অনেক শুভকামনা রইল।",

      "wishes.title": "শুভেচ্ছা",
      "wishes": [
        { "n": "ফারহানা", "t": "এভাবেই সারা জীবন হাসতে থেকো তোমরা দুজন!" },
        { "n": "তানভীর", "t": "বিরিয়ানির জন্য এখনই প্রস্তুতি নিচ্ছি। অনেক অনেক ভালোবাসা।" },
        { "n": "মিতু আপা", "t": "নতুন সংসার ভরে উঠুক সুখে আর শান্তিতে।" },
        { "n": "রাকিব", "t": "ভাই, শেষমেশ তাহলে সত্যিই হচ্ছে! অভিনন্দন।" }
      ],

      "end.title": "অপেক্ষায় রইলাম!",
      "end.l1": "ভালোবাসা নিয়ে",
      "end.names": "অর্ণব ও নীলা",

      "ics.title": "অর্ণব ও নীলার বিয়ে"
    },

    en: {
      "gate.title": "A letter has arrived for you",
      "gate.hint": "Tap the seal to open the envelope",
      "gate.seal": "Open the envelope",
      "music.label": "Music",
      "scroll.more": "More below",

      "hero.eyebrow": "Shubho Bibaho",
      "hero.title": "We're getting married!",
      "hero.names": "Arnab & Nila",
      "hero.date": "12 February 2027 · Dhaka",

      "invite.kicker": "Invitation",
      "invite.l1": "On the most beautiful day of our lives",
      "invite.l2": "your presence will make our joy",
      "invite.l3": "complete",
      "invite.names": "Arnab & Nila",
      "invite.l4": "Together with our families, we look forward to celebrating with you.",

      "count.title": "Not long now",
      "count.d": "Days",
      "count.h": "Hours",
      "count.m": "Minutes",
      "count.s": "Seconds",
      "count.tag": "We can hardly wait!",
      "count.done": "Today is the day!",

      "events.title": "When & Where",
      "events.sub": "You are invited to five celebrations",
      "ev.map": "View on map",
      "ev.cal": "Add to calendar",
      "ev.holud.name": "Gaye Holud",
      "ev.holud.date": "Wednesday, 10 February 2027",
      "ev.holud.time": "4:00 PM",
      "ev.holud.place": "Bride's home, Dhanmondi",
      "ev.holud.note": "Wear a touch of yellow and the photos will glow",
      "ev.mehedi.name": "Mehedi",
      "ev.mehedi.date": "Thursday, 11 February 2027",
      "ev.mehedi.time": "5:00 PM",
      "ev.mehedi.place": "Community Hall, Mohammadpur",
      "ev.mehedi.note": "Come early if you'd like henna on your hands",
      "ev.aqd.name": "Aqd",
      "ev.aqd.date": "Friday, 12 February 2027",
      "ev.aqd.time": "2:00 PM",
      "ev.aqd.place": "Grand Community Center, Gulshan-2",
      "ev.aqd.note": "After Jumu'ah prayers; please be there on time",
      "ev.reception.name": "Reception",
      "ev.reception.date": "Friday, 12 February 2027",
      "ev.reception.time": "7:00 PM",
      "ev.reception.place": "Grand Community Center, Gulshan-2",
      "ev.reception.note": "Your blessings are the only gift we need",
      "ev.boubhat.name": "Bou Bhat",
      "ev.boubhat.date": "Saturday, 13 February 2027",
      "ev.boubhat.time": "1:00 PM",
      "ev.boubhat.place": "Groom's home, Uttara",
      "ev.boubhat.note": "Do stay for lunch with us",

      "story.title": "Our Story",
      "story.p1": "We met on an afternoon at the book fair, both reaching for the same book.",
      "story.p2": "She got the book; I got a cup of tea and a lifetime of stories. The rest is this invitation.",

      "moments.title": "Some Moments",
      "moments.alt": "Photo",
      "lightbox.close": "Close",
      "lightbox.prev": "Previous photo",
      "lightbox.next": "Next photo",

      "rsvp.title": "Will you join us?",
      "rsvp.sub": "Post the letter and your reply reaches us on WhatsApp.",
      "rsvp.name": "Your name",
      "rsvp.yes": "Yes, I'll be there",
      "rsvp.no": "Sorry, can't make it",
      "rsvp.guests": "Number of guests",
      "rsvp.msg": "A few words for us (optional)",
      "rsvp.send": "Post the letter",
      "rsvp.needName": "Please enter your name",
      "rsvp.thanks": "Thank you! Your letter is on its way.",
      "rsvp.msgYes": "This is {name} — {guests} of us will be at your wedding.",
      "rsvp.msgNo": "This is {name}. Sorry, I can't make it. Wishing you both the very best!",

      "wishes.title": "Wishes",
      "wishes": [
        { "n": "Farhana", "t": "Keep laughing like this forever, you two!" },
        { "n": "Tanvir", "t": "Already getting ready for the biryani. Lots of love." },
        { "n": "Mitu Apa", "t": "May your new home be full of joy and peace." },
        { "n": "Rakib", "t": "Brother, so it's finally happening! Congratulations." }
      ],

      "end.title": "See you there!",
      "end.l1": "With love",
      "end.names": "Arnab & Nila",

      "ics.title": "Arnab & Nila's Wedding"
    }
  }
};

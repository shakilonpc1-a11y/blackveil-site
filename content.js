/* ==========================================================================
   Blackveil — শুধু এই ফাইলটাই বদলাবেন।
   index.html ছুঁবেন না।
   ========================================================================== */

window.CONTENT = {

  /* উপরে ছোট লাইন (যেমন: "Personal · Motivation") */
  eyebrow: "Personal · Motivation",

  /* আপনার নাম — বড় করে দেখাবে */
  name: "Blackveil",

  /* নামের নিচের এক লাইন পরিচয়। <em>...</em> দিলে সেই অংশ হাইলাইট হবে */
    tagline: "Darkness isn’t evil. <em>It’s honest.</em>",

  /* ----- HERO-র ছোট ট্যাগগুলো ----- যত খুশি, খালি রাখলে দেখাবে না */
  chips: ["Self-taught", "Still going", "No shortcuts"],

  /* ----- প্রতিটা সেকশনের শিরোনামের নিচের ছোট বাক্য -----
     কোনোটা না চাইলে "" খালি রাখুন — তখন ওটা দেখাবে না */
  leads: {
      quotes:  "Written on bad days.",
      songs:   "What I play when the work gets long.",
      story:   "Four chapters. No performance.",
      closing: "",
      follow:  "Say something, or just stay close."
    },

  /* ----- THEME / রঙ -----
     নিচের যেকোনো একটার নাম বসান:   "crimson" | "amber" | "ice" | "mono"
     crimson = রক্ত-লাল
     amber   = সোনালি         ice = বরফি নীল        mono = সাদা-কালো  ← এখন এটা চালু
     নিজের রঙ চাইলে theme: { accent:"#d2413c", accentRgb:"210,65,60",
                             ember:"#6e1414", emberRgb:"110,20,20",
                             hi:"#ff8f7a", on:"#150404" }  এভাবে লিখুন। */
  theme: "mono",
  themes: {
    crimson: { accent:"#d2413c", accentRgb:"210,65,60", ember:"#6e1414", emberRgb:"110,20,20", hi:"#ff8f7a", on:"#150404" },
    amber:   { accent:"#e9a340", accentRgb:"233,163,64", ember:"#b4551f", emberRgb:"180,85,31", hi:"#f8e0ab", on:"#120c04" },
    ice:     { accent:"#7fc4dd", accentRgb:"127,196,221", ember:"#1d5f7a", emberRgb:"29,95,122", hi:"#d6f2fb", on:"#04121a" },
    mono:    { accent:"#cfd6dd", accentRgb:"207,214,221", ember:"#4a5158", emberRgb:"74,81,88", hi:"#ffffff", on:"#0a0c0e" }
  },

  /* ----- MOTIVATION সেকশনের স্ক্রল -----
     লাইনগুলো এখন নিচে নিচে দেখায়। এই সংখ্যাটা রাখা আছে,
     পুরনো নোট যেন ভাঙে না। */
  quoteScroll: 45,

  /* ----- MOTIVATION LINES -----  যত খুশি লাইন দিতে পারেন।
     প্রতিটা লাইন একটা string, কমা দিয়ে আলাদা */
  quotesTitle: "Words I Live By",
    /* লেখা এখন খালি — পরে যোগ করবেন (TG bot থেকে বা এখানে লিখে) */
    quotes: [
  ],

  /* ----- MOTIVATION সেকশনের "Skip" বাটন -----
     এই লেখাটাই বাটনে দেখাবে। বাটনে চাপ দিলে motivation
     লাইনগুলো না দেখেই সোজা নিচের সেকশনে চলে যাবে। */
  skipLabel: "Skip the lines",

  /* ----- AND NOW — গল্প -----
     এগুলো সাধারণভাবে নিচে নিচে থাকবে — স্ক্রল করলে একটার পর একটা
     ফুটে উঠবে (কোনো আলাদা scroll পদ্ধতি নেই)।
     প্রতিটা অংশ এই রকম:  { title: "ছোট শিরোনাম", text: "গল্পের অংশ" }
     যত খুশি যোগ করুন। শিরোনাম না চাইলে title বাদ দিন বা খালি রাখুন।
     নিজের কথা দিয়ে বদলাতে পারেন — এটাই সাইটের সবচেয়ে জরুরি লেখা। */
  story: [
    { title: "Where I came from",
      text: "I did not begin with a finished plan. I began with less than I wanted, and a refusal to take the short way. Self-taught. Still going. Most of the first work happened after dark, when nobody was watching and the only honest thing left was to keep going." },
    { title: "The part nobody saw",
      text: "There were months that did not look like progress. Plans broke. Days went nowhere. I kept the same hours anyway — not because it was easy, but because stopping would have been the louder lie." },
    { title: "The turn",
      text: "The change was not a miracle. It was a decision: stop waiting for the perfect hour, and move with the hour I had. Darkness is not the enemy. It is the room where the truth finally sits still." },
    { title: "Where I stand now",
      text: "This is not the finish line. It is proof that the direction was right. The work is still unfinished, and that is the point. Patience built this. The next chapter is still being written." }
  ],

  /* ----- প্লেয়ার দেখাবে কি না -----
       "visible" = প্লেয়ার + গানের তালিকা, দুইটাই দেখা যাবে  ← এখন এটা চালু
       "list"    = শুধু গানের তালিকা থাকবে; প্লেয়ার বা ভিডিও কিছুই
                   দেখাবে না — নামে চাপ দিলেই গান বাজবে।
       "hidden"  = Songs সেকশনটাই থাকবে না; শুধু বাঁ-নিচের ♪ বাটন।
       ⚠️ "list" ও "hidden" — দুইটাতেই YouTube-এর গান বাদ পড়ে,
          এবং শুধু নিজের ফাইল বা সরাসরি অডিও লিংক কাজ করে। */
    playerMode: "visible",

  /* ----- ব্যাকগ্রাউন্ড মিউজিকের আওয়াজ (0.0 = চুপ, 1.0 = পুরো) */
    musicVolume: 0.45,

    /* ----- YouTube গান কীভাবে চলবে -----
       "link"  = সাইটে কোনো ভিডিও দেখাবে না; শুধু একটা ▶ বাটন।
                 চাপ দিলে নতুন ট্যাবে YouTube-এ গান খুলবে। (এখন এটা)
       "embed" = সাইটের ভেতরেই গান বাজবে, কিন্তু YouTube-এর
                 ভিডিও প্লেয়ার দেখা যাবে (ওটা লুকানো সম্ভব না)। */
    youtubeMode: "link",

  /* ----- SONGS / SOUNDTRACK -----  গান দেওয়ার ৩ উপায়
     যেকোনো লাইন হুবহু এভাবে লিখুন — তিন রকমই একসাথে চলে।

     (১) নিজের ফাইল:
         { title: "গানের নাম", artist: "শিল্পী", src: "songs/track1.mp3" }
         mp3 ফাইলটা songs/ ফোল্ডারে রাখতে হবে।

     (২) সরাসরি অডিও লিংক (ফাইল লাগবে না):
         { title: "গানের নাম", artist: "শিল্পী", src: "https://.../song.mp3" }
         লিংকটা সরাসরি অডিও ফাইলের হতে হবে (.mp3/.ogg/.m4a)।
         YouTube/Spotify-র পেজ লিংক এখানে কাজ করবে না।

     (৩) YouTube লিংক (ফাইল লাগবে না):
         { title: "গানের নাম", artist: "শিল্পী", youtube: "https://youtu.be/XXXXXXXXXXX" }
         watch?v= / youtu.be / shorts — যেকোনো রকম লিংক চলবে।
         এটা সিলেক্ট করলে প্লেয়ারের জায়গায় YouTube প্লেয়ার দেখাবে,
         আর পাশের ◀ ▶ বাটন দিয়ে গান বদলাতে পারবেন।

     নিচের demo লাইনটা মুছে দিন। যত খুশি লাইন যোগ করুন। */
  songsTitle: "My Soundtrack",
  songs: [
          /* ===== সাইটের ভেতরেই বাজবে — ফাইল আছে songs/ ফোল্ডারে ===== */
          { title: "her",                 artist: "JVKE",                       src: "songs/her.mp3" },
          { title: "Nevada",              artist: "Vicetone, Cozi Zuehlsdorff", src: "songs/nevada.mp3" },
          { title: "Him & I",             artist: "G-Eazy, Halsey",             src: "songs/him-and-i.mp3" },
          { title: "After Dark",          artist: "Mr.Kitty",                   src: "songs/after-dark.mp3" },
          { title: "Sweater Weather",     artist: "The Neighbourhood",          src: "songs/sweater-weather.mp3" },
          { title: "MIDDLE OF THE NIGHT", artist: "Elley Duhé",                 src: "songs/middle-of-the-night.mp3" },
          { title: "Nuts",                artist: "Lil Peep",                    src: "songs/nuts.mp3" }
        ],

  /* ----- CLOSING ----- */
  closingTitle: "And Now",
  /* <strong>...</strong> দিলে সেটা হাইলাইট হবে */
  closing: "I'm not asking anyone to believe it yet. <strong>Just watch.</strong>",

  /* ----- LINKS / FIND ME -----
       name = বক্সে যে নামটা দেখাবে (ক্লিক করলে href-এ যাবে)
       href = লিংক
       চাইলে নামের নিচে ছোট করে username-ও দেখাতে পারেন —
       প্রতিটা লাইনে  handle: "@username"  যোগ করে দিলেই হবে। */
    followTitle: "Find Me",
  links: [
                  { label: "Telegram", name: "𝙎𝙃𝘼𝙆𝙄𝙇",   href: "https://t.me/S_H_AK_I_L" },
                  { label: "Channel",  name: "𝗕𝗹𝗮𝗰𝗸𝘃𝗲𝗶𝗹", href: "https://t.me/Blackveil_Night", img: "blackveil-logo.jpg" }
        ],

  /* ----- FOOTER ----- */
  footLeft: "© " + new Date().getFullYear() + " · Blackveil",
  footRight: "Built with patience"
};

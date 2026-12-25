/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "aiprompt"      → AI prompt card with token-by-token streaming note
 *   "certificate"   → Interactive 3D wax-sealed envelope & burnt parchment letter
 *   "chapter"       → Minimal cinematic progress & chapter transition card
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Debs",
  photo: "./img/debs.mp4",        // Place your photo or video in the img/ folder
  music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "chapter",
      step: 1,
      total: 3,
      from: 0,
      to: 33,
      text: "made a little something for you, Debs...",
      highlight: "Debs...",
    },
    {
      type: "greeting",
      title: "Hi",
      subtitle: "I really like your name btw!",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "It's your birthday!! :D",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday to youu!! Wishing you a wonderful year ahead filled with joy, love, and endless happiness!",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "That's what I was going to do.",
        "But then I stopped.",
        "I realised, I wanted to do something <strong>special</strong>.",
        "Because,",
        "You are Special <span>:)</span>",
      ],
      bigLetters: "SO",
    },
    {
      type: "aiprompt",
      badge: "BirthdayGPT",
      modelTag: "model: best-year-vNext",
      prompt: "Write a birthday note for Debs",
      paragraphs: [
        "Happy birthday, Debs.",
        "I know I’m not always the easiest person to read, and I know it’s not always obvious how much you mean to me because I have a hard time showing it. Sometimes I hold back when I should just be open, and I never want that to make you doubt where you stand with me.",
        "So today, I just want to say it plainly: I love you so much. Being with you makes everything lighter, and I’m genuinely grateful for your patience, your energy, and just the fact that you’re in my life. Even when I’m quiet or don’t find the right words in the moment, please know it’s always there and it’s real.",
        "I hope today gives you even a fraction of the happiness you bring me.",
      ],
      footerLeft: "✓ 0 bugs · 100% heartfelt",
      footerRight: "tokens/s: ∞",
      holdDuration: 8,
    },
    {
      type: "certificate",
      monogram: "D",
      kicker: "★ Office of Very Important Birthdays ★",
      heading: "Certificate of Awesomeness",
      salutation: "Dearest Debs,",
      body: "I regret to inform you that you are officially a year older, and I am still completely obsessed with you. You have somehow managed to survive my sense of humor, my random obsessions, and whatever else I put you through, which legally entitles you to at least one really good birthday. You’re genuinely the coolest, prettiest, funniest person I know even if I refuse to let that go to your head.",
      signatureTitle: "Chief Birthday Officer",
      stampTop: "ROYAL SEAL",
      stampMain: "APPROVED",
      stampBottom: "FOREVER",
      hintText: "Click the crimson wax seal to break & open",
      continueText: "Continue →",
    },
    {
      type: "chapter",
      step: 2,
      total: 3,
      from: 33,
      to: 75,
      text: "almost there — grand finale time",
      highlight: "finale",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: 'ily <span class="wish-smile">:)</span>',
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "chapter",
      step: 3,
      total: 3,
      from: 75,
      to: 100,
      text: "100% complete — happy birthday, Debs ❤️",
      highlight: "Debs",
    },
    {
      type: "closing",
      text: "Okay, now come back and tell me if you liked it.",
      replayText: "Or click, if you want to watch it again.",
    },
  ],
};

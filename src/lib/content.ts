export type Lang = "bn" | "en";
export type L = Record<Lang, string>;

export type AgeKey = "pre" | "p1" | "p6" | "ssc";
export type CatKey = "all" | "art" | "writing" | "speech" | "sci" | "nature" | "sports";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function num(n: number | string, lang: Lang) {
  const s = typeof n === "number" ? n.toLocaleString("en-IN") : n;
  return lang === "bn" ? s.replace(/\d/g, (d) => BN_DIGITS[+d]) : s;
}

export const ages: { key: AgeKey; label: L; hint: L }[] = [
  { key: "pre", label: { bn: "প্রি-স্কুল", en: "Preschool" }, hint: { bn: "৩–৫ বছর", en: "Ages 3–5" } },
  { key: "p1", label: { bn: "১ম–৫ম শ্রেণি", en: "Class 1–5" }, hint: { bn: "প্রাথমিক", en: "Primary" } },
  { key: "p6", label: { bn: "৬ষ্ঠ–১০ম শ্রেণি", en: "Class 6–10" }, hint: { bn: "মাধ্যমিক", en: "Secondary" } },
  { key: "ssc", label: { bn: "এইচএসসি", en: "HSC" }, hint: { bn: "কলেজ", en: "College" } },
];

export const cats: { key: CatKey; label: L }[] = [
  { key: "all", label: { bn: "সব", en: "All" } },
  { key: "art", label: { bn: "আঁকা", en: "Art" } },
  { key: "writing", label: { bn: "লেখা", en: "Writing" } },
  { key: "speech", label: { bn: "বক্তৃতা ও আবৃত্তি", en: "Speech & recitation" } },
  { key: "sci", label: { bn: "বিজ্ঞান ও আইসিটি", en: "Science & ICT" } },
  { key: "nature", label: { bn: "প্রকৃতি", en: "Nature" } },
  { key: "sports", label: { bn: "খেলাধুলা", en: "Sports" } },
];

/** How you take part. Decides the rules, what you upload and how winners are shown. */
export type Format = "quiz" | "photo" | "video" | "audio" | "debate";
export const formats: Record<Format, { label: L }> = {
  quiz: { label: { bn: "কুইজ", en: "Quiz" } },
  photo: { label: { bn: "ছবি", en: "Photo" } },
  video: { label: { bn: "ভিডিও", en: "Video" } },
  audio: { label: { bn: "অডিও", en: "Audio" } },
  debate: { label: { bn: "বিতর্ক · দলগত", en: "Debate · teams" } },
};

export type ContestStatus = "open" | "upcoming" | "ended";
export const statusOf = (c: { status?: ContestStatus }): ContestStatus => c.status ?? "open";

export type Contest = {
  id: string;
  title: L;
  org: L;
  orgInitial: string;
  cat: Exclude<CatKey, "all">;
  format: Format;
  ages: AgeKey[];
  fee: number; // 0 = free, in BDT
  prize: L;
  joined: number;
  daysLeft: number;
  /** open (default) = taking entries; upcoming = not started yet; ended = results out */
  status?: ContestStatus;
  /** quiz contests: when the live online quiz runs */
  quizAt?: L;
  /** for upcoming contests: days until entries open */
  startsIn?: number;
  beginner?: boolean;
  /** CSR sponsor who pays so the contest is free (co-branded "Powered by X × Beejoyi") */
  sponsor?: L;
  /** Multi-round (IB-style) contests: which round is running now, of how many */
  round?: { now: number; of: number };
  /** Multi-round contests: the real-world question the whole contest explores */
  inquiry?: L;
  poster: { bg: string; ink: string; shape: "sun" | "wave" | "leaf" | "atom" | "mic" | "pen" | "ball" | "note" | "play" };
};

// Sample data for the prototype. Replace with live contests from the API.
export const contests: Contest[] = [
  {
    id: "c1",
    sponsor: { bn: "নদী ফুডস (নমুনা)", en: "Nodi Foods (sample)" },
    title: { bn: "শিশু চিত্রাঙ্কন: আমার প্রিয় গ্রাম", en: "Kids' drawing: My favourite village" },
    org: { bn: "বিজয়ী আর্ট ক্লাব", en: "Beejoyi Art Club" },
    orgInitial: "বি",
    cat: "art",
    format: "photo",
    ages: ["pre", "p1"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + আর্ট কিট", en: "Certificate + art kit" },
    joined: 1284,
    daysLeft: 2,
    beginner: true,
    poster: { bg: "#FFC329", ink: "#1E1E2E", shape: "sun" },
  },
  {
    id: "c2",
    title: { bn: "বিজয় দিবস আবৃত্তি প্রতিযোগিতা", en: "Victory Day recitation contest" },
    org: { bn: "সবুজপাতা স্কুল (নমুনা)", en: "Sabujpata School (sample)" },
    orgInitial: "স",
    cat: "speech",
    format: "video",
    ages: ["p1", "p6"],
    fee: 50,
    prize: { bn: "৳৫,০০০ পুরস্কার", en: "৳5,000 in prizes" },
    joined: 642,
    daysLeft: 1,
    poster: { bg: "#C8133F", ink: "#FFFFFF", shape: "mic" },
  },
  {
    id: "c3",
    sponsor: { bn: "সবুজ টেলিকম (নমুনা)", en: "Sabuj Telecom (sample)" },
    title: { bn: "জুনিয়র সায়েন্স কুইজ", en: "Junior science quiz" },
    org: { bn: "বিজ্ঞান বন্ধু ক্লাব (নমুনা)", en: "Science Friends Club (sample)" },
    orgInitial: "বি",
    cat: "sci",
    format: "quiz",
    quizAt: { bn: "শুক্রবার, ৪ ডিসেম্বর · সন্ধ্যা ৭টা", en: "Friday 4 December · 7 pm" },
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + মেডেল", en: "Certificate + medal" },
    joined: 2310,
    daysLeft: 4,
    beginner: true,
    poster: { bg: "#6563F1", ink: "#FFFFFF", shape: "atom" },
  },
  {
    id: "c4",
    round: { now: 2, of: 3 },
    inquiry: { bn: "একটা গল্প কীভাবে শ্রোতাকে বৃষ্টির দিনে নিয়ে যায়?", en: "How can a story carry a listener into a rainy day?" },
    title: { bn: "গল্প বলো: একদিন বৃষ্টিতে", en: "Tell a story: One rainy day" },
    org: { bn: "কিশোর কলম (নমুনা)", en: "Kishor Kolom (sample)" },
    orgInitial: "ক",
    cat: "speech",
    format: "audio",
    ages: ["p6", "ssc"],
    fee: 30,
    prize: { bn: "বই উপহার + প্রকাশের সুযোগ", en: "Book prize + get published" },
    joined: 488,
    daysLeft: 6,
    poster: { bg: "#E8F2EC", ink: "#1F5A3E", shape: "mic" },
  },
  {
    id: "c5",
    round: { now: 1, of: 3 },
    inquiry: { bn: "তোমার স্কুলের কোন একটা সমস্যা ছোট একটা ব্যবসা সমাধান করতে পারে?", en: "Which problem at your school could a small business solve?" },
    title: { bn: "স্কুল স্টার্টআপ আইডিয়া চ্যালেঞ্জ", en: "School startup idea challenge" },
    org: { bn: "তরুণ উদ্যোক্তা ক্লাব (নমুনা)", en: "Young Founders Club (sample)" },
    orgInitial: "ত",
    cat: "sci",
    format: "video",
    ages: ["p6", "ssc"],
    fee: 200,
    prize: { bn: "৳৫০,০০০ + মেন্টরশিপ", en: "৳50,000 + mentorship" },
    joined: 316,
    daysLeft: 9,
    poster: { bg: "#1E1E2E", ink: "#FFC329", shape: "wave" },
  },
  {
    id: "c6",
    sponsor: { bn: "আলো ব্যাংক (নমুনা)", en: "Alo Bank (sample)" },
    title: { bn: "প্রকৃতির ছবি: পাখি ও ফুল", en: "Nature photo: Birds and flowers" },
    org: { bn: "সবুজ বাংলা ফটো ক্লাব (নমুনা)", en: "Green Bangla Photo Club (sample)" },
    orgInitial: "স",
    cat: "nature",
    format: "photo",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "ক্যামেরা ব্যাগ + সার্টিফিকেট", en: "Camera bag + certificate" },
    joined: 905,
    daysLeft: 3,
    beginner: true,
    poster: { bg: "#D9F0E2", ink: "#1F5A3E", shape: "leaf" },
  },
  {
    id: "c7",
    title: { bn: "রঙ চেনো, রঙ করো", en: "Know your colours, colour it in" },
    org: { bn: "বিজয়ী আর্ট ক্লাব", en: "Beejoyi Art Club" },
    orgInitial: "বি",
    cat: "art",
    format: "photo",
    ages: ["pre"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট", en: "Certificate" },
    joined: 1720,
    daysLeft: 12,
    beginner: true,
    poster: { bg: "#ECEBFE", ink: "#4846D2", shape: "sun" },
  },
  {
    id: "c8",
    title: { bn: "খেলাধুলা কুইজ: ক্রিকেট থেকে ফুটবল", en: "Sports quiz: cricket to football" },
    org: { bn: "ঢাকা স্পোর্টস ক্লাব (নমুনা)", en: "Dhaka Sports Club (sample)" },
    orgInitial: "ঢা",
    cat: "sports",
    format: "quiz",
    quizAt: { bn: "শনিবার, ৫ ডিসেম্বর · বিকেল ৪টা", en: "Saturday 5 December · 4 pm" },
    ages: ["p1", "p6", "ssc"],
    fee: 20,
    prize: { bn: "৳১০,০০০ + জার্সি", en: "৳10,000 + jerseys" },
    joined: 254,
    daysLeft: 5,
    poster: { bg: "#FFF4D6", ink: "#6B4D00", shape: "ball" },
  },
  {
    id: "c9",
    title: { bn: "ছড়া বলো: ছোটদের আবৃত্তি", en: "Say a rhyme: little reciters" },
    org: { bn: "বিজয়ী আর্ট ক্লাব", en: "Beejoyi Art Club" },
    orgInitial: "বি",
    cat: "speech",
    format: "audio",
    ages: ["pre", "p1"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + গল্পের বই", en: "Certificate + storybook" },
    joined: 860,
    daysLeft: 10,
    beginner: true,
    poster: { bg: "#FDE3E9", ink: "#C8133F", shape: "mic" },
  },
  {
    id: "c10",
    title: { bn: "সুন্দর হাতের লেখা", en: "Best handwriting" },
    org: { bn: "সবুজপাতা স্কুল (নমুনা)", en: "Sabujpata School (sample)" },
    orgInitial: "স",
    cat: "writing",
    format: "photo",
    ages: ["p1", "p6"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + কলম সেট", en: "Certificate + pen set" },
    joined: 1103,
    daysLeft: 8,
    beginner: true,
    poster: { bg: "#ECEBFE", ink: "#4846D2", shape: "pen" },
  },
  {
    id: "c11",
    sponsor: { bn: "সবুজ টেলিকম (নমুনা)", en: "Sabuj Telecom (sample)" },
    title: { bn: "প্রথম বিতর্ক: অনলাইন রাউন্ড", en: "First debate: online round" },
    org: { bn: "যুক্তি বিতর্ক ক্লাব (নমুনা)", en: "Jukti Debate Club (sample)" },
    orgInitial: "যু",
    cat: "speech",
    format: "debate",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + মেন্টর সেশন", en: "Certificate + mentor session" },
    joined: 412,
    daysLeft: 14,
    beginner: true,
    poster: { bg: "#FFC329", ink: "#1E1E2E", shape: "mic" },
  },
  {
    id: "c12",
    title: { bn: "শীতের ছবি আঁকো", en: "Paint the winter" },
    org: { bn: "বিজয়ী আর্ট ক্লাব", en: "Beejoyi Art Club" },
    orgInitial: "বি",
    cat: "art",
    format: "photo",
    ages: ["pre", "p1", "p6"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + রঙের বাক্স", en: "Certificate + paint box" },
    joined: 0,
    daysLeft: 21,
    status: "upcoming",
    startsIn: 5,
    poster: { bg: "#E6F0FB", ink: "#24226E", shape: "sun" },
  },
  {
    id: "c13",
    round: { now: 1, of: 3 },
    inquiry: { bn: "একটা ছোট রোবট কীভাবে তোমার শহরের একটা সমস্যা কমাতে পারে?", en: "How could a small robot ease one problem in your town?" },
    title: { bn: "রোবোটিক্স চ্যালেঞ্জ: স্মার্ট শহর", en: "Robotics challenge: Smart city" },
    org: { bn: "বিজ্ঞান বন্ধু ক্লাব (নমুনা)", en: "Science Friends Club (sample)" },
    orgInitial: "বি",
    cat: "sci",
    format: "video",
    ages: ["p6", "ssc"],
    fee: 300,
    prize: { bn: "৳৩০,০০০ + রোবট কিট", en: "৳30,000 + robot kit" },
    joined: 0,
    daysLeft: 30,
    status: "upcoming",
    startsIn: 12,
    poster: { bg: "#1E1E2E", ink: "#8E8CFF", shape: "atom" },
  },
  {
    id: "c14",
    sponsor: { bn: "আলো ব্যাংক (নমুনা)", en: "Alo Bank (sample)" },
    title: { bn: "মাতৃভাষা দিবস কুইজ", en: "Mother Language Day quiz" },
    org: { bn: "কিশোর কলম (নমুনা)", en: "Kishor Kolom (sample)" },
    orgInitial: "ক",
    cat: "writing",
    format: "quiz",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "বই উপহার + সার্টিফিকেট", en: "Books + certificate" },
    joined: 3120,
    daysLeft: 0,
    status: "ended",
    poster: { bg: "#E8F2EC", ink: "#1F5A3E", shape: "pen" },
  },
  {
    id: "c15",
    title: { bn: "বর্ষার পাখি: ফটো কনটেস্ট", en: "Monsoon birds: photo contest" },
    org: { bn: "সবুজ বাংলা ফটো ক্লাব (নমুনা)", en: "Green Bangla Photo Club (sample)" },
    orgInitial: "স",
    cat: "nature",
    format: "photo",
    ages: ["p6", "ssc"],
    fee: 50,
    prize: { bn: "৳১৫,০০০ পুরস্কার", en: "৳15,000 in prizes" },
    joined: 1488,
    daysLeft: 0,
    status: "ended",
    poster: { bg: "#D9F0E2", ink: "#1F5A3E", shape: "leaf" },
  },
  {
    id: "c16",
    title: { bn: "কবিতা আবৃত্তি: রবীন্দ্র-নজরুল সন্ধ্যা", en: "Poetry recitation: Tagore–Nazrul evening" },
    org: { bn: "সুরের পাখি আবৃত্তি দল (নমুনা)", en: "Surer Pakhi Recitation Group (sample)" },
    orgInitial: "সু",
    cat: "speech",
    format: "video",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + বই উপহার", en: "Certificate + books" },
    joined: 964,
    daysLeft: 0,
    status: "ended",
    poster: { bg: "#FFD3DD", ink: "#99133A", shape: "mic" },
  },
  {
    id: "c17",
    round: { now: 3, of: 3 },
    inquiry: { bn: "তোমার এলাকার কোন গল্পটা সবার শোনা দরকার?", en: "Which story from your area does everyone need to hear?" },
    sponsor: { bn: "সবুজ টেলিকম (নমুনা)", en: "Sabuj Telecom (sample)" },
    title: { bn: "পডকাস্ট চ্যালেঞ্জ: আমার এলাকার গল্প", en: "Podcast challenge: Stories from my area" },
    org: { bn: "তরুণ কণ্ঠ রেডিও (নমুনা)", en: "Torun Kontho Radio (sample)" },
    orgInitial: "ত",
    cat: "speech",
    format: "audio",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "রেডিওতে প্রচার + সার্টিফিকেট", en: "Aired on radio + certificate" },
    joined: 702,
    daysLeft: 0,
    status: "ended",
    poster: { bg: "#C9E8F4", ink: "#0B4F5C", shape: "wave" },
  },
  {
    id: "c18",
    title: { bn: "আন্তঃস্কুল বিতর্ক উৎসব: চূড়ান্ত পর্ব", en: "Inter-school debate festival: finals" },
    org: { bn: "যুক্তি বিতর্ক ক্লাব (নমুনা)", en: "Jukti Debate Club (sample)" },
    orgInitial: "যু",
    cat: "speech",
    format: "debate",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "৳২০,০০০ + ট্রফি", en: "৳20,000 + trophy" },
    joined: 96,
    daysLeft: 0,
    status: "ended",
    poster: { bg: "#24226E", ink: "#FFC329", shape: "mic" },
  },
  {
    id: "c19",
    title: { bn: "গল্প লেখা: আমার ছোট্ট বীরত্ব", en: "Story writing: My small act of courage" },
    org: { bn: "কিশোর কলম (নমুনা)", en: "Kishor Kolom (sample)" },
    orgInitial: "ক",
    cat: "writing",
    format: "photo",
    ages: ["p1", "p6"],
    fee: 0,
    prize: { bn: "বই উপহার + সার্টিফিকেট", en: "Books + certificate" },
    joined: 0,
    daysLeft: 45,
    status: "upcoming",
    startsIn: 7,
    poster: { bg: "#E8F2EC", ink: "#1F5A3E", shape: "pen" },
  },
  {
    id: "c20",
    title: { bn: "দেশের গান: ছোটদের আসর", en: "Songs of the land: young voices" },
    org: { bn: "সুরের পাখি আবৃত্তি দল (নমুনা)", en: "Surer Pakhi Recitation Group (sample)" },
    orgInitial: "সু",
    cat: "speech",
    format: "audio",
    ages: ["p1", "p6"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + মেডেল", en: "Certificate + medal" },
    joined: 0,
    daysLeft: 24,
    status: "upcoming",
    startsIn: 9,
    poster: { bg: "#FFD3DD", ink: "#99133A", shape: "note" },
  },
  {
    id: "c21",
    title: { bn: "গাছ লাগাও, ভিডিও বানাও", en: "Plant a tree, film it" },
    org: { bn: "সবুজ বাংলা ফটো ক্লাব (নমুনা)", en: "Green Bangla Photo Club (sample)" },
    orgInitial: "স",
    cat: "nature",
    format: "video",
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "চারা উপহার + সার্টিফিকেট", en: "Saplings + certificate" },
    joined: 0,
    daysLeft: 38,
    status: "upcoming",
    startsIn: 14,
    poster: { bg: "#D9F0E2", ink: "#1F5A3E", shape: "leaf" },
  },
  {
    id: "c22",
    title: { bn: "ফুটবল জাগলিং চ্যালেঞ্জ", en: "Football juggling challenge" },
    org: { bn: "ঢাকা স্পোর্টস ক্লাব (নমুনা)", en: "Dhaka Sports Club (sample)" },
    orgInitial: "ঢা",
    cat: "sports",
    format: "video",
    ages: ["p1", "p6", "ssc"],
    fee: 50,
    prize: { bn: "ফুটবল + জার্সি", en: "Football + jersey" },
    joined: 0,
    daysLeft: 27,
    status: "upcoming",
    startsIn: 16,
    poster: { bg: "#FFF4D6", ink: "#6B4D00", shape: "ball" },
  },
  {
    id: "c23",
    title: { bn: "গণিত ধাঁধা কুইজ", en: "Maths puzzle quiz" },
    org: { bn: "বিজ্ঞান বন্ধু ক্লাব (নমুনা)", en: "Science Friends Club (sample)" },
    orgInitial: "বি",
    cat: "sci",
    format: "quiz",
    quizAt: { bn: "শুক্রবার, ২৫ ডিসেম্বর · সন্ধ্যা ৭টা", en: "Friday 25 December · 7 pm" },
    ages: ["p6", "ssc"],
    fee: 0,
    prize: { bn: "সার্টিফিকেট + পাজল বক্স", en: "Certificate + puzzle box" },
    joined: 0,
    daysLeft: 33,
    status: "upcoming",
    startsIn: 19,
    poster: { bg: "#ECEBFE", ink: "#4846D2", shape: "atom" },
  },
];

/** The subjects most students are joining right now, busiest first. */
export function popularCats(n: number) {
  const total = (k: CatKey) => contests.filter((c) => c.cat === k && statusOf(c) === "open").reduce((sum, c) => sum + c.joined, 0);
  return cats.filter((c) => c.key !== "all").sort((a, b) => total(b.key) - total(a.key)).slice(0, n);
}

/** Search across Bangla and English titles and subject names (Postel's law). */
export function matchesQuery(c: Contest, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const cat = cats.find((x) => x.key === c.cat)!.label;
  const f = formats[c.format].label;
  return [c.title.bn, c.title.en, c.org.bn, c.org.en, cat.bn, cat.en, f.bn, f.en].some((s) => s.toLowerCase().includes(q));
}

export const leaderboard = [
  { name: { bn: "তাসনিম", en: "Tasnim" }, cls: { bn: "৫ম শ্রেণি", en: "Class 5" }, score: 18420 },
  { name: { bn: "আরিয়ান", en: "Ariyan" }, cls: { bn: "৮ম শ্রেণি", en: "Class 8" }, score: 17305 },
  { name: { bn: "নুসরাত", en: "Nusrat" }, cls: { bn: "এইচএসসি", en: "HSC" }, score: 16980 },
  { name: { bn: "রাফি", en: "Rafi" }, cls: { bn: "৩য় শ্রেণি", en: "Class 3" }, score: 15112 },
  { name: { bn: "মাহি", en: "Mahi" }, cls: { bn: "৯ম শ্রেণি", en: "Class 9" }, score: 14870 },
  { name: { bn: "সাকিব", en: "Sakib" }, cls: { bn: "৭ম শ্রেণি", en: "Class 7" }, score: 14102 },
];

export const t = {
  nav: {
    contests: { bn: "কনটেস্ট", en: "Contests" },
    games: { bn: "গেম", en: "Games" },
    showcase: { bn: "শোকেস", en: "Showcase" },
    logout: { bn: "লগ আউট", en: "Log out" },
    forInst: { bn: "প্রতিষ্ঠানের জন্য", en: "For institutions" },
    login: { bn: "লগ ইন", en: "Log in" },
    // Account sign-up. Kept distinct from "join a contest" so one label = one action.
    join: { bn: "ফ্রি সাইন আপ", en: "Sign up free" },
    menu: { bn: "মেনু", en: "Menu" },
    home: { bn: "হোম", en: "Home" },
    profile: { bn: "প্রোফাইল", en: "Profile" },
  },
  hero: {
    verbs: {
      bn: ["আঁকো", "লেখো", "বলো", "গাও", "খেলো"],
      en: ["Draw", "Write", "Speak", "Sing", "Play"],
    },
    line2: { bn: "জিতে নাও সার্টিফিকেট আর পুরস্কার", en: "and win certificates and prizes" },
    sub: {
      bn: "প্রি-স্কুল থেকে এইচএসসি, সবার জন্য কনটেস্ট আর গেম।",
      en: "Contests and games for every student, preschool to HSC.",
    },
    searchPh: { bn: "আঁকা, কুইজ, আবৃত্তি… খুঁজে দেখো", en: "Search drawing, quiz, recitation…" },
    searchBtn: { bn: "কনটেস্ট খোঁজো", en: "Find contests" },
    running: { bn: "চলমান কনটেস্ট", en: "Running now" },
    popular: { bn: "জনপ্রিয় বিষয়", en: "Popular subjects" },
  },
  mission: {
    title: { bn: "প্রতিযোগিতায় শেখা, আত্মবিশ্বাসে এগিয়ে চলা", en: "Learn through contests, grow in confidence" },
    body: {
      bn: "বিজয়ী-তে প্রি-স্কুল থেকে এইচএসসি পর্যন্ত প্রতিটি শিক্ষার্থী নিজের প্রতিভা দেখানোর মঞ্চ পায়। শেখার কার্ড দিয়ে শুরু, বিচারকদের নম্বর আর মন্তব্যে প্রতি রাউন্ডে উন্নতি, আর শেষে সার্টিফিকেট ও স্কিল স্কোরকার্ড। জিতুক বা না জিতুক, প্রতিটি কনটেস্ট থেকে সে ফেরে নতুন দক্ষতা আর বাড়তি আত্মবিশ্বাস নিয়ে।",
      en: "On Beejoyi, every student from preschool to HSC gets a stage to show their talent. It starts with a learning card, improves round by round with judges' scores and comments, and ends with a certificate and a Skill Scorecard. Win or not, every contest sends them home with new skills and more confidence.",
    },
    cta: { bn: "করে করে শেখো", en: "Learn by Doing" },
    steps: [
      { bn: "যত্ন", en: "Nurture" },
      { bn: "প্রতিযোগিতা", en: "Compete" },
      { bn: "অগ্রগতি", en: "Grow" },
    ],
    alt: {
      bn: "তিন ধাপের সিঁড়ি: চারাগাছে পানি দেওয়া, পেন্সিল হাতে এক শিশু, আর ট্রফি হাতে আরেক শিশু। যত্ন, প্রতিযোগিতা, অগ্রগতি।",
      en: "Three rising steps: a seedling being watered, a child holding a pencil, and a child lifting a trophy. Nurture, Compete, Grow.",
    },
  },
  contests: {
    title: { bn: "এখন চলছে", en: "Open now" },
    sub: { bn: "যেগুলো চলছে আর যেগুলো শিগগিরই আসছে, এক জায়গায়।", en: "What's running now and what's coming soon, in one place." },
    tabs: {
      all: { bn: "সব", en: "All" },
      open: { bn: "চলমান", en: "Ongoing" },
      upcoming: { bn: "আসন্ন", en: "Upcoming" },
    },
    beginner: { bn: "প্রথমবার? এখান থেকে শুরু করো", en: "First time? Start here" },
    seeAll: { bn: "সব দেখো", en: "See all" },
    free: { bn: "ফ্রি", en: "Free" },
    joined: { bn: "জন যোগ দিয়েছে", en: "joined" },
    daysLeft: { bn: "দিন বাকি", en: "days left" },
    lastDay: { bn: "আজই শেষ দিন", en: "Last day" },
    emptyTitle: { bn: "এখানে এখনো কোনো কনটেস্ট নেই", en: "No contests here yet" },
    emptyBody: { bn: "নতুন কনটেস্ট এলেই জানিয়ে দেব।", en: "We'll let you know as soon as one opens." },
    notify: { bn: "আমাকে জানিও", en: "Notify me" },
    clear: { bn: "সব ফিল্টার মুছে দাও", en: "Clear all filters" },
    level: {
      badge: { bn: "প্রথম ধাপ", en: "Level 1" },
      body: { bn: "আগে কখনো অংশ নাওনি? এই কনটেস্টগুলো নতুনদের জন্যই বানানো।", en: "Never entered a contest? These are made for first-timers." },
      points: [
        { bn: "ফ্রি, কোনো ফি লাগে না", en: "Free, no entry fee" },
        { bn: "৩ মিনিটের শেখার কার্ড দিয়ে শুরু", en: "Starts with a 3-minute learning card" },
        { bn: "শেষ করলেই স্কিল স্কোরকার্ড", en: "Finish and get a Skill Scorecard" },
      ],
      all: { bn: "প্রথম ধাপের সব কনটেস্ট", en: "All Level 1 contests" },
    },
    sample: { bn: "নমুনা কনটেস্ট", en: "Sample contests" },
  },
  list: {
    title: { bn: "সব কনটেস্ট", en: "All contests" },
    sub: {
      bn: "বয়স, বিষয় আর ফি দিয়ে বেছে নাও। ফিল্টার করা লিংক শেয়ার করলে অন্যরাও একই তালিকা দেখবে।",
      en: "Filter by age, subject and fee. Share the link and others see the same list.",
    },
    searchPh: { bn: "কনটেস্টের নাম বা বিষয় লেখো", en: "Search by contest name or subject" },
    status: {
      open: { bn: "চলছে", en: "Open now" },
      upcoming: { bn: "শীঘ্রই আসছে", en: "Coming soon" },
      ended: { bn: "ফলাফল", en: "Results" },
    },
    age: { bn: "বয়স / শ্রেণি", en: "Age / class" },
    subject: { bn: "বিষয়", en: "Subject" },
    org: { bn: "আয়োজক", en: "Organizer" },
    allOrgs: { bn: "সব আয়োজক", en: "All organizers" },
    freeOnly: { bn: "শুধু ফ্রি", en: "Free only" },
    levelOne: { bn: "প্রথম ধাপ", en: "Level 1" },
    filters: { bn: "ফিল্টার", en: "Filters" },
    count: { bn: "টি কনটেস্ট", en: " contests" },
    countOne: { bn: "টি কনটেস্ট", en: " contest" },
    show: { bn: "দেখাও", en: "Show" },
    clearAll: { bn: "সব ফিল্টার মুছে দাও", en: "Clear all filters" },
    startsIn: { bn: "দিন পরে শুরু", en: "days until it opens" },
    remind: { bn: "মনে করিয়ে দিও", en: "Remind me" },
    reminded: { bn: "মনে করিয়ে দেব", en: "We'll remind you" },
    resultsOut: { bn: "ফলাফল প্রকাশিত", en: "Results are out" },
    seeWinners: { bn: "বিজয়ী দেখো", en: "See winners" },
    entries: { bn: "টি জমা", en: "entries" },
    emptyTitle: { bn: "এই ফিল্টারে কোনো কনটেস্ট নেই", en: "No contests match these filters" },
    emptyHint: { bn: "একটা ফিল্টার সরিয়ে দেখো:", en: "Try removing a filter:" },
    remove: { bn: "সরাও", en: "Remove" },
    tryOther: { bn: "অন্য ট্যাবে আছে", en: "Found in another tab" },
  },
  how: {
    title: { bn: "কীভাবে কাজ করে", en: "How it works" },
    art: {
      uploaded: { bn: "আপলোড হয়েছে", en: "Uploaded" },
      join: { bn: "যোগ দাও", en: "Join" },
      certificate: { bn: "সার্টিফিকেট", en: "Certificate" },
      name: { bn: "আয়েশা", en: "Ayesha" },
    },
    steps: [
      { t: { bn: "যোগ দাও, শিখে নাও", en: "Join and learn" }, d: { bn: "ফোন নম্বর দিয়েই যোগ দাও। শুরুর আগে ৩ মিনিটের একটা শেখার কার্ড, ফাঁকা পাতার ভয় নেই।", en: "Join with just your phone number. A 3-minute learning card comes first, so you never face a blank page." } },
      { t: { bn: "জমা দাও, ফিডব্যাক নাও", en: "Submit, get feedback" }, d: { bn: "ফোন থেকেই আপলোড করো। বিচারকরা প্রতিটি দিকে ১–৭ নম্বর আর মন্তব্য দেবেন, তুমি আরো ভালো করবে।", en: "Upload from your phone. Judges score each criterion 1–7 with comments, so you can improve." } },
      { t: { bn: "সার্টিফিকেট আর স্কোরকার্ড নাও", en: "Earn a certificate and scorecard" }, d: { bn: "যে শেষ করে, সে-ই পায় সার্টিফিকেট আর যাচাইযোগ্য স্কিল স্কোরকার্ড। জিতলে পুরস্কারও।", en: "Everyone who finishes gets a certificate and a verified Skill Scorecard. Winners get prizes too." } },
    ],
  },
  games: {
    title: { bn: "একটু খেলে নাও", en: "Take a game break" },
    sub: { bn: "বটের সাথে বা বন্ধুদের সাথে, সাইন-আপ ছাড়াই খেলো। স্কোর সেভ করতে চাইলে তবেই অ্যাকাউন্ট।", en: "Play against the bot or with friends, no sign-up needed. Create an account only if you want to save your score." },
    modes: {
      solo: { bn: "একা", en: "Solo" },
      bot: { bn: "বটের সাথে", en: "vs bot" },
      friends: { bn: "বন্ধুর সাথে", en: "with friends" },
    },
    play: { bn: "খেলো", en: "Play" },
    board: { bn: "এই সপ্তাহের সেরা ৬", en: "This week's top 6" },
    all: { bn: "সব গেম", en: "All Games" },
    resets: { bn: "প্রতি শনিবার নতুন করে শুরু", en: "Resets every Saturday" },
    list: [
      { key: "2048", name: { bn: "২০৪৮", en: "2048" }, d: { bn: "সংখ্যা মিলাও, ২০৪৮ বানাও", en: "Merge numbers to reach 2048" } },
      { key: "chess", name: { bn: "দাবা", en: "Chess" }, d: { bn: "পক্ষ আর লেভেল বেছে বটের সাথে দাবা খেলো", en: "Play the bot; pick your side and difficulty" } },
      { key: "connect4", name: { bn: "কানেক্ট ফোর", en: "Connect Four" }, d: { bn: "গুটি ফেলো, বটের আগে চারটা এক লাইনে করো", en: "Drop discs and line up four before the bot" } },
      { key: "gomoku", name: { bn: "গোমোকু", en: "Gomoku" }, d: { bn: "পাঁচটা গুটি এক লাইনে", en: "Get five in a row" } },
      { key: "mancala", name: { bn: "মানকালা", en: "Mancala" }, d: { bn: "বীজ বোনো, বেশি জমাও", en: "Sow seeds, collect the most" } },
      { key: "memory", name: { bn: "মেমরি ম্যাচ", en: "Memory Match" }, d: { bn: "কার্ড উল্টাও, বটের চেয়ে বেশি জোড়া মেলাও", en: "Flip cards and find more pairs than the bot" } },
      { key: "rps", name: { bn: "রক পেপার সিজার্স", en: "Rock paper scissors" }, d: { bn: "দ্রুত, মজার, এক রাউন্ড", en: "Quick rounds against the clock" } },
      { key: "sudoku", name: { bn: "সুডোকু", en: "Sudoku" }, d: { bn: "প্রতিটি সারি, কলাম আর ঘরে ১ থেকে ৯ বসাও", en: "Fill every row, column and box with 1 to 9" } },
      { key: "tictactoe", name: { bn: "টিক-ট্যাক-টো", en: "Tic-Tac-Toe" }, d: { bn: "বটের আগে তিনটা এক লাইনে করো", en: "Get three in a row before the bot does" } },
    ],
  },
  showcase: {
    title: { bn: "বিজয়ীদের কাজ", en: "Winning entries" },
    sub: { bn: "আগের কনটেস্টের সেরা কাজগুলো। (নমুনা; আসল কাজ অভিভাবকের অনুমতি নিয়ে দেখানো হবে)", en: "Top entries from past contests. (Samples; real work shown with parent consent)" },
    all: { bn: "সব কাজ দেখো", en: "See all entries" },
  },
  parents: {
    title: { bn: "বাবা-মায়ের জন্য", en: "For parents" },
    sub: { bn: "আপনার সন্তান নিরাপদে অংশ নেবে, এটা আমাদের প্রথম দায়িত্ব। সব কিছু থাকে আপনার নিয়ন্ত্রণে।", en: "Your child's safety comes first, and everything stays in your control." },
    cta: { bn: "সাইন আপ করুন", en: "Sign up" },
    faq: { bn: "অভিভাবকদের প্রশ্ন", en: "Questions from parents" },
    points: [
      { t: { bn: "প্রোফাইল আপনার হাতে", en: "You control the profile" }, d: { bn: "ছোটদের অ্যাকাউন্ট খোলেন ও চালান বাবা-মা।", en: "Parents create and manage accounts for younger children." } },
      { t: { bn: "শুধু যাচাই করা আয়োজক", en: "Only verified organisers" }, d: { bn: "প্রতিটি স্কুল, ক্লাব ও ব্র্যান্ড অনুমোদনের পরেই কনটেস্ট চালাতে পারে।", en: "Every school, club and brand is approved before it can run a contest." } },
      { t: { bn: "যোগাযোগের তথ্য গোপন", en: "Contact details stay private" }, d: { bn: "সন্তানের ফোন, ঠিকানা বা স্কুলের বিস্তারিত কখনো প্রকাশ্যে দেখানো হয় না।", en: "A child's phone, address and school details are never shown publicly." } },
      { t: { bn: "স্বচ্ছ ফি, স্থায়ী সার্টিফিকেট", en: "Clear fees, lasting certificates" }, d: { bn: "সার্টিফিকেট যেকোনো সময় ডাউনলোড করা যায়।", en: "Download certificates any time." } },
    ],
  },
  b2b: {
    title: { bn: "কনটেস্ট আয়োজন করুন বিজয়ীতে", en: "Run your contests on Beejoyi" },
    sub: {
      bn: "কাগজের ফর্ম, গুগল ফর্ম আর স্প্রেডশিটের ঝামেলা বাদ। রেজিস্ট্রেশন থেকে সার্টিফিকেট, সব এক ড্যাশবোর্ডে।",
      en: "No more paper forms, Google Forms and spreadsheets. Registration to certificates, all in one dashboard.",
    },
    inst: {
      more: { bn: "শিক্ষাপ্রতিষ্ঠানের জন্য", en: "For education" },
      t: { bn: "স্কুল, ক্লাব ও শিক্ষকদের জন্য", en: "For schools, clubs and teachers" },
      points: [
        { bn: "তৈরি ৩-রাউন্ড টেমপ্লেট আর ১–৭ রুব্রিক লাইব্রেরি", en: "Ready 3-round templates and a 1–7 rubric library" },
        { bn: "জমা, বিচারক আর ফলাফল এক ড্যাশবোর্ডে", en: "Entries, judges and results in one dashboard" },
        { bn: "বিকাশ/নগদে এন্ট্রি ফি সংগ্রহ", en: "Collect entry fees by bKash or Nagad" },
        { bn: "২৪ ঘণ্টার মধ্যে অনুমোদন, শুরু ফ্রিতে", en: "Approved within 24 hours, free to start" },
      ],
      cta: { bn: "প্রতিষ্ঠানের জন্য দেখুন", en: "See plans for institutions" },
    },
    brand: {
      more: { bn: "ব্র্যান্ডের জন্য", en: "For brands" },
      t: { bn: "ব্র্যান্ড ও সিএসআর-এর জন্য", en: "For brands and CSR teams" },
      points: [
        { bn: "সারা দেশের যাচাই করা শিক্ষার্থীদের কাছে পৌঁছান", en: "Reach verified students across Bangladesh" },
        { bn: "আপনার নামে কনটেস্ট স্পন্সর করুন", en: "Sponsor a contest under your name" },
        { bn: "জেলাভিত্তিক অংশগ্রহণ আর স্কিল-বৃদ্ধির সিএসআর রিপোর্ট", en: "District reach and skill growth in a CSR impact report" },
      ],
      cta: { bn: "পার্টনার হোন", en: "Become a partner" },
    },
  },
  faq: {
    title: { bn: "প্রায়ই জিজ্ঞেস করা প্রশ্ন", en: "Common questions" },
    items: [
      { q: { bn: "বিজয়ীতে যোগ দিতে কি টাকা লাগে?", en: "Does it cost anything to join?" }, a: { bn: "অ্যাকাউন্ট খোলা আর গেম খেলা সম্পূর্ণ ফ্রি। বেশিরভাগ কনটেস্ট ফ্রি; কিছু কনটেস্টে ছোট এন্ট্রি ফি থাকে, যা কার্ডেই লেখা থাকে।", en: "Creating an account and playing games is free. Most contests are free; some have a small entry fee, shown on the contest card." } },
      { q: { bn: "কোন বয়সের শিক্ষার্থীরা অংশ নিতে পারে?", en: "What ages can take part?" }, a: { bn: "৩ বছর থেকে এইচএসসি পর্যন্ত। প্রতিটি কনটেস্টে বয়স বা শ্রেণি লেখা থাকে।", en: "From age 3 up to HSC. Every contest shows which ages or classes it is for." } },
      { q: { bn: "আমার সন্তানের তথ্য কি নিরাপদ?", en: "Is my child's information safe?" }, a: { bn: "হ্যাঁ। ছোটদের প্রোফাইল বাবা-মা চালান, আর যোগাযোগের তথ্য কখনো প্রকাশ্যে দেখানো হয় না।", en: "Yes. Parents manage younger children's profiles, and contact details are never shown publicly." } },
      { q: { bn: "বিজয়ী কীভাবে ঠিক হয়?", en: "How are winners chosen?" }, a: { bn: "প্রতিটি কনটেস্টের নম্বর দেওয়ার নিয়ম (রুব্রিক) আগেই প্রকাশ করা থাকে। বিচারকরা প্রতিটি দিকে ১ থেকে ৭ নম্বর দেন, নাম না দেখে। ভোট বা লাইকে কেউ জেতে না।", en: "Each contest publishes its scoring guide (rubric) in advance. Judges score every criterion from 1 to 7 without seeing names. Nobody wins on votes or likes." } },
      { q: { bn: "না জিতলে কী পাব?", en: "What do I get if I don't win?" }, a: { bn: "যে শেষ করে, সে-ই পায় স্কিল স্কোরকার্ড: প্রতিটি দিকে ১–৭ নম্বর, বিচারকের মন্তব্য আর যাচাই লিংক। কেউ খালি হাতে ফেরে না।", en: "Everyone who finishes gets a Skill Scorecard: a 1–7 score on every criterion, judges' comments and a verify link. Nobody leaves empty-handed." } },
      { q: { bn: "ফ্রি কনটেস্টের খরচ কে দেয়?", en: "Who pays for free contests?" }, a: { bn: "ব্র্যান্ড আর প্রতিষ্ঠান, তাদের সিএসআর বাজেট থেকে। তাদের নাম কনটেস্টে লেখা থাকে; তোমার কোনো লুকানো খরচ নেই।", en: "Brands and organisations, from their CSR budgets. Their name is shown on the contest, and there are no hidden costs for you." } },
    ],
  },
  final: {
    title: { bn: "পরের বিজয়ী হতে পারো তুমি", en: "The next winner could be you" },
    sub: { bn: "ফ্রি অ্যাকাউন্ট খোলো, আজই প্রথম কনটেস্টে যোগ দাও।", en: "Create a free account and join your first contest today." },
    alt: { bn: "ফোনের ভেতর থেকে একটি শিশু উঁকি দিচ্ছে, চারপাশে ট্রফি, মেডেল, তারা আর সার্টিফিকেট ভাসছে", en: "A child peeks out of a phone, surrounded by a floating trophy, medal, star and certificate" },
  },
  footer: {
    tag: { bn: "বাংলাদেশের শিক্ষার্থীদের কনটেস্ট প্ল্যাটফর্ম", en: "The contest platform for students in Bangladesh" },
    cols: [
      { t: { bn: "শিক্ষার্থী", en: "Students" }, links: [{ bn: "কনটেস্ট", en: "Contests", href: "/contests" }, { bn: "গেম", en: "Games", href: "/games" }, { bn: "শোকেস", en: "Showcase", href: "/showcase" }] },
      { t: { bn: "প্রতিষ্ঠান", en: "Organisations" }, links: [{ bn: "প্রতিষ্ঠানের জন্য", en: "For institutions", href: "/education" }, { bn: "ব্র্যান্ডের জন্য", en: "For brands", href: "/brands" }, { bn: "পার্টনার হোন", en: "Become a partner", href: "/partners" }, { bn: "মূল্য", en: "Pricing", href: "/pricing" }, { bn: "ইমপ্যাক্ট ও বিনিয়োগকারী", en: "Impact & investors" }] },
      { t: { bn: "বিজয়ী", en: "Beejoyi" }, links: [{ bn: "আমাদের সম্পর্কে", en: "About us" }, { bn: "শপ", en: "Shop" }, { bn: "প্রশ্নোত্তর", en: "FAQ" }, { bn: "যোগাযোগ", en: "Contact" }] },
    ],
    legal: { bn: "© ২০২৬ বিজয়ী ফাউন্ডেশন", en: "© 2026 Beejoyi Foundation" },
    terms: { bn: "শর্তাবলি", en: "Terms" },
    privacy: { bn: "গোপনীয়তা", en: "Privacy" },
    follow: { bn: "আমাদের সাথে থাকো", en: "Follow us" },
  },
} as const;

/* ---------- Contest detail page ---------- */

type SubjectGuide = {
  overview: L;
  format: L;
  steps: L[];
  rules: L[];
  rubric: { name: L; weight: number; top: L }[];
  /** The 3-minute learning card shown before you make your entry */
  learn: L[];
};

// Per-format defaults. Organisers will be able to edit these in the Studio.
export const formatGuides: Record<Format, SubjectGuide> = {
  quiz: {
    learn: [
      { bn: "৩০টি প্রশ্ন, ২০ মিনিট। ভুল উত্তরে নম্বর কাটে না, তাই সব প্রশ্নের উত্তর দাও।", en: "30 questions in 20 minutes. Wrong answers cost nothing, so answer every one." },
      { bn: "কঠিন প্রশ্নে আটকে থেকো না; পরে ফিরে আসা যায়।", en: "Don't get stuck on a hard one; you can come back to it." },
      { bn: "শুরুর আগে ফোনের চার্জ আর ইন্টারনেট দেখে নাও।", en: "Check your battery and internet before you start." },
    ],
    overview: {
      bn: "নির্দিষ্ট সময়ে অনলাইনে কুইজ দাও, ফোন বা কম্পিউটার যেকোনোটা দিয়ে। প্রশ্ন তোমার শ্রেণির উপযোগী।",
      en: "Take the quiz online at the set time, on a phone or computer. Questions suit your class.",
    },
    format: { bn: "অনলাইন কুইজ: ৩০টি প্রশ্ন, ২০ মিনিট", en: "Online quiz: 30 questions, 20 minutes" },
    steps: [
      { bn: "যোগ দাও", en: "Join" },
      { bn: "নির্ধারিত সময়ে লগ ইন করো", en: "Log in at the set time" },
      { bn: "২০ মিনিটে উত্তর দাও", en: "Answer within 20 minutes" },
    ],
    rules: [
      { bn: "কুইজ একবারই দেওয়া যাবে", en: "The quiz can be taken once" },
      { bn: "ইন্টারনেট সার্চ বা অন্যের সাহায্য নেওয়া যাবে না", en: "No web search and no help from others" },
      { bn: "নম্বর সমান হলে যে কম সময়ে শেষ করেছে সে এগিয়ে", en: "On a tie, the faster finish ranks higher" },
    ],
    rubric: [
      { name: { bn: "সঠিক উত্তর", en: "Correct answers" }, weight: 90, top: { bn: "প্রায় সব প্রশ্নের সঠিক উত্তর", en: "Almost every answer correct" } },
      { name: { bn: "সময় (টাই হলে)", en: "Time (tie-break)" }, weight: 10, top: { bn: "নির্ধারিত সময়ের অনেক আগে শেষ", en: "Finished well within the time" } },
    ],
  },
  photo: {
    learn: [
      { bn: "জানালার পাশে দিনের আলোয় তোলো; ফ্ল্যাশ বন্ধ রাখো।", en: "Shoot by a window in daylight; keep the flash off." },
      { bn: "আঁকা ছবি হলে ফোন একদম সোজা ওপরে ধরো, যেন কাগজ বাঁকা না দেখায়।", en: "For a drawing, hold the phone straight above so the paper isn't skewed." },
      { bn: "মূল জিনিসটা মাঝখানে নয়, এক পাশে রাখলে ছবি বেশি জীবন্ত লাগে।", en: "Placing the subject off-centre often makes the photo feel more alive." },
    ],
    overview: {
      bn: "ছবি তোলো, বা আঁকা ছবির ছবি তোলো, তারপর আপলোড করো। ফোনের ক্যামেরাই যথেষ্ট।",
      en: "Take a photo, or photograph your artwork, then upload it. A phone camera is enough.",
    },
    format: { bn: "ছবি: JPG বা PNG, সর্বোচ্চ ১৫ MB, ৩টি পর্যন্ত", en: "Photo: JPG or PNG, up to 15 MB, up to 3" },
    steps: [
      { bn: "বিষয় অনুযায়ী ছবি তোলো বা আঁকো", en: "Shoot or draw on the theme" },
      { bn: "ভালো আলোতে, সোজা করে তোলো", en: "Shoot it straight, in good light" },
      { bn: "এক লাইনের ক্যাপশন দিয়ে আপলোড করো", en: "Upload with a one-line caption" },
    ],
    rules: [
      { bn: "কাজটি নিজের হতে হবে", en: "The work must be your own" },
      { bn: "হালকা এডিট (উজ্জ্বলতা, ক্রপ) চলবে; এআই বা জোড়া লাগানো ছবি চলবে না", en: "Light edits (brightness, crop) are fine; no AI or compositing" },
      { bn: "সর্বোচ্চ ৩টি ছবি", en: "Up to 3 photos" },
    ],
    rubric: [
      { name: { bn: "সৃজনশীলতা ও মুহূর্ত", en: "Creativity & moment" }, weight: 40, top: { bn: "এমন মুহূর্ত বা ভাবনা, যা আর কেউ দেখায়নি", en: "A moment or idea nobody else showed" } },
      { name: { bn: "বিষয়ের সাথে মিল", en: "Fits the theme" }, weight: 30, top: { bn: "বিষয়টা এক দেখাতেই বোঝা যায়", en: "The theme is clear at a glance" } },
      { name: { bn: "কম্পোজিশন ও আলো", en: "Composition & light" }, weight: 30, top: { bn: "আলো আর ফ্রেম মিলে চোখ ঠিক জায়গায় যায়", en: "Light and framing lead the eye where it should go" } },
    ],
  },
  video: {
    learn: [
      { bn: "শুরুতেই এক লাইনে বলো, কী নিয়ে বলবে।", en: "Say in one line, right at the start, what you'll talk about." },
      { bn: "ফোন আড়াআড়ি ধরো, মুখের সামনে থেকে আলো রাখো।", en: "Hold the phone sideways and keep the light in front of your face." },
      { bn: "একবার মহড়া দিয়ে সময় মেপে নাও; ৩ মিনিটের মধ্যে থাকো।", en: "Rehearse once and time yourself; stay under 3 minutes." },
    ],
    overview: {
      bn: "ফোনে ভিডিও রেকর্ড করে জমা দাও: আবৃত্তি, বক্তৃতা, পিচ বা প্রজেক্টের ডেমো।",
      en: "Record a video on your phone and submit it: a recitation, speech, pitch or project demo.",
    },
    format: { bn: "ভিডিও: MP4, সর্বোচ্চ ৩ মিনিট, ২০০ MB", en: "Video: MP4, up to 3 minutes, 200 MB" },
    steps: [
      { bn: "কী বলবে বা দেখাবে ঠিক করো", en: "Plan what you'll say or show" },
      { bn: "শান্ত, আলোকিত জায়গায় রেকর্ড করো", en: "Record somewhere quiet and bright" },
      { bn: "প্রোফাইল থেকে আপলোড করো", en: "Upload it from your profile" },
    ],
    rules: [
      { bn: "ভিডিওতে অংশগ্রহণকারীকেই দেখা যেতে হবে", en: "The participant must appear in the video" },
      { bn: "সময়সীমা ৩ মিনিট; বেশি হলে নম্বর কাটা যাবে", en: "3-minute limit; longer entries lose marks" },
      { bn: "এক টানে রেকর্ড; কাটাছেঁড়া চলবে না", en: "One continuous take, no cuts" },
    ],
    rubric: [
      { name: { bn: "বিষয়বস্তু", en: "Content" }, weight: 35, top: { bn: "পরিষ্কার ভাবনা, তথ্য বা উদাহরণ দিয়ে পোক্ত", en: "A clear idea, backed by facts or examples" } },
      { name: { bn: "ভাব ও উপস্থাপনা", en: "Expression & delivery" }, weight: 35, top: { bn: "চোখ, কণ্ঠ আর ভঙ্গি মিলে শ্রোতাকে ধরে রাখে", en: "Eyes, voice and gesture hold the audience" } },
      { name: { bn: "সাবলীলতা", en: "Fluency" }, weight: 20, top: { bn: "কোথাও আটকায় না, স্বাভাবিক গতি", en: "Never stalls; a natural pace" } },
      { name: { bn: "সময় মেনে চলা", en: "Timing" }, weight: 10, top: { bn: "সময়ের মধ্যে, তাড়াহুড়ো ছাড়া", en: "Within time, without rushing" } },
    ],
  },
  audio: {
    learn: [
      { bn: "কাপড়-ভরা ছোট ঘরে রেকর্ড করো; প্রতিধ্বনি কম হয়।", en: "Record in a small room with soft things around; there's less echo." },
      { bn: "ফোন মুখ থেকে এক বিঘত দূরে রাখো।", en: "Keep the phone about a hand-span from your mouth." },
      { bn: "গল্পে একটা শুরু, একটা মোড় আর একটা শেষ রাখো।", en: "Give your story a beginning, a twist and an ending." },
    ],
    overview: {
      bn: "শুধু কণ্ঠ: ছড়া, গল্প বা পডকাস্ট রেকর্ড করে জমা দাও। ক্যামেরার সামনে আসতে হবে না।",
      en: "Voice only: record a rhyme, story or podcast and submit it. No camera needed.",
    },
    format: { bn: "অডিও: MP3 বা M4A, সর্বোচ্চ ৩ মিনিট, ৫০ MB", en: "Audio: MP3 or M4A, up to 3 minutes, 50 MB" },
    steps: [
      { bn: "ছড়া, গল্প বা বিষয় বেছে নাও", en: "Pick your rhyme, story or topic" },
      { bn: "শান্ত জায়গায় ফোনে রেকর্ড করো", en: "Record on a phone somewhere quiet" },
      { bn: "প্রোফাইল থেকে আপলোড করো", en: "Upload it from your profile" },
    ],
    rules: [
      { bn: "কণ্ঠ অংশগ্রহণকারীর নিজের হতে হবে", en: "The voice must be the participant's own" },
      { bn: "ব্যাকগ্রাউন্ড মিউজিক চলবে না", en: "No background music" },
      { bn: "সময়সীমা ৩ মিনিট", en: "3-minute limit" },
    ],
    rubric: [
      { name: { bn: "উচ্চারণ", en: "Pronunciation" }, weight: 35, top: { bn: "প্রতিটি শব্দ শুদ্ধ আর স্পষ্ট", en: "Every word correct and clear" } },
      { name: { bn: "ভাব ও আবেগ", en: "Expression" }, weight: 35, top: { bn: "কণ্ঠেই গল্পের ছবি ফুটে ওঠে", en: "The voice alone paints the story" } },
      { name: { bn: "সাবলীলতা", en: "Fluency" }, weight: 20, top: { bn: "কোথাও আটকায় না, স্বাভাবিক গতি", en: "Never stalls; a natural pace" } },
      { name: { bn: "সময় মেনে চলা", en: "Timing" }, weight: 10, top: { bn: "সময়ের মধ্যে, তাড়াহুড়ো ছাড়া", en: "Within time, without rushing" } },
    ],
  },
  debate: {
    learn: [
      { bn: "প্রতিটি যুক্তি তিন ধাপে: দাবি, প্রমাণ, উদাহরণ।", en: "Build each argument in three parts: claim, evidence, example." },
      { bn: "প্রতিপক্ষের সবচেয়ে শক্ত যুক্তিটার জবাব আগে দাও।", en: "Answer the other side's strongest point first." },
      { bn: "দলে আগেই ঠিক করো কে কোন অংশ বলবে।", en: "Agree in advance who covers which part." },
    ],
    overview: {
      bn: "৩ জনের দল বানাও, তারপর লাইভ অনলাইন রাউন্ডে অন্য দলের সাথে বিতর্ক করো। জিতলে পুরো দল বিজয়ী।",
      en: "Form a team of 3 and debate other teams in live online rounds. Wins go to the whole team.",
    },
    format: { bn: "দলগত: ৩ জন, ভিডিও কলে লাইভ রাউন্ড, নকআউট পদ্ধতি", en: "Teams of 3, live rounds on video call, knockout" },
    steps: [
      { bn: "৩ জনের দল নিয়ে যোগ দাও", en: "Join with a team of 3" },
      { bn: "বিষয় আর সময়সূচি এসএমএসে পাবে", en: "Get the motion and schedule by SMS" },
      { bn: "লাইভ রাউন্ডে বিতর্ক করো", en: "Debate in the live round" },
    ],
    rules: [
      { bn: "দলের সবাই একই প্রতিষ্ঠানের হতে হবে", en: "All team members must be from the same institution" },
      { bn: "প্রত্যেক বক্তা ৪ মিনিট সময় পাবে", en: "Each speaker gets 4 minutes" },
      { bn: "প্রতিপক্ষকে সম্মান করে কথা বলতে হবে", en: "Speak respectfully to the other team" },
    ],
    rubric: [
      { name: { bn: "যুক্তি", en: "Argument" }, weight: 40, top: { bn: "প্রতিটি দাবির পেছনে প্রমাণ আর উদাহরণ", en: "Evidence and an example behind every claim" } },
      { name: { bn: "খণ্ডন", en: "Rebuttal" }, weight: 30, top: { bn: "প্রতিপক্ষের মূল যুক্তির সরাসরি জবাব", en: "Answers the other side's main point head-on" } },
      { name: { bn: "উপস্থাপনা", en: "Delivery" }, weight: 20, top: { bn: "আত্মবিশ্বাসী, স্পষ্ট, সম্মান রেখে", en: "Confident, clear and respectful" } },
      { name: { bn: "দলের সমন্বয়", en: "Teamwork" }, weight: 10, top: { bn: "তিনজনের কথা এক সুতোয় গাঁথা", en: "Three speakers, one connected case" } },
    ],
  },
};

export const childProfiles = [
  { id: "k1", name: { bn: "আয়েশা", en: "Ayesha" }, age: "p1" as AgeKey, cls: { bn: "২য় শ্রেণি", en: "Class 2" } },
  { id: "k2", name: { bn: "রাফি", en: "Rafi" }, age: "pre" as AgeKey, cls: { bn: "প্রি-স্কুল", en: "Preschool" } },
  { id: "me", name: { bn: "আমি নিজে", en: "Myself" }, age: "ssc" as AgeKey, cls: { bn: "এইচএসসি", en: "HSC" } },
];

export const detail = {
  back: { bn: "সব কনটেস্ট", en: "All contests" },
  verified: { bn: "যাচাই করা আয়োজক", en: "Verified organiser" },
  facts: {
    age: { bn: "কারা পারবে", en: "Who can join" },
    fee: { bn: "এন্ট্রি ফি", en: "Entry fee" },
    deadline: { bn: "শেষ সময়", en: "Deadline" },
    prize: { bn: "পুরস্কার", en: "Prize" },
    opens: { bn: "শুরু হবে", en: "Opens" },
    ended: { bn: "শেষ হয়েছে", en: "Closed" },
  },
  inDays: { bn: "দিন পরে", en: "days from now" },
  sections: {
    winners: { bn: "বিজয়ী", en: "Winners" },
    overview: { bn: "এক নজরে", en: "Overview" },
    eligibility: { bn: "যোগ্যতা", en: "Eligibility" },
    details: { bn: "বিস্তারিত", en: "Details" },
    how: { bn: "কীভাবে জমা দেবে", en: "How to submit" },
    rules: { bn: "নিয়ম", en: "Rules" },
    judging: { bn: "বিচার", en: "Judging" },
    timeline: { bn: "সময়সূচি", en: "Timeline" },
    rounds: { bn: "রাউন্ড", en: "Rounds" },
    scorecard: { bn: "স্কোরকার্ড", en: "Scorecard" },
    faq: { bn: "প্রশ্ন", en: "Questions" },
  },
  everyone: { bn: "যে শেষ করে, সে-ই পাবে স্কিল স্কোরকার্ড: প্রতিটি দিকে ১–৭ নম্বর, বিচারকের মন্তব্য আর যাচাই লিংক। কেউ খালি হাতে ফেরে না।", en: "Everyone who finishes gets a Skill Scorecard: a 1–7 score on each criterion, judges' comments and a verify link. Nobody leaves empty-handed." },
  sponsor: {
    by: { bn: "সৌজন্যে", en: "Sponsored by" },
    free: { bn: "ফ্রি, সিএসআর স্পন্সরড", en: "Free, CSR sponsored" },
    note: { bn: "খরচ দিচ্ছে স্পন্সর; তোমার কোনো লুকানো খরচ নেই।", en: "The sponsor pays; there are no hidden costs for you." },
  },
  inquiry: { bn: "যে প্রশ্নের উত্তর খুঁজবে", en: "The question you'll explore" },
  roundOf: { bn: "রাউন্ড {now}/{of}", en: "Round {now} of {of}" },
  rounds: [
    {
      t: { bn: "অনুসন্ধান", en: "Inquiry" },
      d: { bn: "সমস্যাটা পড়ো, ৩ মিনিটের শেখার কার্ড দেখো, তারপর প্রথম ভাবনা বা স্কেচ জমা দাও।", en: "Read the problem, take the 3-minute learning card, then submit a first idea or sketch." },
    },
    {
      t: { bn: "ফিডব্যাক ও উন্নতি", en: "Feedback and improve" },
      d: { bn: "১–৭ নম্বর আর মন্তব্য দেখো, রেকর্ড করা মেন্টর ক্লিনিক যখন খুশি দেখো, কাজ ভালো করো আর লেখো কী বদলালে।", en: "See your 1–7 scores and comments, watch the recorded mentor clinic any time, improve your work and note what you changed." },
    },
    {
      t: { bn: "চূড়ান্ত পর্ব", en: "Finale" },
      d: { bn: "চূড়ান্ত কাজ জমা দাও। ফাইনালিস্টদের কাজ আর কাজের পেছনের ভাবনা পাশাপাশি দেখানো হবে।", en: "Submit your final work. Finalists' work is shown side by side with their thinking." },
    },
  ],
  roundState: {
    done: { bn: "শেষ", en: "Done" },
    now: { bn: "এখন চলছে", en: "Running now" },
    next: { bn: "সামনে", en: "Coming up" },
  },
  clinic: { bn: "মেন্টর ক্লিনিক রেকর্ড করা থাকে: কারেন্ট বা নেট চলে গেলেও পরে দেখা যাবে, লেখা সারাংশও থাকবে।", en: "Mentor clinics are recorded, so you can watch later if the power or internet goes. A text summary comes with each." },
  format: { bn: "জমার ধরন", en: "What to submit" },
  rubricNote: {
    bn: "বিচারকরা প্রতিটি দিকে ১ থেকে ৭ নম্বর দেবেন, নাম-স্কুল না দেখে। ওজন অনুযায়ী মিলিয়ে মোট নম্বর ১০০-তে।",
    en: "Judges score each criterion from 1 to 7 without seeing names or schools. Weighted together, the total is out of 100.",
  },
  weight: { bn: "ওজন", en: "Weight" },
  bands: [
    { bn: "১–২ শুরু", en: "1–2 starting" },
    { bn: "৩–৪ এগোচ্ছে", en: "3–4 developing" },
    { bn: "৫–৬ দক্ষ", en: "5–6 skilled" },
    { bn: "৭ অসাধারণ", en: "7 excellent" },
  ],
  topLabel: { bn: "৭ পেতে হলে:", en: "What earns a 7:" },
  scorecard: {
    title: { bn: "সবার জন্য স্কিল স্কোরকার্ড", en: "A Skill Scorecard for everyone" },
    sub: { bn: "জিতুক বা না জিতুক, যে শেষ করেছে সে এমন একটা স্কোরকার্ড পায়। (নমুনা)", en: "Win or not, everyone who finished gets a scorecard like this. (Sample)" },
    name: { bn: "তানভীর হাসান", en: "Tanvir Hasan" },
    cls: { bn: "৯ম শ্রেণি · বগুড়া", en: "Class 9 · Bogura" },
    kind: { bn: "স্কিল স্কোরকার্ড", en: "Skill Scorecard" },
    of7: { bn: "/৭", en: "/7" },
    profile: { bn: "লার্নার প্রোফাইল", en: "Learner profile" },
    badges: [
      { bn: "অনুসন্ধানী", en: "Inquirer" },
      { bn: "চিন্তাশীল", en: "Thinker" },
      { bn: "নিজের কাজ ফিরে দেখে", en: "Reflective" },
    ],
    comment: { bn: "বিচারকের মন্তব্য", en: "Judge's comment" },
    commentText: { bn: "শুরুটা দারুণ। দ্বিতীয় রাউন্ডে যে বদল এনেছ, তা স্পষ্ট বোঝা যায়। শেষটা আরেকটু ধীরে বলো।", en: "A great opening. The change you made in round 2 is clear. Slow down a little at the end." },
    poweredBy: { bn: "সৌজন্যে {sponsor} × বিজয়ী", en: "Powered by {sponsor} × Beejoyi" },
    poweredSolo: { bn: "বিজয়ী যাচাই করা", en: "Verified by Beejoyi" },
    download: { bn: "PDF নামাও", en: "Download PDF" },
    copy: { bn: "যাচাই লিংক কপি করো", en: "Copy verify link" },
    copied: { bn: "লিংক কপি হয়েছে", en: "Link copied" },
    share: { bn: "ফেসবুকে শেয়ার করো", en: "Share on Facebook" },
    scores: [5, 6, 4, 6],
  },
  processOf: { bn: "কাজের পেছনের ভাবনা", en: "The thinking behind it" },
  processNotes: [
    { bn: "প্রথমে আকাশ ফাঁকা ছিল। মেন্টরের কথায় আলো ডান দিকে সরিয়েছি, এখন চোখ মূল জিনিসে যায়।", en: "The sky was empty at first. After the mentor's tip I moved the light right, so the eye goes to the subject." },
    { bn: "প্রথম চেষ্টায় খুব দ্রুত বলছিলাম। ফিডব্যাক পেয়ে প্রতিটি লাইনের পরে থেমেছি।", en: "I spoke too fast at first. After the feedback I paused after every line." },
    { bn: "তিনবার নতুন করে করেছি। শেষবার রঙ কমিয়ে শুধু গল্পটা রেখেছি।", en: "I redid it three times. The last time I used fewer colours and kept just the story." },
    { bn: "বাড়ির সবাইকে দেখিয়ে মত নিয়েছি, তারপর অপ্রয়োজনীয় অংশ বাদ দিয়েছি।", en: "I asked my family what they saw, then cut what was not needed." },
    { bn: "রুব্রিক পড়ে বুঝলাম শুরুটা দুর্বল। প্রথম অংশটা আবার করেছি।", en: "The rubric showed my opening was weak, so I redid it." },
    { bn: "প্রথমবার তাড়াহুড়া করেছিলাম। দ্বিতীয়বার দুই দিন সময় নিয়েছি।", en: "I rushed the first time and took two days for the second." },
  ],
  timeline: [
    { bn: "রেজিস্ট্রেশন ও জমা শুরু", en: "Registration and entries open" },
    { bn: "জমার শেষ দিন", en: "Last day for entries" },
    { bn: "বিচার", en: "Judging" },
    { bn: "ফলাফল প্রকাশ", en: "Results announced" },
    { bn: "স্কোরকার্ড ও পুরস্কার", en: "Scorecards and prizes" },
  ],
  when: {
    done: { bn: "হয়ে গেছে", en: "Done" },
    now: { bn: "এখন চলছে", en: "Happening now" },
    days: { bn: "দিন পরে", en: "days from now" },
  },
  faq: [
    { q: { bn: "জমা দেওয়ার পরে কি বদলানো যাবে?", en: "Can I change my entry after submitting?" }, a: { bn: "হ্যাঁ, শেষ দিনের আগে পর্যন্ত যতবার খুশি নতুন করে জমা দেওয়া যাবে। শেষেরটাই গণ্য হবে।", en: "Yes, resubmit as often as you like before the deadline. The last one counts." } },
    { q: { bn: "ফি দেওয়ার পরে অংশ না নিলে টাকা ফেরত পাব?", en: "Can I get a refund if I don't take part?" }, a: { bn: "শেষ দিনের ৪৮ ঘণ্টা আগে পর্যন্ত বাতিল করলে পুরো টাকা বিকাশ বা নগদে ফেরত দেওয়া হয়।", en: "Cancel up to 48 hours before the deadline for a full refund to bKash or Nagad." } },
    { q: { bn: "ফলাফল কীভাবে জানব?", en: "How will I hear about results?" }, a: { bn: "এসএমএস আর ইমেইলে জানানো হবে, প্রোফাইলেও দেখা যাবে।", en: "By SMS and email, and on your profile." } },
  ],
  sidebar: {
    joined: { bn: "জন যোগ দিয়েছে", en: "have joined" },
    left: { bn: "বাকি", en: "left" },
    whatsapp: { bn: "হোয়াটসঅ্যাপে পাঠাও", en: "Send on WhatsApp" },
    facebook: { bn: "ফেসবুকে শেয়ার করো", en: "Share on Facebook" },
    copy: { bn: "লিংক কপি করো", en: "Copy link" },
    copied: { bn: "লিংক কপি হয়েছে", en: "Link copied" },
  },
  cta: {
    joinFree: { bn: "ফ্রিতে যোগ দাও", en: "Join for free" },
    joinPaid: { bn: "দিয়ে যোগ দাও", en: "to join" },
    remind: { bn: "শুরু হলে মনে করিয়ে দিও", en: "Remind me when it opens" },
    reminded: { bn: "মনে করিয়ে দেব", en: "We'll remind you" },
    winners: { bn: "বিজয়ী দেখো", en: "See winners" },
  },
  join: {
    title: { bn: "কে যোগ দিচ্ছে?", en: "Who is joining?" },
    sample: { bn: "নমুনা প্রোফাইল", en: "Sample profiles" },
    onlyFor: { bn: "শুধু এদের জন্য:", en: "Only for:" },
    addChild: { bn: "নতুন সন্তান যোগ করো", en: "Add a child" },
    next: { bn: "পরের ধাপ", en: "Continue" },
    confirm: { bn: "যোগ দেওয়া নিশ্চিত করো", en: "Confirm and join" },
    payTitle: { bn: "পেমেন্ট", en: "Payment" },
    payFor: { bn: "এন্ট্রি ফি", en: "Entry fee for" },
    pay: { bn: "দাও", en: "Pay" },
    methods: { bkash: { bn: "বিকাশ", en: "bKash" }, nagad: { bn: "নগদ", en: "Nagad" }, card: { bn: "কার্ড", en: "Card" } },
    mock: { bn: "এটা প্রোটোটাইপ; কোনো টাকা কাটা হবে না।", en: "Prototype only; no money is charged." },
    back: { bn: "পেছনে", en: "Back" },
    doneTitle: { bn: "যোগ দেওয়া হয়েছে!", en: "You're in!" },
    doneBody: { bn: "এখন জমা দেওয়ার পালা। শেষ সময়:", en: "Next, submit your entry. Deadline:" },
    submit: { bn: "জমা দাও", en: "Submit entry" },
    later: { bn: "পরে জমা দেব", en: "I'll submit later" },
    ok: { bn: "ঠিক আছে", en: "Got it" },
    quizBody: { bn: "কুইজ হবে অনলাইনে, এই সময়ে:", en: "The quiz runs online at:" },
    quizSoon: { bn: "সময় এসএমএসে জানিয়ে দেব", en: "We'll text you the time" },
    quizRemind: {
      bn: "১৫ মিনিট আগে এসএমএসে মনে করিয়ে দেব। সময় হলে এই কনটেস্টের পেজ থেকেই শুরু করবে।",
      en: "We'll text you 15 minutes before. Start it from this contest's page.",
    },
    team: {
      cta: { bn: "দল নিয়ে যোগ দাও", en: "Join with your team" },
      title: { bn: "তোমার দল", en: "Your team" },
      name: { bn: "দলের নাম", en: "Team name" },
      school: { bn: "শিক্ষাপ্রতিষ্ঠান", en: "School or college" },
      schoolHint: { bn: "দলের তিনজনই এই প্রতিষ্ঠানের হতে হবে।", en: "All three members must be from here." },
      members: { bn: "সদস্য (৩ জন)", en: "Members (3)" },
      captain: { bn: "দলনেতা (তুমি)", en: "Captain (you)" },
      member: { bn: "সদস্য", en: "Member" },
      memberName: { bn: "নাম", en: "Name" },
      phone: { bn: "মোবাইল নম্বর", en: "Mobile number" },
      captainPhone: { bn: "তোমার অ্যাকাউন্টের নম্বরে এসএমএস যাবে।", en: "We'll text the number on your account." },
      errName: { bn: "দলের নাম লেখো", en: "Add a team name" },
      errSchool: { bn: "প্রতিষ্ঠানের নাম লেখো", en: "Add the school or college" },
      errMember: { bn: "নাম লেখো", en: "Add a name" },
      errPhone: { bn: "০১ দিয়ে শুরু ১১ সংখ্যার নম্বর দাও", en: "Use an 11-digit number starting with 01" },
      register: { bn: "দল নিবন্ধন করো", en: "Register team" },
      doneBody: {
        bn: "বিষয় আর সময়সূচি দলের তিনজনের ফোনেই এসএমএসে যাবে।",
        en: "The motion and schedule will be texted to all three members.",
      },
    },
    step: { bn: "ধাপ", en: "Step" },
    of: { bn: "এর", en: "of" },
  },
  winnersList: [
    { place: { bn: "প্রথম", en: "1st" }, name: { bn: "সাদিয়া রহমান", en: "Sadia Rahman" }, cls: { bn: "৯ম শ্রেণি", en: "Class 9" }, score: 94 },
    { place: { bn: "দ্বিতীয়", en: "2nd" }, name: { bn: "আবদুল্লাহ আল মাহমুদ", en: "Abdullah Al Mahmud" }, cls: { bn: "এইচএসসি", en: "HSC" }, score: 91 },
    { place: { bn: "তৃতীয়", en: "3rd" }, name: { bn: "মিথিলা দাস", en: "Mithila Das" }, cls: { bn: "৮ম শ্রেণি", en: "Class 8" }, score: 89 },
    { place: { bn: "চতুর্থ", en: "4th" }, name: { bn: "রাফি ইসলাম", en: "Rafi Islam" }, cls: { bn: "৭ম শ্রেণি", en: "Class 7" }, score: 86 },
    { place: { bn: "পঞ্চম", en: "5th" }, name: { bn: "তাসনিম জাহান", en: "Tasnim Jahan" }, cls: { bn: "১০ম শ্রেণি", en: "Class 10" }, score: 84 },
    { place: { bn: "বিশেষ", en: "Special" }, name: { bn: "অর্ণব সাহা", en: "Arnab Saha" }, cls: { bn: "৬ষ্ঠ শ্রেণি", en: "Class 6" }, score: 83 },
  ],
  winnersNote: { bn: "নমুনা ফলাফল", en: "Sample results" },
  publicScore: { bn: "পাবলিক স্কোর", en: "Public score" },
  totalScore: { bn: "মোট স্কোর", en: "Total score" },
  scoreNote: { bn: "স্থান ঠিক হয় বিচারকদের মোট স্কোরে। পাবলিক স্কোর দর্শকদের পছন্দ। (নমুনা)", en: "Places follow the judges' total score. The public score shows what viewers liked. (Sample)" },
  /** Sample public scores for the winners; deliberately not in the same order as the totals. */
  publicScores: [88, 93, 81, 79, 90, 76],
  /** Length of each winner's recording, in seconds (video and audio contests). */
  recordingSecs: [134, 108, 122, 96, 141, 115],
  /** Quiz: time each winner took; it breaks ties. */
  quizSecs: [742, 815, 798, 861, 903, 944],
  quizTime: { bn: "সময়", en: "Time" },
  /** Debate: the whole team wins. */
  winnerTeams: [
    {
      place: { bn: "প্রথম", en: "1st" },
      team: { bn: "দল সূর্যোদয়", en: "Team Surjodoy" },
      school: { bn: "নবীনগর হাই স্কুল (নমুনা)", en: "Nabinagar High School (sample)" },
      members: [
        { bn: "সাদিয়া", en: "Sadia" },
        { bn: "রাকিব", en: "Rakib" },
        { bn: "নুসরাত", en: "Nusrat" },
      ],
      score: 92,
    },
    {
      place: { bn: "দ্বিতীয়", en: "2nd" },
      team: { bn: "দল নদী", en: "Team Nodi" },
      school: { bn: "রূপনগর মডেল কলেজ (নমুনা)", en: "Rupnagar Model College (sample)" },
      members: [
        { bn: "তানভীর", en: "Tanvir" },
        { bn: "মিম", en: "Mim" },
        { bn: "আরিফ", en: "Arif" },
      ],
      score: 88,
    },
    {
      place: { bn: "তৃতীয়", en: "3rd" },
      team: { bn: "দল আলো", en: "Team Alo" },
      school: { bn: "চরপাড়া বালিকা বিদ্যালয় (নমুনা)", en: "Charpara Girls' School (sample)" },
      members: [
        { bn: "মিথিলা", en: "Mithila" },
        { bn: "রিয়া", en: "Riya" },
        { bn: "জারা", en: "Zara" },
      ],
      score: 85,
    },
    { place: { bn: "চতুর্থ", en: "4th" }, team: { bn: "দল পদ্মা", en: "Team Padma" }, school: { bn: "কাশবন উচ্চ বিদ্যালয় (নমুনা)", en: "Kashbon High School (sample)" }, members: [{ bn: "ইমন", en: "Emon" }, { bn: "সামিয়া", en: "Samia" }, { bn: "নাবিল", en: "Nabil" }], score: 82 },
    { place: { bn: "পঞ্চম", en: "5th" }, team: { bn: "দল শাপলা", en: "Team Shapla" }, school: { bn: "মধুপুর মডেল স্কুল (নমুনা)", en: "Modhupur Model School (sample)" }, members: [{ bn: "প্রিয়া", en: "Priya" }, { bn: "সাকিব", en: "Sakib" }, { bn: "তুবা", en: "Tuba" }], score: 80 },
    { place: { bn: "বিশেষ", en: "Special" }, team: { bn: "দল দিগন্ত", en: "Team Diganta" }, school: { bn: "সবুজবাগ কলেজ (নমুনা)", en: "Sobujbag College (sample)" }, members: [{ bn: "রাহাত", en: "Rahat" }, { bn: "ঐশী", en: "Oishi" }, { bn: "ফাহিম", en: "Fahim" }], score: 79 },
  ],
  teamOf: { bn: "দলের সদস্য", en: "Team members" },
  entry: {
    mediaNote: {
      bn: "নমুনা ফলাফল। ছবি, অডিও আর ভিডিও উদাহরণ মাত্র।",
      en: "Sample results. Photos, audio and video are placeholders.",
    },
    play: { bn: "চালাও", en: "Play" },
    pause: { bn: "থামাও", en: "Pause" },
    enlarge: { bn: "বড় করে দেখো", en: "View larger" },
    close: { bn: "বন্ধ করো", en: "Close" },
    photoOf: { bn: "-এর ছবি", en: "'s photo" },
    drawingOf: { bn: "-এর আঁকা", en: "'s drawing" },
    videoOf: { bn: "-এর ভিডিও", en: "'s video" },
    audioOf: { bn: "-এর অডিও", en: "'s audio" },
  },
  similar: { bn: "এরকম আরো কনটেস্ট", en: "Similar contests" },
} as const;

/* ---------- Contest page: overview, eligibility, submit ---------- */

export const contestPage = {
  roundsDone: { bn: "রাউন্ড শেষ", en: "Rounds completed" },
  enrolled: { bn: "যোগ দিয়েছে", en: "Users enrolled" },
  submissions: { bn: "জমা পড়েছে", en: "Submissions" },
  duration: { bn: "কনটেস্টের সময়", en: "Competition duration" },
  enrollment: { bn: "যোগ দেওয়ার সময়", en: "Enrollment period" },
  extended: { bn: "সময় বাড়ানো হয়েছে", en: "Extended" },
  sample: { bn: "তারিখ আর সংখ্যা নমুনা", en: "Dates and numbers are samples" },
  howTitle: { bn: "কীভাবে জমা দেবে", en: "How to submit" },
  submitBtn: { bn: "জমা দাও", en: "Submit" },
  quizBtn: { bn: "কুইজ দাও", en: "Take the quiz" },
  loginFirst: { bn: "জমা দিতে আগে লগ ইন করতে হবে।", en: "You'll be asked to log in first." },
  closed: { bn: "এই কনটেস্টে জমা নেওয়া শেষ হয়েছে।", en: "Submissions for this contest are closed." },
  opensIn: { bn: "জমা নেওয়া শুরু হবে {n} দিন পরে।", en: "Submissions open in {n} days." },
  who: { bn: "কারা পারবে", en: "Who can join" },
  fee: { bn: "এন্ট্রি ফি", en: "Entry fee" },
  take: { bn: "অংশ নেওয়ার ধরন", en: "How you take part" },
  solo: { bn: "একা", en: "On your own" },
  team: { bn: "৩ জনের দল, সবাই একই প্রতিষ্ঠানের", en: "A team of 3 from the same institution" },
  account: { bn: "অ্যাকাউন্ট", en: "Account" },
  parentAccount: { bn: "ছোটদের জন্য বাবা-মায়ের অ্যাকাউন্টে সন্তানের প্রোফাইল", en: "Younger children use a child profile in a parent's account" },
  ownAccount: { bn: "৬ষ্ঠ শ্রেণি থেকে নিজের অ্যাকাউন্ট", en: "Class 6 and up use their own account" },
  singleRound: { bn: "এই কনটেস্টে একটিই রাউন্ড।", en: "This contest has a single round." },
  oneRound: { bn: "একটিই রাউন্ড", en: "Single round" },
};

/** The "about this contest" write-up. Organisers will write their own in the Studio. */
export const aboutCopy = {
  title: { bn: "এই কনটেস্ট সম্পর্কে", en: "About this contest" },
  more: { bn: "আরো পড়ো", en: "Read more" },
  less: { bn: "কম দেখাও", en: "Read less" },
};

export type AboutBlock = {
  h: L;
  note?: L;
  items: L[];
  /** venue-and-time style lines: bold and not indented */
  strong?: boolean;
};

/** Extra blocks an organiser added to one contest (sample). */
const aboutExtras: Record<string, AboutBlock[]> = {
  c1: [
    {
      h: { bn: "বিশেষ আকর্ষণ", en: "Special attractions" },
      items: [
        { bn: "ফলাফলের দিন বিজয়ীদের নিয়ে লাইভ অনলাইন অনুষ্ঠান", en: "A live online ceremony for the winners on results day" },
        { bn: "প্রতিটি অংশগ্রহণকারী পাবে একটা ডিজিটাল অংশগ্রহণকারী কার্ড", en: "Every participant gets a digital participant card" },
      ],
    },
    {
      h: { bn: "মিডিয়া কাভারেজ", en: "Media coverage" },
      note: { bn: "এই আয়োজনটি কাভার করবে:", en: "This event will be covered by:" },
      items: [
        { bn: "নমুনা টেলিভিশন", en: "Sample Television" },
        { bn: "নমুনা দৈনিক পত্রিকা", en: "Sample Daily newspaper" },
      ],
    },
  ],
};

export function contestAbout(c: Contest): { intro: L[]; blocks: AboutBlock[] } {
  const guide = formatGuides[c.format];
  const f = contestFacts(c);
  const both = (make: (lang: Lang) => string): L => ({ bn: make("bn"), en: make("en") });
  const ageList = (lang: Lang) => c.ages.map((a) => ages.find((x) => x.key === a)!.label[lang]).join(", ");
  const young = c.ages.some((a) => a === "pre" || a === "p1");
  const uploads = c.format !== "quiz" && c.format !== "debate";

  const intro: L[] = [
    guide.overview,
    ...(c.inquiry ? [c.inquiry] : []),
    both((l) => (l === "bn" ? `${c.org.bn} আর বিজয়ী তোমাকে এই সুযোগটা দিচ্ছে।` : `${c.org.en} and Beejoyi bring you this chance.`)),
    ...(c.sponsor ? [both((l) => (l === "bn" ? `সৌজন্যে ${c.sponsor!.bn}।` : `Sponsored by ${c.sponsor!.en}.`))] : []),
  ];

  const blocks: AboutBlock[] = [
    {
      h: { bn: "অংশগ্রহণ ও রেজিস্ট্রেশন", en: "Taking part and registration" },
      items: [
        { bn: "অংশ নিতে হলে আগে বিজয়ীতে এই কনটেস্টে যোগ দিতে হবে", en: "Join this contest on Beejoyi first" },
        both((l) => (l === "bn" ? `যোগ দিতে পারবে: ${ageList(l)}` : `Open to: ${ageList(l)}`)),
        both((l) => {
          const fee = c.fee === 0 ? (l === "bn" ? "ফ্রি" : "free") : `৳${num(c.fee, l)}`;
          return l === "bn" ? `এন্ট্রি ফি: ${fee}` : `Entry fee: ${fee}`;
        }),
        both((l) => (l === "bn" ? `যোগ দেওয়া যাবে ${dateLabel(f.enrollEnd, l, "14:00")} পর্যন্ত` : `Enrollment stays open until ${dateLabel(f.enrollEnd, l, "14:00")}`)),
        ...(young ? [{ bn: "ছোটদের হয়ে বাবা-মা নিজের অ্যাকাউন্ট থেকে যোগ দেবেন", en: "Parents join from their own account for younger children" }] : []),
      ],
    },
    {
      h: { bn: "কাজের নির্দেশনা", en: "Guidelines for your work" },
      items: [...guide.rules, guide.format],
    },
    {
      h: { bn: "জমা দেওয়ার নিয়ম (খুবই গুরুত্বপূর্ণ)", en: "How entries are submitted (important)" },
      items: [
        ...guide.steps,
        ...(uploads ? [{ bn: "শেষ সময়ের আগে যতবার খুশি বদলানো যাবে; শেষেরটাই গণ্য হবে", en: "Replace it as often as you like before the deadline; the last one counts" }] : []),
      ],
    },
    {
      h: { bn: "পুরস্কার ও সার্টিফিকেট", en: "Prizes and certificates" },
      items: [
        c.prize,
        { bn: "বিচারকরা নাম-স্কুল না দেখে ১–৭ রুব্রিকে নম্বর দেবেন", en: "Judges score on the 1–7 rubric without seeing names or schools" },
        { bn: "যে শেষ করবে, সবাই পাবে সার্টিফিকেট আর স্কিল স্কোরকার্ড", en: "Everyone who finishes gets a certificate and a Skill Scorecard" },
      ],
    },
    ...(aboutExtras[c.id] ?? []),
    {
      h: { bn: "সংক্ষিপ্ত সময়সূচি", en: "Schedule at a glance" },
      items: [
        both((l) => `${dateLabel(f.start, l, "00:00")}: ${l === "bn" ? "যোগ দেওয়া ও জমা শুরু" : "enrollment and entries open"}`),
        both((l) => `${dateLabel(f.enrollEnd, l, "14:00")}: ${l === "bn" ? "যোগ দেওয়া বন্ধ" : "enrollment closes"}`),
        both((l) => `${dateLabel(f.end, l, "23:59")}: ${l === "bn" ? "জমার শেষ সময়" : "last time to submit"}`),
        both((l) => `${dateLabel(f.end + 7, l)}: ${l === "bn" ? "ফলাফল প্রকাশ" : "results announced"}`),
      ],
    },
    {
      h: { bn: "স্থান ও সময়", en: "Venue and time" },
      strong: true,
      items: [
        c.format === "debate"
          ? { bn: "স্থান: অনলাইন, ভিডিও কলে লাইভ রাউন্ড", en: "Venue: online, live rounds on video call" }
          : { bn: "স্থান: অনলাইন, যেখানে আছ সেখান থেকেই", en: "Venue: online, from wherever you are" },
        c.quizAt
          ? both((l) => `${l === "bn" ? "সময়" : "Time"}: ${c.quizAt![l]}`)
          : both((l) => `${l === "bn" ? "সময়" : "Time"}: ${dateLabel(f.start, l)} – ${dateLabel(f.end, l)}`),
      ],
    },
  ];

  return { intro, blocks };
}

/** Sample dates are counted from a fixed day, so server and browser always agree. */
const SAMPLE_TODAY = Date.UTC(2026, 11, 4);
const monthNames: L[] = [
  ["জানু", "Jan"], ["ফেব", "Feb"], ["মার্চ", "Mar"], ["এপ্রিল", "Apr"], ["মে", "May"], ["জুন", "Jun"],
  ["জুলাই", "Jul"], ["আগস্ট", "Aug"], ["সেপ্টে", "Sep"], ["অক্টো", "Oct"], ["নভে", "Nov"], ["ডিসে", "Dec"],
].map(([bn, en]) => ({ bn, en }));

export function dateLabel(offset: number, lang: Lang, time?: string) {
  const d = new Date(SAMPLE_TODAY + offset * 86400000);
  const m = monthNames[d.getUTCMonth()][lang];
  const day = lang === "bn" ? `${d.getUTCDate()} ${m} ${d.getUTCFullYear()}` : `${m} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
  return num(time ? `${day}, ${time}` : day, lang);
}

/** Sample figures for a contest's overview. Offsets are days from the sample "today". */
export function contestFacts(c: Contest) {
  const status = statusOf(c);
  const startsIn = c.startsIn ?? 0;
  const end = status === "open" ? c.daysLeft : status === "upcoming" ? startsIn + c.daysLeft : -12;
  const start = status === "upcoming" ? startsIn : end - 17;
  const of = c.round?.of ?? 1;
  const done = status === "ended" ? of : status === "upcoming" || !c.round ? 0 : c.round.now - 1;
  return {
    done,
    of,
    enrolled: c.joined,
    submissions: Math.round(c.joined * 0.62),
    start,
    end,
    // New participants stop joining a little before submissions close
    enrollEnd: status === "open" ? Math.max(0, end - 5) : end - 5,
    extended: status === "open" && !!c.round,
  };
}

/* ---------- Entry submission ---------- */

export type UploadKind = "image" | "media" | "text" | "project" | "none";

export const uploadRules: Record<Format, { kind: UploadKind; accept: string; maxMB: number; maxFiles: number }> = {
  quiz: { kind: "none", accept: "", maxMB: 0, maxFiles: 0 },
  photo: { kind: "image", accept: "image/jpeg,image/png", maxMB: 15, maxFiles: 3 },
  video: { kind: "media", accept: "video/mp4,video/*", maxMB: 200, maxFiles: 1 },
  audio: { kind: "media", accept: "audio/mpeg,audio/mp4,audio/*", maxMB: 50, maxFiles: 1 },
  debate: { kind: "none", accept: "", maxMB: 0, maxFiles: 0 },
};

export const WORDS = { min: 300, max: 800 };
/** Round 2 and finale reflection log, in characters (blueprint: deters AI copy-paste). */
export const REFLECT = { min: 150, max: 300 };

export const submit = {
  title: { bn: "জমা দেওয়ার ফর্ম", en: "Submission form" },
  sub: { bn: "কনটেস্টে তোমার কাজ জমা দাও।", en: "Submit your entry for the contest." },
  back: { bn: "কনটেস্টে ফিরে যাও", en: "Back to contest" },
  entryTitle: { bn: "কাজের শিরোনাম", en: "Submission title" },
  about: { bn: "কাজের বিবরণ", en: "Description" },
  aboutPh: { bn: "কাজটা কী নিয়ে, আর কীভাবে বানালে?", en: "What is your work about, and how did you make it?" },
  upload: { bn: "ফাইল আপলোড", en: "Upload file" },
  saveDraft: { bn: "খসড়া রাখো", en: "Save draft" },
  notOpenTitle: { bn: "এই কনটেস্টে এখন জমা নেওয়া হচ্ছে না", en: "This contest isn't taking entries right now" },
  steps: {
    work: { bn: "তোমার কাজ", en: "Your work" },
    check: { bn: "শেষবার দেখে নাও", en: "Final check" },
  },
  camera: { bn: "ছবি তোলো", en: "Take a photo" },
  gallery: { bn: "গ্যালারি থেকে দাও", en: "Choose from gallery" },
  video: { bn: "ভিডিও দাও", en: "Add a video" },
  audio: { bn: "অডিও দাও", en: "Add an audio" },
  pdf: { bn: "PDF দাও", en: "Add a PDF" },
  addMore: { bn: "আরো একটা যোগ করো", en: "Add another" },
  allowed: { bn: "যা দেওয়া যাবে:", en: "Allowed:" },
  replace: { bn: "বদলাও", en: "Replace" },
  remove: { bn: "সরাও", en: "Remove" },
  uploading: { bn: "আপলোড হচ্ছে", en: "Uploading" },
  uploaded: { bn: "আপলোড হয়েছে", en: "Uploaded" },
  retry: { bn: "আবার চেষ্টা করো", en: "Try again" },
  failed: { bn: "আপলোড থেমে গেছে। ইন্টারনেট ঠিক হলে আবার চেষ্টা করো; বাকি সব সেভ আছে।", en: "The upload stopped. Try again when you're back online; everything else is saved." },
  tooBig: { bn: "ফাইলটা {size} MB, সর্বোচ্চ {max} MB দেওয়া যাবে। ফোনের ক্যামেরায় ছবির সাইজ ছোট করে আবার তোলো।", en: "This file is {size} MB; the limit is {max} MB. Lower the photo size in your camera settings and try again." },
  wrongType: { bn: "এই ধরনের ফাইল চলবে না। দিতে পারো: {types}", en: "That file type isn't accepted. You can use: {types}" },
  tooMany: { bn: "সর্বোচ্চ {max}টি ফাইল দেওয়া যাবে।", en: "You can add up to {max} files." },
  writeMode: { bn: "এখানে লেখো", en: "Type it here" },
  uploadMode: { bn: "ছবি বা PDF দাও", en: "Upload a photo or PDF" },
  writePh: { bn: "তোমার লেখা এখানে শুরু করো…", en: "Start writing here…" },
  words: { bn: "শব্দ", en: "words" },
  wordRange: { bn: "৩০০–৮০০ শব্দের মধ্যে রাখো", en: "Keep it between 300 and 800 words" },
  learn: {
    title: { bn: "৩ মিনিটে শিখে নাও", en: "Learn it in 3 minutes" },
    sub: { bn: "শুরুর আগে ছোট্ট কিছু টিপস। যেভাবে সুবিধা, সেভাবে নাও।", en: "A few quick tips before you start. Take them however suits you." },
    read: { bn: "পড়ে নাও", en: "Read" },
    watch: { bn: "ভিডিও দেখো", en: "Watch" },
    watchSize: { bn: "ডেটা সেভার · ৪ MB", en: "Data saver · 4 MB" },
    listen: { bn: "শোনো", en: "Listen" },
    listenSize: { bn: "১ MB", en: "1 MB" },
    mediaNote: { bn: "নমুনা: মেন্টরের আসল ভিডিও আর অডিও পরে যোগ হবে। লেখা টিপস সবসময় নিচে থাকবে।", en: "Sample: the mentor's real video and audio come later. The written tips are always below." },
    done: { bn: "বুঝেছি, শুরু করি", en: "Got it, let's start" },
    doneState: { bn: "শেখা হয়ে গেছে", en: "Learning done" },
    again: { bn: "আবার দেখো", en: "See again" },
    examples: { bn: "আগের বিজয়ীদের কাজ দেখো", en: "See past winning entries" },
    locked: { bn: "শেখার কার্ড শেষ হলে এখানে কাজ দিতে পারবে।", en: "You can add your work here after the learning card." },
  },
  rubricPeek: { bn: "বিচারকরা যা দেখবেন (প্রতিটি ১–৭)", en: "What the judges look for (each 1–7)" },
  compressed: { bn: "ফোনেই ছোট করা হয়েছে: {from} থেকে {to}। ডেটা বাঁচল।", en: "Shrunk on your phone from {from} to {to}. Data saved." },
  resumable: { bn: "নেট কেটে গেলে যেখানে থেমেছিল, সেখান থেকেই আবার চলবে।", en: "If the internet drops, the upload carries on from where it stopped." },
  process: {
    title: { bn: "কাজের পেছনের গল্প", en: "The story behind your work" },
    sub: { bn: "তিনটা ছোট প্রশ্ন। বিচারকরা ভাবনাটাও দেখেন, শুধু ফলাফল নয়।", en: "Three short questions. Judges look at your thinking, not just the result." },
    kidNote: { bn: "ছোটরা মুখে বলুক, বাবা-মা লিখে দিন।", en: "Little ones can say it out loud while a parent types." },
    prompts: [
      { q: { bn: "কী দেখে বা ভেবে শুরু করলে?", en: "What did you notice or think of first?" }, ph: { bn: "যেমন: আমাদের গ্রামের নদীটা খুব সুন্দর…", en: "e.g. The river in our village is beautiful…" } },
      { q: { bn: "কী চেষ্টা করলে বা খুঁজে দেখলে?", en: "What did you try or find out?" }, ph: { bn: "যেমন: দুইজন শিক্ষক আর পাঁচজন বন্ধুকে জিজ্ঞেস করেছি…", en: "e.g. I asked two teachers and five friends…" } },
      { q: { bn: "কী বদলালে, আর কেন?", en: "What did you change, and why?" }, ph: { bn: "যেমন: প্রথম ছবিটা অন্ধকার ছিল, তাই জানালার পাশে আবার তুলেছি…", en: "e.g. The first photo was dark, so I reshot it by the window…" } },
    ],
    reflectLabel: { bn: "রাউন্ড {prev}-এর কোন ফিডব্যাক কাজে লাগালে?", en: "Which round {prev} feedback did you use?" },
    reflectPh: { bn: "যেমন: বিচারক বলেছিলেন শেষটা তাড়াহুড়ো; এবার প্রতিটি লাইনের পরে থেমেছি…", en: "e.g. The judge said my ending was rushed, so I paused after every line…" },
    reflectNote: { bn: "১৫০–৩০০ অক্ষর। নিজের ভাষায় লেখো; এটা কপি-পেস্টের জায়গা নয়।", en: "150–300 characters. Use your own words; this isn't for copy-paste." },
    chars: { bn: "অক্ষর", en: "characters" },
  },
  nextRound: { bn: "রাউন্ড {now}-এর ১–৭ নম্বর আর মন্তব্য পাবে জমার শেষ দিনের ৫ দিন পরে। তারপর পরের রাউন্ডে আরো ভালো করার সুযোগ।", en: "Your round {now} scores (1–7) and comments arrive 5 days after the deadline. Then you get to improve in the next round." },
  feedbackSoon: { bn: "ফলাফলের সাথে পাবে স্কিল স্কোরকার্ড: প্রতিটি দিকে ১–৭ নম্বর আর বিচারকের মন্তব্য।", en: "With the results you'll get a Skill Scorecard: a 1–7 score on each criterion and the judges' comments." },
  captionPh: { bn: "যেমন: আমাদের গ্রামের নদী", en: "e.g. The river in our village" },
  optional: { bn: "ঐচ্ছিক", en: "optional" },
  checks: {
    own: { bn: "এটা অংশগ্রহণকারীর নিজের কাজ; কপি বা এআই দিয়ে বানানো নয়", en: "This is the participant's own work, not copied or made with AI" },
    rules: { bn: "কনটেস্টের নিয়ম পড়েছি", en: "I've read the contest rules" },
    consent: { bn: "অভিভাবক হিসেবে অনুমতি দিচ্ছি: ভালো হলে কাজটি বিজয়ীর শোকেসে নাম ও শ্রেণিসহ দেখানো যাবে", en: "As a parent, I allow this work to appear in the Beejoyi showcase with first name and class if selected" },
    consentNote: { bn: "না দিলেও বিচারে কোনো প্রভাব পড়বে না।", en: "Saying no does not affect judging." },
  },
  readRules: { bn: "নিয়ম দেখো", en: "View rules" },
  needs: {
    title: { bn: "কাজের একটা শিরোনাম দাও", en: "Give your work a title" },
    about: { bn: "কাজের বিবরণ লেখো", en: "Add a description" },
    file: { bn: "আগে ফাইল দাও", en: "Add your file first" },
    words: { bn: "লেখা ৩০০–৮০০ শব্দের মধ্যে রাখো", en: "Keep your writing to 300–800 words" },
    wait: { bn: "আপলোড শেষ হওয়া পর্যন্ত অপেক্ষা করো", en: "Wait for the upload to finish" },
    checks: { bn: "নিচের দুটো ঘরে টিক দাও", en: "Tick the two required boxes" },
    learn: { bn: "আগে ৩ মিনিটের শেখার কার্ডটা শেষ করো", en: "Finish the 3-minute learning card first" },
    reflect: { bn: "ফিডব্যাক নিয়ে ১৫০–৩০০ অক্ষর লেখো", en: "Write 150–300 characters about the feedback you used" },
  },
  ready: { bn: "সব ঠিক আছে, জমা দিতে পারো", en: "All set, ready to submit" },
  submitBtn: { bn: "রিভিউয়ের জন্য পাঠাও", en: "Publish for review" },
  sending: { bn: "জমা হচ্ছে…", en: "Submitting…" },
  draftSaved: { bn: "খসড়া সেভ হয়েছে", en: "Draft saved" },
  offline: { bn: "ইন্টারনেট নেই। লেখা ও টিক সেভ থাকছে; ফাইল আপলোড হবে নেট ফিরলে।", en: "You're offline. Text and ticks are saved; files upload when you're back online." },
  draftFilesNote: { bn: "পেজ বন্ধ করলে ফাইল আবার দিতে হবে; লেখা থেকে যাবে।", en: "If you close the page you'll need to add the file again; your text stays." },
  doneTitle: { bn: "জমা হয়েছে!", en: "Entry received!" },
  doneBody: { bn: "বিচারকরা ফলাফলের আগে এটাই দেখবেন। শেষ সময়ের আগে যতবার খুশি বদলাতে পারবে।", en: "This is what the judges will see. You can replace it as often as you like before the deadline." },
  receipt: { bn: "রসিদ নম্বর", en: "Receipt no." },
  sms: { bn: "নিশ্চিতকরণ এসএমএসে পাঠানো হয়েছে (নমুনা)", en: "Confirmation sent by SMS (sample)" },
  replaceEntry: { bn: "জমা বদলাও", en: "Replace entry" },
  more: { bn: "আরো কনটেস্ট দেখো", en: "Find more contests" },
  noUpload: {
    debate: {
      title: { bn: "এই কনটেস্টে কিছু আপলোড করতে হবে না", en: "Nothing to upload for this contest" },
      body: { bn: "বিতর্ক হবে লাইভ অনলাইন রাউন্ডে। বিষয় আর সময়সূচি দলের সবার ফোনে এসএমএসে যাবে।", en: "Debates happen in live online rounds. The motion and schedule go to every team member by SMS." },
    },
  },
} as const;

/* ======================================================================
 * New pages (27 Nov 2026): showcase, games, pricing, partners, auth,
 * the join-and-pay flow, and per-round details.
 * ==================================================================== */

export type Place = "1st" | "2nd" | "3rd" | "special";
export const places: Record<Place, L> = {
  "1st": { bn: "প্রথম", en: "1st" },
  "2nd": { bn: "দ্বিতীয়", en: "2nd" },
  "3rd": { bn: "তৃতীয়", en: "3rd" },
  special: { bn: "বিশেষ পুরস্কার", en: "Special mention" },
};

export type ShowcaseArt =
  | { bg: string; ink: string; shape: Contest["poster"]["shape"] }
  | "village"
  | "pump"
  | "story"
  | "sunflower";

/** Winning entries for /showcase. Samples until real, consented work arrives. */
export const showcaseEntries: {
  id: string;
  age: AgeKey;
  name: L;
  cls: L;
  contest: L;
  place: Place;
  cat: Exclude<CatKey, "all">;
  format: Format;
  score: number;
  art: ShowcaseArt;
}[] = [
  { id: "s1", age: "p1", name: { bn: "আয়েশা", en: "Ayesha" }, cls: { bn: "২য় শ্রেণি", en: "Class 2" }, contest: { bn: "চিত্রাঙ্কন: আমার প্রিয় গ্রাম", en: "Drawing: My favourite village" }, place: "1st", cat: "art", format: "photo", score: 94, art: "village" },
  { id: "s2", age: "p6", name: { bn: "সামির", en: "Samir" }, cls: { bn: "৭ম শ্রেণি", en: "Class 7" }, contest: { bn: "বিজ্ঞান মেলা: সৌর পাম্প", en: "Science fair: Solar pump" }, place: "1st", cat: "sci", format: "video", score: 91, art: "pump" },
  { id: "s3", age: "ssc", name: { bn: "ঋতু", en: "Ritu" }, cls: { bn: "এইচএসসি", en: "HSC" }, contest: { bn: "গল্প: নদীর ওপারে", en: "Story: Across the river" }, place: "2nd", cat: "writing", format: "photo", score: 88, art: "story" },
  { id: "s4", age: "pre", name: { bn: "তাহমিদ", en: "Tahmid" }, cls: { bn: "প্রি-স্কুল", en: "Preschool" }, contest: { bn: "রঙ করো: সূর্যমুখী", en: "Colouring: Sunflower" }, place: "special", cat: "art", format: "photo", score: 82, art: "sunflower" },
  { id: "s5", age: "p6", name: { bn: "নাবিলা", en: "Nabila" }, cls: { bn: "৯ম শ্রেণি", en: "Class 9" }, contest: { bn: "বিজয় দিবস আবৃত্তি", en: "Victory Day recitation" }, place: "1st", cat: "speech", format: "audio", score: 93, art: { bg: "#FFD3DD", ink: "#99133A", shape: "mic" } },
  { id: "s6", age: "p1", name: { bn: "আদনান", en: "Adnan" }, cls: { bn: "৫ম শ্রেণি", en: "Class 5" }, contest: { bn: "প্রকৃতির ছবি: পাখি ও ফুল", en: "Nature photos: Birds and flowers" }, place: "2nd", cat: "nature", format: "photo", score: 87, art: { bg: "#CDEBDA", ink: "#1F5A3E", shape: "leaf" } },
  { id: "s7", age: "p6", name: { bn: "মেহজাবিন", en: "Mehjabin" }, cls: { bn: "৮ম শ্রেণি", en: "Class 8" }, contest: { bn: "ছোটদের গান: দেশের গান", en: "Children's songs: Songs of the land" }, place: "1st", cat: "speech", format: "audio", score: 90, art: { bg: "#DCDBFD", ink: "#4846D2", shape: "note" } },
  { id: "s8", age: "p6", name: { bn: "রাইয়ান", en: "Rayan" }, cls: { bn: "১০ম শ্রেণি", en: "Class 10" }, contest: { bn: "জুনিয়র সায়েন্স কুইজ", en: "Junior science quiz" }, place: "1st", cat: "sci", format: "quiz", score: 96, art: { bg: "#C9E8F4", ink: "#0B4F5C", shape: "atom" } },
  { id: "s9", age: "p1", name: { bn: "ফাইজা", en: "Faiza" }, cls: { bn: "৪র্থ শ্রেণি", en: "Class 4" }, contest: { bn: "আমার স্কুল: রচনা", en: "My school: Essay" }, place: "3rd", cat: "writing", format: "photo", score: 84, art: { bg: "#FFE3A1", ink: "#5C4200", shape: "pen" } },
  { id: "s10", age: "ssc", name: { bn: "তানভীর", en: "Tanvir" }, cls: { bn: "এইচএসসি", en: "HSC" }, contest: { bn: "ফুটবল স্কিল ভিডিও", en: "Football skills video" }, place: "2nd", cat: "sports", format: "video", score: 86, art: { bg: "#E8F2EC", ink: "#166B46", shape: "ball" } },
];

/** The story behind each showcase entry, for its own page. Samples. */
export const showcaseDetails: Record<string, { title: L; about: L; likes: number; fee: number; round: number; rounds: number; start: L; end: L; sent: L }> = {
  s1: {
    title: { bn: "আমার গ্রামের সকাল", en: "Morning in my village" },
    about: { bn: "নদী, ঘর আর তালগাছ দিয়ে আমার দাদুর গ্রাম এঁকেছি। সকালে সূর্য ওঠার সময়টা আমার সবচেয়ে প্রিয়।", en: "I drew my grandfather's village with the river, the house and the palm trees. Sunrise is my favourite time there." },
    likes: 128,
    fee: 0,
    round: 1,
    rounds: 1,
    start: { bn: "১ অক্টোবর ২০২৬", en: "1 Oct 2026" },
    end: { bn: "২০ অক্টোবর ২০২৬", en: "20 Oct 2026" },
    sent: { bn: "১২ অক্টোবর ২০২৬", en: "12 Oct 2026" },
  },
  s2: {
    title: { bn: "রোদে চলে পানির পাম্প", en: "A water pump that runs on sunshine" },
    about: { bn: "বিদ্যুৎ ছাড়াই ক্ষেতে পানি দিতে একটা ছোট সৌর পাম্প বানিয়েছি। ভিডিওতে পরীক্ষার ফল দেখিয়েছি।", en: "I built a small solar pump to water a field without mains power. The video shows the test results." },
    likes: 96,
    fee: 200,
    round: 3,
    rounds: 3,
    start: { bn: "৫ সেপ্টেম্বর ২০২৬", en: "5 Sep 2026" },
    end: { bn: "১৫ নভেম্বর ২০২৬", en: "15 Nov 2026" },
    sent: { bn: "১০ নভেম্বর ২০২৬", en: "10 Nov 2026" },
  },
  s3: {
    title: { bn: "নদীর ওপারে", en: "Across the river" },
    about: { bn: "বর্ষায় স্কুলে যেতে যে মেয়েটি রোজ নদী পার হয়, তাকে নিয়ে গল্প।", en: "A story about a girl who crosses the river every monsoon day to get to school." },
    likes: 74,
    fee: 30,
    round: 1,
    rounds: 1,
    start: { bn: "১ অক্টোবর ২০২৬", en: "1 Oct 2026" },
    end: { bn: "২৫ অক্টোবর ২০২৬", en: "25 Oct 2026" },
    sent: { bn: "২১ অক্টোবর ২০২৬", en: "21 Oct 2026" },
  },
  s4: {
    title: { bn: "আমার সূর্যমুখী", en: "My sunflower" },
    about: { bn: "হলুদ রং আমার সবচেয়ে ভালো লাগে, তাই সূর্যমুখীতে অনেক হলুদ দিয়েছি।", en: "Yellow is my favourite colour, so my sunflower got lots of it." },
    likes: 152,
    fee: 0,
    round: 1,
    rounds: 1,
    start: { bn: "১০ অক্টোবর ২০২৬", en: "10 Oct 2026" },
    end: { bn: "৩০ অক্টোবর ২০২৬", en: "30 Oct 2026" },
    sent: { bn: "১৫ অক্টোবর ২০২৬", en: "15 Oct 2026" },
  },
  s5: {
    title: { bn: "বিজয়ের কবিতা", en: "A poem for Victory Day" },
    about: { bn: "বিজয় দিবসের কবিতাটি মুখস্থ করে নিজের মতো আবৃত্তি করেছি।", en: "I learnt a Victory Day poem by heart and recited it my own way." },
    likes: 110,
    fee: 50,
    round: 1,
    rounds: 1,
    start: { bn: "১ নভেম্বর ২০২৬", en: "1 Nov 2026" },
    end: { bn: "২০ নভেম্বর ২০২৬", en: "20 Nov 2026" },
    sent: { bn: "১৪ নভেম্বর ২০২৬", en: "14 Nov 2026" },
  },
  s6: {
    title: { bn: "দোয়েলের দুপুর", en: "A magpie-robin at noon" },
    about: { bn: "বাড়ির পাশের গাছে বসা দোয়েলের ছবি, তিন দিন অপেক্ষা করে তোলা।", en: "A magpie-robin in the tree beside our house. I waited three days for this shot." },
    likes: 63,
    fee: 0,
    round: 1,
    rounds: 1,
    start: { bn: "৫ সেপ্টেম্বর ২০২৬", en: "5 Sep 2026" },
    end: { bn: "৩০ সেপ্টেম্বর ২০২৬", en: "30 Sep 2026" },
    sent: { bn: "১৯ সেপ্টেম্বর ২০২৬", en: "19 Sep 2026" },
  },
  s7: {
    title: { bn: "দেশের গান", en: "A song of the land" },
    about: { bn: "মায়ের কাছে শেখা একটি দেশের গান গেয়েছি।", en: "I sang a song about our country that my mother taught me." },
    likes: 141,
    fee: 0,
    round: 1,
    rounds: 1,
    start: { bn: "১ অক্টোবর ২০২৬", en: "1 Oct 2026" },
    end: { bn: "২২ অক্টোবর ২০২৬", en: "22 Oct 2026" },
    sent: { bn: "১৮ অক্টোবর ২০২৬", en: "18 Oct 2026" },
  },
  s8: {
    title: { bn: "কুইজে সেরা স্কোর", en: "Top score in the quiz" },
    about: { bn: "অনলাইনে লাইভ কুইজ। প্রশ্ন ছিল পদার্থ, জীবন আর মহাকাশ নিয়ে।", en: "A live online quiz with questions on matter, life and space." },
    likes: 87,
    fee: 0,
    round: 2,
    rounds: 2,
    start: { bn: "১ সেপ্টেম্বর ২০২৬", en: "1 Sep 2026" },
    end: { bn: "১০ অক্টোবর ২০২৬", en: "10 Oct 2026" },
    sent: { bn: "১০ অক্টোবর ২০২৬", en: "10 Oct 2026" },
  },
  s9: {
    title: { bn: "আমার স্কুল", en: "My school" },
    about: { bn: "আমার স্কুলের মাঠ, লাইব্রেরি আর প্রিয় শিক্ষকদের নিয়ে লেখা।", en: "An essay about our school field, the library and my favourite teachers." },
    likes: 52,
    fee: 0,
    round: 1,
    rounds: 1,
    start: { bn: "৫ অক্টোবর ২০২৬", en: "5 Oct 2026" },
    end: { bn: "২৮ অক্টোবর ২০২৬", en: "28 Oct 2026" },
    sent: { bn: "২০ অক্টোবর ২০২৬", en: "20 Oct 2026" },
  },
  s10: {
    title: { bn: "বল নিয়ন্ত্রণের কৌশল", en: "Close ball control" },
    about: { bn: "এক মাস অনুশীলনের পর জাগলিং আর ড্রিবলিংয়ের ভিডিও।", en: "Juggling and dribbling on video after a month of practice." },
    likes: 69,
    fee: 50,
    round: 1,
    rounds: 1,
    start: { bn: "১ নভেম্বর ২০২৬", en: "1 Nov 2026" },
    end: { bn: "২৫ নভেম্বর ২০২৬", en: "25 Nov 2026" },
    sent: { bn: "২২ নভেম্বর ২০২৬", en: "22 Nov 2026" },
  },
};

export const entryPage = {
  title: { bn: "জমা দেওয়া কাজ", en: "Submission details" },
  sub: { bn: "কাজটি দেখো, নির্মাতাকে জানো, আর উৎসাহ দাও।", en: "See the work, meet the creator and cheer them on." },
  back: { bn: "শোকেসে ফিরে যাও", en: "Back to Showcase" },
  type: { bn: "জমার ধরন", en: "Submission type" },
  group: { bn: "শ্রেণি", en: "Class" },
  award: { bn: "পুরস্কার", en: "Award" },
  by: { bn: "জমা দিয়েছে", en: "Submitted by" },
  date: { bn: "জমার তারিখ", en: "Submission date" },
  like: { bn: "উৎসাহ দাও", en: "Cheer" },
  likeNote: { bn: "উৎসাহে বিচারকের নম্বর বদলায় না।", en: "Cheers never change the judges' score." },
  share: { bn: "শেয়ার করো", en: "Share" },
  copied: { bn: "লিংক কপি হয়েছে", en: "Link copied" },
  media: {
    video: { bn: "নমুনা: আসল ভিডিওটি এখানে চলবে", en: "Sample: the real video will play here" },
    audio: { bn: "নমুনা: আসল অডিওটি এখানে বাজবে", en: "Sample: the real audio will play here" },
  },
  info: { bn: "কনটেস্ট ও রাউন্ডের তথ্য", en: "Contest and round info" },
  contest: { bn: "কনটেস্ট", en: "Contest" },
  subject: { bn: "বিষয়", en: "Subject" },
  entry: { bn: "অংশগ্রহণ", en: "Enrollment" },
  round: { bn: "রাউন্ড", en: "Round" },
  roundOf: { bn: "{now}/{of}", en: "{now} of {of}" },
  start: { bn: "শুরুর তারিখ", en: "Start date" },
  end: { bn: "শেষ তারিখ", en: "End date" },
  related: { bn: "এমন আরও কাজ", en: "Related submissions" },
};

export const showcasePage = {
  title: { bn: "শোকেস", en: "Showcase" },
  sub: {
    bn: "সারা দেশের শিক্ষার্থীদের সেরা কাজ, বিচারকদের নম্বরে বাছাই করা। (নমুনা)",
    en: "The best work from students across Bangladesh, chosen by judges' scores. (Samples)",
  },
  consent: { bn: "প্রতিটি কাজ অভিভাবকের অনুমতি নিয়ে দেখানো হয়।", en: "Every entry is shown with a parent's consent." },
  featured: { bn: "এই মাসের সেরা", en: "Pick of the month" },
  judgeNote: { bn: "বিচারকের মন্তব্য", en: "Judge's note" },
  see: { bn: "পুরো কাজটি দেখো", en: "See the full entry" },
  /** Slider at the top: this month's first-place entries, each with a judge's note. */
  slides: ["s1", "s2", "s5", "s8", "s7"],
  notes: {
    s1: { bn: "“রঙের ব্যবহার সাহসী, আর গ্রামের গল্পটা ছবিতেই বলা হয়ে গেছে। কম্পোজিশনে দারুণ ভারসাম্য।”", en: "“Bold use of colour, and the village tells its own story. Lovely balance in the composition.”" },
    s2: { bn: "“সমস্যা থেকে সমাধান পর্যন্ত পরিষ্কার ভাবনা। পরীক্ষার ফল ভিডিওতে খুব সহজে বোঝানো হয়েছে।”", en: "“Clear thinking from problem to solution. The test results are explained simply on video.”" },
    s5: { bn: "“কণ্ঠে আবেগ আর উচ্চারণে যত্ন। শেষ লাইনে বিরতিটা শ্রোতাকে থামিয়ে দেয়।”", en: "“Feeling in the voice and care in every word. The pause before the last line stops the listener.”" },
    s8: { bn: "“দ্রুত আর নির্ভুল। কঠিন প্রশ্নগুলোতেও যুক্তি দিয়ে উত্তর।”", en: "“Fast and accurate, with reasoning even on the hardest questions.”" },
    s7: { bn: "“সুর ঠিক রেখে নিজের মতো করে গাওয়া। গানের ভাবটা পুরোটা ধরা পড়েছে।”", en: "“In tune, and sung in her own way. The feeling of the song comes through.”" },
  } as Record<string, L>,
  prev: { bn: "আগের কাজ", en: "Previous entry" },
  next: { bn: "পরের কাজ", en: "Next entry" },
  goTo: { bn: "কাজ {n}", en: "Entry {n}" },
  pause: { bn: "স্লাইড থামাও", en: "Pause slides" },
  play: { bn: "স্লাইড চালাও", en: "Play slides" },
  score: { bn: "নম্বর", en: "Score" },
  count: { bn: "টি কাজ", en: " entries" },
  searchPh: { bn: "নাম, কনটেস্ট বা বিষয় লেখো", en: "Search by name, contest or subject" },
  allFormats: { bn: "সব", en: "All" },
  award: { bn: "পুরস্কার", en: "Award" },
  type: { bn: "ধরন", en: "Type" },
  empty: { bn: "এই ফিল্টারে কোনো কাজ পাওয়া যায়নি", en: "No entries match these filters" },
  emptyBtn: { bn: "সব কাজ দেখো", en: "Show all entries" },
  ctaTitle: { bn: "তোমার কাজও এখানে থাকতে পারে", en: "Your work could be here next" },
  ctaSub: { bn: "একটা কনটেস্টে যোগ দাও। প্রতিটি কনটেস্টের সেরা কাজগুলো এখানে দেখানো হয়।", en: "Join a contest. The top entries from every contest appear here." },
} as const;

/** Sample standings for the games page. Replace with live results from the API. */
export const gameBoard = {
  vsBot: [
    { name: { bn: "তাসনিম", en: "Tasnim" }, won: 10, played: 21 },
    { name: { bn: "আরিয়ান", en: "Ariyan" }, won: 6, played: 9 },
    { name: { bn: "নুসরাত", en: "Nusrat" }, won: 4, played: 7 },
    { name: { bn: "রাফি", en: "Rafi" }, won: 2, played: 6 },
    { name: { bn: "মাহি", en: "Mahi" }, won: 1, played: 1 },
  ],
  pvp: [
    { name: { bn: "সাকিব", en: "Sakib" }, rating: 1342, w: 12, l: 3, d: 1 },
    { name: { bn: "নাবিলা", en: "Nabila" }, rating: 1288, w: 9, l: 4, d: 2 },
    { name: { bn: "আদনান", en: "Adnan" }, rating: 1240, w: 7, l: 5, d: 0 },
    { name: { bn: "মেহজাবিন", en: "Mehjabin" }, rating: 1197, w: 5, l: 4, d: 1 },
    { name: { bn: "ফাইজা", en: "Faiza" }, rating: 1163, w: 3, l: 4, d: 2 },
  ],
  /** The visitor's own numbers: all zero until they sign in and play */
  mine: {
    guest: { played: 0, won: 0, pvp: { rating: 1200, w: 0, l: 0, d: 0 } },
    member: { played: 14, won: 8, pvp: { rating: 1184, w: 0, l: 1, d: 1 } },
  },
  vsBotTab: { bn: "বটের সাথে", en: "vs Bot" },
  pvpTab: { bn: "বন্ধুর সাথে", en: "PvP" },
  played: { bn: "খেলেছ", en: "Played" },
  won: { bn: "জিতেছ", en: "Won" },
  rate: { bn: "জয়ের হার", en: "Win rate" },
  title: { bn: "লিডারবোর্ড", en: "Leaderboard" },
  sub: { bn: "খেলা আর জেতার হিসাবে সেরা খেলোয়াড়। প্রতি শনিবার নতুন করে শুরু। (নমুনা)", en: "Top players by games played and won. Resets every Saturday. (Sample)" },
  rowWon: { bn: "জয়", en: "won" },
  rowPlayed: { bn: "খেলা", en: "played" },
  record: { bn: ["জ", "হা", "ড্র"], en: ["W", "L", "D"] },
  save: { bn: "স্কোর রাখতে সাইন আপ করো", en: "Sign up to keep your score" },
  pause: { bn: "অ্যানিমেশন থামাও", en: "Pause animations" },
  play: { bn: "অ্যানিমেশন চালাও", en: "Play animations" },
};

export const gamesPage = {
  title: { bn: "গেম", en: "Games" },
  sub: {
    bn: "বটের সাথে একা, বা বন্ধুদের সাথে লাইভ খেলো, সাইন-আপ ছাড়াই। দুই মিনিটেই এক রাউন্ড; প্রতি শনিবার লিডারবোর্ড নতুন করে শুরু হয়।",
    en: "Play solo against the bot or live with friends, no sign-up needed. One round takes two minutes; the leaderboard restarts every Saturday.",
  },
  modesTitle: { bn: "দুইভাবে খেলো", en: "Two ways to play" },
  modes: {
    bot: {
      t: { bn: "বটের সাথে খেলো", en: "Play the bot" },
      d: { bn: "যখন খুশি একা খেলো। সহজ, মাঝারি আর কঠিন, তিন লেভেলের বট তোমার সাথে মিলিয়ে খেলবে।", en: "Play solo any time. The bot has three levels (easy, medium, hard) to match you." },
    },
    friends: {
      t: { bn: "বন্ধুদের সাথে খেলো", en: "Play with friends" },
      d: { bn: "একটা রুম খোলো, লিংক বা ৬ সংখ্যার কোড বন্ধুকে পাঠাও, আর লাইভ খেলো। ক্লাসের সবাই মিলে টুর্নামেন্টও করা যায়।", en: "Open a room, send the link or 6-digit code to a friend and play live. A whole class can run a tournament too." },
    },
  },
  pick: { bn: "কীভাবে খেলবে?", en: "How do you want to play?" },
  gameModes: {
    "2048": ["solo"],
    chess: ["bot"],
    connect4: ["bot"],
    memory: ["bot"],
    sudoku: ["solo"],
    tictactoe: ["bot"],
    gomoku: ["bot", "friends"],
    mancala: ["bot", "friends"],
    rps: ["bot", "friends"],
  } as Record<string, ("solo" | "bot" | "friends")[]>,
  challenge: { bn: "এই সপ্তাহের চ্যালেঞ্জ", en: "This week's challenge" },
  challengeBody: {
    bn: "২০৪৮ টাইল বানাও আর সপ্তাহের লিডারবোর্ডে নাম তোলো। সেরা ৩ জন পাবে ডিজিটাল ব্যাজ।",
    en: "Reach the 2048 tile and get on this week's leaderboard. The top 3 win a digital badge.",
  },
  playedToday: { bn: "জন আজ খেলেছে", en: "played today" },
  minutes: { bn: "মিনিট", en: "min" },
  skills: {
    "2048": { bn: "গণনা", en: "Numbers" },
    chess: { bn: "কৌশল", en: "Strategy" },
    connect4: { bn: "পরিকল্পনা", en: "Planning" },
    memory: { bn: "স্মৃতি", en: "Memory" },
    sudoku: { bn: "যুক্তি", en: "Logic" },
    tictactoe: { bn: "দ্রুততা", en: "Speed" },
    gomoku: { bn: "কৌশল", en: "Strategy" },
    mancala: { bn: "পরিকল্পনা", en: "Planning" },
    rps: { bn: "দ্রুততা", en: "Speed" },
  } as Record<string, L>,
  played: { "2048": 1240, chess: 860, connect4: 640, gomoku: 530, mancala: 410, memory: 980, rps: 2210, sudoku: 720, tictactoe: 1530 } as Record<string, number>,
  length: { "2048": 3, chess: 10, connect4: 3, gomoku: 4, mancala: 5, memory: 3, rps: 1, sudoku: 8, tictactoe: 1 } as Record<string, number>,
  soonTitle: { bn: "গেমটা খুব শিগগিরই এখানে", en: "This game is coming soon" },
  soonBody: {
    bn: "এই প্রোটোটাইপে গেমের স্ক্রিন এখনো তৈরি হয়নি। পরের ধাপে খেলা যাবে।",
    en: "The game screen isn't built in this prototype yet. It's the next step.",
  },
  ok: { bn: "ঠিক আছে", en: "OK" },
  saveTitle: { bn: "স্কোর সেভ করে লিডারবোর্ডে ওঠো", en: "Save your score and climb the board" },
  saveBody: { bn: "ফ্রি অ্যাকাউন্টে তোমার সেরা স্কোর মনে থাকে, আর নাম ওঠে সপ্তাহের তালিকায়।", en: "A free account keeps your best score and puts your name on the weekly board." },
  bridgeTitle: { bn: "খেলতে ভালো লাগে? এবার আসল পুরস্কার জেতো", en: "Enjoy playing? Now win real prizes" },
  bridgeBody: { bn: "কুইজ কনটেস্টে একই রকম দ্রুত ভাবনা, সাথে সার্টিফিকেট আর পুরস্কার।", en: "Quiz contests use the same quick thinking, with certificates and prizes." },
  bridgeBtn: { bn: "কনটেস্ট দেখো", en: "See contests" },
} as const;

export const pricingPage = {
  title: { bn: "সহজ, স্বচ্ছ দাম", en: "Simple, clear pricing" },
  sub: {
    bn: "শিক্ষার্থী আর অভিভাবকদের জন্য বিজয়ী ফ্রি। প্রতিষ্ঠান তার আয়োজনের মাপে প্ল্যান বেছে নেয়।",
    en: "Beejoyi is free for students and parents. Institutions choose a plan that fits their event.",
  },
  tabs: {
    families: { bn: "শিক্ষার্থী ও অভিভাবক", en: "Students & parents" },
    institutions: { bn: "প্রতিষ্ঠান", en: "Institutions" },
  },
  sample: { bn: "দামগুলো নমুনা; চূড়ান্ত দাম শিগগির জানানো হবে।", en: "Prices are samples; final prices are coming soon." },
  popular: { bn: "সবচেয়ে বেশি নেওয়া", en: "Most chosen" },
  families: [
    {
      name: { bn: "ফ্রি অ্যাকাউন্ট", en: "Free account" },
      price: { bn: "৳০", en: "৳0" },
      unit: { bn: "সবসময়", en: "forever" },
      d: { bn: "খেলা, শেখা আর ফ্রি কনটেস্টে যোগ দেওয়ার জন্য যা লাগে, সব।", en: "Everything you need to play, learn and join free contests." },
      points: [
        { bn: "অ্যাকাউন্ট আর একাধিক সন্তানের প্রোফাইল", en: "An account with several child profiles" },
        { bn: "সব গেম আর সাপ্তাহিক লিডারবোর্ড", en: "All games and the weekly leaderboard" },
        { bn: "যেকোনো ফ্রি কনটেস্টে যোগ", en: "Join any free contest" },
        { bn: "সার্টিফিকেট আর স্কিল স্কোরকার্ড", en: "Certificates and Skill Scorecards" },
      ],
      cta: { bn: "ফ্রি সাইন আপ", en: "Sign up free" },
      href: "/signup",
    },
    {
      name: { bn: "পেইড কনটেস্ট", en: "Paid contests" },
      price: { bn: "৳৫০–৳৩০০", en: "৳50–৳300" },
      unit: { bn: "প্রতি এন্ট্রি", en: "per entry" },
      d: { bn: "কিছু কনটেস্টে ছোট এন্ট্রি ফি থাকে; আয়োজক ঠিক করেন, কার্ডেই লেখা থাকে।", en: "Some contests have a small entry fee, set by the organiser and shown on the card." },
      points: [
        { bn: "ফি কনটেস্ট কার্ডেই লেখা, লুকানো খরচ নেই", en: "The fee is on the card; no hidden costs" },
        { bn: "বিকাশ বা নগদে পেমেন্ট", en: "Pay with bKash or Nagad" },
        { bn: "আয়োজক বাতিল করলে পুরো টাকা ফেরত", en: "Full refund if the organiser cancels" },
      ],
      cta: { bn: "কনটেস্ট দেখো", en: "See contests" },
      href: "/contests",
    },
  ],
  plans: [
    {
      key: "starter",
      name: { bn: "শুরু", en: "Starter" },
      price: { bn: "ফ্রি", en: "Free" },
      unit: { bn: "", en: "" },
      d: { bn: "প্রথম কনটেস্টটা চালিয়ে দেখুন।", en: "Try your first contest." },
      points: [
        { bn: "একসাথে ১টি কনটেস্ট", en: "1 contest at a time" },
        { bn: "কনটেস্টপ্রতি ১০০ এন্ট্রি পর্যন্ত", en: "Up to 100 entries per contest" },
        { bn: "তৈরি টেমপ্লেট আর ১–৭ রুব্রিক", en: "Ready templates and 1–7 rubrics" },
        { bn: "ডিজিটাল সার্টিফিকেট", en: "Digital certificates" },
      ],
      cta: { bn: "ফ্রিতে শুরু করুন", en: "Start free" },
      href: "/signup?as=org",
    },
    {
      key: "school",
      name: { bn: "স্কুল", en: "School" },
      price: { bn: "৳২,৪৯৯", en: "৳2,499" },
      unit: { bn: "/মাস", en: "/month" },
      d: { bn: "নিয়মিত কনটেস্ট চালানো স্কুল আর ক্লাবের জন্য।", en: "For schools and clubs that run contests often." },
      points: [
        { bn: "যত খুশি কনটেস্ট", en: "Unlimited contests" },
        { bn: "মাসে ২,০০০ এন্ট্রি পর্যন্ত", en: "Up to 2,000 entries a month" },
        { bn: "একাধিক রাউন্ড আর বিচারক প্যানেল", en: "Multiple rounds and a judge panel" },
        { bn: "বিকাশ/নগদে এন্ট্রি ফি সংগ্রহ", en: "Collect entry fees by bKash or Nagad" },
        { bn: "সার্টিফিকেটে আপনার লোগো", en: "Your logo on certificates" },
      ],
      cta: { bn: "১৪ দিন ফ্রি চালান", en: "Try free for 14 days" },
      href: "/signup?as=org",
    },
    {
      key: "enterprise",
      name: { bn: "বড় আয়োজন", en: "Enterprise" },
      price: { bn: "আলোচনা সাপেক্ষে", en: "Custom" },
      unit: { bn: "", en: "" },
      d: { bn: "শিক্ষা বোর্ড, ব্র্যান্ড আর জাতীয় পর্যায়ের আয়োজনের জন্য।", en: "For education boards, brands and national events." },
      points: [
        { bn: "জেলা থেকে জাতীয় পর্যায়ের রাউন্ড", en: "District-to-national rounds" },
        { bn: "যত খুশি এন্ট্রি", en: "Unlimited entries" },
        { bn: "সিএসআর ইমপ্যাক্ট রিপোর্ট", en: "CSR impact report" },
        { bn: "নিজস্ব অ্যাকাউন্ট ম্যানেজার", en: "A dedicated account manager" },
      ],
      cta: { bn: "কথা বলুন", en: "Talk to us" },
      href: "/partners?interest=host#form",
    },
  ],
  faqTitle: { bn: "দাম নিয়ে প্রশ্ন", en: "Pricing questions" },
  faq: [
    { q: { bn: "শুরু করতে কি কার্ড লাগবে?", en: "Do I need a card to start?" }, a: { bn: "না। ফ্রি প্ল্যান আর ১৪ দিনের ট্রায়াল কোনো পেমেন্ট তথ্য ছাড়াই শুরু হয়।", en: "No. The free plan and the 14-day trial start without any payment details." } },
    { q: { bn: "এন্ট্রি ফি-র টাকা কে পায়?", en: "Who receives the entry fees?" }, a: { bn: "আয়োজক। বিজয়ী শুধু ছোট একটা লেনদেন ফি রাখে, যা চুক্তিতে লেখা থাকে।", en: "The organiser. Beejoyi keeps only a small transaction fee, written in the agreement." } },
    { q: { bn: "পরে কি প্ল্যান বদলানো যাবে?", en: "Can we change plans later?" }, a: { bn: "যেকোনো সময়। বাড়ালে সাথে সাথে চালু হয়, কমালে পরের মাস থেকে।", en: "Any time. Upgrades start at once; downgrades from the next month." } },
  ],
} as const;

export type Interest = "sponsor" | "prize" | "learning" | "host";
export const partnersPage = {
  title: { bn: "বিজয়ীর পার্টনার হোন", en: "Become a Beejoyi partner" },
  sub: {
    bn: "আপনার নামে কনটেস্ট স্পন্সর করুন, আর সারা দেশের শিক্ষার্থীদের শেখায় সত্যিকারের অবদান রাখুন।",
    en: "Sponsor contests under your name and make a real difference to how students across Bangladesh learn.",
  },
  cta: { bn: "পার্টনারশিপ নিয়ে কথা বলুন", en: "Talk about a partnership" },
  stats: [
    { n: { bn: "৪২,০০০+", en: "42,000+" }, l: { bn: "শিক্ষার্থী", en: "students" } },
    { n: { bn: "৬৪", en: "64" }, l: { bn: "জেলায় পৌঁছানো", en: "districts reached" } },
    { n: { bn: "১২০+", en: "120+" }, l: { bn: "স্কুল ও ক্লাব", en: "schools & clubs" } },
  ],
  statsNote: { bn: "সংখ্যাগুলো নমুনা", en: "Numbers are samples" },
  waysTitle: { bn: "যেভাবে পাশে থাকতে পারেন", en: "Ways to partner" },
  ways: [
    { key: "sponsor" as Interest, t: { bn: "সিএসআর স্পন্সর", en: "CSR sponsor" }, d: { bn: "একটা কনটেস্টের খরচ দিন, যাতে সবাই ফ্রিতে অংশ নিতে পারে। আপনার নাম থাকবে কনটেস্ট কার্ড, সার্টিফিকেট আর ফলাফলে।", en: "Fund a contest so everyone can take part free. Your name appears on the contest card, certificates and results." } },
    { key: "prize" as Interest, t: { bn: "পুরস্কার পার্টনার", en: "Prize partner" }, d: { bn: "বিজয়ীদের জন্য বই, গ্যাজেট বা বৃত্তি দিন। বিজয়ীদের পোস্টে আপনার নাম যাবে।", en: "Give books, gadgets or scholarships to winners. Your name goes on the winners' posts." } },
    { key: "learning" as Interest, t: { bn: "শেখার পার্টনার", en: "Learning partner" }, d: { bn: "শেখার কার্ড আর মেন্টর ক্লিনিক তৈরি করুন। আপনার বিশেষজ্ঞরা শিক্ষার্থীদের সরাসরি শেখাবেন।", en: "Create learning cards and mentor clinics. Your experts teach students directly." } },
  ],
  getTitle: { bn: "আপনি যা পাবেন", en: "What you get" },
  get: [
    { bn: "জেলাভিত্তিক অংশগ্রহণের হিসাব", en: "Participation by district" },
    { bn: "স্কিল স্কোরে শিক্ষার্থীদের উন্নতি", en: "Students' skill score growth" },
    { bn: "সার্টিফিকেট আর ফলাফলে আপনার নাম", en: "Your name on certificates and results" },
    { bn: "বোর্ডে দেখানোর মতো সিএসআর রিপোর্ট", en: "A CSR report ready for your board" },
  ],
  reportTitle: { bn: "সিএসআর রিপোর্ট (নমুনা)", en: "CSR report (sample)" },
  reportOf: { bn: "বিজ্ঞান মেলা ২০২৬, আলো ব্যাংকের সৌজন্যে", en: "Science Fair 2026, sponsored by Alo Bank" },
  report: [
    { n: { bn: "৩,২১০", en: "3,210" }, l: { bn: "অংশগ্রহণকারী", en: "participants" } },
    { n: { bn: "৪১", en: "41" }, l: { bn: "জেলা", en: "districts" } },
    { n: { bn: "+১.৪", en: "+1.4" }, l: { bn: "গড় স্কিল স্কোর বৃদ্ধি (১–৭)", en: "avg. skill score gain (1–7)" } },
  ],
  bars: [
    { l: { bn: "ঢাকা", en: "Dhaka" }, v: 82 },
    { l: { bn: "চট্টগ্রাম", en: "Chattogram" }, v: 64 },
    { l: { bn: "রাজশাহী", en: "Rajshahi" }, v: 47 },
    { l: { bn: "সিলেট", en: "Sylhet" }, v: 38 },
  ],
  stepsTitle: { bn: "শুরু থেকে রিপোর্ট পর্যন্ত", en: "From first call to report" },
  steps: [
    { t: { bn: "আমাদের লিখুন", en: "Write to us" }, d: { bn: "নিচের ফর্মটা পূরণ করুন।", en: "Fill in the form below." } },
    { t: { bn: "৩০ মিনিটের কল", en: "A 30-minute call" }, d: { bn: "আপনার লক্ষ্য আর বাজেট বুঝে নিই।", en: "We learn your goals and budget." } },
    { t: { bn: "কনটেস্ট ডিজাইন", en: "Contest design" }, d: { bn: "বিষয়, বয়স, রাউন্ড আর পুরস্কার ঠিক করি।", en: "We set the topic, ages, rounds and prizes." } },
    { t: { bn: "লাইভ, তারপর রিপোর্ট", en: "Live, then report" }, d: { bn: "কনটেস্ট চলে, শেষে আপনি রিপোর্ট পান।", en: "The contest runs; you get the report at the end." } },
  ],
  form: {
    title: { bn: "পার্টনারশিপ নিয়ে লিখুন", en: "Write to us about a partnership" },
    sub: { bn: "১ কার্যদিবসের মধ্যে আমরা ফোন করব।", en: "We'll call you within 1 working day." },
    name: { bn: "আপনার নাম", en: "Your name" },
    org: { bn: "প্রতিষ্ঠানের নাম", en: "Organisation" },
    phone: { bn: "মোবাইল নম্বর", en: "Mobile number" },
    email: { bn: "ইমেইল (ঐচ্ছিক)", en: "Email (optional)" },
    interest: { bn: "কী নিয়ে আগ্রহী?", en: "What are you interested in?" },
    interests: {
      sponsor: { bn: "সিএসআর স্পন্সর", en: "CSR sponsorship" },
      prize: { bn: "পুরস্কার দেওয়া", en: "Giving prizes" },
      learning: { bn: "শেখার কনটেন্ট", en: "Learning content" },
      host: { bn: "বড় কনটেস্ট আয়োজন", en: "Hosting a large contest" },
    } as Record<Interest, L>,
    message: { bn: "আর কিছু জানাতে চান? (ঐচ্ছিক)", en: "Anything else? (optional)" },
    send: { bn: "পাঠান", en: "Send" },
    errName: { bn: "আপনার নাম লিখুন।", en: "Please enter your name." },
    errOrg: { bn: "প্রতিষ্ঠানের নাম লিখুন।", en: "Please enter your organisation." },
    errPhone: { bn: "১১ সংখ্যার মোবাইল নম্বর দিন (01XXXXXXXXX)।", en: "Enter an 11-digit mobile number (01XXXXXXXXX)." },
    doneTitle: { bn: "ধন্যবাদ!", en: "Thank you!" },
    doneBody: { bn: "আপনার বার্তা পেয়েছি। ১ কার্যদিবসের মধ্যে আমরা ফোন করব।", en: "We've got your message and will call you within 1 working day." },
    again: { bn: "আরেকটা পাঠান", en: "Send another" },
  },
} as const;

export const auth = {
  phone: { bn: "মোবাইল নম্বর", en: "Mobile number" },
  sendCode: { bn: "কোড পাঠাও", en: "Send code" },
  codeSent: { bn: "এই নম্বরে ৬ সংখ্যার কোড পাঠানো হয়েছে:", en: "We sent a 6-digit code to" },
  code: { bn: "৬ সংখ্যার কোড", en: "6-digit code" },
  change: { bn: "নম্বর বদলাও", en: "Change number" },
  resendIn: { bn: "{s} সেকেন্ড পরে আবার পাঠানো যাবে", en: "Resend in {s}s" },
  resend: { bn: "আবার পাঠাও", en: "Resend code" },
  demo: { bn: "প্রোটোটাইপ: যেকোনো ৬ সংখ্যা দিলেই চলবে।", en: "Prototype: any 6 digits will work." },
  errPhone: { bn: "১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দাও (01XXXXXXXXX)।", en: "Enter an 11-digit Bangladeshi mobile number (01XXXXXXXXX)." },
  errCode: { bn: "৬ সংখ্যার কোডটা দাও।", en: "Enter the 6-digit code." },
  or: { bn: "অথবা", en: "or" },
  google: { bn: "Google দিয়ে", en: "Google" },
  facebook: { bn: "Facebook দিয়ে", en: "Facebook" },
  back: { bn: "পেছনে", en: "Back" },
  login: {
    title: { bn: "আবার স্বাগতম", en: "Welcome back" },
    sub: { bn: "ফোন নম্বর দাও, একটা কোড পাঠাব। পাসওয়ার্ড মনে রাখার ঝামেলা নেই।", en: "Enter your phone number and we'll send a code. No password to remember." },
    submit: { bn: "লগ ইন", en: "Log in" },
    noAccount: { bn: "অ্যাকাউন্ট নেই?", en: "New to Beejoyi?" },
    asideTitle: { bn: "তোমার কনটেস্ট, স্কোরকার্ড আর সার্টিফিকেট অপেক্ষা করছে", en: "Your contests, scorecards and certificates are waiting" },
  },
  signup: {
    title: { bn: "ফ্রি অ্যাকাউন্ট খোলো", en: "Create your free account" },
    sub: { bn: "দুই মিনিট লাগবে। বাকি তথ্য পরে দিলেও চলবে।", en: "Takes two minutes. Everything else can wait." },
    whoTitle: { bn: "অ্যাকাউন্টটা কার জন্য?", en: "Who is this account for?" },
    roles: {
      student: { t: { bn: "আমি শিক্ষার্থী", en: "I'm a student" }, d: { bn: "কনটেস্টে যোগ দাও, গেম খেলো, সার্টিফিকেট জমাও।", en: "Join contests, play games and collect certificates." } },
      org: { t: { bn: "আমরা প্রতিষ্ঠান", en: "We're an institution" }, d: { bn: "স্কুল, ক্লাব বা ব্র্যান্ড: কনটেস্ট আয়োজন করুন।", en: "School, club or brand: host contests." } },
    },
    name: { bn: "তোমার নাম", en: "Your name" },
    orgName: { bn: "প্রতিষ্ঠানের নাম", en: "Institution name" },
    errName: { bn: "নামটা লেখো।", en: "Please enter a name." },
    next: { bn: "পরের ধাপ", en: "Next" },
    finish: { bn: "অ্যাকাউন্ট খোলো", en: "Create account" },
    doneTitle: { bn: "অ্যাকাউন্ট তৈরি!", en: "You're all set!" },
    doneBody: { bn: "এবার প্রথম কনটেস্টটা খুঁজে নাও।", en: "Now find your first contest." },
    orgDone: { bn: "২৪ ঘণ্টার মধ্যে আমরা যাচাই করে জানাব। ততক্ষণ প্ল্যানগুলো দেখে নিন।", en: "We'll verify you within 24 hours. Meanwhile, look over the plans." },
    seePlans: { bn: "প্ল্যান দেখুন", en: "See plans" },
    terms: { bn: "সাইন আপ করে তুমি আমাদের শর্তাবলি আর গোপনীয়তা নীতিতে সম্মত হচ্ছ।", en: "By signing up you agree to our terms and privacy policy." },
    have: { bn: "অ্যাকাউন্ট আছে?", en: "Already have an account?" },
    perksTitle: { bn: "ফ্রি অ্যাকাউন্টে যা পাবে", en: "What your free account includes" },
    perks: [
      { bn: "সব গেম আর সাপ্তাহিক লিডারবোর্ড", en: "All games and the weekly leaderboard" },
      { bn: "ফ্রি কনটেস্টে এক ট্যাপে যোগ", en: "Join free contests in one tap" },
      { bn: "সার্টিফিকেট আর স্কোরকার্ড এক জায়গায়", en: "Certificates and scorecards in one place" },
    ],
    step: { bn: "ধাপ", en: "Step" },
  },
} as const;

/** Join-and-pay: log in, pick who's joining, pay by bKash/Nagad Send Money, enter the TrxID, wait for approval. */
export const joinFlow = {
  loginTitle: { bn: "আগে লগ ইন করো", en: "Log in first" },
  loginBody: { bn: "কে যোগ দিচ্ছে আর কার নামে সার্টিফিকেট যাবে, তা মনে রাখতে অ্যাকাউন্ট লাগে।", en: "An account remembers who is joining and whose name goes on the certificate." },
  method: { bn: "কোন মাধ্যমে পাঠাবে?", en: "How will you pay?" },
  how: [
    { bn: "{m} অ্যাপে “সেন্ড মানি” খোলো", en: "Open “Send Money” in the {m} app" },
    { bn: "নিচের নম্বরে {fee} পাঠাও", en: "Send {fee} to the number below" },
    { bn: "মেসেজে পাওয়া ট্রানজ্যাকশন আইডি (TrxID) নিচে লেখো", en: "Enter the transaction ID (TrxID) from the confirmation message" },
  ],
  number: "01712-345678",
  numberNote: { bn: "বিজয়ীর {m} নম্বর (নমুনা)", en: "Beejoyi's {m} number (sample)" },
  copy: { bn: "কপি", en: "Copy" },
  copied: { bn: "কপি হয়েছে", en: "Copied" },
  sender: { bn: "যে নম্বর থেকে পাঠিয়েছ", en: "The number you sent from" },
  trx: { bn: "ট্রানজ্যাকশন আইডি (TrxID)", en: "Transaction ID (TrxID)" },
  trxHint: { bn: "যেমন: 9C7A1B2D3E", en: "For example: 9C7A1B2D3E" },
  errTrx: { bn: "সঠিক TrxID দাও: ৮–১২ অক্ষর, ইংরেজি বর্ণ আর সংখ্যা।", en: "Enter a valid TrxID: 8–12 letters and numbers." },
  errSender: { bn: "১১ সংখ্যার মোবাইল নম্বর দাও।", en: "Enter an 11-digit mobile number." },
  submit: { bn: "জমা দাও", en: "Submit" },
  pendingTitle: { bn: "অনুমোদনের অপেক্ষায়", en: "Waiting for approval" },
  pendingBody: {
    bn: "পেমেন্ট যাচাই হলেই যোগদান নিশ্চিত হবে, সাধারণত ২–৬ ঘণ্টার মধ্যে। নিশ্চিত হলে এসএমএস পাবে।",
    en: "Your place is confirmed once we verify the payment, usually within 2–6 hours. You'll get an SMS.",
  },
  status: { bn: "যাচাই চলছে", en: "Being verified" },
  rows: {
    who: { bn: "কে যোগ দিচ্ছে", en: "Joining" },
    contest: { bn: "কনটেস্ট", en: "Contest" },
    amount: { bn: "পরিমাণ", en: "Amount" },
    via: { bn: "মাধ্যম", en: "Paid with" },
    trx: { bn: "TrxID", en: "TrxID" },
  },
} as const;

/** Per-round details for multi-round contests (sample dates and judges). */
export const roundInfo = {
  round: { bn: "রাউন্ড", en: "Round" },
  submit: { bn: "জমার সময়", en: "Submissions" },
  judging: { bn: "বিচারের সময়", en: "Judging" },
  results: { bn: "ফলাফল", en: "Results" },
  advance: { bn: "পরের ধাপে যাবে", en: "Moves on" },
  judgedHow: { bn: "বিচারকরা ১–৭ রুব্রিকে নম্বর দেবেন, নাম না দেখে", en: "Judges score on the 1–7 rubric, with names hidden" },
  resources: { bn: "শেখার উপকরণ", en: "Learning resources" },
  judges: { bn: "বিচারক", en: "Judges" },
  submitWhat: { bn: "কী জমা দেবে", en: "What to submit" },
  timeline: { bn: "সময়সূচি", en: "Timeline" },
  sample: { bn: "তারিখ আর বিচারকের নাম নমুনা", en: "Dates and judges are samples" },
  list: [
    {
      submit: { bn: "৩–৯ ডিসেম্বর", en: "3–9 Dec" },
      judging: { bn: "১০–১২ ডিসেম্বর", en: "10–12 Dec" },
      results: { bn: "১৩ ডিসেম্বর", en: "13 Dec" },
      advance: { bn: "সেরা ৫০ জন", en: "Top 50" },
      what: { bn: "প্রথম ভাবনা বা স্কেচ, সাথে ৩ লাইনের ব্যাখ্যা", en: "A first idea or sketch, with a 3-line explanation" },
      resources: [
        { kind: "card", t: { bn: "৩ মিনিটের শেখার কার্ড", en: "3-minute learning card" } },
        { kind: "video", t: { bn: "ভিডিও: প্রশ্ন থেকে ভাবনা (৮ মিনিট)", en: "Video: From question to idea (8 min)" } },
      ],
      judges: [
        { name: { bn: "নাসরিন আক্তার", en: "Nasrin Akter" }, role: { bn: "শিল্পী ও শিক্ষক", en: "Artist and teacher" } },
        { name: { bn: "তারেক হাসান", en: "Tareq Hasan" }, role: { bn: "কিউরেটর", en: "Curator" } },
      ],
    },
    {
      submit: { bn: "১৫–২২ ডিসেম্বর", en: "15–22 Dec" },
      judging: { bn: "২৩–২৬ ডিসেম্বর", en: "23–26 Dec" },
      results: { bn: "২৭ ডিসেম্বর", en: "27 Dec" },
      advance: { bn: "সেরা ১০ জন", en: "Top 10" },
      what: { bn: "উন্নত কাজ, আর কী বদলালে তার ১৫০–৩০০ শব্দের নোট", en: "Improved work, plus a 150–300 word note on what you changed" },
      resources: [
        { kind: "video", t: { bn: "রেকর্ড করা মেন্টর ক্লিনিক (২০ মিনিট)", en: "Recorded mentor clinic (20 min)" } },
        { kind: "card", t: { bn: "তোমার ১–৭ ফিডব্যাক আর মন্তব্য", en: "Your 1–7 feedback and comments" } },
      ],
      judges: [
        { name: { bn: "নাসরিন আক্তার", en: "Nasrin Akter" }, role: { bn: "শিল্পী ও শিক্ষক", en: "Artist and teacher" } },
        { name: { bn: "ফারহানা ইসলাম", en: "Farhana Islam" }, role: { bn: "চারুকলা শিক্ষক", en: "Fine arts teacher" } },
      ],
    },
    {
      submit: { bn: "২৯ ডিসেম্বর – ৪ জানুয়ারি", en: "29 Dec – 4 Jan" },
      judging: { bn: "৫–৭ জানুয়ারি", en: "5–7 Jan" },
      results: { bn: "৯ জানুয়ারি", en: "9 Jan" },
      advance: { bn: "বিজয়ী ঘোষণা", en: "Winners announced" },
      what: { bn: "চূড়ান্ত কাজ, আর কাজের পেছনের ভাবনা", en: "Final work and the thinking behind it" },
      resources: [{ kind: "card", t: { bn: "ফাইনালের চেকলিস্ট", en: "Finale checklist" } }],
      judges: [
        { name: { bn: "নাসরিন আক্তার", en: "Nasrin Akter" }, role: { bn: "শিল্পী ও শিক্ষক", en: "Artist and teacher" } },
        { name: { bn: "তারেক হাসান", en: "Tareq Hasan" }, role: { bn: "কিউরেটর", en: "Curator" } },
        { name: { bn: "ফারহানা ইসলাম", en: "Farhana Islam" }, role: { bn: "চারুকলা শিক্ষক", en: "Fine arts teacher" } },
      ],
    },
  ],
} as const;

/* ======================================================================
 * Student profile: /me (sample data until accounts are real)
 * ==================================================================== */

export type ProfileTab = "overview" | "certificates" | "personal" | "academic" | "account";
export type Result = "winner" | "finalist" | "participant";

/** Every contest the student finished; each one earns a certificate. Samples. */
export const myCertificates: { contest: string; date: L; result: Result; place?: Place; score: number; code: string }[] = [
  { contest: "c18", date: { bn: "২০ নভেম্বর ২০২৬", en: "20 Nov 2026" }, result: "winner", place: "1st", score: 92, code: "BJ-C18-4821" },
  { contest: "c16", date: { bn: "২ নভেম্বর ২০২৬", en: "2 Nov 2026" }, result: "finalist", score: 84, code: "BJ-C16-1907" },
  { contest: "c14", date: { bn: "২১ ফেব্রুয়ারি ২০২৬", en: "21 Feb 2026" }, result: "winner", place: "3rd", score: 88, code: "BJ-C14-3360" },
  { contest: "c17", date: { bn: "১৫ জানুয়ারি ২০২৬", en: "15 Jan 2026" }, result: "participant", score: 71, code: "BJ-C17-0528" },
  { contest: "c15", date: { bn: "১০ আগস্ট ২০২৫", en: "10 Aug 2025" }, result: "participant", score: 66, code: "BJ-C15-7714" },
];

export const districts: L[] = [
  { bn: "ঢাকা", en: "Dhaka" },
  { bn: "চট্টগ্রাম", en: "Chattogram" },
  { bn: "রাজশাহী", en: "Rajshahi" },
  { bn: "খুলনা", en: "Khulna" },
  { bn: "সিলেট", en: "Sylhet" },
  { bn: "বরিশাল", en: "Barishal" },
  { bn: "রংপুর", en: "Rangpur" },
  { bn: "ময়মনসিংহ", en: "Mymensingh" },
  { bn: "কুমিল্লা", en: "Cumilla" },
  { bn: "বগুড়া", en: "Bogura" },
];

export const classes: L[] = [
  { bn: "৬ষ্ঠ শ্রেণি", en: "Class 6" },
  { bn: "৭ম শ্রেণি", en: "Class 7" },
  { bn: "৮ম শ্রেণি", en: "Class 8" },
  { bn: "৯ম শ্রেণি", en: "Class 9" },
  { bn: "১০ম শ্রেণি", en: "Class 10" },
  { bn: "এইচএসসি ১ম বর্ষ", en: "HSC 1st year" },
  { bn: "এইচএসসি ২য় বর্ষ", en: "HSC 2nd year" },
];

export const profilePage = {
  sample: { bn: "নমুনা প্রোফাইল", en: "Sample profile" },
  signInTitle: { bn: "তোমার প্রোফাইল দেখতে লগ ইন করো", en: "Log in to see your profile" },
  signInBody: { bn: "সার্টিফিকেট, স্কোরকার্ড আর অ্যাকাউন্টের সব তথ্য এক জায়গায়।", en: "Your certificates, scorecards and account, all in one place." },
  tabs: {
    overview: { bn: "সারসংক্ষেপ", en: "Overview" },
    certificates: { bn: "সার্টিফিকেট", en: "Certificates" },
    personal: { bn: "ব্যক্তিগত তথ্য", en: "Personal info" },
    academic: { bn: "শিক্ষা", en: "Academic" },
    account: { bn: "অ্যাকাউন্ট ও নিরাপত্তা", en: "Account & security" },
  } as Record<ProfileTab, L>,
  hello: { bn: "হ্যালো,", en: "Hi," },
  memberSince: { bn: "সদস্য: জানুয়ারি ২০২৫ থেকে", en: "Member since January 2025" },
  completion: {
    title: { bn: "প্রোফাইল সম্পূর্ণ", en: "Profile complete" },
    done: { bn: "দারুণ! প্রোফাইল পুরোপুরি সম্পূর্ণ।", en: "Great! Your profile is complete." },
    why: { bn: "সম্পূর্ণ প্রোফাইলে সার্টিফিকেটে সঠিক নাম-স্কুল যায়, আর তোমার বয়সের কনটেস্টগুলো আগে দেখায়।", en: "A complete profile puts the right name and school on certificates and shows contests for your age first." },
    next: { bn: "বাকি আছে", en: "Still to add" },
  },
  missing: {
    photo: { bn: "প্রোফাইল ছবি যোগ করো", en: "Add a profile photo" },
    email: { bn: "ইমেইল যোগ করো", en: "Add your email" },
    dob: { bn: "জন্মতারিখ দাও", en: "Add your date of birth" },
    district: { bn: "জেলা বেছে নাও", en: "Choose your district" },
    school: { bn: "স্কুলের নাম দাও", en: "Add your school" },
    interests: { bn: "পছন্দের বিষয় বেছে নাও", en: "Pick your favourite subjects" },
    guardian: { bn: "অভিভাবকের ফোন নম্বর দাও", en: "Add a guardian's phone" },
    password: { bn: "পাসওয়ার্ড সেট করো", en: "Set a password" },
  } as Record<string, L>,
  stats: {
    contests: { bn: "কনটেস্টে অংশ", en: "Contests finished" },
    certificates: { bn: "সার্টিফিকেট", en: "Certificates" },
    awards: { bn: "পুরস্কার", en: "Awards" },
    best: { bn: "সেরা নম্বর", en: "Best score" },
  },
  recent: { bn: "সাম্প্রতিক সার্টিফিকেট", en: "Recent certificates" },
  seeAll: { bn: "সব সার্টিফিকেট দেখো", en: "See all certificates" },
  quick: { bn: "দ্রুত কাজ", en: "Quick actions" },
  findContest: { bn: "নতুন কনটেস্ট খোঁজো", en: "Find a new contest" },
  certs: {
    sub: { bn: "যে কনটেস্ট শেষ করেছ, প্রতিটির জন্য একটা সার্টিফিকেট আর স্কিল স্কোরকার্ড।", en: "One certificate and Skill Scorecard for every contest you finished." },
    all: { bn: "সব", en: "All" },
    results: {
      winner: { bn: "বিজয়ী", en: "Winner" },
      finalist: { bn: "ফাইনালিস্ট", en: "Finalist" },
      participant: { bn: "অংশগ্রহণ", en: "Participation" },
    } as Record<Result, L>,
    of: { bn: "সার্টিফিকেট:", en: "Certificate of" },
    score: { bn: "নম্বর", en: "Score" },
    code: { bn: "যাচাই কোড", en: "Verify code" },
    download: { bn: "ডাউনলোড (PDF)", en: "Download (PDF)" },
    downloaded: { bn: "ডাউনলোড শুরু হয়েছে (নমুনা)", en: "Download started (sample)" },
    share: { bn: "লিংক কপি", en: "Copy link" },
    copied: { bn: "কপি হয়েছে", en: "Copied" },
    scorecard: { bn: "স্কোরকার্ড দেখো", en: "View scorecard" },
    close: { bn: "বন্ধ করো", en: "Close" },
    empty: { bn: "এখনো কোনো সার্টিফিকেট নেই", en: "No certificates yet" },
    emptyBody: { bn: "প্রথম কনটেস্টটা শেষ করলেই এখানে সার্টিফিকেট আসবে।", en: "Finish your first contest and your certificate will appear here." },
  },
  edit: { bn: "সম্পাদনা", en: "Edit" },
  save: { bn: "সংরক্ষণ করো", en: "Save" },
  cancel: { bn: "বাতিল", en: "Cancel" },
  saved: { bn: "সংরক্ষিত হয়েছে", en: "Saved" },
  notSet: { bn: "দেওয়া হয়নি", en: "Not added" },
  optional: { bn: "(ঐচ্ছিক)", en: "(optional)" },
  personal: {
    sub: { bn: "সার্টিফিকেটে এই নামই ছাপা হবে।", en: "This is the name printed on your certificates." },
    photo: { bn: "প্রোফাইল ছবি", en: "Profile photo" },
    upload: { bn: "ছবি বদলাও", en: "Change photo" },
    remove: { bn: "সরাও", en: "Remove" },
    photoHint: { bn: "JPG বা PNG, ৫ MB পর্যন্ত", en: "JPG or PNG, up to 5 MB" },
    name: { bn: "পুরো নাম", en: "Full name" },
    dob: { bn: "জন্মতারিখ", en: "Date of birth" },
    gender: { bn: "লিঙ্গ", en: "Gender" },
    genders: { girl: { bn: "মেয়ে", en: "Girl" }, boy: { bn: "ছেলে", en: "Boy" }, other: { bn: "বলতে চাই না", en: "Prefer not to say" } } as Record<string, L>,
    district: { bn: "জেলা", en: "District" },
    email: { bn: "ইমেইল", en: "Email" },
    guardian: { bn: "অভিভাবকের ফোন", en: "Guardian's phone" },
    guardianHint: { bn: "ফলাফল আর জরুরি খবর অভিভাবককেও জানানো হবে।", en: "Results and important news also go to your guardian." },
    errName: { bn: "নামটা লেখো।", en: "Please enter your name." },
    errEmail: { bn: "সঠিক ইমেইল দাও, যেমন name@email.com", en: "Enter a valid email, like name@email.com" },
    errPhone: { bn: "১১ সংখ্যার মোবাইল নম্বর দাও।", en: "Enter an 11-digit mobile number." },
  },
  academic: {
    sub: { bn: "এ তথ্য দিয়ে তোমার শ্রেণির কনটেস্টগুলো আগে দেখাই।", en: "We use this to show contests for your class first." },
    school: { bn: "স্কুল / কলেজ", en: "School / college" },
    cls: { bn: "শ্রেণি", en: "Class" },
    group: { bn: "বিভাগ", en: "Group" },
    groups: { science: { bn: "বিজ্ঞান", en: "Science" }, humanities: { bn: "মানবিক", en: "Humanities" }, business: { bn: "ব্যবসায় শিক্ষা", en: "Business studies" } } as Record<string, L>,
    groupHint: { bn: "৯ম শ্রেণি থেকে", en: "From Class 9" },
    roll: { bn: "রোল নম্বর", en: "Roll number" },
    interests: { bn: "পছন্দের বিষয়", en: "Favourite subjects" },
    interestsHint: { bn: "একাধিক বেছে নিতে পারো।", en: "Pick as many as you like." },
    errSchool: { bn: "স্কুল বা কলেজের নাম লেখো।", en: "Please enter your school or college." },
  },
  account: {
    phone: { bn: "লগ ইনের ফোন নম্বর", en: "Login phone number" },
    changePhone: { bn: "নম্বর বদলাও", en: "Change number" },
    newPhone: { bn: "নতুন ফোন নম্বর", en: "New phone number" },
    phoneChanged: { bn: "ফোন নম্বর বদলানো হয়েছে", en: "Phone number changed" },
    password: { bn: "পাসওয়ার্ড", en: "Password" },
    passwordNone: { bn: "এখনো পাসওয়ার্ড নেই; তুমি ফোনের কোড দিয়ে লগ ইন করো।", en: "No password yet; you log in with a code sent to your phone." },
    passwordSet: { bn: "পাসওয়ার্ড সেট করা আছে। শেষ বদলানো: আজ", en: "Password is set. Last changed: today" },
    setPassword: { bn: "পাসওয়ার্ড সেট করো", en: "Set a password" },
    changePassword: { bn: "পাসওয়ার্ড বদলাও", en: "Change password" },
    current: { bn: "বর্তমান পাসওয়ার্ড", en: "Current password" },
    next: { bn: "নতুন পাসওয়ার্ড", en: "New password" },
    confirm: { bn: "নতুন পাসওয়ার্ড আবার লেখো", en: "Confirm new password" },
    show: { bn: "দেখাও", en: "Show" },
    hide: { bn: "লুকাও", en: "Hide" },
    rules: [
      { bn: "কমপক্ষে ৮ অক্ষর", en: "At least 8 characters" },
      { bn: "অন্তত একটা সংখ্যা", en: "At least one number" },
      { bn: "অন্তত একটা বড় হাতের অক্ষর", en: "At least one capital letter" },
    ],
    errCurrent: { bn: "বর্তমান পাসওয়ার্ডটা লেখো।", en: "Enter your current password." },
    errRules: { bn: "নতুন পাসওয়ার্ড উপরের সব শর্ত মানছে না।", en: "The new password doesn't meet all the rules above." },
    errMatch: { bn: "দুটো পাসওয়ার্ড মেলেনি।", en: "The two passwords don't match." },
    passwordSaved: { bn: "পাসওয়ার্ড সংরক্ষিত হয়েছে", en: "Password saved" },
    notify: { bn: "নোটিফিকেশন", en: "Notifications" },
    notifyItems: {
      deadline: { bn: "জমার শেষ সময়ের আগে মনে করিয়ে দাও", en: "Remind me before submission deadlines" },
      results: { bn: "ফলাফল প্রকাশ হলে জানাও", en: "Tell me when results are out" },
      newContests: { bn: "আমার শ্রেণির নতুন কনটেস্ট", en: "New contests for my class" },
    } as Record<string, L>,
    via: { bn: "এসএমএস আর ইমেইলে", en: "By SMS and email" },
    language: { bn: "ভাষা", en: "Language" },
    logout: { bn: "লগ আউট", en: "Log out" },
    danger: { bn: "অ্যাকাউন্ট মুছে ফেলা", en: "Delete account" },
    dangerBody: { bn: "সব সার্টিফিকেট আর স্কোরকার্ড স্থায়ীভাবে মুছে যাবে। এটা আর ফেরানো যাবে না।", en: "All certificates and scorecards will be permanently deleted. This can't be undone." },
    deleteBtn: { bn: "অ্যাকাউন্ট মুছে ফেলো", en: "Delete my account" },
    deleteConfirm: { bn: "নিশ্চিত করতে নিচে লেখো: মুছে ফেলো", en: "To confirm, type: DELETE" },
    deleteWord: { bn: "মুছে ফেলো", en: "DELETE" },
    deleteFinal: { bn: "স্থায়ীভাবে মুছে ফেলো", en: "Delete permanently" },
    deleteNote: { bn: "প্রোটোটাইপ: আসলে কিছু মোছা হবে না, শুধু লগ আউট হবে।", en: "Prototype: nothing is actually deleted; you'll just be logged out." },
  },
} as const;

/* ======================================================================
 * Signed-in area: avatar menu, My Activities, My Submissions,
 * Invitations and Beejoyi Studio (sample data)
 * ==================================================================== */

export const accountMenu = {
  open: { bn: "অ্যাকাউন্ট মেনু", en: "Account menu" },
  studio: { bn: "বিজয়ী স্টুডিও", en: "Beejoyi Studio" },
  studioSub: { bn: "তোমার আয়োজন সামলাও", en: "Manage your activities" },
  activities: { bn: "আমার অ্যাক্টিভিটি", en: "My Activities" },
  submissions: { bn: "আমার জমা", en: "My Submissions" },
  invitations: { bn: "আমন্ত্রণ", en: "Invitations" },
  profile: { bn: "প্রোফাইল", en: "Profile" },
  signOut: { bn: "সাইন আউট", en: "Sign out" },
  guest: { bn: "বিজয়ী সদস্য", en: "Beejoyi member" },
} as const;

/* ---------- My Activities ---------- */
export type ActivityStatus = "payment" | "submit" | "submitted" | "quiz" | "upcoming" | "completed";
export const myActivities: { contest: string; status: ActivityStatus; result?: Result; place?: Place; trx?: string }[] = [
  { contest: "c4", status: "submit" },
  { contest: "c5", status: "payment", trx: "9C7A1B2D3E" },
  { contest: "c3", status: "quiz" },
  { contest: "c2", status: "submitted" },
  { contest: "c13", status: "upcoming" },
  { contest: "c18", status: "completed", result: "winner", place: "1st" },
  { contest: "c16", status: "completed", result: "finalist" },
  { contest: "c14", status: "completed", result: "winner", place: "3rd" },
  { contest: "c17", status: "completed", result: "participant" },
  { contest: "c15", status: "completed", result: "participant" },
];

export const activitiesPage = {
  title: { bn: "আমার অ্যাক্টিভিটি", en: "My Activities" },
  sub: { bn: "যে কনটেস্টে যোগ দিয়েছ, প্রতিটির পরের কাজটা এখানে।", en: "Every contest you've joined, with what to do next." },
  needs: { bn: "তোমার কাজ বাকি", en: "Needs you" },
  tabs: {
    ongoing: { bn: "চলছে", en: "Ongoing" },
    upcoming: { bn: "শীঘ্রই", en: "Upcoming" },
    completed: { bn: "শেষ", en: "Completed" },
  },
  status: {
    payment: { bn: "পেমেন্ট যাচাই চলছে", en: "Payment being verified" },
    submit: { bn: "জমা দেওয়া বাকি", en: "Submission due" },
    submitted: { bn: "জমা হয়েছে", en: "Submitted" },
    quiz: { bn: "কুইজের অপেক্ষা", en: "Quiz scheduled" },
    upcoming: { bn: "শুরু হয়নি", en: "Not started" },
    completed: { bn: "শেষ", en: "Finished" },
  } as Record<ActivityStatus, L>,
  next: {
    payment: { bn: "TrxID {trx} যাচাই হচ্ছে। নিশ্চিত হলে এসএমএস পাবে, সাধারণত ২–৬ ঘণ্টায়।", en: "TrxID {trx} is being checked. You'll get an SMS once confirmed, usually in 2–6 hours." },
    submit: { bn: "শেষ সময়ের আগে এই রাউন্ডের কাজ জমা দাও।", en: "Submit this round's work before the deadline." },
    submitted: { bn: "বিচার চলছে। শেষ সময়ের আগে চাইলে জমা বদলাতে পারো।", en: "Judging is under way. You can still replace your entry before the deadline." },
    quiz: { bn: "কুইজ শুরু:", en: "Quiz starts:" },
    upcoming: { bn: "দিন পরে শুরু। শুরু হলে মনে করিয়ে দেব।", en: "days until it opens. We'll remind you." },
    completed: { bn: "সার্টিফিকেট আর স্কোরকার্ড তৈরি।", en: "Your certificate and scorecard are ready." },
  } as Record<ActivityStatus, L>,
  action: {
    payment: { bn: "পেমেন্টের বিবরণ", en: "Payment details" },
    submit: { bn: "জমা দাও", en: "Submit entry" },
    submitted: { bn: "আমার জমা দেখো", en: "View my entry" },
    quiz: { bn: "কুইজের নিয়ম দেখো", en: "Quiz rules" },
    upcoming: { bn: "বিস্তারিত", en: "Details" },
    completed: { bn: "সার্টিফিকেট দেখো", en: "View certificate" },
  } as Record<ActivityStatus, L>,
  left: { bn: "দিন বাকি", en: "days left" },
  lastDay: { bn: "আজই শেষ দিন", en: "Last day" },
  empty: {
    ongoing: { bn: "এখন কোনো কনটেস্ট চলছে না", en: "Nothing in progress right now" },
    upcoming: { bn: "সামনে কোনো কনটেস্ট নেই", en: "No upcoming contests" },
    completed: { bn: "এখনো কোনো কনটেস্ট শেষ করোনি", en: "You haven't finished a contest yet" },
  },
  emptyBtn: { bn: "কনটেস্ট খোঁজো", en: "Find a contest" },
} as const;

/* ---------- My Submissions ---------- */
export type SubStatus = "review" | "feedback" | "scored";
export const mySubmissions: {
  id: string;
  contest: string;
  round?: number;
  title: L;
  date: L;
  status: SubStatus;
  scores?: number[];
  total?: number;
  comment?: L;
  file: L;
}[] = [
  {
    id: "sub1",
    contest: "c4",
    round: 1,
    title: { bn: "বৃষ্টির দিনের গল্প (প্রথম খসড়া)", en: "A rainy-day story (first draft)" },
    date: { bn: "২৪ নভেম্বর ২০২৬", en: "24 Nov 2026" },
    status: "feedback",
    scores: [5, 6, 4, 6],
    comment: { bn: "শুরুটা দারুণ, শ্রোতা সাথে সাথে গল্পে ঢুকে যায়। শেষটা একটু তাড়াহুড়ো লাগে; রাউন্ড ২-এ শেষের দৃশ্যটা আরেকটু সময় নিয়ে বলো।", en: "A great opening that pulls the listener in. The ending feels rushed; in round 2, give the last scene more time." },
    file: { bn: "অডিও · ৩ মিনিট ১২ সেকেন্ড", en: "Audio · 3 min 12 s" },
  },
  {
    id: "sub2",
    contest: "c2",
    title: { bn: "বিজয়ের কবিতা", en: "A poem for Victory Day" },
    date: { bn: "২৬ নভেম্বর ২০২৬", en: "26 Nov 2026" },
    status: "review",
    file: { bn: "ভিডিও · ২ মিনিট ৪০ সেকেন্ড", en: "Video · 2 min 40 s" },
  },
  {
    id: "sub3",
    contest: "c18",
    title: { bn: "চূড়ান্ত পর্ব: প্রযুক্তি কি শিশুদের একা করে দিচ্ছে?", en: "Final: Is technology making children lonely?" },
    date: { bn: "১৮ নভেম্বর ২০২৬", en: "18 Nov 2026" },
    status: "scored",
    total: 92,
    scores: [7, 6, 7, 6],
    comment: { bn: "যুক্তি আর প্রমাণ দুটোই শক্ত, আর প্রতিপক্ষের প্রশ্নের উত্তর ছিল শান্ত ও স্পষ্ট।", en: "Strong reasoning and evidence, and calm, clear answers to the other side." },
    file: { bn: "লাইভ বিতর্ক · ভিডিও কল", en: "Live debate · video call" },
  },
  {
    id: "sub4",
    contest: "c16",
    title: { bn: "আবৃত্তি: আমার পরিচয়", en: "Recitation: Who I am" },
    date: { bn: "২৮ অক্টোবর ২০২৬", en: "28 Oct 2026" },
    status: "scored",
    total: 84,
    scores: [6, 6, 5, 6],
    comment: { bn: "উচ্চারণ পরিষ্কার, আবেগ ঠিক জায়গায়। মাঝের অংশে গতি আরেকটু কমালে আরও ভালো হতো।", en: "Clear pronunciation and feeling in the right places. Slowing the middle part would have helped." },
    file: { bn: "ভিডিও · ৩ মিনিট", en: "Video · 3 min" },
  },
  {
    id: "sub5",
    contest: "c17",
    title: { bn: "আমার এলাকার গল্প: পুরোনো বাজার", en: "My area's story: The old market" },
    date: { bn: "১০ জানুয়ারি ২০২৬", en: "10 Jan 2026" },
    status: "scored",
    total: 71,
    scores: [5, 4, 5, 5],
    comment: { bn: "বিষয় বাছাই চমৎকার। সাক্ষাৎকারের অংশগুলো আরেকটু ছোট করলে গল্পটা আরও টানটান হতো।", en: "A great choice of topic. Shorter interview clips would make the story tighter." },
    file: { bn: "অডিও · ৬ মিনিট", en: "Audio · 6 min" },
  },
];

export const submissionsPage = {
  title: { bn: "আমার জমা", en: "My Submissions" },
  sub: { bn: "যা জমা দিয়েছ, তার অবস্থা, নম্বর আর বিচারকের মন্তব্য।", en: "Everything you've submitted, with its status, scores and judges' comments." },
  all: { bn: "সব", en: "All" },
  status: {
    review: { bn: "বিচার চলছে", en: "Being judged" },
    feedback: { bn: "ফিডব্যাক এসেছে", en: "Feedback ready" },
    scored: { bn: "নম্বর এসেছে", en: "Scored" },
  } as Record<SubStatus, L>,
  round: { bn: "রাউন্ড", en: "Round" },
  submittedOn: { bn: "জমা:", en: "Submitted" },
  viewFeedback: { bn: "ফিডব্যাক দেখো", en: "View feedback" },
  replace: { bn: "জমা বদলাও", en: "Replace entry" },
  nextRound: { bn: "পরের রাউন্ডে জমা দাও", en: "Submit next round" },
  reviewNote: { bn: "শেষ সময়ের আগে পর্যন্ত বদলানো যাবে।", en: "You can replace it until the deadline." },
  judge: { bn: "বিচারকের মন্তব্য", en: "Judge's comment" },
  total: { bn: "মোট", en: "Total" },
  close: { bn: "বন্ধ করো", en: "Close" },
  empty: { bn: "এই অবস্থায় কোনো জমা নেই", en: "No submissions with this status" },
} as const;

/* ---------- Invitations ---------- */
export type InviteKind = "team" | "school" | "private";
export type InviteState = "pending" | "accepted" | "declined";
export const myInvitations: { id: string; kind: InviteKind; from: L; role: L; what: L; contest?: string; when: L; expires?: L; state: InviteState }[] = [
  {
    id: "i1",
    kind: "team",
    from: { bn: "তানিয়া ইসলাম", en: "Tania Islam" },
    role: { bn: "দলনেতা, যুক্তি বিতর্ক ক্লাব (নমুনা)", en: "Team captain, Jukti Debate Club (sample)" },
    what: { bn: "তোমাকে দলের দ্বিতীয় বক্তা হিসেবে ডেকেছে", en: "invited you as the team's second speaker" },
    contest: "c11",
    when: { bn: "আজ সকালে", en: "This morning" },
    expires: { bn: "২ দিনের মধ্যে উত্তর দাও", en: "Reply within 2 days" },
    state: "pending",
  },
  {
    id: "i2",
    kind: "school",
    from: { bn: "সবুজপাতা স্কুল (নমুনা)", en: "Sabujpata School (sample)" },
    role: { bn: "বিজ্ঞান ক্লাব", en: "Science club" },
    what: { bn: "স্কুলের দলে যোগ দিতে বলেছে", en: "asked you to join the school team" },
    contest: "c5",
    when: { bn: "গতকাল", en: "Yesterday" },
    expires: { bn: "৫ দিনের মধ্যে উত্তর দাও", en: "Reply within 5 days" },
    state: "pending",
  },
  {
    id: "i3",
    kind: "private",
    from: { bn: "কিশোর কলম (নমুনা)", en: "Kishor Kolom (sample)" },
    role: { bn: "আয়োজক", en: "Organiser" },
    what: { bn: "শুধু আমন্ত্রিতদের গল্প উৎসবে ডেকেছে", en: "invited you to an invite-only story festival" },
    when: { bn: "৩ দিন আগে", en: "3 days ago" },
    expires: { bn: "১ সপ্তাহের মধ্যে উত্তর দাও", en: "Reply within a week" },
    state: "pending",
  },
  {
    id: "i4",
    kind: "team",
    from: { bn: "রাফিদ হাসান", en: "Rafid Hasan" },
    role: { bn: "দলনেতা, আলোর পথ বিতর্ক দল (নমুনা)", en: "Captain, Alor Poth Debate Team (sample)" },
    what: { bn: "তোমাকে চূড়ান্ত পর্বের দলে ডেকেছিল", en: "invited you to the final round team" },
    contest: "c18",
    when: { bn: "১ নভেম্বর", en: "1 Nov" },
    state: "accepted",
  },
];

export const invitationsPage = {
  title: { bn: "আমন্ত্রণ", en: "Invitations" },
  sub: { bn: "দল, স্কুল আর আয়োজকদের আমন্ত্রণ। গ্রহণ না করা পর্যন্ত কিছুই বদলায় না।", en: "Invites from teams, schools and organisers. Nothing changes until you accept." },
  pending: { bn: "উত্তর দেওয়া বাকি", en: "Waiting for your reply" },
  past: { bn: "আগের আমন্ত্রণ", en: "Earlier invitations" },
  kind: {
    team: { bn: "দলের আমন্ত্রণ", en: "Team invite" },
    school: { bn: "স্কুলের আমন্ত্রণ", en: "School invite" },
    private: { bn: "বিশেষ কনটেস্ট", en: "Invite-only contest" },
  } as Record<InviteKind, L>,
  accept: { bn: "গ্রহণ করো", en: "Accept" },
  decline: { bn: "না বলো", en: "Decline" },
  accepted: { bn: "গ্রহণ করেছ", en: "Accepted" },
  declined: { bn: "না বলেছ", en: "Declined" },
  acceptedToast: { bn: "আমন্ত্রণ গ্রহণ করা হয়েছে", en: "Invitation accepted" },
  declinedToast: { bn: "আমন্ত্রণে না বলা হয়েছে", en: "Invitation declined" },
  undo: { bn: "ফিরিয়ে আনো", en: "Undo" },
  viewContest: { bn: "কনটেস্ট দেখো", en: "View contest" },
  none: { bn: "নতুন কোনো আমন্ত্রণ নেই", en: "No new invitations" },
  noneBody: { bn: "কেউ দলে বা কনটেস্টে ডাকলে এখানে দেখাবে, সাথে এসএমএসও যাবে।", en: "When someone invites you to a team or contest it shows here, and you'll get an SMS." },
  safety: { bn: "অচেনা কারো আমন্ত্রণ পেলে গ্রহণের আগে অভিভাবক বা শিক্ষককে জানাও।", en: "If an invite comes from someone you don't know, tell a parent or teacher before accepting." },
} as const;

/* ---------- Beejoyi Studio (organiser workspace) ---------- */
export type StudioStatus = "draft" | "live" | "judging" | "ended";
export const studioContests: { id: string; title: L; format: Format; status: StudioStatus; entries: number; deadline: L; judged: number }[] = [
  { id: "st1", title: { bn: "বিজ্ঞান ক্লাব কুইজ: আলো ও শব্দ", en: "Science club quiz: Light and sound" }, format: "quiz", status: "live", entries: 412, deadline: { bn: "৫ দিন বাকি", en: "5 days left" }, judged: 0 },
  { id: "st2", title: { bn: "স্কুলের বিজ্ঞান মেলা ২০২৬", en: "School science fair 2026" }, format: "video", status: "judging", entries: 186, deadline: { bn: "বিচার শেষ: ৮ ডিসেম্বর", en: "Judging ends 8 Dec" }, judged: 140 },
  { id: "st3", title: { bn: "শীতের ছবি আঁকো", en: "Draw winter" }, format: "photo", status: "draft", entries: 0, deadline: { bn: "এখনো প্রকাশ হয়নি", en: "Not published yet" }, judged: 0 },
  { id: "st4", title: { bn: "বর্ষার কবিতা আবৃত্তি", en: "Monsoon poetry recitation" }, format: "audio", status: "ended", entries: 686, deadline: { bn: "শেষ: ২০ সেপ্টেম্বর", en: "Ended 20 Sep" }, judged: 686 },
];
export const studioPayments: { name: L; contest: L; amount: number; method: "bkash" | "nagad"; trx: string; sender: string }[] = [
  { name: { bn: "আরিয়ান রহমান", en: "Ariyan Rahman" }, contest: { bn: "বিজ্ঞান ক্লাব কুইজ", en: "Science club quiz" }, amount: 50, method: "bkash", trx: "9C7A1B2D3E", sender: "01811223344" },
  { name: { bn: "নুসরাত জাহান", en: "Nusrat Jahan" }, contest: { bn: "বিজ্ঞান ক্লাব কুইজ", en: "Science club quiz" }, amount: 50, method: "nagad", trx: "7H2K9M4P1Q", sender: "01912345678" },
  { name: { bn: "সাকিব আল মামুন", en: "Sakib Al Mamun" }, contest: { bn: "বিজ্ঞান ক্লাব কুইজ", en: "Science club quiz" }, amount: 50, method: "bkash", trx: "BX41K8Z0", sender: "01711000222" },
];
export const studioJudges: { name: L; done: number; of: number }[] = [
  { name: { bn: "নাসরিন আক্তার", en: "Nasrin Akter" }, done: 62, of: 62 },
  { name: { bn: "তারেক হাসান", en: "Tareq Hasan" }, done: 48, of: 62 },
  { name: { bn: "ফারহানা ইসলাম", en: "Farhana Islam" }, done: 30, of: 62 },
];

export const studioPage = {
  title: { bn: "বিজয়ী স্টুডিও", en: "Beejoyi Studio" },
  org: { bn: "সবুজপাতা স্কুল বিজ্ঞান ক্লাব (নমুনা)", en: "Sabujpata School Science Club (sample)" },
  sub: { bn: "তোমার আয়োজন করা কনটেস্ট, জমা, বিচার আর পেমেন্ট এক জায়গায়।", en: "The contests you run, with entries, judging and payments in one place." },
  create: { bn: "নতুন কনটেস্ট", en: "New contest" },
  stats: {
    live: { bn: "চলমান কনটেস্ট", en: "Live contests" },
    entries: { bn: "মোট এন্ট্রি", en: "Total entries" },
    toJudge: { bn: "বিচারের বাকি", en: "Still to judge" },
    fees: { bn: "এন্ট্রি ফি সংগ্রহ", en: "Entry fees collected" },
  },
  todo: { bn: "আজকের কাজ", en: "To do today" },
  verifyTitle: { bn: "পেমেন্ট যাচাই", en: "Verify payments" },
  verifySub: { bn: "অ্যাপের স্টেটমেন্টের সাথে TrxID মিলিয়ে অনুমোদন দাও। অনুমোদনের পর শিক্ষার্থী এসএমএস পাবে।", en: "Match each TrxID with your app statement, then approve. The student gets an SMS once approved." },
  approve: { bn: "অনুমোদন", en: "Approve" },
  reject: { bn: "বাতিল", en: "Reject" },
  approved: { bn: "অনুমোদিত", en: "Approved" },
  rejected: { bn: "বাতিল করা হয়েছে", en: "Rejected" },
  allClear: { bn: "সব পেমেন্ট যাচাই হয়ে গেছে", en: "All payments verified" },
  from: { bn: "পাঠানো হয়েছে", en: "Sent from" },
  contestsTitle: { bn: "তোমার কনটেস্ট", en: "Your contests" },
  status: {
    draft: { bn: "খসড়া", en: "Draft" },
    live: { bn: "চলছে", en: "Live" },
    judging: { bn: "বিচার চলছে", en: "Judging" },
    ended: { bn: "শেষ", en: "Ended" },
  } as Record<StudioStatus, L>,
  entries: { bn: "এন্ট্রি", en: "entries" },
  judgedOf: { bn: "বিচার হয়েছে", en: "judged" },
  actions: {
    draft: { bn: "সম্পাদনা চালিয়ে যাও", en: "Continue editing" },
    live: { bn: "এন্ট্রি দেখো", en: "View entries" },
    judging: { bn: "বিচার দেখো", en: "Judging progress" },
    ended: { bn: "ফলাফল ও সার্টিফিকেট", en: "Results & certificates" },
  } as Record<StudioStatus, L>,
  judgesTitle: { bn: "বিচারকদের অগ্রগতি", en: "Judges' progress" },
  judgesOf: { bn: "স্কুলের বিজ্ঞান মেলা ২০২৬", en: "School science fair 2026" },
  newTitle: { bn: "নতুন কনটেস্ট তৈরি করো", en: "Create a new contest" },
  newName: { bn: "কনটেস্টের নাম", en: "Contest name" },
  newFormat: { bn: "কীভাবে অংশ নেবে?", en: "How will students take part?" },
  newHint: { bn: "পরের ধাপে বয়স, রাউন্ড, রুব্রিক আর ফি ঠিক করবে।", en: "Next you'll set ages, rounds, the rubric and fees." },
  newCreate: { bn: "খসড়া তৈরি করো", en: "Create draft" },
  newErr: { bn: "কনটেস্টের একটা নাম দাও।", en: "Please name the contest." },
  newDone: { bn: "খসড়া তৈরি হয়েছে", en: "Draft created" },
  cancel: { bn: "বাতিল", en: "Cancel" },
  soon: { bn: "এই অংশটা পরের ধাপে তৈরি হবে (প্রোটোটাইপ)।", en: "This part comes in the next build (prototype)." },
} as const;

/* ======================================================================
 * Judges & mentors, and parents' testimonials (samples)
 * ==================================================================== */

export type Portrait = { skin: string; hair: "long" | "short" | "hijab" | "bun"; top: string; glasses?: boolean };

export const mentors: {
  id: string;
  name: L;
  field: L;
  edu: L;
  roles: L;
  judged: number;
  years: number;
  bio: L;
  topics: L[];
  look: Portrait;
}[] = [
  {
    id: "m1",
    name: { bn: "নাসরিন আক্তার", en: "Nasrin Akter" },
    field: { bn: "চিত্রকলা", en: "Fine art" },
    edu: { bn: "চারুকলা অনুষদ, ঢাকা বিশ্ববিদ্যালয়", en: "Faculty of Fine Arts, University of Dhaka" },
    roles: { bn: "শিল্পী · শিশুদের আঁকার শিক্ষক · প্রধান বিচারক", en: "Artist · Children's art teacher · Head judge" },
    judged: 24,
    years: 12,
    bio: { bn: "বারো বছর ধরে শিশুদের আঁকা শেখান। বিশ্বাস করেন, প্রতিটি ছবির পেছনে একটা গল্প থাকে, আর নম্বরের চেয়ে মন্তব্য বেশি শেখায়।", en: "Has taught children to draw for twelve years. Believes every picture has a story, and that comments teach more than scores." },
    topics: [{ bn: "আঁকা", en: "Drawing" }, { bn: "রঙ", en: "Colour" }, { bn: "কম্পোজিশন", en: "Composition" }],
    look: { skin: "#C68E62", hair: "long", top: "#1F5A3E" },
  },
  {
    id: "m2",
    name: { bn: "তারেক হাসান", en: "Tareq Hasan" },
    field: { bn: "ফটোগ্রাফি", en: "Photography" },
    edu: { bn: "ফটোগ্রাফিতে স্নাতক, পাঠশালা সাউথ এশিয়ান মিডিয়া ইনস্টিটিউট", en: "Photography graduate, Pathshala South Asian Media Institute" },
    roles: { bn: "আলোকচিত্রী · কিউরেটর · বিচারক", en: "Photographer · Curator · Judge" },
    judged: 18,
    years: 9,
    bio: { bn: "প্রকৃতি আর মানুষের ছবি তোলেন। শিক্ষার্থীদের শেখান কীভাবে ফোনের ক্যামেরাতেই আলো আর ফ্রেম দিয়ে গল্প বলা যায়।", en: "Photographs nature and people. Teaches students to tell stories with light and framing, even on a phone camera." },
    topics: [{ bn: "আলো", en: "Light" }, { bn: "ফ্রেম", en: "Framing" }, { bn: "ফোন ফটোগ্রাফি", en: "Phone photography" }],
    look: { skin: "#8D5B3C", hair: "short", top: "#24226E", glasses: true },
  },
  {
    id: "m3",
    name: { bn: "ফারহানা ইসলাম", en: "Farhana Islam" },
    field: { bn: "বিজ্ঞান ও আইসিটি", en: "Science & ICT" },
    edu: { bn: "কম্পিউটার বিজ্ঞানে স্নাতকোত্তর, বুয়েট", en: "MSc in Computer Science, BUET" },
    roles: { bn: "সফটওয়্যার প্রকৌশলী · রোবোটিক্স মেন্টর", en: "Software engineer · Robotics mentor" },
    judged: 15,
    years: 7,
    bio: { bn: "স্কুলের রোবোটিক্স ক্লাবগুলোর সাথে কাজ করেন। ভালোবাসেন সেই ভাবনাগুলো, যা ছোট খরচে বড় সমস্যার সমাধান করে।", en: "Works with school robotics clubs. Loves ideas that solve big problems on a small budget." },
    topics: [{ bn: "রোবোটিক্স", en: "Robotics" }, { bn: "কোডিং", en: "Coding" }, { bn: "বিজ্ঞান মেলা", en: "Science fairs" }],
    look: { skin: "#B9825A", hair: "hijab", top: "#6563F1", glasses: true },
  },
  {
    id: "m4",
    name: { bn: "রাশেদুল করিম", en: "Rashedul Karim" },
    field: { bn: "বিতর্ক ও বক্তৃতা", en: "Debate & speech" },
    edu: { bn: "ইংরেজি সাহিত্যে স্নাতক, রাজশাহী বিশ্ববিদ্যালয়", en: "BA in English Literature, University of Rajshahi" },
    roles: { bn: "জাতীয় বিতর্ক প্রশিক্ষক · বিচারক", en: "National debate coach · Judge" },
    judged: 31,
    years: 14,
    bio: { bn: "চৌদ্দ বছর ধরে বিতর্ক শেখাচ্ছেন। তাঁর মতে, ভালো বক্তা আগে ভালো শ্রোতা।", en: "Has coached debate for fourteen years. His rule: a good speaker is first a good listener." },
    topics: [{ bn: "বিতর্ক", en: "Debate" }, { bn: "যুক্তি", en: "Argument" }, { bn: "উপস্থাপনা", en: "Presentation" }],
    look: { skin: "#A06A45", hair: "short", top: "#99133A" },
  },
  {
    id: "m5",
    name: { bn: "সুমাইয়া রহমান", en: "Sumaiya Rahman" },
    field: { bn: "আবৃত্তি ও সংগীত", en: "Recitation & music" },
    edu: { bn: "সংগীতে স্নাতক, ছায়ানট", en: "Music graduate, Chhayanaut" },
    roles: { bn: "আবৃত্তিশিল্পী · কণ্ঠ প্রশিক্ষক", en: "Reciter · Voice coach" },
    judged: 20,
    years: 10,
    bio: { bn: "রেডিও আর মঞ্চে আবৃত্তি করেন। শিক্ষার্থীদের শেখান শ্বাস, বিরতি আর আবেগের ব্যবহার।", en: "Recites on radio and stage. Teaches breath, pauses and feeling." },
    topics: [{ bn: "আবৃত্তি", en: "Recitation" }, { bn: "কণ্ঠ", en: "Voice" }, { bn: "উচ্চারণ", en: "Pronunciation" }],
    look: { skin: "#D9A27A", hair: "bun", top: "#F28AA8" },
  },
  {
    id: "m6",
    name: { bn: "মাহমুদ হাসান", en: "Mahmud Hasan" },
    field: { bn: "গণিত ও কুইজ", en: "Maths & quiz" },
    edu: { bn: "গণিতে স্নাতকোত্তর, চট্টগ্রাম বিশ্ববিদ্যালয়", en: "MSc in Mathematics, University of Chittagong" },
    roles: { bn: "গণিত অলিম্পিয়াড প্রশিক্ষক · কুইজমাস্টার", en: "Maths olympiad coach · Quizmaster" },
    judged: 27,
    years: 11,
    bio: { bn: "কুইজের প্রশ্ন বানান যাতে মুখস্থ নয়, ভাবনা জেতে। গণিতকে খেলার মতো মজার করে তোলেন।", en: "Writes quiz questions that reward thinking, not memorising, and makes maths feel like a game." },
    topics: [{ bn: "গণিত", en: "Maths" }, { bn: "কুইজ", en: "Quiz" }, { bn: "যুক্তির ধাঁধা", en: "Logic puzzles" }],
    look: { skin: "#C68E62", hair: "short", top: "#1F8A5B", glasses: true },
  },
  {
    id: "m7",
    name: { bn: "তাহমিনা চৌধুরী", en: "Tahmina Chowdhury" },
    field: { bn: "সৃজনশীল লেখা", en: "Creative writing" },
    edu: { bn: "বাংলা সাহিত্যে স্নাতকোত্তর, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়", en: "MA in Bangla Literature, Jahangirnagar University" },
    roles: { bn: "শিশুসাহিত্যিক · সম্পাদক", en: "Children's author · Editor" },
    judged: 16,
    years: 13,
    bio: { bn: "শিশুদের জন্য সাতটি বই লিখেছেন। গল্পে খোঁজেন নিজের গলা, নিখুঁত বানান নয়।", en: "Has written seven books for children. Looks for a writer's own voice, not perfect spelling." },
    topics: [{ bn: "গল্প", en: "Stories" }, { bn: "কবিতা", en: "Poetry" }, { bn: "রচনা", en: "Essays" }],
    look: { skin: "#B9825A", hair: "long", top: "#0B4F5C" },
  },
  {
    id: "m8",
    name: { bn: "ইমরান হোসেন", en: "Imran Hossain" },
    field: { bn: "খেলাধুলা", en: "Sports" },
    edu: { bn: "শারীরিক শিক্ষায় স্নাতক, বিকেএসপি", en: "BPEd, BKSP" },
    roles: { bn: "জাতীয় পর্যায়ের কোচ · বিচারক", en: "National-level coach · Judge" },
    judged: 12,
    years: 8,
    bio: { bn: "বিকেএসপিতে প্রশিক্ষণ নিয়েছেন। স্কিল ভিডিওতে দেখেন কৌশল, পরিশ্রম আর খেলোয়াড়সুলভ আচরণ।", en: "Trained at BKSP. In skills videos he looks for technique, effort and sportsmanship." },
    topics: [{ bn: "ফুটবল", en: "Football" }, { bn: "ক্রিকেট", en: "Cricket" }, { bn: "ফিটনেস", en: "Fitness" }],
    look: { skin: "#8D5B3C", hair: "short", top: "#4846D2" },
  },
];

export const mentorsSection = {
  title: { bn: "আমাদের বিচারক ও মেন্টর", en: "Our judges and mentors" },
  sub: { bn: "অভিজ্ঞ শিল্পী, শিক্ষক আর বিশেষজ্ঞরা নাম না দেখে বিচার করেন, আর প্রতিটি কাজে মন্তব্য দেন। (নমুনা)", en: "Experienced artists, teachers and experts judge without seeing names, and comment on every entry. (Samples)" },
  view: { bn: "প্রোফাইল দেখো", en: "View profile" },
  all: { bn: "সব মেন্টর দেখো", en: "See all mentors" },
  judged: { bn: "কনটেস্টে বিচারক", en: "contests judged" },
  years: { bn: "বছরের অভিজ্ঞতা", en: "years' experience" },
  topics: { bn: "যে বিষয়ে বিচার করেন", en: "Judges in" },
  close: { bn: "বন্ধ করো", en: "Close" },
  pageTitle: { bn: "বিচারক ও মেন্টর", en: "Judges and mentors" },
  pageSub: { bn: "প্রতিটি কনটেস্টে অন্তত দুজন বিচারক থাকেন। তাঁরা ১–৭ রুব্রিকে নম্বর দেন, নাম আর স্কুল না দেখে। (নমুনা)", en: "Every contest has at least two judges. They score on the 1–7 rubric without seeing names or schools. (Samples)" },
  all_: { bn: "সব", en: "All" },
} as const;

export const testimonials: { quote: L; short: L; name: L; rel: L; child: L; tone: { bg: string; adult: string; kid: string } }[] = [
  {
    quote: {
      bn: "আমার মেয়ে আগে ছবি আঁকত শুধু খাতার পেছনে। বিজয়ীর কনটেস্টে প্রথমবার বিচারকের মন্তব্য পেয়ে এখন প্রতিদিন আঁকে, আর নিজেই বলে কোথায় আরও ভালো করতে হবে। সার্টিফিকেট পেয়ে ওর আত্মবিশ্বাস অনেক বেড়েছে।",
      en: "My daughter used to draw only at the back of her exercise books. After her first judge's comments on Beejoyi she draws every day, and tells me herself what to improve. The certificate gave her so much confidence.",
    },
    short: { bn: "বিচারকের মন্তব্য পেয়ে আমার মেয়ে এখন প্রতিদিন আঁকে, আর নিজেই বলে কোথায় আরও ভালো করতে হবে।", en: "After the judges' comments my daughter draws every day, and tells me herself what to improve." },
    name: { bn: "শাহানা পারভীন", en: "Shahana Parvin" },
    rel: { bn: "মা", en: "Mother" },
    child: { bn: "শিক্ষার্থী: আয়েশা, ২য় শ্রেণি", en: "Student: Ayesha, Class 2" },
    tone: { bg: "#FFE3A1", adult: "#F28AA8", kid: "#6563F1" },
  },
  {
    quote: {
      bn: "ছেলে বিতর্কে নাম লেখাবে, শুনে প্রথমে ভয় পেয়েছিলাম। দলের সাথে তিন রাউন্ড অনলাইনে লড়ে ও এখন ক্লাসে প্রশ্ন করতে আর ভয় পায় না। ফি দেওয়া থেকে ফলাফল, সব ফোনেই হয়েছে।",
      en: "I was nervous when my son signed up for debate. After three online rounds with his team he's no longer afraid to ask questions in class. From paying the fee to the results, everything happened on my phone.",
    },
    short: { bn: "তিন রাউন্ড বিতর্কের পর আমার ছেলে এখন ক্লাসে প্রশ্ন করতে আর ভয় পায় না।", en: "After three rounds of debate, my son is no longer afraid to ask questions in class." },
    name: { bn: "রেজাউল করিম", en: "Rezaul Karim" },
    rel: { bn: "বাবা", en: "Father" },
    child: { bn: "শিক্ষার্থী: আরিয়ান, ৮ম শ্রেণি", en: "Student: Ariyan, Class 8" },
    tone: { bg: "#CDEBDA", adult: "#24226E", kid: "#1F8A5B" },
  },
  {
    quote: {
      bn: "দুই সন্তানের প্রোফাইল এক অ্যাকাউন্টে, কার কোন কনটেস্টের শেষ সময় কবে, সব এক জায়গায় দেখি। সবচেয়ে ভালো লাগে স্কোরকার্ড: জিতুক বা না জিতুক, ওরা জানে পরের বার কী করতে হবে।",
      en: "Both my children's profiles are on one account, and I can see every deadline in one place. Best of all is the scorecard: win or not, they know what to do next time.",
    },
    short: { bn: "জিতুক বা না জিতুক, স্কোরকার্ড দেখে ওরা জানে পরের বার কী করতে হবে।", en: "Win or not, the scorecard shows them what to do next time." },
    name: { bn: "নাজমা বেগম", en: "Nazma Begum" },
    rel: { bn: "মা", en: "Mother" },
    child: { bn: "শিক্ষার্থী: রাফি ও তাসনিম", en: "Students: Rafi and Tasnim" },
    tone: { bg: "#DCDBFD", adult: "#1F5A3E", kid: "#F28AA8" },
  },
];

export const testimonialsSection = {
  title: { bn: "অভিভাবকেরা যা বলছেন", en: "What parents say" },
  whyTitle: { bn: "কেন বিজয়ী-তে আস্থা রাখবেন?", en: "Why parents trust Beejoyi" },
  whySub: {
    bn: "অভিজ্ঞ বিচারক, ন্যায্য নিয়ম আর অভিভাবকের নিয়ন্ত্রণ: প্রি-স্কুল থেকে এইচএসসি পর্যন্ত সারা দেশের শিক্ষার্থীদের নিরাপদ কনটেস্ট প্ল্যাটফর্ম।",
    en: "Experienced judges, fair rules and parents in control: a safe contest platform for students across Bangladesh, from preschool to HSC.",
  },
  why: [
    { key: "fair", t: { bn: "নাম না দেখে বিচার", en: "Names-hidden judging" } },
    { key: "cert", t: { bn: "সবার জন্য সার্টিফিকেট", en: "A certificate for everyone" } },
    { key: "safe", t: { bn: "অভিভাবকের নিয়ন্ত্রণে নিরাপদ", en: "Safe, with parents in control" } },
    { key: "free", t: { bn: "বেশিরভাগ কনটেস্ট ফ্রি", en: "Most contests are free" } },
  ],
  prev: { bn: "আগের মন্তব্য", en: "Previous quote" },
  next: { bn: "পরের মন্তব্য", en: "Next quote" },
  goTo: { bn: "মন্তব্য {n}", en: "Quote {n}" },
} as const;

/* ---------- For brands, for education, and the 404 page (4 Dec 2026) ---------- */
export const brandsPage = {
  title: { before: { bn: "সীমানা", en: "Connect" }, accent: { bn: "পেরিয়ে", en: "Beyond" }, after: { bn: "যুক্ত হোন", en: "Boundaries" } },
  sub: { bn: "কৃত্রিম হইচই বাদ দিন। বিজয়ী আপনাকে যুক্ত করে আসল মানুষ, আসল মুহূর্ত আর আসল অংশগ্রহণের সাথে।", en: "Cut through the artificial chaos. Beejoyi connects you with real people, real moments and real engagement." },
  explore: { bn: "কনটেস্ট দেখুন", en: "Explore activities" },
  launch: { bn: "কনটেস্ট চালু করুন", en: "Launch an activity" },
  artAlt: { bn: "একটা ব্র্যান্ডকে ঘিরে ছবি, ভিডিও, অডিও, কুইজ আর বিতর্কের অংশগ্রহণকারীরা", en: "Photo, video, audio, quiz and debate entrants gathered around one brand" },
  yourBrand: { bn: "আপনার ব্র্যান্ড", en: "Your brand" },
  now: { title: { bn: "আসল সুযোগ, এখনই", en: "Real opportunities, right now" }, sub: { bn: "প্রতিভা দেখানোর নতুন সুযোগগুলো দেখুন।", en: "Discover the latest opportunities to show your talent." }, all: { bn: "সব কনটেস্ট", en: "All contests" } },
  engine: {
    title: { bn: "বড় পরিসরের জন্য বানানো অংশগ্রহণের ইঞ্জিন", en: "An engagement engine built for scale" },
    body: { bn: "শুধু দেখে যাওয়া দর্শককে বানান সক্রিয় অংশগ্রহণকারী। বিজয়ী গোছানো কনটেস্ট আর প্রাণবন্ত কমিউনিটি একসাথে দেয়, যাতে ব্র্যান্ড সহজে খেলার ছলে সত্যিকারের সংযোগ গড়তে পারে।", en: "Turn passive reach into active participation. Beejoyi combines structured contests with a lively community, so brands can make engagement playful and build real connection." },
    from: { bn: "নিষ্ক্রিয় দর্শক", en: "Passive reach" },
    to: { bn: "সক্রিয় অংশগ্রহণ", en: "Active engagement" },
    stat: { bn: "হাজারো", en: "1,000s" },
    statLabel: { bn: "অংশগ্রহণকারীর বানানো কনটেন্ট (নমুনা)", en: "of user-made content (sample)" },
    points: [
      { t: { bn: "গোছানো পরিচালনা", en: "Structured governance" }, d: { bn: "শুধু আসল মানুষ। প্রতিটি কনটেস্ট যাচাই করা, যাতে প্রতিযোগীরা পায় ন্যায্য সুযোগ আর ব্র্যান্ড পায় খাঁটি তথ্য।", en: "Real people only. Every activity is vetted, for fair play for creators and honest data for brands." } },
      { t: { bn: "দ্রুত প্রসার", en: "Room to grow" }, d: { bn: "পাড়ার কমিউনিটি থেকে দেশজুড়ে, একই আয়োজন সহজে বড় করুন।", en: "Scale an activity smoothly from a local community to a global audience." } },
    ],
  },
  friction: {
    title: { bn: "প্রচলিত প্রচারে যেখানে আটকায়", en: "The friction in traditional engagement" },
    sub: { bn: "প্রচলিত প্ল্যাটফর্ম মানুষের চেয়ে অ্যালগরিদমকে আগে রাখে। ব্র্যান্ড পায় ফাঁপা সাড়া, আর প্রতিভার পরিশ্রম থাকে অদেখা।", en: "Traditional platforms put algorithms before people, leaving brands with hollow engagement and talent with unseen effort." },
    items: [
      { t: { bn: "ওপর-ওপর হিসাব", en: "Superficial metrics" }, d: { bn: "যে “ভিউ” কোনো সাড়া দেয় না, তার জন্যই টাকা দিচ্ছেন। বট আর ভুয়া লাইকের ভিড়ে আসল সংযোগ চাপা পড়ে।", en: "You pay for views that never talk back. In a sea of bots and fake likes, real connection gets buried." } },
      { t: { bn: "যাচাইয়ের ঝামেলা", en: "The vetting vacuum" }, d: { bn: "হাতে হাতে প্রতিভা খোঁজা দুঃস্বপ্ন। আসল মেধা উদ্‌যাপনের বদলে সময় যায় ভিড় ছাঁকতে।", en: "Finding talent by hand is a nightmare. You filter noise instead of celebrating brilliance." } },
      { t: { bn: "চোখে না পড়া", en: "The visibility gap" }, d: { bn: "ছড়ানো সোশ্যাল চ্যানেলে আয়োজন হারিয়ে যায়। নিজস্ব জায়গা না থাকলে ব্র্যান্ডের উদ্যোগ ফিডে তলিয়ে যায়।", en: "Scattered social channels bury your activity. Without a home for it, your initiative gets lost in the feed." } },
    ],
  },
  solution: {
    title: { bn: "প্রভাবের জন্য বানানো, চালানো সহজ", en: "Engineered for impact, managed with ease" },
    items: [
      { t: { bn: "সব এক জায়গায়", en: "One ecosystem" }, d: { bn: "আলাদা আলাদা ফিডের পেছনে ছুটতে হবে না। যোগদান থেকে চূড়ান্ত বাছাই, সব ধাপ চলে একটাই নিরাপদ জায়গা থেকে।", en: "Stop chasing engagement across separate feeds. Run every step, from entry to final selection, through one secure gateway." } },
      { t: { bn: "যাচাইয়ের তৈরি কাঠামো", en: "A vetting framework" }, d: { bn: "হাতের কাজের জট কাটান। জমা নেওয়ার নিয়ম এক রকম থাকে, যোগ্যতা যাচাই হয় নিজে থেকে, বিচার হয় দ্রুত।", en: "Remove manual bottlenecks. Submissions follow one standard and eligibility is checked automatically, so review is quick." } },
      { t: { bn: "খাঁটি বিশ্লেষণ", en: "Honest analytics" }, d: { bn: "ফাঁপা ক্লিক নয়, গভীর সংযোগ। যাচাই করা পারফরম্যান্স, অংশগ্রহণকারীদের বানানো কনটেন্ট আর কমিউনিটিতে প্রভাব দেখুন সরাসরি।", en: "Trade empty clicks for real connection. Follow audited performance, user-made content and community impact as it happens." } },
    ],
  },
  how: {
    title: { bn: "যেভাবে কাজ করে", en: "How it works" },
    sub: { bn: "সৃজনশীল মানুষ আর ব্র্যান্ড, দুই পক্ষের জন্যই সহজ পথ।", en: "A smooth journey for every creative person and brand." },
    sides: [
      {
        t: { bn: "অংশগ্রহণকারীদের জন্য", en: "For participants" },
        steps: [
          { t: { bn: "সুযোগ খুঁজুন", en: "Explore challenges" }, d: { bn: "নিজের দক্ষতার সাথে মেলে এমন যাচাই করা কনটেস্ট বেছে নিন, ছবি আঁকা থেকে নেতৃত্বের চ্যালেঞ্জ পর্যন্ত।", en: "Find vetted activities that fit your skills, from creative arts to leadership simulations." } },
          { t: { bn: "মঞ্চে আসুন", en: "Enter the spotlight" }, d: { bn: "গোছানো ও নিরাপদ পোর্টালে কাজ জমা দিন, যেখানে ব্র্যান্ড আর প্রতিষ্ঠান সরাসরি প্রতিভা দেখে।", en: "Upload your work through a secure portal built to show talent to brands and institutions." } },
          { t: { bn: "স্বীকৃতি অর্জন করুন", en: "Earn recognition" }, d: { bn: "পুরস্কার জিতুন, পরিচিতি পান আর গড়ে তুলুন যাচাই করা পোর্টফোলিও।", en: "Win prizes, get noticed and build a verified portfolio that stands out." } },
        ],
      },
      {
        t: { bn: "প্রতিষ্ঠানের জন্য", en: "For organisations" },
        steps: [
          { t: { bn: "নিজের কনটেস্ট সাজান", en: "Set up your activity" }, d: { bn: "লক্ষ্য, সময়সূচি আর নিয়ম সহজেই ঠিক করুন অ্যাক্টিভিটি বিল্ডারে।", en: "Set goals, timeline and rules easily with the activity builder." } },
          { t: { bn: "ছড়িয়ে দিন ও দেখাশোনা করুন", en: "Amplify and moderate" }, d: { bn: "অংশগ্রহণকারীদের কনটেন্ট বাড়ান, আর এক অ্যাডমিন পোর্টাল থেকে জমা বাছাই করুন।", en: "Drive user-made content and filter submissions in one admin portal." } },
          { t: { bn: "ফলাফল মাপুন", en: "Measure the return" }, d: { bn: "অংশগ্রহণের তথ্য সরাসরি দেখুন, দর্শক যাচাই করুন আর রিপোর্ট নামিয়ে নিন।", en: "Track engagement live, audit audience numbers and export full reports." } },
        ],
      },
    ],
  },
  value: {
    title: { bn: "ব্যবসার আসল লাভ", en: "Unlocking real business value" },
    sub: { bn: "হইচইয়ের বাইরে বিজয়ী দেয় মাপা যায় এমন উন্নতি, যা অংশগ্রহণের ধরনই বদলে দেয়।", en: "Beyond the buzz, Beejoyi delivers measurable improvements that change how people engage." },
    items: [
      { t: { bn: "মাপা যায় এমন ব্র্যান্ড মূল্য", en: "Quantifiable brand value" }, d: { bn: "যাচাই করা হিসাব দেখায় কমিউনিটিতে বিনিয়োগের ফল।", en: "Audited metrics show the return on your community investment." } },
      { t: { bn: "কম প্রশাসনিক খাটুনি", en: "Less admin work" }, d: { bn: "যাচাই, যোগদান, যোগ্যতা আর জমা সাজানো চলে নিজে থেকে।", en: "Vetting, enrollment, eligibility and sorting run automatically." } },
      { t: { bn: "গ্রাহকের সাথে গভীর সংযোগ", en: "Deeper connection" }, d: { bn: "ফাঁকা ক্লিকের বদলে সক্রিয় অংশগ্রহণ, যা নতুন প্রজন্মের কাছে ব্র্যান্ডের প্রতি টান বাড়ায়।", en: "Active participation instead of empty clicks, building lasting loyalty with a Gen Z audience." } },
    ],
    stat: 92,
    statLabel: { bn: "ব্র্যান্ড নিয়ে ইতিবাচক ধারণা", en: "Positive impact on brand sentiment" },
    statNote: { bn: "নমুনা হিসাব, যাচাই করা সংখ্যা এলে বদলাবে", en: "Sample figure, to be replaced with verified data" },
  },
  cta: {
    title: { bn: "প্রচারের ধরন বদলাতে প্রস্তুত?", en: "Ready to transform your marketing?" },
    sub: { bn: "প্রথম কনটেস্টটা ফ্রিতে চালান, আর শুরুর ছাড় সম্পর্কে জেনে নিন।", en: "Claim your first activity free and ask about launch discounts." },
    contact: { bn: "যোগাযোগ করুন", en: "Contact us" },
  },
};

export const educationPage = {
  title: { before: { bn: "সহশিক্ষা কার্যক্রম চালান", en: "Run co-curricular and" }, accent: { bn: "একদম সহজে", en: "extra-curricular activities with ease" } },
  sub: { bn: "আধুনিক স্কুল আর কলেজের জন্য ঝামেলাহীন, খেলার ছলে সাজানো অ্যাক্টিভিটি প্ল্যাটফর্ম। শুরুর প্যাক চিরদিন ফ্রি।", en: "The zero-effort, playful activity platform for modern schools and colleges. The starter pack is free forever." },
  start: { bn: "ফ্রিতে প্রথম কনটেস্ট শুরু করুন", en: "Start an activity free" },
  assurances: [
    { bn: "কার্ড লাগবে না", en: "No card needed" },
    { bn: "২ মিনিটে সেট আপ", en: "Set up in 2 minutes" },
  ],
  what: {
    title: { bn: "বিজয়ী কী?", en: "What is Beejoyi?" },
    body: [
      { bn: "বিজয়ী প্রতিযোগিতার মাধ্যমে শেখার একটা কেন্দ্র, যা প্রথাগত পড়াশোনাকে বানায় অংশ নেওয়ার মতো আনন্দের অভিজ্ঞতা।", en: "Beejoyi is a competitive learning and activity hub that turns traditional education into an engaging, playful experience." },
      { bn: "রোজকার ছোট ক্লাস কুইজ থেকে পুরো প্রতিষ্ঠানের প্রতিভা অন্বেষণ, যা খুঁজে আনে আগামীর নেতা: বড় হওয়ার কাঠামোটা আমরা দিই।", en: "From quick classroom quizzes that spark daily interest to school-wide talent hunts that find tomorrow's leaders, we provide the structure for growth." },
      { bn: "খেলার উত্তেজনার সাথে শিক্ষাবিজ্ঞানের যত্ন মেলাই, যাতে প্রত্যেক শিক্ষার্থী অংশ নেওয়ার কারণ পায় আর প্রত্যেক শিক্ষক পান পথ দেখানোর তথ্য।", en: "We join the thrill of games with sound teaching, so every student finds a reason to take part and every teacher the insight to guide them." },
    ],
    more: { bn: "পদ্ধতিটা দেখুন", en: "See the method" },
  },
  people: {
    title: { bn: "সবার কথা ভেবে বানানো", en: "Designed for the whole ecosystem" },
    sub: { bn: "শিক্ষাযাত্রার প্রত্যেকের জন্য বুদ্ধিমান টুল।", en: "Smart tools for everyone in the learning journey." },
    items: [
      { t: { bn: "প্রতিষ্ঠান", en: "Institutions" }, d: { bn: "শিক্ষার্থীদের প্রতিভা আর অগ্রগতির যাচাই করা, হালনাগাদ রেকর্ড। ছড়ানো স্প্রেডশিট বা আলগা সার্টিফিকেট নয়, কে কোথায় ভালো করছে তার জীবন্ত পোর্টফোলিও।", en: "A verified, current record of student talent and growth. No scattered spreadsheets or one-off certificates, just a living portfolio of who is excelling and where." }, cta: { bn: "প্ল্যান দেখুন", en: "See plans" }, href: "/pricing?for=institutions" },
      { t: { bn: "শিক্ষক", en: "Teachers" }, d: { bn: "যেকোনো পাঠ, ক্লাব বা সহশিক্ষা আয়োজনকে কয়েক মিনিটে বানান আকর্ষণীয় অ্যাক্টিভিটি। বাড়তি কাগজপত্র ছাড়াই অংশগ্রহণ আর অগ্রগতি দেখুন।", en: "Turn any lesson, club or activity into an engaging event in minutes. Track participation and progress without extra paperwork." }, cta: { bn: "স্টুডিও দেখুন", en: "Explore the Studio" }, href: "/studio" },
      { t: { bn: "শিক্ষার্থী", en: "Students" }, d: { bn: "দক্ষতা দেখানোর, বন্ধুদের সাথে প্রতিযোগিতার, স্বীকৃতি ও সার্টিফিকেট পাওয়ার মঞ্চ, আর সেমিস্টার শেষেও থেকে যাওয়া পোর্টফোলিও।", en: "A stage to show skills, compete with peers, get recognised and certified, and build a portfolio that outlasts the term." }, cta: { bn: "কনটেস্টে যোগ দিন", en: "Join activities" }, href: "/contests" },
      { t: { bn: "অভিভাবক", en: "Parents" }, d: { bn: "বিস্তারিত রিপোর্ট আর অর্জনের খবরে সন্তানের শক্তির জায়গাগুলো পরিষ্কার দেখুন।", en: "See your child's strengths clearly through detailed talent reports and achievement updates." }, cta: { bn: "বিস্তারিত দেখুন", en: "See how" }, href: "/#parents" },
    ],
  },
  why: {
    title: { bn: "বিজয়ী কেন কাজ করে", en: "Why Beejoyi works" },
    items: [
      { t: { bn: "অর্থপূর্ণ প্রতিযোগিতা শিক্ষার্থীরা ভালোবাসে", en: "Students love competition when it means something" }, d: { bn: "খেলার নিয়মকে আসল দক্ষতা গড়ার সাথে জুড়ে আমরা পরীক্ষার ভয় সরাই, আনি জয় করার আগ্রহ।", en: "By tying game mechanics to real skill-building, we replace test anxiety with the drive to take on challenges." } },
      { t: { bn: "প্রতিষ্ঠান পায় স্বচ্ছ ছবি", en: "Institutions get visibility and insight" }, d: { bn: "সরাসরি তথ্যচিত্রে বিভিন্ন বিভাগ আর বর্ষের লুকানো প্রতিভা ধরা পড়ে, কেউ চোখ এড়ায় না।", en: "Live data views help staff spot hidden talent across departments and years, so no star goes unnoticed." } },
    ],
    board: {
      name: { bn: "বিজয়ী অ্যানালিটিক্স", en: "Beejoyi analytics" },
      sub: { bn: "সরাসরি প্রতিভা ড্যাশবোর্ড (নমুনা)", en: "Live talent dashboard (sample)" },
      bars: [
        { l: { bn: "শিক্ষার্থীর অংশগ্রহণ", en: "Student participation" }, v: 87 },
        { l: { bn: "লুকানো প্রতিভা খোঁজ", en: "Hidden talents found" }, v: 72 },
        { l: { bn: "অ্যাক্টিভিটি শেষ করার হার", en: "Activity completion rate" }, v: 94 },
      ],
      chips: [
        { bn: "ম্যাথ অলিম্পিয়াড", en: "Math Olympiad" },
        { bn: "সেরা পারফর্মার", en: "Top performer" },
        { bn: "সার্টিফাইড", en: "Certified" },
      ],
    },
  },
  scale: {
    title: { bn: "গতি আর বড় পরিসরের জন্য তৈরি", en: "Built for performance and scale" },
    items: [
      { t: { bn: "বাড়তি খরচ-ঝামেলা নেই", en: "Zero overhead" }, points: [{ bn: "ইনস্টল বা রক্ষণাবেক্ষণ লাগে না, সব চলে ক্লাউডে", en: "Nothing to install or maintain; it runs in the cloud" }, { bn: "বিজ্ঞান থেকে শিল্পকলা, সব বিষয়ের এক ক্লিকের টেমপ্লেট", en: "One-click templates for every subject, STEM to arts" }] },
      { t: { bn: "খেলার ছলে দক্ষতা", en: "Skill-building through play" }, points: [{ bn: "পাঠ্যক্রম অনুযায়ী পয়েন্ট ও পুরস্কার সাজানো যায়", en: "Points and rewards you can fit to your curriculum" }, { bn: "সরাসরি লিডারবোর্ড আর ধারাবাহিকতার হিসাব", en: "Live leaderboards and streaks that keep students coming back" }] },
      { t: { bn: "সরাসরি প্রতিভা বিশ্লেষণ", en: "Real-time talent analytics" }, points: [{ bn: "নানা ক্ষেত্রে প্রত্যেক শিক্ষার্থীর পারফরম্যান্স দেখুন", en: "Drill into each student's performance across areas" }, { bn: "ক্যারিয়ার পরামর্শের জন্য এআই দিয়ে ঝোঁক চিহ্নিতকরণ", en: "AI-assisted spotting of aptitude clusters for career guidance" }] },
      { t: { bn: "ফ্রি শুরুর প্যাক", en: "Free starter pack" }, points: [{ bn: "লুকানো খরচ, মাসিক ফি বা সীমিত ট্রায়াল নেই", en: "No hidden costs, recurring fees or time-limited trial" }, { bn: "ছোট দলের জন্য মূল ফিচার পুরোটাই", en: "Full access to the core tools for small groups" }] },
    ],
  },
  shines: {
    title: { bn: "যেখানে বিজয়ী সবচেয়ে কাজের", en: "Where Beejoyi shines" },
    sub: { bn: "প্রতিষ্ঠানের প্রতিটি প্রয়োজনের জন্য আলাদা আয়োজন।", en: "Activities shaped for every institutional need." },
    uses: [
      { key: "eca", tab: { bn: "সহশিক্ষা ও প্রতিভা অন্বেষণ", en: "ECA and talent hunts" }, d: { bn: "গোছানো প্রতিযোগিতায় পুরো প্রতিষ্ঠানকে পড়ার বাইরের কাজে যুক্ত করুন।", en: "Build school-wide engagement through structured non-academic competition." }, items: [
        { t: { bn: "প্রতিভা খুঁজে রাখা", en: "Talent management" }, d: { bn: "গতানুগতিক পরীক্ষায় ধরা না পড়া বিশেষ দক্ষতার শিক্ষার্থীদের চিনুন।", en: "Find students with niche skills that standard tests miss." } },
        { t: { bn: "প্রতিষ্ঠানের প্রাণ", en: "School spirit events" }, d: { bn: "হাউস বা ক্লাবের মধ্যে দলীয় চ্যালেঞ্জে গড়ে ওঠে আপন ভাব।", en: "Team challenges between houses or clubs build belonging." } },
        { t: { bn: "যাচাই করা পোর্টফোলিও", en: "Verified portfolios" }, d: { bn: "প্রতিটি অর্জন শিক্ষার্থীর ডিজিটাল রেকর্ডে যাচাই করা স্বীকৃতি হয়ে থাকে।", en: "Every achievement is logged as a verified credential in the student's record." } },
      ] },
      { key: "academic", tab: { bn: "পড়াশোনায় খেলার ছোঁয়া", en: "Academic gamification" }, d: { bn: "শিক্ষাবিজ্ঞানসম্মত খেলার নিয়মে ক্লাসকে আধুনিক করুন।", en: "Modernise the classroom with game mechanics that teach." }, items: [
        { t: { bn: "পাঠ্যক্রমের সাথে মিল", en: "Curriculum integration" }, d: { bn: "প্রশ্নগুলো সহজেই শিখনফল আর জাতীয় মানের সাথে মেলান।", en: "Map questions to learning outcomes and national standards." } },
        { t: { bn: "রোজকার অংশগ্রহণ", en: "Daily engagement" }, d: { bn: "ছোট কিন্তু জোরালো কুইজে বাড়ির পড়া ঝালানো হয়ে যায় অভ্যাস।", en: "Short quizzes turn homework revision into a daily habit." } },
        { t: { bn: "ফলাফল বিশ্লেষণ", en: "Performance analytics" }, d: { bn: "বার্ষিক পরীক্ষার আগেই শেখার ঘাটতি ধরুন।", en: "Spot learning gaps before they affect final exams." } },
      ] },
      { key: "access", tab: { bn: "প্রাইভেট ও পাবলিক আয়োজন", en: "Private and public activities" }, d: { bn: "ক্লাসের ছোট পরীক্ষা থেকে আন্তর্জাতিক উন্মুক্ত প্রতিযোগিতা।", en: "Scale from a classroom test to an open international championship." }, items: [
        { t: { bn: "নিয়ন্ত্রিত প্রবেশ", en: "Controlled access" }, d: { bn: "প্রতিষ্ঠানের দেওয়া নিরাপদ কোডে ঢোকা যায় এমন প্রাইভেট রুম বানান।", en: "Private activity rooms opened only with codes your institution gives out." } },
        { t: { bn: "বড় মঞ্চ", en: "Wider exposure" }, d: { bn: "চাইলে সবার জন্য খুলে দিন, নিজের শিক্ষার্থীদের তুলনা করুন বিশ্বের সাথে।", en: "Open events to the public to benchmark your students against the world." } },
        { t: { bn: "যৌথ আয়োজন", en: "Collaborative sprints" }, d: { bn: "একাধিক প্রতিষ্ঠান মিলে আয়োজন করুন, গড়ুন নেটওয়ার্ক।", en: "Run activities across institutions to build networks and shared growth." } },
      ] },
      { key: "stem", tab: { bn: "স্টেম অলিম্পিয়াড", en: "STEM olympiads" }, d: { bn: "যুক্তি আর বৈজ্ঞানিক অনুসন্ধানের বিশেষ মডিউল।", en: "Logic and scientific inquiry modules for technical excellence." }, items: [
        { t: { bn: "যুক্তি আগে", en: "Logic-first design" }, d: { bn: "স্তরে স্তরে জটিল সমস্যা, যা বিশ্লেষণী চিন্তা যাচাই করে।", en: "Problem-solving tiers that stretch critical thinking." } },
        { t: { bn: "বৈজ্ঞানিক পদ্ধতি", en: "Scientific method" }, d: { bn: "শুধু সঠিক উত্তর নয়, অনুসন্ধানের প্রক্রিয়াও পুরস্কৃত হয়।", en: "The process of inquiry counts as much as the right answer." } },
        { t: { bn: "প্রযুক্তি প্রতিভার পথ", en: "Tech talent funnels" }, d: { bn: "আগেভাগে কারিগরি ঝোঁক চিনে পড়াশোনা আর শিল্পখাতের দূরত্ব কমান।", en: "Bridge education and industry by spotting technical aptitude early." } },
      ] },
      { key: "language", tab: { bn: "ভাষা প্রতিযোগিতা", en: "Language bowls" }, d: { bn: "ভাষার লড়াইয়ে প্রকাশ আর যোগাযোগের দক্ষতা।", en: "Mastery of expression through competitive language challenges." }, items: [
        { t: { bn: "মাল্টিমিডিয়া রাউন্ড", en: "Multimedia rounds" }, d: { bn: "লেখার বাইরে শোনা, দেখা আর বলার চ্যালেঞ্জ।", en: "Go beyond text with listening, viewing and spoken-word challenges." } },
        { t: { bn: "ভাষার বৈচিত্র্য", en: "Linguistic diversity" }, d: { bn: "একাধিক ভাষার সুবিধা, সবার জন্য শেখার পরিবেশ।", en: "Multiple languages for inclusive, multicultural learning." } },
        { t: { bn: "বাগ্মিতা ও যুক্তি", en: "Rhetoric and logic" }, d: { bn: "বিতর্ক আর যুক্তিনির্ভর উপস্থাপনার বিশেষ মডিউল।", en: "Modules for debating and structured argument." } },
      ] },
      { key: "hack", tab: { bn: "আন্তঃকলেজ হ্যাকাথন", en: "Inter-college hackathons" }, d: { bn: "কারিগরি দক্ষ দলের জন্য বড় পরিসরের আয়োজন।", en: "Large events for strong technical teams." }, items: [
        { t: { bn: "বাস্তব সমস্যা", en: "Real-world briefs" }, d: { bn: "শিল্পখাতের সাথে মিলে শিক্ষার্থীদের দিন আসল ব্যবসায়িক চ্যালেঞ্জ।", en: "Partner with industry to give students real business challenges." } },
        { t: { bn: "দলের রসায়ন", en: "Team synergy" }, d: { bn: "উন্নত লিডারবোর্ডে দেখা যায় দলগত সহযোগিতা।", en: "Leaderboards that track teamwork and shared effort." } },
        { t: { bn: "উদ্যোগের পথ", en: "Venture pathways" }, d: { bn: "সেরা আইডিয়াকে নিয়ে যান প্রতিষ্ঠানের ইনকিউবেশন প্রকল্পে।", en: "Turn winning ideas into incubation projects for future startups." } },
      ] },
      { key: "quiz", tab: { bn: "কুইজ ম্যারাথন", en: "Quiz marathons" }, d: { bn: "সব বয়সের জন্য দ্রুতগতিতে জানা আর মনে রাখা।", en: "Rapid-fire learning and recall for all ages." }, items: [
        { t: { bn: "ছোট ছোট শেখা", en: "Micro-learning" }, d: { bn: "১৫ মিনিটের বিরতি বা ক্লাসের ফাঁকে মানিয়ে যায়।", en: "Bite-sized activities that fit a 15-minute break or homeroom." } },
        { t: { bn: "মনে রাখার হিসাব", en: "Retention tracking" }, d: { bn: "ভুল করা বিষয় আবার ফিরে আসে, যাতে দীর্ঘদিন মনে থাকে।", en: "Missed ideas come back later so they stick." } },
        { t: { bn: "বন্ধুসুলভ র‍্যাঙ্কিং", en: "Community ranking" }, d: { bn: "নিজের সেরাকে ছাড়িয়ে যেতে উৎসাহ দেয়।", en: "Friendly competition that pushes students past their personal best." } },
      ] },
    ],
  },
  steps: {
    title: { bn: "তিন ধাপে শুরু", en: "Three steps to engagement" },
    sub: { bn: "অল্প সময়ে আপনার প্রতিষ্ঠান চালু।", en: "Get your institution running in no time." },
    items: [
      { t: { bn: "বিজয়ী স্টুডিও খুলুন", en: "Create your Beejoyi Studio" }, d: { bn: "সাইন আপ করে কয়েক মিনিটে প্রতিষ্ঠানের ড্যাশবোর্ড সাজান। নিজের লোগো আর থিম যোগ করুন।", en: "Sign up and brand your institution's dashboard in minutes, with your logo and theme." } },
      { t: { bn: "কনটেস্ট চালু করুন", en: "Launch an activity" }, d: { bn: "টেমপ্লেট বেছে প্রশ্ন সাজান, লিংক শেয়ার করুন শিক্ষার্থীদের সাথে। কারিগরি জ্ঞান লাগে না।", en: "Pick a template, customise the questions and share the link. No technical skills needed." } },
      { t: { bn: "অগ্রগতি দেখুন", en: "Track growth" }, d: { bn: "ফলাফল আসতে দেখুন সরাসরি, বানান অগ্রগতির বিস্তারিত রিপোর্ট।", en: "Watch results arrive live and create detailed progress reports." } },
    ],
  },
  faqTitle: { bn: "প্রায়ই করা প্রশ্ন", en: "Frequently asked questions" },
  faqSub: { bn: "প্রতিষ্ঠানে বিজয়ী শুরু করার আগে যা জানা দরকার।", en: "What to know before starting with Beejoyi." },
  faq: [
    { q: { bn: "বিজয়ী দিয়ে আমাদের প্রতিষ্ঠান কী করতে পারবে?", en: "What can our institution do with Beejoyi?" }, a: { bn: "পড়াশোনার অ্যাক্টিভিটি, সহশিক্ষা প্রতিযোগিতা, প্রতিভা অন্বেষণ, প্রাইভেট ও পাবলিক আয়োজন, ফ্রি ও পেইড কনটেস্ট আর বিচারকভিত্তিক ইভেন্ট, সব এক প্ল্যাটফর্ম থেকে।", en: "Academic activities, extra-curricular competitions, talent hunts, private and public events, free and paid contests and judged events, all from one platform." } },
    { q: { bn: "বাড়তি লোক বা কারিগরি দক্ষতা লাগবে?", en: "Do we need extra staff or technical expertise?" }, a: { bn: "না। বিজয়ী প্রশাসনিক কাজ কমাতে বানানো। বিজয়ী স্টুডিওতে এক জায়গা থেকেই বানানো, পরিচালনা, বিচার আর হিসাব রাখা যায়।", en: "No. Beejoyi is built to reduce admin work. Your team can create, manage, judge and track activities in Beejoyi Studio without separate tools." } },
    { q: { bn: "স্কুলকে কি পুরস্কারের জন্য বাড়তি বাজেট রাখতে হবে?", en: "Does it need an extra reward budget?" }, a: { bn: "জরুরি নয়। সার্টিফিকেট, ব্যাজ, র‍্যাঙ্কিং, প্রকাশ্য স্বীকৃতি, প্রতিভা প্রোফাইল বা স্কুলের বিশেষ সুবিধার মতো টাকাবিহীন পুরস্কারেই উৎসাহ দেওয়া যায়।", en: "Not necessarily. Certificates, badges, rankings, public shout-outs, talent profiles and school privileges can motivate students without extra cost." } },
    { q: { bn: "শিক্ষার্থীর অংশগ্রহণ আর শেখা কীভাবে বাড়ে?", en: "How does it improve participation and learning?" }, a: { bn: "বিজয়ী শেখাকে প্রতিযোগিতামূলক খেলার অভিজ্ঞতা বানায়, তাই শিক্ষার্থীরা বেশি অংশ নেয় আর উন্নতি করে। অ্যাক্টিভিটির তথ্য থেকে প্রতিষ্ঠান শক্তির জায়গা চিনতে পারে।", en: "It turns learning into a playful, competitive experience, so students take part, perform and improve more. Activity data helps institutions see strengths and support growth." } },
    { q: { bn: "পুরোদমে চালুর আগে ছোট করে শুরু করা যাবে?", en: "Can we start small before a full rollout?" }, a: { bn: "যাবে। ফ্রি শুরুর প্যাকে এক-দুটো অ্যাক্টিভিটি চালিয়ে সাড়া আর কাজের ধারা দেখুন, প্রস্তুত হলে বাড়ান।", en: "Yes. Begin with the free starter pack and run one or a few activities, then expand when you're ready." } },
  ],
  cta: {
    title: { bn: "শিক্ষার্থীদের অংশগ্রহণ নতুন উচ্চতায় নিতে প্রস্তুত?", en: "Ready to lift student engagement?" },
    sub: { bn: "৫০০-র বেশি প্রতিষ্ঠানের সাথে যোগ দিন, যারা বিজয়ী দিয়ে প্রাণবন্ত শেখার পরিবেশ গড়ছে। (নমুনা সংখ্যা)", en: "Join 500+ institutions building lively, competitive learning with Beejoyi. (sample figure)" },
    button: { bn: "প্রথম কনটেস্ট চালু করুন", en: "Host your first activity" },
    badges: [
      { bn: "আজীবন ফ্রি শুরুর প্যাক", en: "Lifetime free starter pack" },
      { bn: "কিছু ইনস্টল করতে হয় না", en: "No installation needed" },
    ],
  },
};

export const notFoundPage = {
  title: { bn: "এই পাতাটা খুঁজে পেলাম না", en: "We couldn't find that page" },
  body: { bn: "লিংকটা পুরোনো হতে পারে, বা ঠিকানায় কোনো ভুল আছে। নিচ থেকে আবার শুরু করো।", en: "The link may be old, or the address has a typo. Start again from here." },
  artAlt: { bn: "চারশো চার: মাঝের শূন্যটা একটা অবাক হওয়া মেডেল", en: "404: the zero in the middle is a puzzled medal" },
  search: { bn: "কনটেস্ট খোঁজো", en: "Search contests" },
  searchPh: { bn: "যেমন: ছবি আঁকা", en: "For example: drawing" },
  searchBtn: { bn: "খোঁজো", en: "Search" },
  home: { bn: "হোমে ফিরে যাও", en: "Back to home" },
  or: { bn: "অথবা সোজা চলে যাও", en: "Or jump straight to" },
  links: [
    { l: { bn: "কনটেস্ট", en: "Contests" }, href: "/contests" },
    { l: { bn: "গেম", en: "Games" }, href: "/games" },
    { l: { bn: "শোকেস", en: "Showcase" }, href: "/showcase" },
    { l: { bn: "মূল্য", en: "Pricing" }, href: "/pricing" },
  ],
};

/* ---------- Taking a quiz (step 2 of the form) ---------- */
export const quiz = {
  pageTitle: { bn: "কুইজ", en: "Quiz" },
  pageSub: { bn: "কনটেস্টের কুইজে অংশ নাও।", en: "Take the contest quiz." },
  title: { bn: "কুইজ দাও", en: "Take the quiz" },
  locked: { bn: "আগে শেখার কার্ডটা শেষ করো, তারপর কুইজ খুলবে।", en: "Finish the learning card first, then the quiz opens." },
  questions: { bn: "প্রশ্ন", en: "Questions" },
  time: { bn: "সময়", en: "Time" },
  min: { bn: "মিনিট", en: "min" },
  minutes: 20,
  startNote: { bn: "শুরু করলেই ঘড়ি চলবে, পাতা বন্ধ করলেও থামবে না। ভুল উত্তরে নম্বর কাটে না।", en: "The clock starts when you do and keeps running if you close the page. Wrong answers cost nothing." },
  start: { bn: "কুইজ শুরু করো", en: "Start the quiz" },
  sample: { bn: "প্রোটোটাইপ: ৫টি নমুনা প্রশ্ন; আসল কুইজে থাকবে ৩০টি, নির্ধারিত সময়ে।", en: "Prototype: 5 sample questions; the real quiz has 30, at the set time." },
  needStart: { bn: "জমা দিতে আগে কুইজ শুরু করো", en: "Start the quiz before you submit" },
  question: { bn: "প্রশ্ন", en: "Question" },
  timeLeft: { bn: "বাকি সময়", en: "Time left" },
  prev: { bn: "আগের প্রশ্ন", en: "Previous" },
  next: { bn: "পরের প্রশ্ন", en: "Next" },
  map: { bn: "যে প্রশ্নে যেতে চাও, সেটায় চাপ দাও", en: "Jump to any question" },
  answered: { bn: "উত্তর দেওয়া হয়েছে", en: "Answered" },
  open: { bn: "উত্তর বাকি", en: "Not answered" },
  unanswered: { bn: "{n}টি প্রশ্ন বাকি, তবু জমা দিতে পারো", en: "{n} unanswered; you can still submit" },
  ready: { bn: "সব প্রশ্নের উত্তর দেওয়া হয়েছে", en: "All questions answered" },
  timeUp: { bn: "সময় শেষ। যে উত্তর দিয়েছ, সেগুলোই জমা দাও।", en: "Time's up. Submit the answers you have." },
  own: { bn: "আমি নিজে উত্তর দিয়েছি; ইন্টারনেট বা অন্যের সাহায্য নিইনি", en: "I answered on my own, without web search or help" },
  submit: { bn: "উত্তর জমা দাও", en: "Submit answers" },
  doneTitle: { bn: "উত্তর জমা হয়েছে!", en: "Answers submitted!" },
  doneBody: { bn: "স্কোর জানা যাবে ফলাফল প্রকাশের দিনে। এসএমএসে জানিয়ে দেব।", en: "You'll see your score on results day. We'll text you." },
  again: { bn: "আবার চেষ্টা (প্রোটোটাইপ)", en: "Try again (prototype)" },
};

/** Sample questions by subject; "all" covers subjects without a set of their own. */
export const quizSets: Partial<Record<CatKey, { q: L; options: L[] }[]>> = {
  sci: [
    { q: { bn: "কোন গ্রহকে “লাল গ্রহ” বলা হয়?", en: "Which planet is called the Red Planet?" }, options: [{ bn: "শুক্র", en: "Venus" }, { bn: "মঙ্গল", en: "Mars" }, { bn: "বৃহস্পতি", en: "Jupiter" }, { bn: "বুধ", en: "Mercury" }] },
    { q: { bn: "সমুদ্রপৃষ্ঠে পানি কত ডিগ্রি সেলসিয়াসে ফোটে?", en: "At sea level, water boils at what temperature?" }, options: [{ bn: "৫০°", en: "50°C" }, { bn: "৯০°", en: "90°C" }, { bn: "১০০°", en: "100°C" }, { bn: "১২০°", en: "120°C" }] },
    { q: { bn: "সালোকসংশ্লেষণে গাছ বাতাস থেকে কোন গ্যাস নেয়?", en: "Which gas do plants take from the air in photosynthesis?" }, options: [{ bn: "অক্সিজেন", en: "Oxygen" }, { bn: "নাইট্রোজেন", en: "Nitrogen" }, { bn: "হাইড্রোজেন", en: "Hydrogen" }, { bn: "কার্বন ডাই-অক্সাইড", en: "Carbon dioxide" }] },
    { q: { bn: "একজন পূর্ণবয়স্ক মানুষের শরীরে কয়টা হাড়?", en: "How many bones are in an adult human body?" }, options: [{ bn: "২০৬", en: "206" }, { bn: "১৫৬", en: "156" }, { bn: "৩০৬", en: "306" }, { bn: "১০৬", en: "106" }] },
    { q: { bn: "কোন অঙ্গ সারা শরীরে রক্ত পাম্প করে?", en: "Which organ pumps blood around the body?" }, options: [{ bn: "ফুসফুস", en: "Lungs" }, { bn: "হৃৎপিণ্ড", en: "Heart" }, { bn: "যকৃৎ", en: "Liver" }, { bn: "বৃক্ক", en: "Kidney" }] },
  ],
  sports: [
    { q: { bn: "ফুটবলে মাঠে এক দলের কয়জন খেলোয়াড় থাকে?", en: "How many players does a football team have on the field?" }, options: [{ bn: "৯", en: "9" }, { bn: "১০", en: "10" }, { bn: "১১", en: "11" }, { bn: "১২", en: "12" }] },
    { q: { bn: "বাংলাদেশের জাতীয় খেলা কোনটি?", en: "What is the national sport of Bangladesh?" }, options: [{ bn: "ক্রিকেট", en: "Cricket" }, { bn: "কাবাডি", en: "Kabaddi" }, { bn: "ফুটবল", en: "Football" }, { bn: "হকি", en: "Hockey" }] },
    { q: { bn: "ক্রিকেটে এক ওভারে কয়টা বৈধ বল?", en: "How many legal balls are in a cricket over?" }, options: [{ bn: "৬", en: "6" }, { bn: "৫", en: "5" }, { bn: "৮", en: "8" }, { bn: "১০", en: "10" }] },
    { q: { bn: "বাংলাদেশ কোন সালে টেস্ট মর্যাদা পায়?", en: "In which year did Bangladesh get Test status?" }, options: [{ bn: "১৯৯৭", en: "1997" }, { bn: "১৯৯৯", en: "1999" }, { bn: "২০০০", en: "2000" }, { bn: "২০০৫", en: "2005" }] },
    { q: { bn: "দাবার বোর্ডে মোট কয়টা ঘর?", en: "How many squares are on a chess board?" }, options: [{ bn: "৩৬", en: "36" }, { bn: "৪৯", en: "49" }, { bn: "৮১", en: "81" }, { bn: "৬৪", en: "64" }] },
  ],
  all: [
    { q: { bn: "আন্তর্জাতিক মাতৃভাষা দিবস কবে?", en: "When is International Mother Language Day?" }, options: [{ bn: "২১ ফেব্রুয়ারি", en: "21 February" }, { bn: "২৬ মার্চ", en: "26 March" }, { bn: "১৬ ডিসেম্বর", en: "16 December" }, { bn: "১৪ এপ্রিল", en: "14 April" }] },
    { q: { bn: "বাংলাদেশের জাতীয় ফুল কোনটি?", en: "What is the national flower of Bangladesh?" }, options: [{ bn: "গোলাপ", en: "Rose" }, { bn: "শাপলা", en: "Water lily" }, { bn: "বেলি", en: "Jasmine" }, { bn: "জবা", en: "Hibiscus" }] },
    { q: { bn: "বাংলাদেশের জাতীয় সংগীত কার লেখা?", en: "Who wrote the national anthem of Bangladesh?" }, options: [{ bn: "কাজী নজরুল ইসলাম", en: "Kazi Nazrul Islam" }, { bn: "জসীমউদ্‌দীন", en: "Jasimuddin" }, { bn: "রবীন্দ্রনাথ ঠাকুর", en: "Rabindranath Tagore" }, { bn: "জীবনানন্দ দাশ", en: "Jibanananda Das" }] },
    { q: { bn: "বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?", en: "How many vowel letters are in the Bangla alphabet?" }, options: [{ bn: "৯", en: "9" }, { bn: "১০", en: "10" }, { bn: "১২", en: "12" }, { bn: "১১", en: "11" }] },
    { q: { bn: "বাংলাদেশের জাতীয় পাখি কোনটি?", en: "What is the national bird of Bangladesh?" }, options: [{ bn: "দোয়েল", en: "Magpie robin" }, { bn: "ময়না", en: "Myna" }, { bn: "টিয়া", en: "Parrot" }, { bn: "শালিক", en: "Starling" }] },
  ],
};

// ── js/config.js ────────────────────────────────────────────────
/* DailyNote — Config & Tokens */

const T = {
  bg:       "#FAF9F7",
  surface:  "#FFFFFF",
  surface2: "#F3F2EF",
  line:     "#E8E7E3",
  line2:    "#D5D4D0",
  muted:    "#9A9A94",
  sub:      "#5C5C56",
  body:     "#1E1E1C",
  title:    "#0D0D0B",
  accent:   "#6C5CE7",
  accentL:  "#8B7EF0",
  accentSoft:"#EEEAFF",
  accentMid:"#C5BEFF",
  blue:     "#2B7DE9",
  blueSoft: "#EBF3FF",
  gold:     "#D4A017",
  goldSoft: "#FBF5E8",
  goldDark: "#8B6914",
  platinum: "#7B8794",
  platSoft: "#EEF1F4",
  diamond:  "#3BA5D9",
  diamSoft: "#E6F4FB",
  green:    "#1A8A5C",
  greenSoft:"#E8F7F0",
  warn:     "#D4621A",
  warnSoft: "#FDF1EA",
  danger:   "#DC2626",
  dangerSoft:"#FEF2F2",
  shadow:   "rgba(13,13,11,0.05)",
  shadowMd: "rgba(13,13,11,0.10)",
};

const SLOGAN = "Chaque jour, approprie-toi ton histoire.";
const SLOGAN2 = "Votre histoire. Votre voix. Pour l\u2019\u00e9ternit\u00e9.";

const PENALTY_TIERS = [
  { hours:24,  label:"24 derni\u00e8res heures",  price:1,     desc:"Rattraper hier" },
  { hours:48,  label:"48 derni\u00e8res heures",  price:10,    desc:"Rattraper 2 jours" },
  { hours:72,  label:"72 derni\u00e8res heures",  price:100,   desc:"Rattraper 3 jours" },
  { hours:720, label:"Le mois complet",           price:10000, desc:"Rattraper tout le mois" },
];

/* Sepulture colors are now tied to LEGACY_LEVELS — no separate metal system */

const LEGACY_LEVELS = [
  { id:"commun",      label:"Commun",      price:100,     duration:"30 ans",        desc:"Votre m\u00e9moire reste accessible pendant 30 ans.",      color:T.muted,   bg:T.surface2,  icon:"\u23F3" },
  { id:"rare",        label:"Rare",        price:1000,    duration:"50 ans",        desc:"Votre histoire d\u00e9passe votre g\u00e9n\u00e9ration.",     color:T.blue,    bg:T.blueSoft,  icon:"\uD83D\uDC8E" },
  { id:"legendaire",  label:"L\u00e9gendaire",  price:100000,  duration:"100 ans",       desc:"Votre histoire traverse un si\u00e8cle entier.",          color:T.gold,    bg:T.goldSoft,  icon:"\uD83C\uDFC6" },
  { id:"eternel",     label:"\u00c9ternel",     price:1000000, duration:"Pour toujours", desc:"Votre m\u00e9moire ne s\u2019\u00e9teindra jamais.",       color:T.accent,  bg:T.accentSoft,icon:"\u267E\uFE0F" },
];

const SUBSCRIPTION = {
  trial: 3,
  monthly: 14,
  yearly: 144,
  yearlySaving: 24,
};

const CATEGORIES_DEFAULT = [
  { id:1, name:"R\u00e9flexions", emoji:"\uD83D\uDCAD" },
  { id:2, name:"Conseils",   emoji:"\uD83D\uDCA1" },
  { id:3, name:"M\u00e9mos",      emoji:"\uD83D\uDCCC" },
  { id:4, name:"Gratitude",  emoji:"\uD83D\uDE4F" },
];

const DNA_SECTIONS = [
  { id:"identity", label:"Identit\u00e9", emoji:"\uD83E\uDDEC", fields:[
    { id:"fullname", label:"Nom complet",       type:"text",   ph:"ex: Jean-Pierre Mbarga" },
    { id:"birth",    label:"Date de naissance",  type:"date",   ph:"" },
    { id:"blood",    label:"Groupe sanguin",     type:"select", opts:["\u2014","A+","A-","B+","B-","AB+","AB-","O+","O-"] },
    { id:"height",   label:"Taille (cm)",        type:"number", ph:"ex: 182" },
    { id:"weight",   label:"Poids (kg)",         type:"number", ph:"ex: 78"  },
    { id:"eyes",     label:"Couleur des yeux",   type:"select", opts:["\u2014","Noirs","Marrons","Noisette","Verts","Bleus","Gris"] },
    { id:"mbti",     label:"Profil MBTI",        type:"text",   ph:"ex: ENFJ" },
  ]},
  { id:"food", label:"Gastronomie", emoji:"\uD83C\uDF7D\uFE0F", fields:[
    { id:"cuisine",  label:"Cuisine favorite",      type:"text", ph:"ex: Japonaise, Africaine" },
    { id:"dish",     label:"Plat favori",            type:"text", ph:"ex: Poulet yassa" },
    { id:"drink",    label:"Boisson favorite",       type:"text", ph:"ex: Caf\u00e9 noir" },
    { id:"nodish",   label:"Ce que tu n'aimes pas",  type:"text", ph:"ex: Fruits de mer" },
  ]},
  { id:"tech", label:"Technologie", emoji:"\u231A", fields:[
    { id:"phone",  label:"T\u00e9l\u00e9phone pr\u00e9f\u00e9r\u00e9",  type:"text", ph:"ex: iPhone 16 Pro" },
    { id:"watch",  label:"Montre r\u00eav\u00e9e",        type:"text", ph:"ex: Rolex Daytona" },
    { id:"car",    label:"Voiture r\u00eav\u00e9e",       type:"text", ph:"ex: Ferrari 812" },
    { id:"laptop", label:"Ordinateur pr\u00e9f\u00e9r\u00e9",  type:"text", ph:"ex: MacBook Pro M4" },
  ]},
  { id:"style", label:"Style", emoji:"\uD83D\uDC54", fields:[
    { id:"brand1",    label:"Marque #1",           type:"text", ph:"ex: Loro Piana" },
    { id:"brand2",    label:"Marque #2",           type:"text", ph:"ex: Stone Island" },
    { id:"fragrance", label:"Parfum signature",    type:"text", ph:"ex: Tom Ford Oud Wood" },
    { id:"sneakers",  label:"Chaussures favorites",type:"text", ph:"ex: New Balance 992" },
  ]},
  { id:"culture", label:"Culture", emoji:"\uD83C\uDFAD", fields:[
    { id:"music",  label:"Genre musical",  type:"text", ph:"ex: Jazz, Afrobeats" },
    { id:"artist", label:"Artiste favori", type:"text", ph:"ex: Fela Kuti" },
    { id:"book",   label:"Livre culte",    type:"text", ph:"ex: L'Alchimiste" },
    { id:"sport",  label:"Sport pratiqu\u00e9", type:"text", ph:"ex: Football" },
  ]},
  { id:"values", label:"Valeurs & H\u00e9ritage", emoji:"\u2696\uFE0F", fields:[
    { id:"value1",  label:"Valeur fondamentale",    type:"text",     ph:"ex: Int\u00e9grit\u00e9" },
    { id:"value2",  label:"Valeur secondaire",       type:"text",     ph:"ex: Famille" },
    { id:"motto",   label:"Ta devise personnelle",  type:"textarea", ph:"La phrase qui te d\u00e9finit\u2026" },
    { id:"legacy",  label:"Ce que tu veux laisser",  type:"textarea", ph:"Ton h\u00e9ritage\u2026" },
    { id:"believe", label:"Tes croyances",           type:"textarea", ph:"Ce en quoi tu crois profond\u00e9ment\u2026" },
    { id:"philosophy", label:"Ta philosophie de vie", type:"textarea", ph:"Comment tu vois le monde\u2026" },
  ]},
];

const NOTIF_SETTINGS_DEFAULT = {
  wakeUp: "07:00",
  periodic: true,
  periodicInterval: 4,
  eveningReminder: true,
  eveningTime: "20:00",
};

/* Lang-to-locale map */
const LANG_LOCALES = {fr:"fr-FR",en:"en-US",es:"es-ES",pt:"pt-BR",de:"de-DE",it:"it-IT",nl:"nl-NL",tr:"tr-TR",ru:"ru-RU",ar:"ar-SA",zh:"zh-CN",ja:"ja-JP",ko:"ko-KR",hi:"hi-IN",sw:"sw-KE",pl:"pl-PL"};
const currentLocale = () => LANG_LOCALES[_currentLang] || "fr-FR";

/* Utils */
const todayStr = () => new Date().toISOString().split("T")[0];
const isPast = (d) => d < todayStr();
const fmtLong = (d) => new Date(d+"T12:00:00").toLocaleDateString(currentLocale(),{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const fmtShort = (d) => new Date(d+"T12:00:00").toLocaleDateString(currentLocale(),{day:"numeric",month:"short"});
const fmtDay = (d) => {
  const dt = new Date(d+"T12:00:00"), today = new Date(todayStr()+"T12:00:00");
  const diff = (today - dt) / 86400000;
  if (diff === 0) return t("today");
  if (diff === 1) return t("yesterday");
  return dt.toLocaleDateString(currentLocale(),{weekday:"long",day:"numeric",month:"long"});
};
const fmt$ = (n) => n >= 1000 ? (n/1000).toLocaleString("en-US")+" 000" : n.toString();


// ── js/i18n.js ──────────────────────────────────────────────────
/* DailyNote — Internationalization (i18n) */

var LANGS = [
  { code:"fr", label:"Fran\u00e7ais",   flag:"\uD83C\uDDEB\uD83C\uDDF7" },
  { code:"en", label:"English",          flag:"\uD83C\uDDEC\uD83C\uDDE7" },
  { code:"es", label:"Espa\u00f1ol",     flag:"\uD83C\uDDEA\uD83C\uDDF8" },
  { code:"pt", label:"Portugu\u00eas",   flag:"\uD83C\uDDE7\uD83C\uDDF7" },
  { code:"de", label:"Deutsch",          flag:"\uD83C\uDDE9\uD83C\uDDEA" },
  { code:"it", label:"Italiano",         flag:"\uD83C\uDDEE\uD83C\uDDF9" },
  { code:"nl", label:"Nederlands",       flag:"\uD83C\uDDF3\uD83C\uDDF1" },
  { code:"tr", label:"T\u00fcrk\u00e7e", flag:"\uD83C\uDDF9\uD83C\uDDF7" },
  { code:"ru", label:"\u0420\u0443\u0441\u0441\u043a\u0438\u0439", flag:"\uD83C\uDDF7\uD83C\uDDFA" },
  { code:"ar", label:"\u0627\u0644\u0639\u0631\u0628\u064a\u0629", flag:"\uD83C\uDDF8\uD83C\uDDE6" },
  { code:"zh", label:"\u4e2d\u6587",     flag:"\uD83C\uDDE8\uD83C\uDDF3" },
  { code:"ja", label:"\u65e5\u672c\u8a9e", flag:"\uD83C\uDDEF\uD83C\uDDF5" },
  { code:"ko", label:"\ud55c\uad6d\uc5b4", flag:"\uD83C\uDDF0\uD83C\uDDF7" },
  { code:"hi", label:"\u0939\u093f\u0928\u094d\u0926\u0940", flag:"\uD83C\uDDEE\uD83C\uDDF3" },
  { code:"sw", label:"Kiswahili",        flag:"\uD83C\uDDF0\uD83C\uDDEA" },
  { code:"pl", label:"Polski",           flag:"\uD83C\uDDF5\uD83C\uDDF1" },
];

var TRANSLATIONS = {
  /* ===== FRAN\u00c7AIS ===== */
  fr: {
    slogan: "Chaque jour, approprie-toi ton histoire.",
    slogan2: "Votre histoire. Votre voix. Pour l\u2019\u00e9ternit\u00e9.",
    myStory: "Mon histoire",
    findStory: "Retrouver une histoire",
    today: "Aujourd\u2019hui",
    yesterday: "Hier",
    storyWritten: "Histoire \u00e9crite",
    seeAll: "Tout voir",
    noStoryDay: "Aucune histoire ce jour",
    startStory: "Commence ton histoire",
    daysMissed: "jour sans \u00e9crire",
    daysMissedPlural: "jours sans \u00e9crire",
    catchUp: "Rattraper avant qu\u2019il ne soit trop tard",
    /* Categories */
    catReflexions: "R\u00e9flexions",
    catConseils: "Conseils",
    catMemos: "M\u00e9mos",
    catGratitude: "Gratitude",
    /* Nav */
    navJournal: "Journal",
    navPortrait: "Portrait",
    navHistory: "Histoire",
    navDNA: "Mon ADN",
    navSepulture: "S\u00e9pulture",
    /* Portrait */
    myPortrait: "Mon Portrait",
    portraitSub: "Ton visage \u00e0 travers le temps \u00b7 ton \u00e9volution",
    annualPhoto: "PHOTO ANNUELLE",
    annualPhotoDesc: "Chaque 1er janvier, prends ta photo officielle. C\u2019est ce visage qui repr\u00e9sentera cette ann\u00e9e dans ton histoire et sur ta s\u00e9pulture.",
    yearCurrent: "Ann\u00e9e en cours",
    jan1: "1er Janvier",
    dec31: "31 D\u00e9cembre",
    photoTaken: "\u2713 Photo prise",
    waiting: "En attente",
    portraitForever: "Ce visage accompagnera ton histoire pour toujours. Ceux qui visiteront ta s\u00e9pulture verront l\u2019\u00e9volution de ta vie, ann\u00e9e apr\u00e8s ann\u00e9e.",
    prevYears: "Ann\u00e9es pr\u00e9c\u00e9dentes",
    yearClosed: "\u2713 Close",
    dailyPhotos: "JOURNAL VISUEL QUOTIDIEN",
    dailyPhotosDesc: "Chaque jour, capture ton visage le matin et le soir. Apprends \u00e0 te conna\u00eetre, \u00e0 te d\u00e9couvrir, \u00e0 observer les diff\u00e9rences.",
    morning: "Matin",
    evening: "Soir",
    taken: "\u2713 Prise",
    thisMorning: "Ce matin",
    thisEvening: "Ce soir",
    beforeSleep: "Avant de dormir",
    capture: "Capturer",
    compare: "Comparer",
    lastDays: "Derniers jours",
    photoTip: "La photo du matin capture qui tu es au r\u00e9veil. Celle du soir montre ce que la journ\u00e9e a fait de toi. Avec le temps, tu verras ta transformation.",
    /* Biography */
    myHistory: "Mon Histoire",
    /* DNA */
    myDNA: "Mon ADN",
    /* Sepulture */
    mySepulture: "Ma s\u00e9pulture",
    sepSub: "Ton monument public \u00b7 ce que tu laisseras au monde",
    publicProfile: "Profil public",
    privateProfile: "Profil priv\u00e9",
    visibleCemetery: "Visible dans le cimeti\u00e8re virtuel",
    onlyYou: "Seul toi peux voir",
    chooseCategory: "Choisir votre cat\u00e9gorie",
    chooseCatDesc: "Votre cat\u00e9gorie d\u00e9termine la couleur de votre s\u00e9pulture et combien de temps votre m\u00e9moire restera accessible au monde.",
    popularVote: "Vote populaire",
    voteForLife: "Voter pour cette vie",
    voteRecorded: "\u2713 Vote enregistr\u00e9",
    legendGoal: "L\u00e9gende = 10 000",
    inactivity: "Si un utilisateur passe 2 ans sans activit\u00e9 sur l\u2019App, son profil sera automatiquement rendu public dans le cimeti\u00e8re virtuel avec sa meilleure photo.",
    visitCemetery: "Visiter le cimeti\u00e8re virtuel",
    choose: "Choisir",
    entries: "Entr\u00e9es",
    years: "Ann\u00e9es",
    votes: "Votes",
    readers: "Lecteurs",
    /* Cemetery */
    cemetery: "Cimeti\u00e8re virtuel",
    cemeterySub: "Ceux qui ont \u00e9crit leur propre histoire",
    cemeteryIntro: "Ici reposent les m\u00e9moires de ceux qui ont choisi de ne jamais \u00eatre oubli\u00e9s. Leur histoire, racont\u00e9e par eux-m\u00eames.",
    noProfileCat: "Aucun profil dans cette cat\u00e9gorie",
    /* Legacy levels */
    commun: "Commun",
    rare: "Rare",
    legendaire: "L\u00e9gendaire",
    eternel: "\u00c9ternel",
    dur30: "30 ans",
    dur50: "50 ans",
    dur100: "100 ans",
    durForever: "Pour toujours",
    descCommun: "Votre m\u00e9moire reste accessible pendant 30 ans.",
    descRare: "Votre histoire d\u00e9passe votre g\u00e9n\u00e9ration.",
    descLegendaire: "Votre histoire traverse un si\u00e8cle entier.",
    descEternel: "Votre m\u00e9moire ne s\u2019\u00e9teindra jamais.",
    /* Penalties */
    oneDayMissed: "Un jour manqu\u00e9",
    daysMissedTitle: "jours manqu\u00e9s",
    penaltyIntro: "On ne peut pas revenir dans le pass\u00e9. Mais si tu choisis de combler cette lacune, c\u2019est ton droit \u2014 le pass\u00e9 a un prix.",
    penaltyScale: "Bar\u00e8me de rattrapage",
    amountDue: "MONTANT D\u00db",
    forCatchup: "de rattrapage",
    penaltyPhilosophy: "L\u2019id\u00e9e derri\u00e8re ces sanctions n\u2019est pas de gagner de l\u2019argent, mais de te rappeler qu\u2019on ne peut pas revenir dans le pass\u00e9. Chaque jour compte.",
    ignore: "Ignorer",
    pay: "Payer",
    processing: "Traitement\u2026",
    accessUnlocked: "Acc\u00e8s d\u00e9verrouill\u00e9",
    /* Entry */
    newEntry: "Nouvelle entr\u00e9e",
    writeHere: "\u00c9cris ton histoire ici\u2026",
    text: "Texte",
    voice: "Vocal",
    recording: "Enregistrement",
    save: "Enregistrer",
    mood: "Humeur",
    category: "Cat\u00e9gorie",
    aiAssistant: "Assistant IA",
    correct: "Corriger",
    rephrase: "Reformuler",
    develop: "D\u00e9velopper",
    summarize: "R\u00e9sumer",
    insertSuggestion: "Ins\u00e9rer la suggestion",
    /* Notifications */
    notifications: "Notifications",
    reminderSettings: "R\u00e9glages rappels",
    wakeUpTime: "Heure de r\u00e9veil",
    periodicReminder: "Rappel p\u00e9riodique",
    every: "Toutes les",
    hours: "heures",
    eveningReminder: "Rappel du soir",
    /* Subscription */
    freeTrial: "3 jours d\u2019essai gratuit",
    monthly: "Mensuel",
    yearly: "Annuel",
    subscribe: "S\u2019abonner",
    perMonth: "/mois",
    perYear: "/an",
    saving: "d\u2019\u00e9conomie",
    /* Moods */
    moodInspired: "Inspir\u00e9",
    moodCalm: "Calme",
    moodPeaceful: "Paisible",
    moodGrateful: "Reconnaissant",
    moodDetermined: "D\u00e9termin\u00e9",
    moodHopeful: "Plein d\u2019espoir",
    moodHappy: "Heureux",
    moodReflective: "Pensif",
    moodSad: "Triste",
    moodAnxious: "Anxieux",
    moodExcited: "Excit\u00e9",
    moodTired: "Fatigu\u00e9",
    /* Months */
    months: ["Janvier","F\u00e9vrier","Mars","Avril","Mai","Juin","Juillet","Ao\u00fbt","Septembre","Octobre","Novembre","D\u00e9cembre"],
    days: ["L","M","M","J","V","S","D"],
  },

  /* ===== ENGLISH ===== */
  en: {
    slogan: "Every day, own your story.",
    slogan2: "Your story. Your voice. For eternity.",
    myStory: "My Story",
    findStory: "Find a story",
    today: "Today",
    yesterday: "Yesterday",
    storyWritten: "Story written",
    seeAll: "See all",
    noStoryDay: "No story on this day",
    startStory: "Start your story",
    daysMissed: "day without writing",
    daysMissedPlural: "days without writing",
    catchUp: "Catch up before it\u2019s too late",
    catReflexions: "Reflections",
    catConseils: "Advice",
    catMemos: "Memos",
    catGratitude: "Gratitude",
    navJournal: "Journal",
    navPortrait: "Portrait",
    navHistory: "Story",
    navDNA: "My DNA",
    navSepulture: "Memorial",
    myPortrait: "My Portrait",
    portraitSub: "Your face through time \u00b7 your evolution",
    annualPhoto: "ANNUAL PHOTO",
    annualPhotoDesc: "Every January 1st, take your official photo. This face will represent this year in your story and on your memorial.",
    yearCurrent: "Current year",
    jan1: "January 1st",
    dec31: "December 31st",
    photoTaken: "\u2713 Photo taken",
    waiting: "Pending",
    portraitForever: "This face will accompany your story forever. Those who visit your memorial will see the evolution of your life, year after year.",
    prevYears: "Previous years",
    yearClosed: "\u2713 Closed",
    dailyPhotos: "DAILY VISUAL JOURNAL",
    dailyPhotosDesc: "Every day, capture your face morning and evening. Learn to know yourself, to discover yourself, to observe the differences.",
    morning: "Morning",
    evening: "Evening",
    taken: "\u2713 Taken",
    thisMorning: "This morning",
    thisEvening: "This evening",
    beforeSleep: "Before sleep",
    capture: "Capture",
    compare: "Compare",
    lastDays: "Recent days",
    photoTip: "The morning photo captures who you are at dawn. The evening one shows what the day made of you. Over time, you\u2019ll see your transformation.",
    myHistory: "My Story",
    myDNA: "My DNA",
    mySepulture: "My Memorial",
    sepSub: "Your public monument \u00b7 what you\u2019ll leave the world",
    publicProfile: "Public profile",
    privateProfile: "Private profile",
    visibleCemetery: "Visible in the virtual cemetery",
    onlyYou: "Only you can see",
    chooseCategory: "Choose your category",
    chooseCatDesc: "Your category determines the color of your memorial and how long your memory will remain accessible to the world.",
    popularVote: "Popular vote",
    voteForLife: "Vote for this life",
    voteRecorded: "\u2713 Vote recorded",
    legendGoal: "Legend = 10,000",
    inactivity: "If a user is inactive for 2 years, their profile will automatically become public in the virtual cemetery with their best photo.",
    visitCemetery: "Visit the virtual cemetery",
    choose: "Choose",
    entries: "Entries",
    years: "Years",
    votes: "Votes",
    readers: "Readers",
    cemetery: "Virtual Cemetery",
    cemeterySub: "Those who wrote their own story",
    cemeteryIntro: "Here rest the memories of those who chose never to be forgotten. Their story, told by themselves.",
    noProfileCat: "No profile in this category",
    commun: "Common",
    rare: "Rare",
    legendaire: "Legendary",
    eternel: "Eternal",
    dur30: "30 years",
    dur50: "50 years",
    dur100: "100 years",
    durForever: "Forever",
    descCommun: "Your memory stays accessible for 30 years.",
    descRare: "Your story outlasts your generation.",
    descLegendaire: "Your story spans an entire century.",
    descEternel: "Your memory will never fade.",
    oneDayMissed: "One day missed",
    daysMissedTitle: "days missed",
    penaltyIntro: "You can\u2019t go back in time. But if you choose to fill this gap, it\u2019s your right \u2014 the past has a price.",
    penaltyScale: "Catch-up pricing",
    amountDue: "AMOUNT DUE",
    forCatchup: "catch-up",
    penaltyPhilosophy: "The idea behind these penalties isn\u2019t to make money, but to remind you that you can\u2019t go back in time. Every day counts.",
    ignore: "Ignore",
    pay: "Pay",
    processing: "Processing\u2026",
    accessUnlocked: "Access unlocked",
    newEntry: "New entry",
    writeHere: "Write your story here\u2026",
    text: "Text",
    voice: "Voice",
    recording: "Recording",
    save: "Save",
    mood: "Mood",
    category: "Category",
    aiAssistant: "AI Assistant",
    correct: "Correct",
    rephrase: "Rephrase",
    develop: "Expand",
    summarize: "Summarize",
    insertSuggestion: "Insert suggestion",
    notifications: "Notifications",
    reminderSettings: "Reminder settings",
    wakeUpTime: "Wake-up time",
    periodicReminder: "Periodic reminder",
    every: "Every",
    hours: "hours",
    eveningReminder: "Evening reminder",
    freeTrial: "3-day free trial",
    monthly: "Monthly",
    yearly: "Yearly",
    subscribe: "Subscribe",
    perMonth: "/month",
    perYear: "/year",
    saving: "savings",
    moodInspired: "Inspired",
    moodCalm: "Calm",
    moodPeaceful: "Peaceful",
    moodGrateful: "Grateful",
    moodDetermined: "Determined",
    moodHopeful: "Hopeful",
    moodHappy: "Happy",
    moodReflective: "Reflective",
    moodSad: "Sad",
    moodAnxious: "Anxious",
    moodExcited: "Excited",
    moodTired: "Tired",
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    days: ["M","T","W","T","F","S","S"],
  },

  /* ===== ESPA\u00d1OL ===== */
  es: {
    slogan: "Cada d\u00eda, adue\u00f1ate de tu historia.",
    slogan2: "Tu historia. Tu voz. Para la eternidad.",
    myStory: "Mi historia",
    findStory: "Buscar una historia",
    today: "Hoy",
    yesterday: "Ayer",
    storyWritten: "Historia escrita",
    seeAll: "Ver todo",
    noStoryDay: "Sin historia este d\u00eda",
    startStory: "Comienza tu historia",
    daysMissed: "d\u00eda sin escribir",
    daysMissedPlural: "d\u00edas sin escribir",
    catchUp: "Ponte al d\u00eda antes de que sea tarde",
    catReflexions: "Reflexiones",
    catConseils: "Consejos",
    catMemos: "Notas",
    catGratitude: "Gratitud",
    navJournal: "Diario",
    navPortrait: "Retrato",
    navHistory: "Historia",
    navDNA: "Mi ADN",
    navSepulture: "Memorial",
    myPortrait: "Mi Retrato",
    portraitSub: "Tu rostro a trav\u00e9s del tiempo",
    annualPhoto: "FOTO ANUAL",
    annualPhotoDesc: "Cada 1 de enero, toma tu foto oficial. Este rostro representar\u00e1 este a\u00f1o en tu historia.",
    yearCurrent: "A\u00f1o actual",
    jan1: "1 de Enero",
    dec31: "31 de Diciembre",
    photoTaken: "\u2713 Foto tomada",
    waiting: "Pendiente",
    portraitForever: "Este rostro acompa\u00f1ar\u00e1 tu historia para siempre.",
    prevYears: "A\u00f1os anteriores",
    yearClosed: "\u2713 Cerrado",
    dailyPhotos: "DIARIO VISUAL DIARIO",
    dailyPhotosDesc: "Cada d\u00eda, captura tu rostro ma\u00f1ana y noche.",
    morning: "Ma\u00f1ana",
    evening: "Noche",
    taken: "\u2713 Tomada",
    thisMorning: "Esta ma\u00f1ana",
    thisEvening: "Esta noche",
    beforeSleep: "Antes de dormir",
    capture: "Capturar",
    compare: "Comparar",
    lastDays: "\u00daltimos d\u00edas",
    photoTip: "La foto de la ma\u00f1ana captura qui\u00e9n eres al despertar. La de la noche muestra lo que el d\u00eda hizo de ti.",
    myHistory: "Mi Historia",
    myDNA: "Mi ADN",
    mySepulture: "Mi Memorial",
    sepSub: "Tu monumento p\u00fablico",
    publicProfile: "Perfil p\u00fablico",
    privateProfile: "Perfil privado",
    visibleCemetery: "Visible en el cementerio virtual",
    onlyYou: "Solo t\u00fa puedes ver",
    chooseCategory: "Elige tu categor\u00eda",
    chooseCatDesc: "Tu categor\u00eda determina el color de tu memorial y cu\u00e1nto tiempo tu memoria ser\u00e1 accesible.",
    popularVote: "Voto popular",
    voteForLife: "Votar por esta vida",
    voteRecorded: "\u2713 Voto registrado",
    legendGoal: "Leyenda = 10.000",
    inactivity: "Si un usuario pasa 2 a\u00f1os sin actividad, su perfil se har\u00e1 p\u00fablico autom\u00e1ticamente.",
    visitCemetery: "Visitar el cementerio virtual",
    choose: "Elegir",
    entries: "Entradas",
    years: "A\u00f1os",
    votes: "Votos",
    readers: "Lectores",
    cemetery: "Cementerio virtual",
    cemeterySub: "Los que escribieron su propia historia",
    cemeteryIntro: "Aqu\u00ed descansan los recuerdos de quienes eligieron no ser olvidados.",
    noProfileCat: "Sin perfiles en esta categor\u00eda",
    commun: "Com\u00fan",
    rare: "Raro",
    legendaire: "Legendario",
    eternel: "Eterno",
    dur30: "30 a\u00f1os",
    dur50: "50 a\u00f1os",
    dur100: "100 a\u00f1os",
    durForever: "Para siempre",
    descCommun: "Tu memoria accesible durante 30 a\u00f1os.",
    descRare: "Tu historia supera tu generaci\u00f3n.",
    descLegendaire: "Tu historia atraviesa un siglo entero.",
    descEternel: "Tu memoria nunca se apagar\u00e1.",
    oneDayMissed: "Un d\u00eda perdido",
    daysMissedTitle: "d\u00edas perdidos",
    penaltyIntro: "No se puede volver al pasado. Pero si eliges llenar este vac\u00edo, es tu derecho.",
    penaltyScale: "Tabla de recuperaci\u00f3n",
    amountDue: "MONTO DEBIDO",
    forCatchup: "de recuperaci\u00f3n",
    penaltyPhilosophy: "La idea no es ganar dinero, sino recordarte que no puedes volver al pasado. Cada d\u00eda cuenta.",
    ignore: "Ignorar",
    pay: "Pagar",
    processing: "Procesando\u2026",
    accessUnlocked: "Acceso desbloqueado",
    newEntry: "Nueva entrada",
    writeHere: "Escribe tu historia aqu\u00ed\u2026",
    text: "Texto",
    voice: "Voz",
    recording: "Grabando",
    save: "Guardar",
    mood: "Estado",
    category: "Categor\u00eda",
    aiAssistant: "Asistente IA",
    correct: "Corregir",
    rephrase: "Reformular",
    develop: "Desarrollar",
    summarize: "Resumir",
    insertSuggestion: "Insertar sugerencia",
    notifications: "Notificaciones",
    reminderSettings: "Ajustes de recordatorio",
    wakeUpTime: "Hora de despertar",
    periodicReminder: "Recordatorio peri\u00f3dico",
    every: "Cada",
    hours: "horas",
    eveningReminder: "Recordatorio nocturno",
    freeTrial: "3 d\u00edas de prueba gratis",
    monthly: "Mensual",
    yearly: "Anual",
    subscribe: "Suscribirse",
    perMonth: "/mes",
    perYear: "/a\u00f1o",
    saving: "de ahorro",
    moodInspired: "Inspirado", moodCalm: "Tranquilo", moodPeaceful: "Sereno", moodGrateful: "Agradecido",
    moodDetermined: "Determinado", moodHopeful: "Esperanzado", moodHappy: "Feliz", moodReflective: "Pensativo",
    moodSad: "Triste", moodAnxious: "Ansioso", moodExcited: "Emocionado", moodTired: "Cansado",
    months: ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
    days: ["L","M","M","J","V","S","D"],
  },

  /* ===== PORTUGU\u00caS ===== */
  pt: {
    slogan: "Cada dia, aproprie-se da sua hist\u00f3ria.",
    slogan2: "Sua hist\u00f3ria. Sua voz. Para a eternidade.",
    myStory: "Minha hist\u00f3ria",
    findStory: "Encontrar uma hist\u00f3ria",
    today: "Hoje", yesterday: "Ontem",
    storyWritten: "Hist\u00f3ria escrita", seeAll: "Ver tudo",
    noStoryDay: "Sem hist\u00f3ria neste dia", startStory: "Comece sua hist\u00f3ria",
    daysMissed: "dia sem escrever", daysMissedPlural: "dias sem escrever",
    catchUp: "Recupere antes que seja tarde",
    catReflexions: "Reflex\u00f5es", catConseils: "Conselhos", catMemos: "Notas", catGratitude: "Gratid\u00e3o",
    navJournal: "Di\u00e1rio", navPortrait: "Retrato", navHistory: "Hist\u00f3ria", navDNA: "Meu DNA", navSepulture: "Memorial",
    myPortrait: "Meu Retrato", portraitSub: "Seu rosto atrav\u00e9s do tempo",
    annualPhoto: "FOTO ANUAL", annualPhotoDesc: "Todo 1\u00ba de janeiro, tire sua foto oficial.",
    yearCurrent: "Ano atual", jan1: "1\u00ba de Janeiro", dec31: "31 de Dezembro",
    photoTaken: "\u2713 Foto tirada", waiting: "Pendente",
    portraitForever: "Este rosto acompanhar\u00e1 sua hist\u00f3ria para sempre.",
    prevYears: "Anos anteriores", yearClosed: "\u2713 Encerrado",
    dailyPhotos: "DI\u00c1RIO VISUAL DI\u00c1RIO", dailyPhotosDesc: "Capture seu rosto de manh\u00e3 e \u00e0 noite.",
    morning: "Manh\u00e3", evening: "Noite", taken: "\u2713 Tirada",
    thisMorning: "Esta manh\u00e3", thisEvening: "Esta noite", beforeSleep: "Antes de dormir",
    capture: "Capturar", compare: "Comparar", lastDays: "\u00daltimos dias",
    photoTip: "A foto da manh\u00e3 captura quem voc\u00ea \u00e9 ao acordar. A da noite mostra o que o dia fez de voc\u00ea.",
    myHistory: "Minha Hist\u00f3ria", myDNA: "Meu DNA",
    mySepulture: "Meu Memorial", sepSub: "Seu monumento p\u00fablico",
    publicProfile: "Perfil p\u00fablico", privateProfile: "Perfil privado",
    visibleCemetery: "Vis\u00edvel no cemit\u00e9rio virtual", onlyYou: "S\u00f3 voc\u00ea pode ver",
    chooseCategory: "Escolha sua categoria", chooseCatDesc: "Sua categoria determina a cor do seu memorial.",
    popularVote: "Voto popular", voteForLife: "Votar por esta vida", voteRecorded: "\u2713 Voto registrado",
    legendGoal: "Lenda = 10.000",
    inactivity: "Se inativo por 2 anos, o perfil se torna p\u00fablico automaticamente.",
    visitCemetery: "Visitar o cemit\u00e9rio virtual", choose: "Escolher",
    entries: "Entradas", years: "Anos", votes: "Votos", readers: "Leitores",
    cemetery: "Cemit\u00e9rio virtual", cemeterySub: "Os que escreveram sua pr\u00f3pria hist\u00f3ria",
    cemeteryIntro: "Aqui repousam as mem\u00f3rias de quem escolheu nunca ser esquecido.",
    noProfileCat: "Sem perfis nesta categoria",
    commun: "Comum", rare: "Raro", legendaire: "Lend\u00e1rio", eternel: "Eterno",
    dur30: "30 anos", dur50: "50 anos", dur100: "100 anos", durForever: "Para sempre",
    descCommun: "Sua mem\u00f3ria acess\u00edvel por 30 anos.", descRare: "Sua hist\u00f3ria supera sua gera\u00e7\u00e3o.",
    descLegendaire: "Sua hist\u00f3ria atravessa um s\u00e9culo.", descEternel: "Sua mem\u00f3ria nunca se apagar\u00e1.",
    oneDayMissed: "Um dia perdido", daysMissedTitle: "dias perdidos",
    penaltyIntro: "N\u00e3o se pode voltar ao passado.", penaltyScale: "Tabela de recupera\u00e7\u00e3o",
    amountDue: "VALOR DEVIDO", forCatchup: "de recupera\u00e7\u00e3o",
    penaltyPhilosophy: "A ideia n\u00e3o \u00e9 ganhar dinheiro, mas lembrar que cada dia conta.",
    ignore: "Ignorar", pay: "Pagar", processing: "Processando\u2026", accessUnlocked: "Acesso desbloqueado",
    newEntry: "Nova entrada", writeHere: "Escreva sua hist\u00f3ria aqui\u2026",
    text: "Texto", voice: "Voz", recording: "Gravando", save: "Salvar",
    mood: "Humor", category: "Categoria",
    aiAssistant: "Assistente IA", correct: "Corrigir", rephrase: "Reformular", develop: "Desenvolver", summarize: "Resumir",
    insertSuggestion: "Inserir sugest\u00e3o",
    notifications: "Notifica\u00e7\u00f5es", reminderSettings: "Configura\u00e7\u00f5es de lembrete",
    wakeUpTime: "Hora de acordar", periodicReminder: "Lembrete peri\u00f3dico",
    every: "A cada", hours: "horas", eveningReminder: "Lembrete noturno",
    freeTrial: "3 dias gr\u00e1tis", monthly: "Mensal", yearly: "Anual", subscribe: "Assinar",
    perMonth: "/m\u00eas", perYear: "/ano", saving: "de economia",
    moodInspired: "Inspirado", moodCalm: "Calmo", moodPeaceful: "Sereno", moodGrateful: "Grato",
    moodDetermined: "Determinado", moodHopeful: "Esperan\u00e7oso", moodHappy: "Feliz", moodReflective: "Pensativo",
    moodSad: "Triste", moodAnxious: "Ansioso", moodExcited: "Animado", moodTired: "Cansado",
    months: ["Janeiro","Fevereiro","Mar\u00e7o","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],
    days: ["S","T","Q","Q","S","S","D"],
  },

  /* ===== DEUTSCH ===== */
  de: {
    slogan: "Jeden Tag, schreibe deine Geschichte.",
    slogan2: "Deine Geschichte. Deine Stimme. F\u00fcr die Ewigkeit.",
    myStory: "Meine Geschichte", findStory: "Geschichte finden",
    today: "Heute", yesterday: "Gestern",
    storyWritten: "Geschichte geschrieben", seeAll: "Alle anzeigen",
    noStoryDay: "Keine Geschichte an diesem Tag", startStory: "Beginne deine Geschichte",
    daysMissed: "Tag ohne Schreiben", daysMissedPlural: "Tage ohne Schreiben",
    catchUp: "Aufholen bevor es zu sp\u00e4t ist",
    catReflexions: "Reflexionen", catConseils: "Ratschl\u00e4ge", catMemos: "Notizen", catGratitude: "Dankbarkeit",
    navJournal: "Journal", navPortrait: "Portr\u00e4t", navHistory: "Geschichte", navDNA: "Meine DNA", navSepulture: "Denkmal",
    entries: "Eintr\u00e4ge", years: "Jahre", votes: "Stimmen", readers: "Leser",
    commun: "Gew\u00f6hnlich", rare: "Selten", legendaire: "Legend\u00e4r", eternel: "Ewig",
    dur30: "30 Jahre", dur50: "50 Jahre", dur100: "100 Jahre", durForever: "F\u00fcr immer",
    ignore: "Ignorieren", pay: "Bezahlen", save: "Speichern", choose: "W\u00e4hlen",
    text: "Text", voice: "Stimme", mood: "Stimmung", category: "Kategorie",
    monthly: "Monatlich", yearly: "J\u00e4hrlich", subscribe: "Abonnieren",
    perMonth: "/Monat", perYear: "/Jahr",
    months: ["Januar","Februar","M\u00e4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
    days: ["M","D","M","D","F","S","S"],
  },

  /* ===== ITALIANO ===== */
  it: {
    slogan: "Ogni giorno, fai tua la tua storia.",
    slogan2: "La tua storia. La tua voce. Per l\u2019eternit\u00e0.",
    myStory: "La mia storia", findStory: "Trova una storia",
    today: "Oggi", yesterday: "Ieri",
    storyWritten: "Storia scritta", seeAll: "Vedi tutto",
    noStoryDay: "Nessuna storia oggi", startStory: "Inizia la tua storia",
    daysMissed: "giorno senza scrivere", daysMissedPlural: "giorni senza scrivere",
    catchUp: "Recupera prima che sia troppo tardi",
    catReflexions: "Riflessioni", catConseils: "Consigli", catMemos: "Note", catGratitude: "Gratitudine",
    navJournal: "Diario", navPortrait: "Ritratto", navHistory: "Storia", navDNA: "Il mio DNA", navSepulture: "Memoriale",
    entries: "Voci", years: "Anni", votes: "Voti", readers: "Lettori",
    commun: "Comune", rare: "Raro", legendaire: "Leggendario", eternel: "Eterno",
    dur30: "30 anni", dur50: "50 anni", dur100: "100 anni", durForever: "Per sempre",
    ignore: "Ignora", pay: "Paga", save: "Salva", choose: "Scegli",
    text: "Testo", voice: "Voce", mood: "Umore", category: "Categoria",
    monthly: "Mensile", yearly: "Annuale", subscribe: "Abbonati",
    months: ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"],
    days: ["L","M","M","G","V","S","D"],
  },

  /* ===== T\u00dcRK\u00c7E ===== */
  tr: {
    slogan: "Her g\u00fcn, hikayene sahip \u00e7\u0131k.",
    slogan2: "Senin hikayen. Senin sesin. Sonsuza dek.",
    myStory: "Hikayem", findStory: "Hikaye bul",
    today: "Bug\u00fcn", yesterday: "D\u00fcn",
    catReflexions: "D\u00fc\u015f\u00fcnceler", catConseils: "Tavsiyeler", catMemos: "Notlar", catGratitude: "Minnet",
    navJournal: "G\u00fcnl\u00fck", navPortrait: "Portre", navHistory: "Hikaye", navDNA: "DNA\u2019m", navSepulture: "An\u0131t",
    entries: "Giri\u015fler", years: "Y\u0131llar", votes: "Oylar", readers: "Okuyucular",
    commun: "S\u0131radan", rare: "Nadir", legendaire: "Efsanevi", eternel: "Ebedi",
    dur30: "30 y\u0131l", dur50: "50 y\u0131l", dur100: "100 y\u0131l", durForever: "Sonsuza dek",
    ignore: "Yoksay", pay: "\u00d6de", save: "Kaydet", choose: "Se\u00e7",
    months: ["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\u00fcl","Ekim","Kas\u0131m","Aral\u0131k"],
    days: ["P","S","\u00c7","P","C","C","P"],
  },

  /* ===== \u0420\u0423\u0421\u0421\u041a\u0418\u0419 ===== */
  ru: {
    slogan: "\u041a\u0430\u0436\u0434\u044b\u0439 \u0434\u0435\u043d\u044c \u043f\u0438\u0448\u0438 \u0441\u0432\u043e\u044e \u0438\u0441\u0442\u043e\u0440\u0438\u044e.",
    slogan2: "\u0422\u0432\u043e\u044f \u0438\u0441\u0442\u043e\u0440\u0438\u044f. \u0422\u0432\u043e\u0439 \u0433\u043e\u043b\u043e\u0441. \u041d\u0430\u0432\u0435\u0447\u043d\u043e.",
    myStory: "\u041c\u043e\u044f \u0438\u0441\u0442\u043e\u0440\u0438\u044f", findStory: "\u041d\u0430\u0439\u0442\u0438 \u0438\u0441\u0442\u043e\u0440\u0438\u044e",
    today: "\u0421\u0435\u0433\u043e\u0434\u043d\u044f", yesterday: "\u0412\u0447\u0435\u0440\u0430",
    catReflexions: "\u0420\u0430\u0437\u043c\u044b\u0448\u043b\u0435\u043d\u0438\u044f", catConseils: "\u0421\u043e\u0432\u0435\u0442\u044b", catMemos: "\u0417\u0430\u043c\u0435\u0442\u043a\u0438", catGratitude: "\u0411\u043b\u0430\u0433\u043e\u0434\u0430\u0440\u043d\u043e\u0441\u0442\u044c",
    navJournal: "\u0414\u043d\u0435\u0432\u043d\u0438\u043a", navPortrait: "\u041f\u043e\u0440\u0442\u0440\u0435\u0442", navHistory: "\u0418\u0441\u0442\u043e\u0440\u0438\u044f", navDNA: "\u041c\u043e\u0439 \u0414\u041d\u041a", navSepulture: "\u041f\u0430\u043c\u044f\u0442\u043d\u0438\u043a",
    commun: "\u041e\u0431\u044b\u0447\u043d\u044b\u0439", rare: "\u0420\u0435\u0434\u043a\u0438\u0439", legendaire: "\u041b\u0435\u0433\u0435\u043d\u0434\u0430\u0440\u043d\u044b\u0439", eternel: "\u0412\u0435\u0447\u043d\u044b\u0439",
    ignore: "\u0418\u0433\u043d\u043e\u0440\u0438\u0440\u043e\u0432\u0430\u0442\u044c", pay: "\u041e\u043f\u043b\u0430\u0442\u0438\u0442\u044c", save: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c",
    months: ["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],
    days: ["\u041f\u043d","\u0412\u0442","\u0421\u0440","\u0427\u0442","\u041f\u0442","\u0421\u0431","\u0412\u0441"],
  },

  /* ===== \u4e2d\u6587 ===== */
  zh: {
    slogan: "\u6bcf\u4e00\u5929\uff0c\u4e66\u5199\u4f60\u7684\u6545\u4e8b\u3002",
    slogan2: "\u4f60\u7684\u6545\u4e8b\u3002\u4f60\u7684\u58f0\u97f3\u3002\u6c38\u6052\u3002",
    myStory: "\u6211\u7684\u6545\u4e8b", findStory: "\u67e5\u627e\u6545\u4e8b",
    today: "\u4eca\u5929", yesterday: "\u6628\u5929",
    catReflexions: "\u601d\u8003", catConseils: "\u5efa\u8bae", catMemos: "\u5907\u5fd8", catGratitude: "\u611f\u6069",
    navJournal: "\u65e5\u8bb0", navPortrait: "\u8096\u50cf", navHistory: "\u6545\u4e8b", navDNA: "\u6211\u7684DNA", navSepulture: "\u7eaa\u5ff5\u7891",
    commun: "\u666e\u901a", rare: "\u7a00\u6709", legendaire: "\u4f20\u5947", eternel: "\u6c38\u6052",
    ignore: "\u5ffd\u7565", pay: "\u652f\u4ed8", save: "\u4fdd\u5b58",
    months: ["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],
    days: ["\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d","\u65e5"],
  },

  /* ===== \u65e5\u672c\u8a9e ===== */
  ja: {
    slogan: "\u6bce\u65e5\u3001\u81ea\u5206\u306e\u7269\u8a9e\u3092\u66f8\u3053\u3046\u3002",
    slogan2: "\u3042\u306a\u305f\u306e\u7269\u8a9e\u3002\u3042\u306a\u305f\u306e\u58f0\u3002\u6c38\u9060\u306b\u3002",
    myStory: "\u79c1\u306e\u7269\u8a9e", findStory: "\u7269\u8a9e\u3092\u63a2\u3059",
    today: "\u4eca\u65e5", yesterday: "\u6628\u65e5",
    catReflexions: "\u7701\u5bdf", catConseils: "\u30a2\u30c9\u30d0\u30a4\u30b9", catMemos: "\u30e1\u30e2", catGratitude: "\u611f\u8b1d",
    navJournal: "\u65e5\u8a18", navPortrait: "\u30dd\u30fc\u30c8\u30ec\u30fc\u30c8", navHistory: "\u7269\u8a9e", navDNA: "\u79c1\u306eDNA", navSepulture: "\u8a18\u5ff5\u7891",
    commun: "\u666e\u901a", rare: "\u30ec\u30a2", legendaire: "\u4f1d\u8aac", eternel: "\u6c38\u9060",
    ignore: "\u7121\u8996", pay: "\u652f\u6255\u3046", save: "\u4fdd\u5b58",
    months: ["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],
    days: ["\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f","\u65e5"],
  },

  /* ===== \ud55c\uad6d\uc5b4 ===== */
  ko: {
    slogan: "\ub9e4\uc77c, \ub2f9\uc2e0\uc758 \uc774\uc57c\uae30\ub97c \uc4f0\uc138\uc694.",
    slogan2: "\ub2f9\uc2e0\uc758 \uc774\uc57c\uae30. \ub2f9\uc2e0\uc758 \ubaa9\uc18c\ub9ac. \uc601\uc6d0\ud788.",
    myStory: "\ub0b4 \uc774\uc57c\uae30", findStory: "\uc774\uc57c\uae30 \ucc3e\uae30",
    today: "\uc624\ub298", yesterday: "\uc5b4\uc81c",
    catReflexions: "\uc131\ucc30", catConseils: "\uc870\uc5b8", catMemos: "\uba54\ubaa8", catGratitude: "\uac10\uc0ac",
    navJournal: "\uc77c\uae30", navPortrait: "\ucd08\uc0c1", navHistory: "\uc774\uc57c\uae30", navDNA: "\ub098\uc758 DNA", navSepulture: "\uae30\ub150\ube44",
    commun: "\uc77c\ubc18", rare: "\ud76c\uadc0", legendaire: "\uc804\uc124", eternel: "\uc601\uc6d0",
    ignore: "\ubb34\uc2dc", pay: "\uacb0\uc81c", save: "\uc800\uc7a5",
    months: ["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],
    days: ["\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0","\uc77c"],
  },

  /* ===== \u0627\u0644\u0639\u0631\u0628\u064a\u0629 ===== */
  ar: {
    slogan: "\u0643\u0644 \u064a\u0648\u0645\u060c \u0627\u0643\u062a\u0628 \u0642\u0635\u062a\u0643.",
    slogan2: "\u0642\u0635\u062a\u0643. \u0635\u0648\u062a\u0643. \u0625\u0644\u0649 \u0627\u0644\u0623\u0628\u062f.",
    myStory: "\u0642\u0635\u062a\u064a", findStory: "\u0627\u0628\u062d\u062b \u0639\u0646 \u0642\u0635\u0629",
    today: "\u0627\u0644\u064a\u0648\u0645", yesterday: "\u0623\u0645\u0633",
    catReflexions: "\u062a\u0623\u0645\u0644\u0627\u062a", catConseils: "\u0646\u0635\u0627\u0626\u062d", catMemos: "\u0645\u0644\u0627\u062d\u0638\u0627\u062a", catGratitude: "\u0627\u0645\u062a\u0646\u0627\u0646",
    navJournal: "\u064a\u0648\u0645\u064a\u0627\u062a", navPortrait: "\u0635\u0648\u0631\u0629", navHistory: "\u0642\u0635\u0629", navDNA: "DNA", navSepulture: "\u0646\u0635\u0628",
    commun: "\u0639\u0627\u062f\u064a", rare: "\u0646\u0627\u062f\u0631", legendaire: "\u0623\u0633\u0637\u0648\u0631\u064a", eternel: "\u0623\u0628\u062f\u064a",
    ignore: "\u062a\u062c\u0627\u0647\u0644", pay: "\u0627\u062f\u0641\u0639", save: "\u062d\u0641\u0638",
    months: ["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],
    days: ["\u0627\u062b","\u062b\u0644","\u0623\u0631","\u062e\u0645","\u062c\u0645","\u0633\u0628","\u0623\u062d"],
  },

  /* ===== \u0939\u093f\u0928\u094d\u0926\u0940 ===== */
  hi: {
    slogan: "\u0939\u0930 \u0926\u093f\u0928, \u0905\u092a\u0928\u0940 \u0915\u0939\u0928\u0940 \u0932\u093f\u0916\u094b\u0964",
    slogan2: "\u0906\u092a\u0915\u0940 \u0915\u0939\u0928\u0940\u0964 \u0906\u092a\u0915\u0940 \u0906\u0935\u093e\u091c\u093c\u0964 \u0939\u092e\u0947\u0936\u093e \u0915\u0947 \u0932\u093f\u090f\u0964",
    myStory: "\u092e\u0947\u0930\u0940 \u0915\u0939\u0928\u0940", findStory: "\u0915\u0939\u0928\u0940 \u0916\u094b\u091c\u0947\u0902",
    today: "\u0906\u091c", yesterday: "\u0915\u0932",
    catReflexions: "\u0935\u093f\u091a\u093e\u0930", catConseils: "\u0938\u0932\u093e\u0939", catMemos: "\u0928\u094b\u091f\u094d\u0938", catGratitude: "\u0906\u092d\u093e\u0930",
    navJournal: "\u0921\u093e\u092f\u0930\u0940", navPortrait: "\u091a\u093f\u0924\u094d\u0930", navHistory: "\u0915\u0939\u093e\u0928\u0940", navDNA: "\u092e\u0947\u0930\u093e DNA", navSepulture: "\u0938\u094d\u092e\u093e\u0930\u0915",
    commun: "\u0938\u093e\u092e\u093e\u0928\u094d\u092f", rare: "\u0926\u0941\u0930\u094d\u0932\u092d", legendaire: "\u092a\u094c\u0930\u093e\u0923\u093f\u0915", eternel: "\u0936\u093e\u0936\u094d\u0935\u0924",
    ignore: "\u0905\u0928\u0926\u0947\u0916\u093e", pay: "\u092d\u0941\u0917\u0924\u093e\u0928", save: "\u0938\u0939\u0947\u091c\u0947\u0902",
    months: ["\u091c\u0928\u0935\u0930\u0940","\u092b\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],
    days: ["\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936\u0928","\u0930\u0935"],
  },

  /* ===== KISWAHILI ===== */
  sw: {
    slogan: "Kila siku, andika hadithi yako.",
    slogan2: "Hadithi yako. Sauti yako. Milele.",
    myStory: "Hadithi yangu", findStory: "Tafuta hadithi",
    today: "Leo", yesterday: "Jana",
    catReflexions: "Tafakuri", catConseils: "Ushauri", catMemos: "Kumbuka", catGratitude: "Shukrani",
    navJournal: "Jarida", navPortrait: "Picha", navHistory: "Hadithi", navDNA: "DNA yangu", navSepulture: "Kaburi",
    commun: "Kawaida", rare: "Nadra", legendaire: "Hadithi", eternel: "Milele",
    ignore: "Puuza", pay: "Lipa", save: "Hifadhi",
    months: ["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],
    days: ["J","J","J","A","I","J","J"],
  },

  /* ===== NEDERLANDS ===== */
  nl: {
    slogan: "Elke dag, schrijf je eigen verhaal.",
    slogan2: "Jouw verhaal. Jouw stem. Voor de eeuwigheid.",
    myStory: "Mijn verhaal", findStory: "Verhaal zoeken",
    today: "Vandaag", yesterday: "Gisteren",
    catReflexions: "Reflecties", catConseils: "Adviezen", catMemos: "Notities", catGratitude: "Dankbaarheid",
    navJournal: "Dagboek", navPortrait: "Portret", navHistory: "Verhaal", navDNA: "Mijn DNA", navSepulture: "Monument",
    commun: "Gewoon", rare: "Zeldzaam", legendaire: "Legendarisch", eternel: "Eeuwig",
    ignore: "Negeren", pay: "Betalen", save: "Opslaan",
    months: ["Januari","Februari","Maart","April","Mei","Juni","Juli","Augustus","September","Oktober","November","December"],
    days: ["M","D","W","D","V","Z","Z"],
  },

  /* ===== POLSKI ===== */
  pl: {
    slogan: "Ka\u017cdego dnia, pisz swoj\u0105 histori\u0119.",
    slogan2: "Twoja historia. Tw\u00f3j g\u0142os. Na wieczno\u015b\u0107.",
    myStory: "Moja historia", findStory: "Znajd\u017a histori\u0119",
    today: "Dzisiaj", yesterday: "Wczoraj",
    catReflexions: "Refleksje", catConseils: "Porady", catMemos: "Notatki", catGratitude: "Wdzi\u0119czno\u015b\u0107",
    navJournal: "Dziennik", navPortrait: "Portret", navHistory: "Historia", navDNA: "Moje DNA", navSepulture: "Pomnik",
    commun: "Zwyk\u0142y", rare: "Rzadki", legendaire: "Legendarny", eternel: "Wieczny",
    ignore: "Ignoruj", pay: "Zap\u0142a\u0107", save: "Zapisz",
    months: ["Stycze\u0144","Luty","Marzec","Kwiecie\u0144","Maj","Czerwiec","Lipiec","Sierpie\u0144","Wrzesie\u0144","Pa\u017adziernik","Listopad","Grudzie\u0144"],
    days: ["Pn","Wt","\u015ar","Cz","Pt","Sb","Nd"],
  },
};

/* ===== i18n ENGINE ===== */
var _currentLang = "fr";

function detectLang() {
  var stored = localStorage.getItem("dn_lang");
  if (stored && TRANSLATIONS[stored]) return stored;
  var nav = (navigator.language || navigator.userLanguage || "fr").split("-")[0].toLowerCase();
  return TRANSLATIONS[nav] ? nav : "fr";
}

function setLang(code) {
  _currentLang = code;
  localStorage.setItem("dn_lang", code);
}

function t(key) {
  var val = TRANSLATIONS[_currentLang] && TRANSLATIONS[_currentLang][key];
  if (val !== undefined) return val;
  /* Fallback to French */
  return TRANSLATIONS.fr[key] || key;
}

/* Initialize on load */
_currentLang = detectLang();


// ── js/data.js ──────────────────────────────────────────────────
/* DailyNote — Sample Data */

const INIT_ENTRIES = [
  { id:1, date:"2025-04-15", time:"08:14", type:"text",  cat:"R\u00e9flexions", content:"Ce matin j\u2019ai r\u00e9alis\u00e9 que mes meilleures id\u00e9es viennent toujours lors de ma premi\u00e8re tasse de caf\u00e9. La vie s\u2019\u00e9crit dans les marges des matins calmes.", sealed:false, mood:"inspired" },
  { id:2, date:"2025-04-14", time:"21:00", type:"text",  cat:"Conseils",   content:"Ne jamais prendre de d\u00e9cisions importantes apr\u00e8s 21h. Le cerveau fatigu\u00e9 confond urgence et importance. Dormir est une strat\u00e9gie.", sealed:true, mood:"calm" },
  { id:3, date:"2025-04-14", time:"17:45", type:"voice", cat:"Gratitude",   content:"Vue depuis le bureau au coucher du soleil. Ces moments de beaut\u00e9 ordinaire m\u00e9ritent d\u2019\u00eatre captur\u00e9s. J\u2019ai ressenti une paix profonde\u2026", sealed:true, mood:"peaceful", duration:"1:23" },
  { id:4, date:"2025-04-12", time:"09:30", type:"text",  cat:"M\u00e9mos",      content:"Appeler Mama ce weekend. Les connexions humaines sont la vraie richesse \u2014 tout le reste n\u2019est que bruit.", sealed:true, mood:"grateful" },
  { id:5, date:"2025-04-10", time:"19:15", type:"voice", cat:"R\u00e9flexions", content:"Aujourd\u2019hui j\u2019ai compris que le courage n\u2019est pas l\u2019absence de peur mais la d\u00e9cision que quelque chose est plus important que la peur.", sealed:true, mood:"determined", duration:"2:05" },
  { id:6, date:"2025-01-01", time:"09:00", type:"text",  cat:"Gratitude",   content:"Ma photo du 1er janvier 2025. Une nouvelle page blanche. Cette ann\u00e9e, j\u2019\u00e9cris quelque chose qui comptera.", sealed:true, mood:"hopeful", isAnnualOpen:true },
];

const MOODS = [
  { id:"inspired",   emoji:"\u2728", label:"Inspir\u00e9" },
  { id:"calm",       emoji:"\uD83C\uDF3F", label:"Calme" },
  { id:"peaceful",   emoji:"\u2618\uFE0F", label:"Paisible" },
  { id:"grateful",   emoji:"\uD83D\uDE4F", label:"Reconnaissant" },
  { id:"determined", emoji:"\uD83D\uDCAA", label:"D\u00e9termin\u00e9" },
  { id:"hopeful",    emoji:"\uD83C\uDF1F", label:"Plein d\u2019espoir" },
  { id:"happy",      emoji:"\uD83D\uDE04", label:"Heureux" },
  { id:"reflective", emoji:"\uD83E\uDD14", label:"Pensif" },
  { id:"sad",        emoji:"\uD83D\uDE14", label:"Triste" },
  { id:"anxious",    emoji:"\uD83D\uDE1F", label:"Anxieux" },
  { id:"excited",    emoji:"\uD83D\uDE80", label:"Excit\u00e9" },
  { id:"tired",      emoji:"\uD83D\uDE34", label:"Fatigu\u00e9" },
];

const ANNUAL_PHOTOS = [
  { year:"2025", jan1:"taken", dec31:null,    emoji:"\uD83E\uDDD4\uD83C\uDFFF", note:"Photo du 1er janvier \u2014 d\u00e9buts de l\u2019ann\u00e9e." },
  { year:"2024", jan1:"taken", dec31:"taken", emoji:"\uD83D\uDC68\uD83C\uDFFF\u200D\uD83D\uDCBC", note:"Ann\u00e9e close. Chapitre termin\u00e9." },
  { year:"2023", jan1:"taken", dec31:"taken", emoji:"\uD83D\uDC68\uD83C\uDFFF",  note:"Ann\u00e9e close. Chapitre termin\u00e9." },
];

const DEMO_NOTIFS = [
  { id:1, type:"reminder",  title:"Il est temps de raconter ta journ\u00e9e", body:"Tu n\u2019as pas encore \u00e9crit aujourd\u2019hui. Prends 5 minutes pour capturer l\u2019essentiel.", time:"20:00", unread:true, icon:"\u270D\uFE0F" },
  { id:2, type:"morning",   title:"Bonjour ! Nouvelle journ\u00e9e, nouvelle page", body:"D\u00e9bute ta journ\u00e9e en posant tes premi\u00e8res pens\u00e9es.", time:"07:00", unread:true, icon:"\u2600\uFE0F" },
  { id:3, type:"streak",    title:"7 jours cons\u00e9cutifs !", body:"Tu as \u00e9crit chaque jour cette semaine. Continue sur ta lanc\u00e9e !", time:"Hier", unread:false, icon:"\uD83D\uDD25" },
  { id:4, type:"ai",        title:"R\u00e9sum\u00e9 de ta semaine disponible", body:"L\u2019IA a g\u00e9n\u00e9r\u00e9 un r\u00e9sum\u00e9 de tes 7 derni\u00e8res entr\u00e9es. D\u00e9couvre-le.", time:"Lundi", unread:false, icon:"\uD83E\uDD16" },
  { id:5, type:"penalty",   title:"Attention \u2014 2 jours sans \u00e9crire", body:"Si tu veux rattraper ces jours, le co\u00fbt sera de 10 $. Apr\u00e8s 72h, il passera \u00e0 100 $.", time:"Il y a 3j", unread:false, icon:"\u26A0\uFE0F" },
];

const CEMETERY_PROFILES = [
  /* Commun — couleur or */
  { name:"Aissatou Ba",      birth:"1985", death:"2024", photo:"\uD83D\uDC69\uD83C\uDFFF",                    level:"commun",     entries:412,   votes:890,    epitaph:"Elle a \u00e9crit chaque jour avec la conviction que ses mots comptaient." },
  { name:"Franck Mbida",     birth:"1990", death:"2024", photo:"\uD83D\uDC68\uD83C\uDFFF",                    level:"commun",     entries:187,   votes:320,    epitaph:"Vivre simplement, penser profond\u00e9ment." },
  { name:"Issa Diallo",      birth:"1995", death:"2024", photo:"\uD83D\uDC68\uD83C\uDFFF\u200D\uD83C\uDF93", level:"commun",     entries:98,    votes:210,    epitaph:"Parti trop t\u00f4t, mais jamais sans voix." },
  /* Rare — couleur platine */
  { name:"Cl\u00e9mence Ngo",birth:"1978", death:"2023", photo:"\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDDB1", level:"rare",       entries:623,   votes:1540,   epitaph:"Chaque mot \u00e9tait une pri\u00e8re silencieuse." },
  { name:"Jean-Marc Ateba",  birth:"1972", death:"2023", photo:"\uD83D\uDC68\uD83C\uDFFF\u200D\uD83D\uDCBC", level:"rare",       entries:1120,  votes:3800,   epitaph:"Il a b\u00e2ti sa l\u00e9gende un mot \u00e0 la fois." },
  { name:"Nadia Bello",      birth:"1988", death:"2024", photo:"\uD83D\uDC69\uD83C\uDFFF",                    level:"rare",       entries:945,   votes:2750,   epitaph:"Sa lumi\u00e8re brille encore \u00e0 travers ses \u00e9crits." },
  /* L\u00e9gendaire — couleur diamant */
  { name:"Marie Kouassi",    birth:"1952", death:"2024", photo:"\uD83D\uDC75\uD83C\uDFFF",                    level:"legendaire", entries:2847,  votes:15230,  epitaph:"Elle a v\u00e9cu avec la gr\u00e2ce de ceux qui savent que chaque instant est un cadeau." },
  { name:"Samuel Onana",     birth:"1960", death:"2023", photo:"\uD83D\uDC74\uD83C\uDFFF",                    level:"legendaire", entries:4210,  votes:18900,  epitaph:"Il a transform\u00e9 ses douleurs en sagesse pour les g\u00e9n\u00e9rations futures." },
  { name:"Fatou Sow",        birth:"1971", death:"2024", photo:"\uD83D\uDC69\uD83C\uDFFF\u200D\uD83C\uDF73", level:"legendaire", entries:3105,  votes:22400,  epitaph:"Sa cuisine nourrissait le corps, ses mots nourrissaient l\u2019\u00e2me." },
  /* \u00c9ternel — couleur \u00e9ternium */
  { name:"Paul Essomba",     birth:"1968", death:"2023", photo:"\uD83D\uDC68\uD83C\uDFFF\u200D\uD83E\uDDB3", level:"eternel",    entries:8412,  votes:42100,  epitaph:"Son histoire est devenue celle de milliers. Il a prouv\u00e9 qu\u2019une vie ordinaire peut \u00eatre extraordinaire." },
  { name:"Am\u00e9lie Fotso", birth:"1945", death:"2022", photo:"\uD83D\uDC75\uD83C\uDFFF",                    level:"eternel",    entries:12840, votes:89500,  epitaph:"Elle a \u00e9crit pendant 40\u00a0ans sans manquer un seul jour. Son \u00e2me vit dans chaque mot." },
];


// ── js/components.js ────────────────────────────────────────────
/* DailyNote — Shared Components & Icons */

const Ic = {
  home:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m3 9 9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"}),React.createElement("polyline",{points:"9,22 9,12 15,12 15,22"})),
  pen:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M17 3a2.85 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5Z"})),
  book:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M4 19.5A2.5 2.5 0 016.5 17H20"}),React.createElement("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"})),
  dna:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M2 15c6.667-6 13.333 0 20-6"}),React.createElement("path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}),React.createElement("path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}),React.createElement("path",{d:"M2 9c6.667 6 13.333 0 20 6"})),
  tomb:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M5 21V9a7 7 0 0114 0v12"}),React.createElement("line",{x1:3,y1:21,x2:21,y2:21}),React.createElement("path",{d:"M12 9v4M10 11h4"})),
  mic:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:9,y:2,width:6,height:11,rx:3}),React.createElement("path",{d:"M5 10a7 7 0 0014 0M12 19v3M8 22h8"})),
  sparkle:  React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"})),
  bell:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"}),React.createElement("path",{d:"M13.73 21a2 2 0 01-3.46 0"})),
  check:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"20 6 9 17 4 12"})),
  x:        React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("line",{x1:18,y1:6,x2:6,y2:18}),React.createElement("line",{x1:6,y1:6,x2:18,y2:18})),
  lock:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:11,width:18,height:11,rx:2}),React.createElement("path",{d:"M7 11V7a5 5 0 0110 0v4"})),
  globe:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:12,cy:12,r:10}),React.createElement("line",{x1:2,y1:12,x2:22,y2:12}),React.createElement("path",{d:"M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"})),
  chevR:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"9,18 15,12 9,6"})),
  chevD:    React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"6,9 12,15 18,9"})),
  back:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"15,18 9,12 15,6"})),
  camera:   React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3l-2.5-3z"}),React.createElement("circle",{cx:12,cy:13,r:3})),
  shield:   React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})),
  star:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})),
  calendar: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:4,width:18,height:18,rx:2}),React.createElement("line",{x1:16,y1:2,x2:16,y2:6}),React.createElement("line",{x1:8,y1:2,x2:8,y2:6}),React.createElement("line",{x1:3,y1:10,x2:21,y2:10})),
  crown:    React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M2 17l3-10 5 6 2-8 2 8 5-6 3 10z"}),React.createElement("path",{d:"M2 17h20v3H2z"})),
  play:     React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"},React.createElement("polygon",{points:"5 3 19 12 5 21 5 3"})),
  pause:    React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"},React.createElement("rect",{x:6,y:4,width:4,height:16}),React.createElement("rect",{x:14,y:4,width:4,height:16})),
  send:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("line",{x1:22,y1:2,x2:11,y2:13}),React.createElement("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})),
  settings: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:12,cy:12,r:3}),React.createElement("path",{d:"M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"})),
  infinity: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 12c-2-2.67-4-4-6-4a4 4 0 100 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 000-8c-2 0-4 1.33-6 4z"})),
  portrait: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:3,width:18,height:18,rx:2}),React.createElement("circle",{cx:12,cy:10,r:3}),React.createElement("path",{d:"M7 21v-1a5 5 0 0110 0v1"})),
  wave:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round"},React.createElement("path",{d:"M2 12c1-3 3-5 5-5s3 4 5 4 3-6 5-6 3 3 5 7"})),
};

/* Reusable Components */
function Card({ children, style }) {
  return React.createElement("div",{style:{background:T.surface,borderRadius:18,border:"1px solid "+T.line,padding:"20px 18px",boxShadow:"0 2px 8px "+T.shadow,...(style||{})}},children);
}

function Label({ children, right }) {
  return React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}},
    React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.muted,letterSpacing:"0.08em",textTransform:"uppercase"}},children),
    right
  );
}

function Btn({ children, onClick, disabled, variant, icon, full, small, style:extraStyle }) {
  var v = variant || "primary";
  var styles = {
    primary: {bg:T.accent,fg:"#fff",bd:"none"},
    outline: {bg:"transparent",fg:T.accent,bd:"1.5px solid "+T.accentMid},
    ghost:   {bg:T.surface2,fg:T.sub,bd:"none"},
    danger:  {bg:T.warn,fg:"#fff",bd:"none"},
    gold:    {bg:"linear-gradient(135deg,#D4A017,#F0C850)",fg:"#fff",bd:"none"},
    diamond: {bg:"linear-gradient(135deg,#3BA5D9,#60C0E8)",fg:"#fff",bd:"none"},
  };
  var s = styles[v] || styles.primary;
  return React.createElement("button",{onClick:onClick,disabled:disabled,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:7,width:full?"100%":"auto",padding:small?"9px 16px":"13px 22px",borderRadius:13,background:disabled?T.line:s.bg,color:disabled?T.muted:s.fg,border:s.bd||"none",fontFamily:"'Inter',sans-serif",fontSize:small?13:14,fontWeight:600,cursor:disabled?"default":"pointer",transition:"all 0.15s",letterSpacing:"0.01em",...(extraStyle||{})}},children);
}

function Chip({ children, active, color, onClick }) {
  var c = color || T.accent;
  return React.createElement("button",{onClick:onClick,style:{padding:"6px 14px",borderRadius:100,border:"1.5px solid "+(active?c:T.line2),background:active?c+"12":"transparent",color:active?c:T.sub,fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:active?600:500,cursor:"pointer",whiteSpace:"nowrap",transition:"all 0.15s"}},children);
}

function Field({ label, value, onChange, type, ph, multi, opts }) {
  var t = type || "text";
  var inner;
  if (opts) {
    inner = React.createElement("select",{value:value||"\u2014",onChange:function(e){onChange(e.target.value)},style:{width:"100%",padding:"12px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:value&&value!=="\u2014"?T.body:T.muted,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,outline:"none",appearance:"none",cursor:"pointer"}},
      opts.map(function(o){return React.createElement("option",{key:o,value:o},o)})
    );
  } else if (multi) {
    inner = React.createElement("textarea",{value:value||"",onChange:function(e){onChange(e.target.value)},placeholder:ph,rows:3,style:{width:"100%",padding:"13px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,lineHeight:1.7,resize:"none",outline:"none",boxSizing:"border-box"}});
  } else {
    inner = React.createElement("input",{type:t,value:value||"",onChange:function(e){onChange(e.target.value)},placeholder:ph,style:{width:"100%",padding:"12px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,outline:"none",boxSizing:"border-box"}});
  }
  return React.createElement("div",{style:{marginBottom:16}},
    label && React.createElement("label",{style:{display:"block",fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub,marginBottom:7}},label),
    inner
  );
}

function BottomNav({ view, setView, hasAlert }) {
  var tabs = [
    {id:"journal",   label:t("navJournal"),   icon:Ic.home},
    {id:"portrait",  label:t("navPortrait"),  icon:Ic.portrait},
    {id:"biography", label:t("navHistory"),   icon:Ic.book},
    {id:"dna",       label:t("navDNA"),       icon:Ic.dna},
    {id:"sepulture", label:t("navSepulture"), icon:Ic.tomb},
  ];
  return React.createElement("div",{style:{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:T.surface,borderTop:"1px solid "+T.line,display:"flex",zIndex:700,paddingBottom:"env(safe-area-inset-bottom,8px)"}},
    tabs.map(function(tab){
      var active = view === tab.id;
      return React.createElement("button",{key:tab.id,onClick:function(){setView(tab.id)},style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,padding:"10px 4px 8px",background:"none",border:"none",cursor:"pointer",position:"relative",color:active?T.accent:T.sub}},
        tab.id==="journal" && hasAlert && React.createElement("div",{style:{position:"absolute",top:8,right:"calc(50% - 14px)",width:7,height:7,borderRadius:"50%",background:T.warn,zIndex:1}}),
        tab.icon,
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:active?700:500,color:active?T.accent:T.muted}},tab.label),
        active && React.createElement("div",{style:{position:"absolute",bottom:0,width:20,height:2.5,borderRadius:2,background:T.accent}})
      );
    })
  );
}


// ── js/journal.js ───────────────────────────────────────────────
/* DailyNote — Journal Screen (Home) */

/* Mini Calendar Overlay */
function CalendarOverlay({ entries, onSelect, onClose }) {
  var useState = React.useState;
  var now = new Date();
  var [year, setYear]   = useState(now.getFullYear());
  var [month, setMonth] = useState(now.getMonth());

  var DAYS = t("days");
  var MONTHS = t("months");

  var entryDates = {};
  entries.forEach(function(e){ entryDates[e.date] = (entryDates[e.date]||0) + 1; });

  var firstDay = new Date(year, month, 1).getDay();
  var offset = firstDay === 0 ? 6 : firstDay - 1;
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var cells = [];
  for (var i = 0; i < offset; i++) cells.push(null);
  for (var d = 1; d <= daysInMonth; d++) cells.push(d);

  var prevMonth = function(){ if(month===0){setMonth(11);setYear(year-1)}else{setMonth(month-1)} };
  var nextMonth = function(){ if(month===11){setMonth(0);setYear(year+1)}else{setMonth(month+1)} };
  var todayDate = todayStr();

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:800,background:"rgba(13,13,11,0.5)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"},onClick:onClose},
    React.createElement("div",{onClick:function(e){e.stopPropagation()},style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",padding:"0 20px 36px",maxHeight:"80vh",overflowY:"auto"}},
      React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"14px auto 22px"}}),
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}},
        React.createElement("h3",{style:{fontFamily:"'Lora',serif",fontSize:20,fontWeight:700,color:T.title,margin:0}},"\uD83D\uDCC5  "+t("findStory")),
        React.createElement("button",{onClick:onClose,style:{width:32,height:32,borderRadius:8,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.muted,fontSize:18}},"\u2715")
      ),
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}},
        React.createElement("button",{onClick:prevMonth,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,fontSize:18}},"\u2039"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:17,fontWeight:700,color:T.title}},MONTHS[month]+" "+year),
        React.createElement("button",{onClick:nextMonth,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,fontSize:18}},"\u203A")
      ),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}},
        DAYS.map(function(day,i){
          return React.createElement("div",{key:i,style:{textAlign:"center",fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.muted,padding:"6px 0"}},day);
        })
      ),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}},
        cells.map(function(day,i){
          if (day === null) return React.createElement("div",{key:"e"+i});
          var dateStr = year+"-"+String(month+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");
          var hasEntry = entryDates[dateStr];
          var isToday = dateStr === todayDate;
          var isFuture = dateStr > todayDate;
          return React.createElement("button",{key:i,disabled:isFuture||!hasEntry,onClick:function(){if(hasEntry)onSelect(dateStr)},style:{
            width:"100%",aspectRatio:"1",borderRadius:12,border:"none",cursor:hasEntry?"pointer":"default",
            background:isToday?T.accent:hasEntry?T.accentSoft:"transparent",
            color:isToday?"white":hasEntry?T.accent:isFuture?T.line2:T.muted,
            fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:isToday||hasEntry?700:500,
            position:"relative",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
            opacity:isFuture?0.3:1,transition:"all 0.15s"
          }},
            day,
            hasEntry && !isToday && React.createElement("div",{style:{width:4,height:4,borderRadius:"50%",background:T.accent,marginTop:2}}),
            isToday && hasEntry && React.createElement("div",{style:{width:4,height:4,borderRadius:"50%",background:"rgba(255,255,255,0.7)",marginTop:2}})
          );
        })
      ),
      React.createElement("div",{style:{display:"flex",gap:16,justifyContent:"center",marginTop:18}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
          React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:T.accent}}),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},t("today"))
        ),
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
          React.createElement("div",{style:{width:10,height:10,borderRadius:3,background:T.accentSoft}}),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},t("storyWritten"))
        )
      )
    )
  );
}

/* Journal Screen — simple chronological feed */
function JournalScreen({ entries, cats, onNew, missedDays, onPenalty, onNotifs }) {
  var useState = React.useState;
  var [showCal, setShowCal]  = useState(false);
  var [dateFilter, setDateF] = useState(null);

  var visibleEntries = dateFilter
    ? entries.filter(function(e){ return e.date === dateFilter; })
    : entries;

  /* Group by date */
  var grouped = {};
  visibleEntries.forEach(function(e){
    if (!grouped[e.date]) grouped[e.date] = [];
    grouped[e.date].push(e);
  });
  var dates = Object.keys(grouped).sort(function(a,b){return b.localeCompare(a)});

  var onCalSelect = function(date){ setDateF(date); setShowCal(false); };

  return React.createElement("div",null,

    showCal && React.createElement(CalendarOverlay,{entries:entries,onSelect:onCalSelect,onClose:function(){setShowCal(false)}}),

    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}},
      React.createElement("div",null,
        React.createElement("h1",{style:{fontFamily:"'Lora',serif",fontWeight:700,fontSize:26,color:T.title,margin:"0 0 4px"}},t("myStory")),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0}},t("slogan"))
      ),
      React.createElement("button",{onClick:function(){setShowCal(true)},style:{width:44,height:44,borderRadius:14,background:T.accentSoft,border:"1.5px solid "+T.accent+"30",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}},"\uD83D\uDCC5")
    ),

    /* Missed days alert */
    missedDays.length > 0 && React.createElement("div",{onClick:onPenalty,style:{background:T.warnSoft,border:"1.5px solid "+T.warn+"30",borderRadius:14,padding:"14px 16px",marginBottom:18,display:"flex",gap:12,alignItems:"center",cursor:"pointer"}},
      React.createElement("span",{style:{fontSize:24}},"\u26A0\uFE0F"),
      React.createElement("div",{style:{flex:1}},
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.warn,margin:"0 0 3px"}},missedDays.length+" "+(missedDays.length>1?t("daysMissedPlural"):t("daysMissed"))),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.warn+"99",margin:0}},t("catchUp"))
      ),
      React.createElement("span",{style:{color:T.warn}},Ic.chevR)
    ),

    /* Date filter banner */
    dateFilter && React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",background:T.accentSoft,border:"1.5px solid "+T.accent+"30",borderRadius:14,padding:"12px 16px",marginBottom:18}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
        React.createElement("span",{style:{fontSize:18}},"\uD83D\uDCC5"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:600,color:T.accent}},fmtLong(dateFilter))
      ),
      React.createElement("button",{onClick:function(){setDateF(null)},style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.accent,background:"white",border:"1px solid "+T.accent+"30",borderRadius:100,padding:"5px 12px",cursor:"pointer"}},t("seeAll"))
    ),

    /* Stories feed — grouped by date */
    dates.map(function(date){
      return React.createElement("div",{key:date,style:{marginBottom:22}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:12}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.muted,letterSpacing:"0.06em",textTransform:"uppercase"}},fmtDay(date)),
          React.createElement("div",{style:{flex:1,height:1,background:T.line}})
        ),
        grouped[date].map(function(entry){
          var mood = MOODS.find(function(m){return m.id===entry.mood});
          var catObj = cats.find(function(c){return c.name===entry.cat});
          return React.createElement("div",{key:entry.id,style:{background:T.surface,borderRadius:16,border:"1px solid "+T.line,padding:"16px 18px",marginBottom:10,boxShadow:"0 1px 4px "+T.shadow}},
            React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
                catObj && React.createElement("span",{style:{fontSize:16}},catObj.emoji),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.accent,background:T.accentSoft,padding:"3px 10px",borderRadius:100}},entry.cat),
                entry.type==="voice" && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.blue,background:T.blueSoft,padding:"3px 8px",borderRadius:100,display:"flex",alignItems:"center",gap:4}},Ic.wave," ",entry.duration||"0:00")
              ),
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
                mood && React.createElement("span",{style:{fontSize:16},title:mood.label},mood.emoji),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},entry.time),
                entry.sealed && React.createElement("span",{style:{color:T.green}},Ic.shield)
              )
            ),
            React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:T.body,lineHeight:1.75,margin:0}},entry.content)
          );
        })
      );
    }),

    /* Empty */
    dates.length === 0 && React.createElement("div",{style:{textAlign:"center",padding:"50px 20px"}},
      React.createElement("p",{style:{fontSize:48,marginBottom:16}},dateFilter?"\uD83D\uDCC5":"\uD83D\uDCD6"),
      React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:600,color:T.body}},dateFilter?t("noStoryDay"):t("startStory")),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,color:T.muted,marginTop:6}},dateFilter?fmtLong(dateFilter):t("slogan2"))
    )
  );
}


// ── js/entry.js ─────────────────────────────────────────────────
/* DailyNote — New Entry Sheet (Text + Voice) */

function NewEntrySheet({ cats, onClose, onSave, missedDays }) {
  var useState = React.useState;
  var [txt, setTxt]       = useState("");
  var [cat, setCat]       = useState(cats[0]?cats[0].name:"");
  var [type, setType]     = useState("text");
  var [mood, setMood]     = useState("");
  var [showAI, setAI]     = useState(false);
  var [recording, setRec] = useState(false);
  var [recTime, setRecT]  = useState(0);
  var [target, setTgt]    = useState(todayStr());

  /* Voice recording simulation */
  React.useEffect(function(){
    if (!recording) return;
    var iv = setInterval(function(){ setRecT(function(v){return v+1}); }, 1000);
    return function(){ clearInterval(iv); };
  },[recording]);

  var fmtTime = function(s){ return Math.floor(s/60)+":"+(s%60<10?"0":"")+s%60; };

  var startRec = function(){
    setType("voice");
    setRec(true);
    setRecT(0);
  };

  var stopRec = function(){
    setRec(false);
    if (!txt.trim()) {
      setTxt("("+t("voice")+" IA) \u2014 " + fmtTime(recTime));
    }
  };

  var save = function(){
    if (!txt.trim()) return;
    onSave({
      id: Date.now(),
      date: target,
      time: new Date().toLocaleTimeString(currentLocale(),{hour:"2-digit",minute:"2-digit"}),
      type: type,
      cat: cat,
      content: txt,
      sealed: false,
      mood: mood,
      duration: type==="voice" ? fmtTime(recTime) : null,
    });
    onClose();
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:800,background:"rgba(13,13,11,0.5)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}},
    React.createElement("div",{style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",maxHeight:"94vh",display:"flex",flexDirection:"column",animation:"slideUp .3s ease"}},

      /* Header */
      React.createElement("div",{style:{padding:"14px 22px 0",flexShrink:0}},
        React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"0 auto 20px"}}),
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}},
          React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("newEntry")),
          React.createElement("button",{onClick:onClose,style:{width:34,height:34,borderRadius:9,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.x)
        ),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 18px"}},fmtLong(target))
      ),

      /* Scrollable content */
      React.createElement("div",{style:{flex:1,overflowY:"auto",padding:"0 22px 32px"}},

        /* Type toggle */
        React.createElement("div",{style:{display:"flex",gap:8,marginBottom:18}},
          React.createElement("button",{onClick:function(){setType("text")},style:{flex:1,padding:"12px",borderRadius:12,border:"1.5px solid "+(type==="text"?T.accent:T.line2),background:type==="text"?T.accentSoft:T.surface,display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",color:type==="text"?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontWeight:600,fontSize:13}},
            Ic.pen," ",t("text")
          ),
          React.createElement("button",{onClick:startRec,style:{flex:1,padding:"12px",borderRadius:12,border:"1.5px solid "+(type==="voice"?T.accent:T.line2),background:type==="voice"?T.accentSoft:T.surface,display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",color:type==="voice"?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontWeight:600,fontSize:13}},
            Ic.mic," ",t("voice")
          )
        ),

        /* Voice recorder */
        recording && React.createElement("div",{style:{background:"linear-gradient(135deg,"+T.accent+","+T.accentL+")",borderRadius:16,padding:"24px 20px",marginBottom:18,textAlign:"center"}},
          React.createElement("div",{style:{width:64,height:64,borderRadius:"50%",background:"rgba(255,255,255,0.2)",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",animation:"pulse 1.5s ease-in-out infinite"}},
            React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",background:"#fff"}})
          ),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:32,fontWeight:700,color:"#fff",margin:"0 0 6px"}},fmtTime(recTime)),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:"rgba(255,255,255,0.7)",margin:"0 0 20px"}},t("recording")+"\u2026"),
          React.createElement("button",{onClick:stopRec,style:{padding:"12px 32px",borderRadius:100,background:"rgba(255,255,255,0.25)",border:"2px solid rgba(255,255,255,0.5)",color:"#fff",fontFamily:"'Inter',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",backdropFilter:"blur(4px)"}},"\u23F9 Stop")
        ),

        /* Mood selector */
        React.createElement(Label,null,t("mood")),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}},
          MOODS.map(function(m){
            var active = mood === m.id;
            var moodKey = "mood"+m.id.charAt(0).toUpperCase()+m.id.slice(1);
            var moodLabel = t(moodKey) || m.label;
            return React.createElement("button",{key:m.id,onClick:function(){setMood(active?"":m.id)},style:{padding:"7px 14px",borderRadius:100,border:"1.5px solid "+(active?T.accent:T.line2),background:active?T.accentSoft:"transparent",cursor:"pointer",display:"flex",alignItems:"center",gap:5,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:active?600:500,color:active?T.accent:T.sub}},
              m.emoji," ",moodLabel
            );
          })
        ),

        /* Category */
        React.createElement(Label,null,t("category")),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:7,marginBottom:20}},
          cats.map(function(c){
            return React.createElement(Chip,{key:c.id,active:cat===c.name,onClick:function(){setCat(c.name)}},c.emoji+" "+c.name);
          })
        ),

        /* Text area */
        !recording && React.createElement("div",{style:{marginBottom:16}},
          React.createElement("textarea",{value:txt,onChange:function(e){setTxt(e.target.value)},placeholder:t("writeHere"),rows:6,style:{width:"100%",padding:"16px",borderRadius:14,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,lineHeight:1.75,resize:"none",outline:"none",boxSizing:"border-box"}}),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}},
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted}},txt.length),
            React.createElement("button",{onClick:function(){setAI(!showAI)},style:{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:100,background:T.accentSoft,border:"1px solid "+T.accentMid,color:T.accent,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,cursor:"pointer"}},
              Ic.sparkle," IA"
            )
          )
        ),

        /* AI Panel */
        showAI && React.createElement(AIPanel,{text:txt,onInsert:function(v){setTxt(txt+(txt?" ":"")+v);setAI(false)},onClose:function(){setAI(false)}}),

        /* Save */
        React.createElement(Btn,{onClick:save,disabled:!txt.trim()&&!recording,variant:"primary",full:true,style:{marginTop:8}},
          t("save")
        )
      )
    )
  );
}

/* AI Panel */
function AIPanel({ text, onInsert, onClose }) {
  var useState = React.useState;
  var [mode, setMode] = useState("correct");
  var [res, setRes]   = useState("");
  var [loading, setL] = useState(false);

  var modes = [
    {id:"correct", label:t("correct"),   emoji:"\u270D\uFE0F"},
    {id:"rephrase",label:t("rephrase"),  emoji:"\uD83D\uDD04"},
    {id:"expand",  label:t("develop"),   emoji:"\uD83D\uDCDD"},
    {id:"summary", label:t("summarize"), emoji:"\uD83D\uDCCB"},
  ];

  var run = function(m) {
    if (!text.trim()) return;
    setL(true); setRes("");
    /* Simulated AI response */
    setTimeout(function(){
      var responses = {
        correct: text.charAt(0).toUpperCase() + text.slice(1).replace(/\s{2,}/g," ").trim() + (text.endsWith(".")?"":" ."),
        rephrase: text.split(".").reverse().join(". ").trim(),
        expand: text + " ...",
        summary: text.split(".")[0].trim() + ".",
      };
      setRes(responses[m] || text);
      setL(false);
    }, 1200);
  };

  React.useEffect(function(){ if(text.trim()) run(mode); },[mode]);

  return React.createElement("div",{style:{background:T.accentSoft,borderRadius:16,padding:18,marginBottom:18,border:"1px solid "+T.accentMid}},
    React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:7}},
        React.createElement("span",{style:{color:T.accent}},Ic.sparkle),
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.accent}},t("aiAssistant"))
      ),
      React.createElement("button",{onClick:onClose,style:{background:"none",border:"none",cursor:"pointer",padding:4,color:T.sub}},Ic.x)
    ),
    React.createElement("div",{style:{display:"flex",gap:6,marginBottom:14,overflowX:"auto"}},
      modes.map(function(m){
        return React.createElement(Chip,{key:m.id,active:mode===m.id,color:T.accent,onClick:function(){setMode(m.id)}},m.emoji+" "+m.label);
      })
    ),
    React.createElement("div",{style:{background:T.surface,borderRadius:12,padding:"14px 16px",minHeight:64,marginBottom:12}},
      loading
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,color:T.muted}},
            React.createElement("div",{style:{animation:"spin 1s linear infinite",color:T.accent}},Ic.sparkle),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500}},"...")
          )
        : res
          ? React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:T.body,lineHeight:1.7,margin:0,fontStyle:"italic"}},res)
          : React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0}},"...")
    ),
    res && !loading && React.createElement(Btn,{variant:"outline",onClick:function(){onInsert(res)},full:true,small:true},t("insertSuggestion"))
  );
}


// ── js/penalties.js ─────────────────────────────────────────────
/* DailyNote — Penalty System */

function PenaltySheet({ missedDays, onPay, onClose }) {
  var useState = React.useState;
  var [paying, setPaying] = useState(false);
  var [done, setDone]     = useState(false);
  var [selected, setSel]  = useState(0);

  var dayCount = missedDays.length;
  var tier = dayCount <= 1 ? 0 : dayCount <= 2 ? 1 : dayCount <= 3 ? 2 : 3;

  var pay = function() {
    setPaying(true);
    setTimeout(function(){
      setDone(true);
      setPaying(false);
      setTimeout(onPay, 800);
    }, 1500);
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:900,background:"rgba(13,13,11,0.6)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}},
    React.createElement("div",{style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",padding:"0 22px 44px",maxHeight:"90vh",overflowY:"auto"}},

      React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"14px auto 26px"}}),

      /* Icon */
      React.createElement("div",{style:{width:56,height:56,borderRadius:16,background:T.warnSoft,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18}},
        React.createElement("span",{style:{fontSize:28}},"\u23F3")
      ),

      /* Title */
      React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:24,fontWeight:700,color:T.title,margin:"0 0 10px"}},
        dayCount === 1 ? t("oneDayMissed") : dayCount + " " + t("daysMissedTitle")
      ),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.sub,lineHeight:1.65,margin:"0 0 24px"}},
        t("penaltyIntro")
      ),

      /* Pricing table */
      React.createElement("div",{style:{background:T.surface2,borderRadius:16,padding:"16px 18px",marginBottom:22}},
        React.createElement(Label,null,t("penaltyScale")),
        PENALTY_TIERS.map(function(tier_item, i){
          var active = i === tier;
          var unlocked = i <= tier;
          return React.createElement("div",{key:i,onClick:function(){if(unlocked)setSel(i)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",marginBottom:i<PENALTY_TIERS.length-1?8:0,borderRadius:12,background:active?T.warnSoft:selected===i?"#F8F8F5":"transparent",border:active?"1.5px solid "+T.warn+"40":"1.5px solid transparent",cursor:unlocked?"pointer":"default",opacity:unlocked?1:0.4}},
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:active?700:500,color:active?T.warn:T.body,margin:"0 0 2px"}},tier_item.label),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},tier_item.desc)
            ),
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:active?22:16,fontWeight:700,color:active?T.warn:T.muted}},
              fmt$(tier_item.price)+" $"
            )
          );
        })
      ),

      /* Current penalty */
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 20px",background:T.warnSoft,borderRadius:16,marginBottom:22,border:"1.5px solid "+T.warn+"30"}},
        React.createElement("div",null,
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.warn,margin:"0 0 4px",letterSpacing:"0.06em"}},t("amountDue")),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:34,fontWeight:700,color:T.warn,margin:0}},fmt$(PENALTY_TIERS[tier].price)+" $")
        ),
        React.createElement("div",{style:{textAlign:"right"}},
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.warn+"99",maxWidth:120,lineHeight:1.5}},
            dayCount+" "+t("forCatchup")
          )
        )
      ),

      /* Info */
      React.createElement("div",{style:{display:"flex",gap:10,padding:"12px 14px",background:T.surface2,borderRadius:12,marginBottom:22}},
        React.createElement("span",{style:{fontSize:16,flexShrink:0}},"\uD83D\uDCA1"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
          t("penaltyPhilosophy")
        )
      ),

      /* Buttons */
      done
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"16px",borderRadius:14,background:T.greenSoft,color:T.green,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600}},
            React.createElement("span",{style:{color:T.green}},Ic.check), " "+t("accessUnlocked")
          )
        : React.createElement("div",{style:{display:"flex",gap:10}},
            React.createElement(Btn,{variant:"ghost",onClick:onClose},t("ignore")),
            React.createElement(Btn,{variant:"danger",onClick:pay,disabled:paying,full:true},
              paying ? t("processing") : t("pay")+" "+fmt$(PENALTY_TIERS[tier].price)+" $"
            )
          )
    )
  );
}


// ── js/portrait.js ──────────────────────────────────────────────
/* DailyNote — Portrait & Photos */

function PortraitScreen({ entries }) {
  var useState = React.useState;
  var thisYear = new Date().getFullYear().toString();
  var [viewDaily, setViewDaily] = useState(false);
  var [selectedDay, setSelDay]  = useState(null);

  /* Demo daily photos data */
  var DAILY_PHOTOS_DEMO = [
    { date:"2026-04-15", morning:true, evening:false },
    { date:"2026-04-14", morning:true, evening:true },
    { date:"2026-04-13", morning:true, evening:true },
    { date:"2026-04-12", morning:true, evening:false },
    { date:"2026-04-10", morning:true, evening:true },
  ];

  var todayPhoto = DAILY_PHOTOS_DEMO.find(function(p){ return p.date === todayStr() });

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myPortrait")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 24px"}},t("portraitSub")),

    /* ========== SECTION 1 : Photo Annuelle (pilier central) ========== */
    React.createElement(Label,null,"\uD83C\uDF1F "+t("annualPhoto")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:14}},
      t("annualPhotoDesc")
    ),

    /* Current year — main card */
    React.createElement(Card,{style:{marginBottom:18,padding:0,overflow:"hidden"}},
      React.createElement("div",{style:{background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",padding:"28px 22px",textAlign:"center",position:"relative"}},
        /* Stars effect */
        Array.from({length:8}).map(function(_,i){
          return React.createElement("div",{key:i,style:{position:"absolute",left:(i*31+15)%100+"%",top:(i*43+12)%100+"%",width:2,height:2,borderRadius:"50%",background:"white",opacity:0.15}});
        }),
        React.createElement("div",{style:{width:90,height:90,borderRadius:"50%",background:"rgba(255,255,255,0.15)",border:"3px solid rgba(255,255,255,0.35)",margin:"0 auto 14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:46,position:"relative"}},
          ANNUAL_PHOTOS[0] ? ANNUAL_PHOTOS[0].emoji : "\uD83D\uDC64",
          /* Year badge */
          React.createElement("div",{style:{position:"absolute",bottom:-4,right:-4,background:"white",borderRadius:8,padding:"2px 8px",boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}},
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:800,color:T.accent}},thisYear)
          )
        ),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"#fff",margin:"8px 0 4px"}},thisYear),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:"rgba(255,255,255,0.6)",margin:0}},t("yearCurrent"))
      ),
      React.createElement("div",{style:{padding:"18px 20px"}},
        /* Jan 1 / Dec 31 status */
        React.createElement("div",{style:{display:"flex",gap:10,marginBottom:14}},
          React.createElement("div",{style:{flex:1,background:T.greenSoft,borderRadius:12,padding:"12px 12px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF05"),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.green,margin:"6px 0 2px"}},t("jan1")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.green,margin:0}},t("photoTaken"))
          ),
          React.createElement("div",{style:{flex:1,background:T.surface2,borderRadius:12,padding:"12px 12px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF06"),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:"6px 0 2px"}},t("dec31")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.muted,margin:0}},t("waiting"))
          )
        ),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:13,fontWeight:500,color:T.sub,lineHeight:1.7,textAlign:"center",fontStyle:"italic",margin:0}},
          t("portraitForever")
        )
      )
    ),

    /* Past years gallery */
    React.createElement(Label,null,t("prevYears")),
    ANNUAL_PHOTOS.filter(function(p){return p.year!==thisYear}).map(function(yr){
      return React.createElement("div",{key:yr.year,style:{background:T.surface,borderRadius:16,border:"1px solid "+T.line,padding:"16px 18px",marginBottom:10,display:"flex",gap:14,alignItems:"center"}},
        React.createElement("div",{style:{width:56,height:56,borderRadius:14,background:yr.dec31?"linear-gradient(135deg,"+T.line2+","+T.sub+")":"linear-gradient(135deg,"+T.accent+","+T.accentL+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}},yr.emoji),
        React.createElement("div",{style:{flex:1}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4}},
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:17,fontWeight:700,color:T.body}},yr.year),
            yr.dec31 && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.green,background:T.greenSoft,padding:"2px 8px",borderRadius:100}},t("yearClosed"))
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0,lineHeight:1.5}},yr.note)
        )
      );
    }),

    /* Separator */
    React.createElement("div",{style:{height:1,background:T.line,margin:"24px 0"}}),

    /* ========== SECTION 2 : Photos Quotidiennes ========== */
    React.createElement(Label,null,"\uD83D\uDCF8 "+t("dailyPhotos")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:16}},
      t("dailyPhotosDesc")
    ),

    /* Today's photo status */
    React.createElement(Card,{style:{marginBottom:16,background:T.accentSoft,border:"1.5px solid "+T.accent+"25"}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14}},
        React.createElement("span",{style:{fontSize:22}},"\uD83D\uDCC6"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:700,color:T.title}},t("today"))
      ),
      React.createElement("div",{style:{display:"flex",gap:10}},
        /* Morning */
        React.createElement("div",{style:{flex:1,background:"white",borderRadius:14,padding:"16px 12px",textAlign:"center",border:todayPhoto&&todayPhoto.morning?"1.5px solid "+T.green+"40":"1.5px dashed "+T.line2}},
          React.createElement("span",{style:{fontSize:28}},"\uD83C\uDF05"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:todayPhoto&&todayPhoto.morning?T.green:T.muted,margin:"8px 0 4px"}},
            todayPhoto&&todayPhoto.morning ? t("taken") : t("morning")
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted,margin:0}},
            todayPhoto&&todayPhoto.morning ? t("thisMorning") : ""
          ),
          !(todayPhoto&&todayPhoto.morning) && React.createElement(Btn,{variant:"primary",small:true,full:true,style:{marginTop:10}},"\uD83D\uDCF7 "+t("capture"))
        ),
        /* Evening */
        React.createElement("div",{style:{flex:1,background:"white",borderRadius:14,padding:"16px 12px",textAlign:"center",border:todayPhoto&&todayPhoto.evening?"1.5px solid "+T.green+"40":"1.5px dashed "+T.line2}},
          React.createElement("span",{style:{fontSize:28}},"\uD83C\uDF19"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:todayPhoto&&todayPhoto.evening?T.green:T.muted,margin:"8px 0 4px"}},
            todayPhoto&&todayPhoto.evening ? t("taken") : t("evening")
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted,margin:0}},
            todayPhoto&&todayPhoto.evening ? t("thisEvening") : t("beforeSleep")
          ),
          !(todayPhoto&&todayPhoto.evening) && React.createElement(Btn,{variant:"outline",small:true,full:true,style:{marginTop:10}},"\uD83D\uDCF7 "+t("capture"))
        )
      )
    ),

    /* Recent daily photos timeline */
    React.createElement(Label,null,t("lastDays")),
    DAILY_PHOTOS_DEMO.filter(function(p){return p.date!==todayStr()}).slice(0,5).map(function(p){
      return React.createElement("div",{key:p.date,style:{background:T.surface,borderRadius:14,border:"1px solid "+T.line,padding:"14px 16px",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"space-between"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("div",{style:{width:42,height:42,borderRadius:12,background:"linear-gradient(135deg,"+T.accentSoft+","+T.blueSoft+")",display:"flex",alignItems:"center",justifyContent:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83E\uDDD4\uD83C\uDFFF")
          ),
          React.createElement("div",null,
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:T.body,margin:"0 0 2px"}},fmtDay(p.date)),
            React.createElement("div",{style:{display:"flex",gap:8}},
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:p.morning?T.green:T.muted}},
                p.morning ? "\uD83C\uDF05 \u2713" : "\uD83C\uDF05 \u2014"
              ),
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:p.evening?T.green:T.muted}},
                p.evening ? "\uD83C\uDF19 \u2713" : "\uD83C\uDF19 \u2014"
              )
            )
          )
        ),
        /* Compare button if both photos exist */
        p.morning && p.evening && React.createElement("button",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.accent,background:T.accentSoft,border:"1px solid "+T.accent+"30",borderRadius:100,padding:"5px 12px",cursor:"pointer"}},t("compare"))
      );
    }),

    /* Info box */
    React.createElement("div",{style:{display:"flex",gap:10,padding:"14px 16px",background:T.surface2,borderRadius:14,marginTop:16}},
      React.createElement("span",{style:{fontSize:18,flexShrink:0}},"\uD83D\uDCA1"),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
        t("photoTip")
      )
    )
  );
}


// ── js/biography.js ─────────────────────────────────────────────
/* DailyNote — Biography Screen (AI-generated life story) */

function BiographyScreen({ entries }) {
  var useState = React.useState;
  var [bio, setBio] = useState("Lando est de ceux qui refusent de passer dans ce monde sans y laisser une trace. \u00c0 travers le fil de ses journ\u00e9es, une v\u00e9rit\u00e9 s\u2019impose : il vit avec l\u2019intensit\u00e9 rare de quelqu\u2019un qui sait que chaque heure compte.\n\nSes matins lui appartiennent \u2014 la simplicit\u00e9 est une force revient comme un fil d\u2019or dans ses notes. Ce qui le d\u00e9finit profond\u00e9ment, c\u2019est un ancrage in\u00e9branlable dans l\u2019humain.\n\nIl est en train d\u2019\u00e9crire quelque chose d\u2019important. Pas seulement dans ses notes \u2014 dans l\u2019histoire.");
  var [loading, setL] = useState(false);
  var [weekSummary, setWS] = useState("");
  var [loadingW, setLW] = useState(false);

  var gen = function() {
    setL(true);
    setTimeout(function(){
      setBio("Chaque page de sa vie est une preuve que les \u00e2mes d\u00e9termin\u00e9es ne connaissent pas de limites. Depuis ses premiers mots dans ce journal, il a construit bien plus qu\u2019un r\u00e9cit \u2014 il a b\u00e2ti un h\u00e9ritage.\n\nCe qui frappe chez lui, c\u2019est cette capacit\u00e9 \u00e0 transformer le quotidien en posie. Un caf\u00e9 du matin devient une m\u00e9ditation, un appel \u00e0 sa m\u00e8re devient un acte de r\u00e9sistance contre l\u2019oubli.\n\nSon histoire n\u2019est pas encore termin\u00e9e. Mais d\u00e9j\u00e0, elle inspire.");
      setL(false);
    }, 2000);
  };

  var genWeek = function() {
    setLW(true);
    setTimeout(function(){
      setWS("Cette semaine a \u00e9t\u00e9 marqu\u00e9e par des moments de r\u00e9flexion profonde et de gratitude. Les th\u00e8mes dominants : l\u2019importance des liens humains, la beaut\u00e9 des instants simples, et la conviction que chaque d\u00e9cision consciente construit un avenir meilleur.");
      setLW(false);
    }, 1500);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myHistory")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 24px"}},t("slogan2")),

    /* Main biography */
    React.createElement(Card,{style:{marginBottom:16}},
      loading
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,color:T.muted,padding:"20px 0"}},
            React.createElement("div",{style:{animation:"spin 1s linear infinite",color:T.accent}},Ic.sparkle),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500}},"...")
          )
        : bio.split("\n\n").map(function(p, i){
            return React.createElement("p",{key:i,style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,color:T.body,lineHeight:1.85,margin:"0 0 16px"}},p);
          }),
      React.createElement("div",{style:{display:"flex",gap:8,padding:"12px 14px",background:T.greenSoft,borderRadius:12,marginTop:8}},
        React.createElement("span",{style:{color:T.green}},Ic.shield),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.green,margin:0,lineHeight:1.5}},
          "\u2713"
        )
      )
    ),

    React.createElement(Btn,{variant:"outline",onClick:gen,disabled:loading,full:true},"\uD83D\uDD04"),

    /* Stats */
    React.createElement("div",{style:{marginTop:28}},
      React.createElement(Label,null,"\uD83D\uDCCA"),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}},
        [{v:entries.length,l:t("entries"),emoji:"\uD83D\uDCDD"},{v:entries.filter(function(e){return e.type==="voice"}).length,l:t("voice"),emoji:"\uD83C\uDFA4"},{v:entries.filter(function(e){return e.sealed}).length,l:"\uD83D\uDD12",emoji:"\uD83D\uDD12"},{v:new Set(entries.map(function(e){return e.cat})).size,l:t("category"),emoji:"\uD83D\uDCC1"}].map(function(s){
          return React.createElement("div",{key:s.l,style:{background:T.surface2,borderRadius:14,padding:"14px 16px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:24}},s.emoji),
            React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:"6px 0 2px"}},s.v),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:0}},s.l)
          );
        })
      )
    )
  );
}


// ── js/dna.js ───────────────────────────────────────────────────
/* DailyNote — DNA (Mon ADN de vie) */

function DNAScreen() {
  var useState = React.useState;
  var [profile, setP] = useState({});
  var [open, setOpen]  = useState("identity");
  var [saved, setSaved]= useState(false);
  var [summary, setSummary] = useState("");
  var [loadingS, setLS] = useState(false);

  var set = function(id,val){ setP(function(p){ var n=Object.assign({},p); n[id]=val; return n; }); };

  var filled = DNA_SECTIONS.reduce(function(a,s){return a+s.fields.filter(function(f){return profile[f.id]&&String(profile[f.id]).trim()&&profile[f.id]!=="\u2014"}).length},0);
  var total = DNA_SECTIONS.reduce(function(a,s){return a+s.fields.length},0);
  var pct = Math.round(filled/total*100);

  var genSummary = function(){
    setLS(true);
    setTimeout(function(){
      setSummary("Un homme ancr\u00e9 dans ses valeurs, guid\u00e9 par l\u2019int\u00e9grit\u00e9 et la famille. Amateur de caf\u00e9 noir et de cuisine africaine, il traverse la vie avec \u00e9l\u00e9gance et d\u00e9termination.\n---\nVivre avec intention, inspirer par l\u2019exemple.");
      setLS(false);
    },1800);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myDNA")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 22px"}},t("slogan2")),

    /* Progress */
    React.createElement(Card,{style:{marginBottom:20}},
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}},
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body}},pct+"%"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:20,fontWeight:700,color:pct>70?T.green:pct>40?T.warn:T.accent}},pct+"%")
      ),
      React.createElement("div",{style:{height:7,background:T.line,borderRadius:4,overflow:"hidden"}},
        React.createElement("div",{style:{width:pct+"%",height:"100%",background:pct>70?T.green:pct>40?T.warn:T.accent,borderRadius:4,transition:"width 0.5s"}})
      )
    ),

    /* Sections */
    DNA_SECTIONS.map(function(section){
      var isOpen = open === section.id;
      var sectionFilled = section.fields.filter(function(f){return profile[f.id]&&String(profile[f.id]).trim()&&profile[f.id]!=="\u2014"}).length;

      return React.createElement("div",{key:section.id,style:{marginBottom:8}},
        React.createElement("button",{onClick:function(){setOpen(isOpen?null:section.id)},style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"15px 17px",background:T.surface,borderRadius:isOpen?"14px 14px 0 0":"14px",border:"1px solid "+(isOpen?T.accent+"40":T.line),cursor:"pointer",transition:"all 0.2s"}},
          React.createElement("span",{style:{fontSize:20}},section.emoji),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,flex:1,textAlign:"left"}},section.label),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:sectionFilled===section.fields.length?T.green:T.muted}},sectionFilled+"/"+section.fields.length),
          React.createElement("div",{style:{transform:"rotate("+(isOpen?90:0)+"deg)",transition:"transform 0.2s",color:isOpen?T.accent:T.muted}},Ic.chevR)
        ),
        isOpen && React.createElement("div",{style:{background:T.bg,border:"1px solid "+T.accent+"30",borderTop:"none",borderRadius:"0 0 14px 14px",padding:"18px 17px 20px"}},
          section.fields.map(function(f){
            return React.createElement(Field,{key:f.id,label:f.label,value:profile[f.id]||"",onChange:function(v){set(f.id,v)},type:f.type==="number"?"number":"text",ph:f.ph,multi:f.type==="textarea",opts:f.opts});
          })
        )
      );
    }),

    /* Save button */
    React.createElement("div",{style:{margin:"18px 0"}},
      React.createElement(Btn,{variant:saved?"ghost":"primary",onClick:function(){setSaved(true);setTimeout(function(){setSaved(false)},2000)},full:true},
        saved ? "\u2713 "+t("save") : t("save")
      )
    ),

    /* Separator */
    React.createElement("div",{style:{height:1,background:T.line,margin:"24px 0"}}),

    /* AI Portrait for sepulture */
    React.createElement(Label,null,t("mySepulture")),
    summary
      ? React.createElement(Card,{style:{marginBottom:14}},
          summary.split("---").map(function(p,i){
            return React.createElement("p",{key:i,style:{fontFamily:i===0?"'Lora',serif":"'Inter',sans-serif",fontSize:i===0?16:14,fontWeight:i===0?500:700,color:i===0?T.body:T.accent,lineHeight:i===0?1.8:1.4,margin:"0 0 "+(i===0?"14":"0")+"px",fontStyle:i===0?"italic":"normal"}},
              i===1 ? "\u275D "+p.trim()+" \u275E" : p.trim()
            );
          })
        )
      : React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,lineHeight:1.6,marginBottom:14}},
          "..."
        ),
    React.createElement(Btn,{variant:"outline",onClick:genSummary,disabled:loadingS,full:true},
      loadingS ? t("processing") : "\uD83E\uDD16"
    )
  );
}


// ── js/sepulture.js ─────────────────────────────────────────────
/* DailyNote — S\u00e9pulture & Cimeti\u00e8re Virtuel */

/* Gradient per category level — the color IS the metal */
var LEVEL_GRADIENTS = {
  commun:     "linear-gradient(160deg,#5C4A1E 0%,#8B6914 40%,#D4A017 100%)",
  rare:       "linear-gradient(160deg,#3A3F47 0%,#5C6470 40%,#7B8794 100%)",
  legendaire: "linear-gradient(160deg,#1A4B6E 0%,#2980B9 40%,#3BA5D9 100%)",
  eternel:    "linear-gradient(160deg,#2D1B69 0%,#5B3CB5 40%,#8B7EF0 100%)",
};
var LEVEL_GLOW = {
  commun:     "rgba(212,160,23,0.25)",
  rare:       "rgba(123,135,148,0.25)",
  legendaire: "rgba(59,165,217,0.25)",
  eternel:    "rgba(108,92,231,0.3)",
};

function SepultureScreen({ entries }) {
  var useState = React.useState;
  var [isPublic, setPub]    = useState(false);
  var [votes, setVotes]     = useState(1247);
  var [voted, setVoted]     = useState(false);
  var [legacyLevel, setLL]  = useState(null);
  var [showCemetery, setCem]= useState(false);

  if (showCemetery) return React.createElement(CemeteryScreen,{onBack:function(){setCem(false)}});

  /* Monument gradient changes with selected level */
  var currentGrad = legacyLevel ? LEVEL_GRADIENTS[legacyLevel] : "linear-gradient(160deg,#1A1A2E 0%,#16213E 40%,#0F3460 100%)";
  var currentGlow = legacyLevel ? LEVEL_GLOW[legacyLevel] : "transparent";
  var currentLvl  = legacyLevel ? LEGACY_LEVELS.find(function(l){return l.id===legacyLevel}) : null;

  /* Translated level labels */
  var tLevel = function(id){ return t(id); };
  var tDur = function(id){
    var map = {commun:"dur30",rare:"dur50",legendaire:"dur100",eternel:"durForever"};
    return t(map[id]||id);
  };
  var tDesc = function(id){
    var map = {commun:"descCommun",rare:"descRare",legendaire:"descLegendaire",eternel:"descEternel"};
    return t(map[id]||id);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("mySepulture")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 6px"}},t("sepSub")),
    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:13,fontWeight:500,color:T.sub,fontStyle:"italic",margin:"0 0 22px"}},t("slogan2")),

    /* Visibility toggle */
    React.createElement(Card,{style:{marginBottom:16}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("span",{style:{color:isPublic?T.accent:T.muted}},isPublic?Ic.globe:Ic.lock),
          React.createElement("div",null,
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},isPublic?t("publicProfile"):t("privateProfile")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},isPublic?t("visibleCemetery"):t("onlyYou"))
          )
        ),
        React.createElement("div",{onClick:function(){setPub(function(p){return !p})},style:{width:50,height:28,borderRadius:100,background:isPublic?T.accent:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
          React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:isPublic?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
        )
      )
    ),

    /* Monument preview — color = category level */
    React.createElement(Card,{style:{overflow:"hidden",marginBottom:18,padding:0,border:legacyLevel?"1.5px solid "+currentGlow:"none",transition:"border 0.3s"}},
      React.createElement("div",{style:{height:180,background:currentGrad,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",transition:"background 0.4s"}},
        Array.from({length:25}).map(function(_,i){
          return React.createElement("div",{key:i,style:{position:"absolute",left:(i*37+11)%100+"%",top:(i*53+7)%100+"%",width:i%4===0?2:1,height:i%4===0?2:1,borderRadius:"50%",background:"white",opacity:0.05+((i*17)%10)/25}});
        }),
        React.createElement("div",{style:{textAlign:"center",position:"relative"}},
          React.createElement("div",{style:{width:80,height:80,borderRadius:"50%",border:"3px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,margin:"0 auto 12px"}},"\uD83E\uDDD4\uD83C\uDFFF"),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:24,fontWeight:700,color:"white",margin:"0 0 4px"}},"Lando"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.5)",margin:0,letterSpacing:"0.12em"}},"1994 \u2014 \u221E"),
          currentLvl && React.createElement("div",{style:{display:"inline-flex",alignItems:"center",gap:4,marginTop:8,padding:"3px 10px",borderRadius:100,background:"rgba(255,255,255,0.15)",backdropFilter:"blur(4px)"}},
            React.createElement("span",{style:{fontSize:12}},currentLvl.icon),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.8)"}},tLevel(legacyLevel)+" \u00b7 "+tDur(legacyLevel))
          )
        )
      ),

      React.createElement("div",{style:{padding:"22px 20px"}},
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,color:T.sub,lineHeight:1.85,margin:"0 0 18px",fontStyle:"italic",textAlign:"center"}},
          "\u201CIl choisit de vivre avec intention, de penser avec profondeur, et de ne jamais passer dans ce monde sans y laisser une trace.\u201D"
        ),
        React.createElement("div",{style:{height:1,background:T.line,margin:"16px 0"}}),

        /* Stats grid */
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}},
          [{v:entries.length,l:t("entries")},{v:"5",l:t("years")},{v:votes.toLocaleString(),l:t("votes")},{v:"2 847",l:t("readers")}].map(function(s){
            return React.createElement("div",{key:s.l,style:{background:T.surface2,borderRadius:12,padding:"12px 14px",textAlign:"center"}},
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:"0 0 2px"}},s.v),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:0}},s.l)
            );
          })
        ),

        /* Vote */
        React.createElement("div",{style:{background:T.accentSoft,borderRadius:14,padding:"16px 15px"}},
          React.createElement(Label,null,t("popularVote")),
          React.createElement("div",{style:{marginBottom:12}},
            React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:7}},
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub}},votes.toLocaleString()),
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.accent}},t("legendGoal"))
            ),
            React.createElement("div",{style:{height:7,background:T.accentMid,borderRadius:4,overflow:"hidden"}},
              React.createElement("div",{style:{width:Math.min(100,votes/10000*100)+"%",height:"100%",background:T.accent,borderRadius:4}})
            )
          ),
          React.createElement(Btn,{variant:voted?"ghost":"primary",onClick:function(){if(!voted){setVoted(true);setVotes(function(v){return v+1})}},full:true,small:true},
            voted ? t("voteRecorded") : t("voteForLife")
          )
        )
      )
    ),

    /* Choose your category = choose your color & duration */
    React.createElement(Label,null,t("chooseCategory")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:14}},
      t("chooseCatDesc")
    ),
    LEGACY_LEVELS.map(function(lvl){
      var active = legacyLevel === lvl.id;
      var grad = LEVEL_GRADIENTS[lvl.id];
      return React.createElement("div",{key:lvl.id,onClick:function(){setLL(active?null:lvl.id)},style:{background:active?lvl.bg:T.surface,border:"1.5px solid "+(active?lvl.color+"40":T.line),borderRadius:16,padding:"0",marginBottom:10,cursor:"pointer",transition:"all 0.2s",overflow:"hidden"}},
        /* Color bar on left = metal color preview */
        React.createElement("div",{style:{display:"flex"}},
          React.createElement("div",{style:{width:6,background:grad,flexShrink:0,borderRadius:"16px 0 0 16px"}}),
          React.createElement("div",{style:{flex:1,padding:"16px 16px"}},
            React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
                React.createElement("span",{style:{fontSize:22}},lvl.icon),
                React.createElement("div",null,
                  React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:15,fontWeight:700,color:active?lvl.color:T.body,margin:"0 0 2px"}},tLevel(lvl.id)),
                  React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},tDur(lvl.id))
                )
              ),
              React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:active?lvl.color:T.muted}},fmt$(lvl.price)+" $")
            ),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.5,margin:0}},tDesc(lvl.id))
          )
        )
      );
    }),

    /* 2-year inactivity notice */
    React.createElement("div",{style:{display:"flex",gap:10,padding:"14px 16px",background:T.surface2,borderRadius:14,marginTop:16,marginBottom:20}},
      React.createElement("span",{style:{fontSize:18,flexShrink:0}},"\uD83D\uDD52"),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
        t("inactivity")
      )
    ),

    /* Visit cemetery */
    React.createElement(Btn,{variant:"outline",onClick:function(){setCem(true)},full:true,style:{marginBottom:10}},"\uD83C\uDFDB\uFE0F  "+t("visitCemetery")),

    legacyLevel && React.createElement(Btn,{variant:legacyLevel==="eternel"?"diamond":"gold",full:true},
      t("choose")+": "+tLevel(legacyLevel)+" \u2014 "+fmt$(currentLvl.price)+" $"
    )
  );
}

/* Cemetery Screen — by category, NO "Tous" tab */
function CemeteryScreen({ onBack }) {
  var useState = React.useState;
  var [activeTab, setTab] = useState("commun");

  var filtered = CEMETERY_PROFILES.filter(function(p){ return p.level === activeTab; });
  var activeLvl = LEGACY_LEVELS.find(function(l){ return l.id === activeTab; });

  var tLevel = function(id){ return t(id); };
  var tDur = function(id){
    var map = {commun:"dur30",rare:"dur50",legendaire:"dur100",eternel:"durForever"};
    return t(map[id]||id);
  };
  var tDesc = function(id){
    var map = {commun:"descCommun",rare:"descRare",legendaire:"descLegendaire",eternel:"descEternel"};
    return t(map[id]||id);
  };

  return React.createElement("div",null,
    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:22}},
      React.createElement("button",{onClick:onBack,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.back),
      React.createElement("div",null,
        React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("cemetery")),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},t("cemeterySub"))
      )
    ),

    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:500,color:T.sub,fontStyle:"italic",lineHeight:1.6,marginBottom:18}},
      t("cemeteryIntro")
    ),

    /* Category tabs — NO "Tous" */
    React.createElement("div",{style:{display:"flex",gap:6,marginBottom:22,overflowX:"auto",paddingBottom:4}},
      LEGACY_LEVELS.map(function(lvl){
        var active = activeTab === lvl.id;
        var count = CEMETERY_PROFILES.filter(function(p){return p.level===lvl.id}).length;
        return React.createElement("button",{key:lvl.id,onClick:function(){setTab(lvl.id)},style:{
          display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:100,
          border:"1.5px solid "+(active?lvl.color+"40":T.line),
          background:active?lvl.bg:T.surface,
          cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,transition:"all 0.2s"
        }},
          React.createElement("span",{style:{fontSize:14}},lvl.icon),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:active?700:500,color:active?lvl.color:T.sub}},tLevel(lvl.id)),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:700,color:active?lvl.color:T.muted,background:active?"rgba(255,255,255,0.5)":"rgba(0,0,0,0.04)",padding:"1px 6px",borderRadius:100}},count)
        );
      })
    ),

    /* Category info banner */
    activeLvl && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",background:activeLvl.bg,border:"1.5px solid "+activeLvl.color+"25",borderRadius:14,marginBottom:18}},
      React.createElement("div",{style:{width:4,height:32,borderRadius:2,background:LEVEL_GRADIENTS[activeTab],flexShrink:0}}),
      React.createElement("div",null,
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:activeLvl.color,margin:"0 0 2px"}},tLevel(activeTab)+" \u2014 "+tDur(activeTab)),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.sub,margin:0}},tDesc(activeTab))
      )
    ),

    /* Profiles — colored by their category level */
    filtered.length === 0
      ? React.createElement("div",{style:{textAlign:"center",padding:"40px 20px"}},
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.muted}},t("noProfileCat"))
        )
      : filtered.map(function(p, i){
          var legLvl = LEGACY_LEVELS.find(function(l){return l.id===p.level});
          var grad = LEVEL_GRADIENTS[p.level];
          var glow = LEVEL_GLOW[p.level];

          return React.createElement(Card,{key:i,style:{overflow:"hidden",marginBottom:14,padding:0,border:"1.5px solid "+glow}},
            /* Header gradient = category color (the "metal") */
            React.createElement("div",{style:{background:grad,padding:"22px 18px",textAlign:"center",position:"relative"}},
              Array.from({length:12}).map(function(_,j){
                return React.createElement("div",{key:j,style:{position:"absolute",left:(j*41+13)%100+"%",top:(j*47+9)%100+"%",width:1,height:1,borderRadius:"50%",background:"white",opacity:0.12}});
              }),
              React.createElement("div",{style:{width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"2px solid rgba(255,255,255,0.25)",margin:"0 auto 10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30}},p.photo),
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:"white",margin:"0 0 3px"}},p.name),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.5)",margin:"0 0 8px"}},p.birth+" \u2014 "+p.death),
              /* Only show category badge — no metal text */
              legLvl && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:600,color:"rgba(255,255,255,0.9)",background:"rgba(255,255,255,0.15)",padding:"3px 10px",borderRadius:100}},legLvl.icon+" "+tLevel(p.level)+" \u00b7 "+tDur(p.level))
            ),
            React.createElement("div",{style:{padding:"14px 18px"}},
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:500,color:T.sub,lineHeight:1.7,margin:"0 0 12px",fontStyle:"italic",textAlign:"center"}},"\u201C"+p.epitaph+"\u201D"),
              React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:16}},
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.muted}},p.entries+" "+t("entries")),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:legLvl?legLvl.color:T.accent}},p.votes.toLocaleString()+" "+t("votes"))
              )
            )
          );
        })
  );
}


// ── js/subscription.js ──────────────────────────────────────────
/* DailyNote — Subscription & Paywall */

function SubscriptionScreen({ onSubscribe, onClose }) {
  var useState = React.useState;
  var [plan, setPlan] = useState("yearly");
  var [processing, setProc] = useState(false);

  var subscribe = function(){
    setProc(true);
    setTimeout(function(){
      onSubscribe(plan);
    }, 1500);
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:950,background:"linear-gradient(180deg,#0D0D0B 0%,#1A1A2E 50%,#0F3460 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}},

    /* Close button */
    React.createElement("button",{onClick:onClose,style:{position:"absolute",top:20,right:20,width:36,height:36,borderRadius:10,background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"white"}},Ic.x),

    /* Logo */
    React.createElement("div",{style:{width:64,height:64,borderRadius:20,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,marginBottom:20}},"\uD83D\uDCD6"),

    React.createElement("h1",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",textAlign:"center",margin:"0 0 8px"}},"DailyNote"),
    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:"rgba(255,255,255,0.6)",textAlign:"center",fontStyle:"italic",margin:"0 0 32px",maxWidth:300}},t("slogan")),

    /* Features */
    React.createElement("div",{style:{width:"100%",maxWidth:360,marginBottom:28}},
      [
        {emoji:"\u270D\uFE0F", text:t("navJournal")},
        {emoji:"\uD83C\uDFA4", text:t("voice")+" + IA"},
        {emoji:"\uD83E\uDD16", text:t("aiAssistant")},
        {emoji:"\uD83C\uDFDB\uFE0F", text:t("navSepulture")},
        {emoji:"\uD83E\uDDEC", text:t("navDNA")},
        {emoji:"\uD83D\uDD14", text:t("notifications")},
      ].map(function(f,i){
        return React.createElement("div",{key:i,style:{display:"flex",alignItems:"center",gap:12,marginBottom:12}},
          React.createElement("span",{style:{fontSize:18}},f.emoji),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:"rgba(255,255,255,0.85)"}},f.text)
        );
      })
    ),

    /* Trial badge */
    React.createElement("div",{style:{background:"rgba(255,255,255,0.1)",borderRadius:100,padding:"8px 20px",marginBottom:24,backdropFilter:"blur(4px)",border:"1px solid rgba(255,255,255,0.15)"}},
      React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:"white"}},t("freeTrial"))
    ),

    /* Plan toggle */
    React.createElement("div",{style:{display:"flex",gap:12,width:"100%",maxWidth:360,marginBottom:24}},
      /* Monthly */
      React.createElement("div",{onClick:function(){setPlan("monthly")},style:{flex:1,background:plan==="monthly"?"rgba(255,255,255,0.12)":"rgba(255,255,255,0.04)",border:"1.5px solid "+(plan==="monthly"?"rgba(255,255,255,0.3)":"rgba(255,255,255,0.08)"),borderRadius:16,padding:"16px 14px",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}},
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.5)",margin:"0 0 6px"}},t("monthly").toUpperCase()),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",margin:"0 0 2px"}},"14 $"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.4)",margin:0}},t("perMonth"))
      ),
      /* Yearly */
      React.createElement("div",{onClick:function(){setPlan("yearly")},style:{flex:1,background:plan==="yearly"?"rgba(108,92,231,0.2)":"rgba(255,255,255,0.04)",border:"1.5px solid "+(plan==="yearly"?T.accent+"60":"rgba(255,255,255,0.08)"),borderRadius:16,padding:"16px 14px",cursor:"pointer",textAlign:"center",transition:"all 0.2s",position:"relative"}},
        React.createElement("div",{style:{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:T.accent,borderRadius:100,padding:"2px 10px"}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:700,color:"white"}},"-24 $ "+t("saving"))
        ),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.5)",margin:"0 0 6px"}},t("yearly").toUpperCase()),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",margin:"0 0 2px"}},"144 $"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.4)",margin:0}},t("perYear"))
      )
    ),

    /* Subscribe button */
    React.createElement("button",{onClick:subscribe,disabled:processing,style:{width:"100%",maxWidth:360,padding:"16px",borderRadius:14,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",border:"none",color:"white",fontFamily:"'Inter',sans-serif",fontSize:15,fontWeight:700,cursor:processing?"default":"pointer",letterSpacing:"0.02em"}},
      processing ? t("processing") : t("subscribe")
    ),

    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:"rgba(255,255,255,0.35)",textAlign:"center",marginTop:12,maxWidth:300,lineHeight:1.5}},
      t("freeTrial")+". "+( plan==="yearly"?"144 $"+t("perYear"):"14 $"+t("perMonth") )+"."
    )
  );
}


// ── js/notifications.js ─────────────────────────────────────────
/* DailyNote — Notifications & Reminder Settings */

function NotificationsScreen({ onBack }) {
  var useState = React.useState;
  var [tab, setTab]       = useState("notifs");
  var [settings, setS]    = useState(NOTIF_SETTINGS_DEFAULT);
  var [savedMsg, setSaved]= useState(false);
  var [showLangPicker, setLangP] = useState(false);

  var saveSettings = function(){
    setSaved(true);
    setTimeout(function(){setSaved(false)},2000);
  };

  var set = function(k,v){ setS(function(s){ var n=Object.assign({},s); n[k]=v; return n; }); };

  var changeLang = function(code){
    setLang(code);
    setLangP(false);
    /* Force re-render by updating a state */
    window.location.reload();
  };

  var currentLangObj = LANGS.find(function(l){return l.code===_currentLang}) || LANGS[0];

  return React.createElement("div",null,
    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:20}},
      React.createElement("button",{onClick:onBack,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.back),
      React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("notifications"))
    ),

    /* Tab toggle */
    React.createElement("div",{style:{display:"flex",gap:8,marginBottom:22}},
      React.createElement(Chip,{active:tab==="notifs",onClick:function(){setTab("notifs")}},"\uD83D\uDD14 "+t("notifications")),
      React.createElement(Chip,{active:tab==="settings",onClick:function(){setTab("settings")}},"\u2699\uFE0F "+t("reminderSettings")),
      React.createElement(Chip,{active:tab==="lang",onClick:function(){setTab("lang")}},"\uD83C\uDF10 "+currentLangObj.flag)
    ),

    /* === Notifications tab === */
    tab === "notifs" && React.createElement("div",null,
      DEMO_NOTIFS.filter(function(n){return n.unread}).map(function(n){
        return React.createElement("div",{key:n.id,style:{background:T.accentSoft,border:"1px solid "+T.accentMid,borderRadius:14,padding:"14px 16px",marginBottom:10}},
          React.createElement("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},
            React.createElement("span",{style:{fontSize:20,flexShrink:0}},n.icon),
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4}},
                React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.body,margin:0}},n.title),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},n.time)
              ),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.sub,margin:0,lineHeight:1.5}},n.body)
            )
          )
        );
      }),
      DEMO_NOTIFS.filter(function(n){return !n.unread}).map(function(n){
        return React.createElement("div",{key:n.id,style:{background:T.surface,border:"1px solid "+T.line,borderRadius:14,padding:"14px 16px",marginBottom:10}},
          React.createElement("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},
            React.createElement("span",{style:{fontSize:20,flexShrink:0}},n.icon),
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4}},
                React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:T.body,margin:0}},n.title),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},n.time)
              ),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.sub,margin:0,lineHeight:1.5}},n.body)
            )
          )
        );
      })
    ),

    /* === Settings tab === */
    tab === "settings" && React.createElement("div",null,
      /* Wake up time */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14}},
          React.createElement("span",{style:{fontSize:20}},"\u2600\uFE0F"),
          React.createElement("div",{style:{flex:1}},
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("wakeUpTime"))
          )
        ),
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("input",{type:"time",value:settings.wakeUp,onChange:function(e){set("wakeUp",e.target.value)},style:{padding:"8px 12px",borderRadius:10,border:"1.5px solid "+T.line2,background:T.surface,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.body,outline:"none"}})
        )
      ),

      /* Periodic */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("span",{style:{fontSize:20}},"\uD83D\uDD04"),
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("periodicReminder"))
            )
          ),
          React.createElement("div",{onClick:function(){set("periodic",!settings.periodic)},style:{width:50,height:28,borderRadius:100,background:settings.periodic?T.accent:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
            React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:settings.periodic?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
          )
        ),
        settings.periodic && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub}},t("every")),
          React.createElement("div",{style:{display:"flex",gap:6}},
            [2,4,6,8].map(function(h){
              return React.createElement("button",{key:h,onClick:function(){set("periodicInterval",h)},style:{padding:"6px 12px",borderRadius:8,border:"1.5px solid "+(settings.periodicInterval===h?T.accent:T.line2),background:settings.periodicInterval===h?T.accentSoft:"transparent",color:settings.periodicInterval===h?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,cursor:"pointer"}},h+"h");
            })
          )
        )
      ),

      /* Evening reminder */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF19"),
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("eveningReminder"))
            )
          ),
          React.createElement("div",{onClick:function(){set("eveningReminder",!settings.eveningReminder)},style:{width:50,height:28,borderRadius:100,background:settings.eveningReminder?T.warn:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
            React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:settings.eveningReminder?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
          )
        ),
        settings.eveningReminder && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("input",{type:"time",value:settings.eveningTime,onChange:function(e){set("eveningTime",e.target.value)},style:{padding:"8px 12px",borderRadius:10,border:"1.5px solid "+T.line2,background:T.surface,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.body,outline:"none"}})
        )
      ),

      React.createElement(Btn,{variant:savedMsg?"ghost":"primary",onClick:saveSettings,full:true},
        savedMsg ? "\u2713" : t("save")
      )
    ),

    /* === Language tab === */
    tab === "lang" && React.createElement("div",null,
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,marginBottom:16}},"\uD83C\uDF10"),
      LANGS.map(function(lang){
        var active = _currentLang === lang.code;
        return React.createElement("button",{key:lang.code,onClick:function(){changeLang(lang.code)},style:{
          width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",
          background:active?T.accentSoft:T.surface,
          border:"1.5px solid "+(active?T.accent+"40":T.line),
          borderRadius:14,marginBottom:8,cursor:"pointer",transition:"all 0.15s"
        }},
          React.createElement("span",{style:{fontSize:22}},lang.flag),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:active?700:500,color:active?T.accent:T.body,flex:1,textAlign:"left"}},lang.label),
          active && React.createElement("span",{style:{color:T.accent}},Ic.check)
        );
      })
    )
  );
}


// ── js/app.js ───────────────────────────────────────────────────
/* DailyNote — Main App */

function DailyNoteApp() {
  var useState = React.useState, useEffect = React.useEffect;
  var [view, setView]       = useState("journal");
  var [entries, setEnt]     = useState(INIT_ENTRIES);
  var [cats, setCats]       = useState(CATEGORIES_DEFAULT);
  var [showNew, setNew]     = useState(false);
  var [showPen, setPen]     = useState(false);
  var [notifsOpen, setNot]  = useState(false);
  var [showSub, setSub]     = useState(false);
  var [subscribed, setSubd] = useState(false);
  var [toast, setToast]     = useState("");

  /* Check trial / subscription */
  useEffect(function(){
    var firstLaunch = localStorage.getItem("dn_first_launch");
    if (!firstLaunch) {
      localStorage.setItem("dn_first_launch", Date.now().toString());
    }
    var sub = localStorage.getItem("dn_subscribed");
    if (sub) setSubd(true);
  },[]);

  /* Show trial paywall after 3 days */
  useEffect(function(){
    if (subscribed) return;
    var fl = parseInt(localStorage.getItem("dn_first_launch")||"0");
    var daysSince = (Date.now() - fl) / 86400000;
    if (daysSince > 3 && !localStorage.getItem("dn_sub_dismissed")) {
      setTimeout(function(){ setSub(true); }, 2000);
    }
  },[subscribed]);

  var missedDays = ["2025-04-13"].filter(function(d){ return !entries.some(function(e){return e.date===d}) && isPast(d); });

  var showToast = function(msg){ setToast(msg); setTimeout(function(){setToast("")},2500); };

  var handleSubscribe = function(plan){
    localStorage.setItem("dn_subscribed", plan);
    setSubd(true);
    setSub(false);
    showToast(t("freeTrial")+" \u2713");
  };

  var render = function(){
    if (notifsOpen) return React.createElement(NotificationsScreen,{onBack:function(){setNot(false)}});

    switch(view) {
      case "journal":
        return React.createElement(JournalScreen,{entries:entries,cats:cats,onNew:function(){setNew(true)},missedDays:missedDays,onPenalty:function(){setPen(true)},onNotifs:function(){setNot(true)}});
      case "portrait":
        return React.createElement(PortraitScreen,{entries:entries});
      case "biography":
        return React.createElement(BiographyScreen,{entries:entries});
      case "dna":
        return React.createElement(DNAScreen,null);
      case "sepulture":
        return React.createElement(SepultureScreen,{entries:entries});
      default:
        return React.createElement(JournalScreen,{entries:entries,cats:cats,onNew:function(){setNew(true)},missedDays:missedDays,onPenalty:function(){setPen(true)}});
    }
  };

  return React.createElement("div",null,
    React.createElement("div",{style:{minHeight:"100vh",background:T.bg,display:"flex",justifyContent:"center"}},
      React.createElement("div",{style:{width:"100%",maxWidth:430,position:"relative",minHeight:"100vh"}},

        /* Top bar */
        React.createElement("div",{style:{height:58,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",background:T.surface,borderBottom:"1px solid "+T.line,position:"sticky",top:0,zIndex:600}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("div",{style:{width:36,height:36,borderRadius:11,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}},"\uD83D\uDCD6"),
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:T.title}},"DailyNote")
          ),
          /* Bell */
          React.createElement("button",{onClick:function(){setNot(true)},style:{width:38,height:38,borderRadius:11,border:"1.5px solid "+T.line,background:T.surface,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,position:"relative"}},
            Ic.bell,
            React.createElement("span",{style:{position:"absolute",top:5,right:5,width:8,height:8,borderRadius:4,background:T.warn,border:"2px solid "+T.surface}})
          )
        ),

        /* Content */
        React.createElement("div",{style:{padding:"22px 20px 104px",animation:"fadeUp .25s ease"}},
          render()
        ),

        /* FAB */
        view==="journal" && !notifsOpen && React.createElement("button",{onClick:function(){setNew(true)},style:{position:"fixed",bottom:82,right:"calc(50% - 215px + 18px)",width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px "+T.accent+"50",zIndex:650,color:"white"}},
          Ic.pen
        ),

        /* Bottom nav */
        !notifsOpen && React.createElement(BottomNav,{view:view,setView:setView,hasAlert:missedDays.length>0})
      )
    ),

    /* Modals */
    showNew && React.createElement(NewEntrySheet,{cats:cats,onClose:function(){setNew(false)},onSave:function(e){setEnt(function(p){return [e].concat(p)});showToast(t("newEntry")+" \u2713")},missedDays:missedDays}),
    showPen && missedDays.length>0 && React.createElement(PenaltySheet,{missedDays:missedDays,onPay:function(){setPen(false);showToast(t("accessUnlocked")+" \u2713")},onClose:function(){setPen(false)}}),
    showSub && React.createElement(SubscriptionScreen,{onSubscribe:handleSubscribe,onClose:function(){setSub(false);localStorage.setItem("dn_sub_dismissed","1")}}),

    /* Toast */
    toast && React.createElement("div",{style:{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:T.body,color:"white",padding:"12px 24px",borderRadius:100,fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,zIndex:999,boxShadow:"0 4px 20px rgba(0,0,0,0.3)",animation:"fadeUp .25s ease"}},toast)
  );
}


// ── js/main.js ──────────────────────────────────────────────────
/* DailyNote — Entry Point */
ReactDOM.render(React.createElement(DailyNoteApp), document.getElementById("root"));

/* Notify the loading screen that the app has mounted (replaces setTimeout poll) */
window.dispatchEvent(new Event("dn-ready"));

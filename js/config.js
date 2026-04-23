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

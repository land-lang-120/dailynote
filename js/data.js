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

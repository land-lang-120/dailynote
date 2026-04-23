# 📖 DailyNote — Cahier de charges (rétrospectif)

> Journal de vie quotidien avec biographie IA, ADN personnel, et **sépulture virtuelle** comme héritage éternel
> Version : 1.0 — 2026-04-23
> Voir aussi : [PROGRESS.md](PROGRESS.md)

---

## 1. Vision

Un **journal intime** qui dépasse la simple prise de notes : chaque jour devient une **trace** dans l'histoire personnelle de l'utilisateur, avec :
- **Journal quotidien** (texte + voix) catégorisé et daté
- **Système de pénalités** quand on rate des jours (1 $ → 10 000 $ selon le retard)
- **Biographie IA** générée à partir de toutes les entrées — ton style, tes thèmes
- **ADN de vie** : profil structuré (identité, gastronomie, tech, style, culture, valeurs)
- **Portrait annuel** : photo le 1er janvier + 31 décembre, archive perpétuelle
- **Sépulture virtuelle** : choisir comment ta mémoire perdure (30 ans → éternité, $100 → $1M)
- **Cimetière public** : profils de personnes décédées, classés par "niveau d'héritage"
- **Modèle freemium** : 3 jours gratuits → 14 $/mois ou 144 $/an

Tagline : *"Chaque jour, approprie-toi ton histoire."*
Tagline 2 : *"Votre histoire. Votre voix. Pour l'éternité."*

## 2. Personas

### 2.1 Le journaliste de soi
- Tient un journal quotidien (texte ou voix)
- Catégorise (Réflexions, Conseils, Mémos, Gratitude)
- Veut un compagnon discret + un panorama IA de sa vie
- Adopte la sépulture éternelle comme acte symbolique

### 2.2 Le perfectionniste accountability
- Veut une discipline quotidienne forte
- **Accepte le système de pénalités** comme moteur (paye plutôt que de manquer)
- Suit son streak, vise les 365 jours
- Achète l'abonnement annuel pour économiser

### 2.3 L'héritier d'âme
- Vue long terme : veut laisser une trace après sa mort
- Investit dans **Légendaire ($100k / 100 ans)** ou **Éternel ($1M / pour toujours)**
- Profil public dans le cimetière
- Réfléchit à son legacy, vote pour les profils qui l'inspirent

## 3. Périmètre fonctionnel (état actuel)

### 3.1 Journal (écran principal)
- Liste chronologique des entrées (groupées par date)
- Type texte ou voix (avec durée)
- 12 humeurs (`MOODS` : ✨ Inspiré, 🌿 Calme, 🙏 Reconnaissant, 💪 Déterminé, 🌟 Plein d'espoir, 🤔 Pensif, etc.)
- 4 catégories par défaut (`CATEGORIES_DEFAULT` : 💭 Réflexions, 💡 Conseils, 📌 Mémos, 🙏 Gratitude)
- Calendrier overlay (`CalendarOverlay`) : navigation mois/année + vue points par date
- Filtre par date depuis le calendrier
- Indicateur de jours manqués → ouvre `PenaltySheet`
- Entrées scellées (🛡️) une fois validées
- FAB pour nouvelle entrée

### 3.2 Pénalités (PenaltySheet)
| Retard | Tarif | Description |
|--------|-------|-------------|
| 24h (1 jour) | 1 $ | Rattraper hier |
| 48h (2 jours) | 10 $ | Rattraper 2 jours |
| 72h (3 jours) | 100 $ | Rattraper 3 jours |
| Mois complet | 10 000 $ | Rattraper tout le mois |

- Escalade volontairement dramatique pour créer une pression
- Sheet bottom-up avec emoji ⏳
- Sélecteur de tier (le plus sévère sélectionné par défaut)
- Message philosophique : "le coût représente la valeur du temps"

### 3.3 Portrait
- **Section 1 — Photo annuelle** (pilier central)
  - Photo le 1er janvier + 31 décembre
  - Archive perpétuelle des années passées
  - Carte gradient par année
- **Section 2 — Photos quotidiennes**
  - Photo matin (☀️ 7h-11h) + soir (🌙 19h-23h)
  - Comparaison matin/soir possible si les 2 existent
  - Timeline des 5 derniers jours

### 3.4 Biographie (BiographyScreen)
- Bio principale générée par IA (paragraphes Lora serif italique)
- Bouton "regenerer" → 2 secondes loading + nouvelle bio
- Stats : nombre d'entrées, nombre voix, nombre scellées, nombre catégories
- Résumé hebdo IA (15s loading)

### 3.5 ADN (DNAScreen)
6 sections de profil personnel :
| Section | Champs |
|---------|--------|
| 🧬 Identité | nom, naissance, sang, taille, poids, yeux, MBTI |
| 🍽️ Gastronomie | cuisine fav, plat fav, boisson, ce qu'on n'aime pas |
| ⌚ Tech | téléphone, montre rêvée, voiture rêvée, ordinateur préféré |
| 👔 Style | 2 marques, parfum signature, chaussures favorites |
| 🎭 Culture | musique, artiste, livre culte, sport |
| ⚖️ Valeurs | valeur 1/2, devise, héritage, croyances, philosophie de vie |

- Barre de progression remplissage (% complétion)
- Sections accordéon (1 ouverte à la fois)
- Génération IA résumé "qui tu es" pour la sépulture

### 3.6 Sépulture (legendary feature)

#### 4 niveaux d'héritage (`LEGACY_LEVELS`)
| Niveau | Prix | Durée | Couleur |
|--------|------|-------|---------|
| ⏳ Commun | 100 $ | 30 ans | Or (#D4A017) |
| 💎 Rare | 1 000 $ | 50 ans | Platine (#7B8794) |
| 🏆 Légendaire | 100 000 $ | 100 ans | Diamant (#3BA5D9) |
| ♾️ Éternel | 1 000 000 $ | Pour toujours | Éternium violet (#6C5CE7) |

- Monument personnel avec dégradé selon niveau choisi
- Toggle public/privé
- Stats : entries, années, votes, lecteurs
- Système de votes (objectif : entrer dans la légende)
- Profil affiché : nom + années (1994 — ∞)
- Citation epitaph

#### Cimetière public (`CemeteryScreen`)
- 11 profils démo (4 niveaux × 2-3 profils)
- Onglets par niveau (PAS de "Tous")
- Header gradient = couleur du niveau
- Photo emoji + nom + années + epitaph + stats
- Vote count par profil

#### Inactivité 2 ans
- Mention que sans activité 2 ans, le profil bascule en "souvenir"

### 3.7 Subscription (paywall)
- Trial : 3 jours gratuits (`SUBSCRIPTION.trial = 3`)
- Monthly : 14 $/mois
- Yearly : 144 $/an (-24 $ vs monthly)
- Paywall en plein écran après 3 jours d'usage (sauf si dismissed)
- Stocké en `dn_first_launch`, `dn_subscribed`, `dn_sub_dismissed`

### 3.8 Notifications (NotificationsScreen)
3 onglets :
- **Notifs** : 5 démos (rappel, matin, streak 7j, IA résumé, pénalité)
- **Settings** : wake up time, périodicité (2h/4h/6h/8h), évening reminder + heure
- **Lang** : sélecteur 16 drapeaux

### 3.9 Internationalisation (16 langues)
FR (défaut), EN, ES, PT, DE, IT, NL, TR, RU, AR, ZH, JA, KO, HI, SW, PL
- `i18n.js` avec `t(key)` + `setLang(code)` (recharge la page)
- Format date selon `currentLocale()` (ex : `fr-FR`, `en-US`)
- Aujourd'hui / Hier / nom du jour selon langue

### 3.10 PWA
- Manifest + service worker (`sw.js`)
- Loading screen avec animation barre
- Icons SVG dans `icons/`
- Installable

## 4. Architecture technique

### 4.1 Stack actuelle
- **Front** : React 18 (UMD CDN unpkg) + JSX en `React.createElement` direct (pas de Babel)
- **Build** : `build.js` Node concat 15 modules → `bundle.js` (~157 KB)
- **Style** : un seul `css/style.css` + design tokens dans `T` (config.js)
- **Données** : 100% en mémoire React state + quelques flags localStorage (subscription)
- **PWA** : manifest + sw.js avec cache versioning

### 4.2 Modules (15 fichiers)
```
js/config.js         — Tokens (T), constantes (LEGACY_LEVELS, PENALTY_TIERS, DNA_SECTIONS, SUBSCRIPTION), helpers (todayStr, fmtLong, fmtDay, fmt$)
js/i18n.js           — LANGS (16), TRANSLATIONS, t(), setLang()
js/data.js           — INIT_ENTRIES, MOODS, ANNUAL_PHOTOS, DEMO_NOTIFS, CEMETERY_PROFILES
js/components.js     — Card, Btn, Label, Field, Chip, BottomNav, Ic (icons)
js/journal.js        — JournalScreen + CalendarOverlay
js/entry.js          — NewEntrySheet (form nouvelle entrée)
js/penalties.js      — PenaltySheet
js/portrait.js       — PortraitScreen (annuel + quotidien)
js/biography.js      — BiographyScreen (IA)
js/dna.js            — DNAScreen (6 sections accordéon)
js/sepulture.js      — SepultureScreen + CemeteryScreen
js/subscription.js   — SubscriptionScreen (paywall)
js/notifications.js  — NotificationsScreen (3 tabs)
js/app.js            — DailyNoteApp (root, router state-based)
js/main.js           — ReactDOM.render
```

### 4.3 Stack cible
- **Front** : React 18 + TypeScript + Vite (recette chrome-messenger)
- **Persistance** : IndexedDB (entries, profile DNA, settings) — actuellement zero persistance des notes
- **Audio** : MediaRecorder API pour les voix (actuellement seulement durée affichée)
- **IA** : OpenAI ou Anthropic Claude (générer biographie + résumés hebdo) — actuellement strings hardcoded
- **Backend** : Firebase Firestore pour cimetière public + leaderboard votes
- **Photos** : appareil mobile via Capacitor Camera API
- **Mobile** : Capacitor APK Android + iOS

### 4.4 Modèle de données

```typescript
type Plan = 'monthly' | 'yearly';
type LegacyLevel = 'commun' | 'rare' | 'legendaire' | 'eternel';
type EntryType = 'text' | 'voice';

interface Entry {
  id: number;
  date: string;          // YYYY-MM-DD
  time: string;          // HH:MM
  type: EntryType;
  cat: string;           // catégorie
  content: string;
  sealed: boolean;
  mood: string;          // mood id
  duration?: string;     // "1:23" pour voice
  isAnnualOpen?: boolean;
}

interface DNAProfile {
  // 30+ champs (voir DNA_SECTIONS dans config.js)
  fullname?: string;
  birth?: string;
  // ...
}

interface CemeteryProfile {
  name: string;
  birth: string;
  death: string;
  photo: string;        // emoji
  level: LegacyLevel;
  entries: number;
  votes: number;
  epitaph: string;
}

interface NotifSettings {
  wakeUp: string;          // "07:00"
  periodic: boolean;
  periodicInterval: number; // 2, 4, 6, 8
  eveningReminder: boolean;
  eveningTime: string;     // "20:00"
}
```

### 4.5 Sécurité & Privacy
- **Données 100% locales** actuellement (sauf flags subscription)
- **Pas de chiffrement** au repos (à ajouter avec persistance)
- **Cimetière public** : à terme, soumissions modérées + opt-in explicite
- **Photo galerie** : à venir, doit rester locale par défaut

## 5. Charte UI

### 5.1 Couleurs (`T` design tokens)
- **Background** : `#FAF9F7` (paper warm)
- **Surface** : blanc → `#F3F2EF`
- **Lignes** : `#E8E7E3` → `#D5D4D0`
- **Texte** : muted `#9A9A94` → title `#0D0D0B`
- **Accent** : `#6C5CE7` (purple) — bouton primary, journal
- **Or** : `#D4A017` — niveau Commun
- **Platine** : `#7B8794` — niveau Rare
- **Diamant** : `#3BA5D9` — niveau Légendaire
- **Éternium violet** : `#6C5CE7` — niveau Éternel
- **Vert** : `#1A8A5C` — confirmations, sealed
- **Warn orange** : `#D4621A` — pénalités, alertes
- **Danger** : `#DC2626` — bouton pay penalty

### 5.2 Typographie
- **Lora** (serif) — titres, contenu des entrées (style "manuscrit"), bio IA
- **Inter** (sans-serif) — UI (boutons, labels, métadonnées)

### 5.3 Composants visuels distinctifs
- **Top bar sticky** : logo gradient violet + nom + bell avec pastille rouge
- **FAB** : bouton flottant gradient (mode journal seulement)
- **BottomNav** : 5 onglets (Journal, Portrait, Histoire, ADN, Sépulture)
- **Cards** : surface blanche + ombre subtile
- **Modals/sheets** : bottom-up avec drag handle
- **Sépulture** : monument plein écran avec gradient + étoiles random
- **Cemetery** : header gradient = niveau

### 5.4 Animations
- `fadeUp` (.25s) sur changement de view
- `spin` (1s linear) pour le loader IA
- Transition gradient (.4s) sur monument quand on change de niveau

## 6. Roadmap

### ✅ Fait (V1.0 stable)
- 5 écrans complets (Journal, Portrait, Biography, DNA, Sépulture)
- Cimetière public avec 11 profils démo
- Système 4 niveaux (Commun/Rare/Légendaire/Éternel)
- Système pénalités 4 paliers ($1 → $10000)
- Subscription monthly/yearly avec trial 3 jours
- Notifications + settings rappels (wake up + périodique + soir)
- 16 langues i18n
- Calendrier overlay avec navigation mois/année
- Architecture modulaire 15 fichiers
- Build script concat (`build.js` → `bundle.js` 157 KB)
- PWA installable + service worker

### 🔄 En cours
- Aucun dev actif

### 📋 À faire (priorité décroissante)

#### Critique (bloque V1.0 publique)
1. **Persistance des entrées** : actuellement les notes sont en RAM, perdues au reload. IndexedDB + chiffrement AES-GCM
2. **Implémenter vraies entrées vocales** : MediaRecorder API + stockage Blob, actuellement seulement durée affichée
3. **Implémenter vraies photos annuelles + quotidiennes** : Capacitor Camera + galerie locale

#### Important
4. **IA réelle** : intégrer Claude/OpenAI pour générer biographie + résumé hebdo (actuellement strings hardcoded)
5. **Backend cimetière** : Firebase Firestore pour profils publics + votes (actuellement données démo)
6. **Système de paiement réel** : Stripe ou Paddle pour subscription + pénalités + sépulture
7. Migration TypeScript + Vite (recette chrome-messenger)
8. Loading screen event-driven (`dn-ready` au lieu du setTimeout 1800ms)

#### Nice to have
9. Mode lecture après décès (URL publique pour le profil cimetière)
10. Export PDF biographie complète
11. Backup local (`.json.enc` chiffré avec mot de passe)
12. Reminders push réelles (Notifications API + Service Worker)
13. Verrouillage par PIN (privacy supplémentaire)
14. Tests E2E création / lecture / pénalité / paywall
15. Build APK Capacitor + soumission Play Store
16. Variantes humeurs personnalisables
17. Mode collaboratif (couple, famille — partager certaines entrées)

## 7. Risques

### Risques techniques
- **Pas de persistance** : c'est le bug bloquant N°1 — un utilisateur qui reload perd tout
- **Bundle non optimisé** (157 KB en un seul fichier non minifié) — acceptable pour un PWA mais améliorable
- **IA hardcodée** : la promesse "biographie générée par IA" n'est pas tenue actuellement

### Risques métier
- **Concept sépulture** : potentiellement clivant ("morbide?") — mais aussi puissant différenciateur
- **Tarifs très élevés** : 1 000 000 $ pour Éternel = aucun acheteur réel attendu, c'est un anchor pour rendre Légendaire (100 k $) "raisonnable" en comparaison. Stratégie risquée mais brand-defining
- **Modèle pénalités** : peut paraître punitif — à équilibrer avec ton de coaching bienveillant
- **Concurrence** : Day One, Journey, Diarium — différenciation = sépulture + pénalités + IA biographie
- **Marché B2C abonnement** : 14 $/mois est cher (Day One = 3 $/mois) — justifier par valeur perçue de l'héritage

### Risques éthiques
- **Profils décédés** : nécessite consentement explicite + mécanisme de gestion post-mortem (qui peut éditer ?)
- **Données ultra-personnelles** (ADN, croyances, valeurs) : doit absolument rester chiffré
- **Modèle "payer pour exister après la mort"** : éthiquement à défendre — comparer à monument funéraire physique

## 8. Conventions code

- React via CDN UMD, pas de JSX (createElement direct) → pas besoin de Babel
- Préfixe localStorage : `dn_*` (`dn_first_launch`, `dn_subscribed`, `dn_sub_dismissed`)
- Constants UPPERCASE : `LEGACY_LEVELS`, `PENALTY_TIERS`, `DNA_SECTIONS`, `MOODS`, `SUBSCRIPTION`
- `T` = objet design tokens (couleurs, ombres)
- `Ic` = objet icônes SVG
- `t(key)` = fonction de traduction (current lang dans `_currentLang`)
- `Si` = (non utilisé ici, propre à secretnote)
- Helpers utils : `todayStr()`, `isPast()`, `fmtLong()`, `fmtShort()`, `fmtDay()`, `fmt$()`
- Modules ES5-style (var, function), pas d'imports/exports → tout global après concat

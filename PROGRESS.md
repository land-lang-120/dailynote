# 📊 dailynote — Suivi

> Voir aussi : [CAHIER-CHARGES.md](CAHIER-CHARGES.md) (vision/spec complète)
> Mis à jour : **2026-04-23**

| | |
|---|---|
| **Stack** | React 18 (UMD CDN, createElement direct) + bundle vanilla concat (~157 KB) |
| **Statut** | 🟡 Beta (v1.0 fonctionnelle UI, persistance critique manquante) |
| **Type** | Journal de vie + biographie IA + sépulture virtuelle, freemium |
| **Tagline** | Chaque jour, approprie-toi ton histoire. |
| **URL** | (à déployer) |

---

## ✅ Fait

### Architecture
- 15 modules JS dans `js/` (config, i18n, data, components, journal, entry, penalties, portrait, biography, dna, sepulture, subscription, notifications, app, main)
- `build.js` Node concat → `bundle.js` (157 KB)
- PWA : `manifest.json` + `sw.js`
- 16 langues i18n (FR, EN, ES, PT, DE, IT, NL, TR, RU, AR, ZH, JA, KO, HI, SW, PL)

### Écran 1 — Journal (home)
- Liste chronologique groupée par date (Aujourd'hui / Hier / nom du jour)
- Texte ou voix (avec durée affichée)
- 12 humeurs (`MOODS`)
- 4 catégories (Réflexions, Conseils, Mémos, Gratitude)
- Calendrier overlay avec navigation mois/année + indicateur points par date
- Filtre par date depuis le calendrier
- Alerte jours manqués → ouvre `PenaltySheet`
- Indicateur scellé (🛡️)
- FAB nouvelle entrée (gradient violet)

### Écran 2 — Portrait
- **Photo annuelle** : 1er janvier + 31 décembre, archive perpétuelle
- **Photos quotidiennes** : matin (☀️) + soir (🌙) avec bouton compare
- Timeline 5 derniers jours

### Écran 3 — Biographie (IA)
- Bio principale en paragraphes Lora italique
- Bouton regenerate (placeholder 2s)
- Stats : entries, voix, scellées, catégories
- Résumé hebdo IA (placeholder 1.5s)

### Écran 4 — ADN (DNAScreen)
- 6 sections accordéon : Identité / Gastronomie / Tech / Style / Culture / Valeurs
- 30+ champs (nom, sang, MBTI, plat, voiture rêvée, parfum, devise, héritage…)
- Barre de progression % complétion
- Génération IA résumé "qui tu es" pour la sépulture

### Écran 5 — Sépulture (LE différenciateur)
- 4 niveaux d'héritage avec **vrais prix** :
  - ⏳ Commun : 100 $ / 30 ans (or)
  - 💎 Rare : 1 000 $ / 50 ans (platine)
  - 🏆 Légendaire : 100 000 $ / 100 ans (diamant)
  - ♾️ Éternel : 1 000 000 $ / pour toujours (éternium violet)
- Monument personnel : gradient change selon niveau choisi
- Toggle public/privé
- Stats (entries, années, votes, lecteurs)
- Système de votes
- **Cimetière public** (`CemeteryScreen`) : 11 profils démo répartis sur les 4 niveaux

### Système Pénalités
- 4 paliers : 1 $ (24h) / 10 $ (48h) / 100 $ (72h) / 10 000 $ (mois)
- Sheet bottom-up déclenché depuis l'alerte journal
- Message philosophique : "le coût représente la valeur du temps"

### Subscription (paywall)
- Trial 3 jours (`dn_first_launch` → countdown)
- Monthly 14 $ / Yearly 144 $ (économie 24 $)
- Plein écran avec gradient cosmique sombre
- Liste des features
- **Pas de paiement réel intégré**

### Notifications
- 3 onglets (Notifs / Settings / Langues)
- 5 notifs démo (rappel soir, matin, streak 7j, IA résumé, pénalité)
- Settings : wake up time + périodicité (2h/4h/6h/8h) + soir reminder
- Sélecteur de langue avec drapeaux

### UI/UX
- Charte paper warm (#FAF9F7) + accent purple (#6C5CE7)
- Lora (serif) pour contenu, Inter (sans-serif) pour UI
- 5 onglets BottomNav
- Top bar sticky avec bell + pastille rouge
- Cards + sheets bottom-up + modals plein écran
- Toast notifications

### Documentation
- CAHIER-CHARGES.md rétrospectif (vision, personas, périmètre, architecture, roadmap, risques)

## 🔄 En cours

- Aucun développement actif

## 📋 À faire (priorité décroissante)

### Critique (bloque V1.0 publique)
1. ~~Créer `CAHIER-CHARGES.md`~~ ← fait dans cette session
2. **Persistance des entrées** : actuellement RAM only, perdu au reload. Migrer vers IndexedDB + chiffrement AES-GCM
3. **Vraies entrées vocales** : MediaRecorder API + Blob storage (actuellement seulement durée affichée)
4. **Vraies photos** : Capacitor Camera API + galerie locale (annuel + quotidien)
5. **Loading screen event-driven** : actuellement `setTimeout(1800ms)` dans index.html → dispatcher `dn-ready` depuis main.js (recette Byer/CarExpress)

### Important
6. **IA réelle** : intégrer Claude/OpenAI pour biographie + résumé hebdo (actuellement strings hardcodées)
7. **Backend cimetière** : Firebase Firestore pour profils publics + votes
8. **Système de paiement réel** : Stripe/Paddle pour subscription + pénalités + sépulture
9. Migration TypeScript + Vite (recette chrome-messenger)

### Nice to have
10. Mode lecture après décès (URL publique du profil cimetière)
11. Export PDF biographie complète
12. Backup local `.json.enc` chiffré
13. Reminders push réelles (Notifications API + SW)
14. Verrouillage par PIN (privacy)
15. Tests E2E (création / lecture / pénalité / paywall)
16. Build APK Capacitor + soumission Play Store
17. Mode collaboratif (couple, famille — partage certaines entrées)

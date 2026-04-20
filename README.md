# Le Journal de Milou

Site Astro pour **lejournaldemilou.fr** — magazine premium FR sur l'éducation, la santé et la vie d'un chiot en appartement. Hub central du projet @snoopy_luminy (projet Milou — NOVARIA SASU).

- **Stack** : Astro 5 + Tailwind 4 + MDX + TypeScript strict
- **Output** : statique (`dist/`)
- **Deploy** : Cloudflare Pages
- **Domaine** : `lejournaldemilou.fr` (NDD chez Hostinger)

---

## 1. Développement local

### Prérequis

- Node.js **20+** (voir `.nvmrc`, faire `nvm use` si nvm)
- npm 10+ (fourni avec Node 20)

### Installation

```bash
cd lejournaldemilou
nvm use        # ou s'assurer que node -v >= 20
npm install    # pas encore fait : Julien lance ça en premier
```

### Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | serveur de dev (http://localhost:4321), HMR activé |
| `npm run build` | build statique dans `dist/` |
| `npm run preview` | serveur local qui sert `dist/` (vérif finale avant push) |
| `npm run typecheck` | `astro check` — valide TypeScript + schema des collections |

---

## 2. Structure du projet

```
lejournaldemilou/
├── astro.config.mjs          # Config Astro + Tailwind v4 + sitemap + mdx + icons
├── tsconfig.json
├── package.json
├── wrangler.toml             # Stub Cloudflare Pages (optionnel)
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── og/                   # (vide) OG images à ajouter plus tard
├── src/
│   ├── config/site.ts        # Source de vérité : SITE, NAV, catégories
│   ├── content.config.ts     # Schéma des collections articles + journal
│   ├── styles/globals.css    # Design tokens + Tailwind v4 @theme
│   ├── layouts/BaseLayout.astro
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ArticleCard.astro
│   │   ├── HeroArticle.astro
│   │   ├── Prose.astro
│   │   ├── AffiliateLink.astro        # rel="sponsored nofollow" + badge "partenaire"
│   │   ├── VetDisclaimer.astro
│   │   ├── Newsletter.astro            # form Klaviyo-ready
│   │   ├── TableOfContents.astro       # IntersectionObserver
│   │   ├── PawDivider.astro
│   │   └── Breadcrumbs.astro           # schema.org BreadcrumbList
│   ├── pages/
│   │   ├── index.astro                 # Home magazine
│   │   ├── a-propos.astro              # E-E-A-T, méthodo
│   │   ├── newsletter.astro            # lead magnet landing
│   │   ├── 404.astro
│   │   ├── rss.xml.ts
│   │   ├── guides/
│   │   │   ├── index.astro             # Hub guides (grouped par catégorie)
│   │   │   └── [...slug].astro         # Détail article
│   │   ├── journal/
│   │   │   ├── index.astro             # Hub journal (timeline)
│   │   │   └── [...slug].astro         # Détail entrée
│   │   ├── mentions-legales.astro
│   │   ├── confidentialite.astro
│   │   ├── cookies.astro
│   │   ├── transparence.astro
│   │   └── cgu.astro
│   └── content/
│       ├── articles/
│       │   ├── proprete-chiot-appartement-guide-complet.mdx
│       │   ├── kong-chiot-recettes-dunbar.mdx
│       │   └── habituer-chiot-cage-progressif.mdx
│       └── journal/
│           ├── 2026-04-01-mon-premier-kong-seul.md
│           └── 2026-04-15-pourquoi-je-pleure-dans-la-cage.md
└── README.md
```

---

## 3. Ajouter du contenu

### Un nouveau guide (SEO)

Créer `src/content/articles/mon-slug.mdx` avec le frontmatter suivant :

```mdx
---
title: "Titre H1 (8-100 chars)"
description: "Meta description 80-180 chars"
publishedAt: 2026-05-01
updatedAt: 2026-05-05      # optionnel
author: julien             # ou "milou"
category: education        # proprete | education | sante | alimentation | accessoires | race | socialisation
heroImage: ../../assets/image.jpg   # optionnel (import automatique optimisé)
heroImageAlt: "Alt obligatoire"
keywords:
  - mot-clé principal
  - mots-clés secondaires
faqs:                       # optionnel — déclenche schema.org FAQPage
  - question: "..."
    answer: "..."
affiliateProducts:          # optionnel — bloc "Ce qu'on utilise"
  - title: "Produit"
    url: "https://www.amazon.fr/...?tag=journalmilou-21"
    note: "Pourquoi on a choisi ce produit"
vetDisclaimer: true         # true pour les sujets santé
---

import AffiliateLink from '~/components/AffiliateLink.astro';
import VetDisclaimer from '~/components/VetDisclaimer.astro';

Contenu markdown / MDX ici.

Liens affiliés inline : <AffiliateLink href="https://www.amazon.fr/...?tag=journalmilou-21">nom du produit</AffiliateLink>

Liens internes placeholder : [[autre-slug]] (à remplacer par `<a href="/guides/autre-slug">` quand les articles existent).
```

### Une nouvelle entrée de journal

Créer `src/content/journal/YYYY-MM-DD-slug.md` :

```md
---
title: "Titre de l'entrée"
date: 2026-05-01
mood: "espiègle"              # optionnel
heroImageAlt: "Alt"
excerpt: "Résumé 40-220 chars"
---

Contenu markdown à la 1ère personne, signé automatiquement "— Milou 🐾" à la fin de la page.
```

---

## 4. Déploiement Cloudflare Pages

### 4.1 Pousser le code sur GitHub

```bash
cd lejournaldemilou
git init
git add .
git commit -m "feat: initial scaffold"
# Créer le repo sur GitHub : novaria-france/lejournaldemilou (ou nom de ton choix)
git branch -M main
git remote add origin git@github.com:novaria-france/lejournaldemilou.git
git push -u origin main
```

### 4.2 Créer le projet Cloudflare Pages

1. Aller sur [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → onglet **Pages** → **Connect to Git**.
2. Autoriser Cloudflare sur le compte GitHub `novaria-france`, sélectionner le repo `lejournaldemilou`.
3. **Configuration du build** :
   - **Project name** : `lejournaldemilou`
   - **Production branch** : `main`
   - **Framework preset** : `Astro`
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
   - **Root directory** : `/` (laisser vide)
   - **Environment variables** :
     - `NODE_VERSION` = `20`
4. **Save and Deploy**. Le premier build prend ~2-3 min. Tu obtiens une URL `lejournaldemilou.pages.dev`.

### 4.3 Ajouter le domaine custom

Dans le projet Cloudflare Pages → onglet **Custom domains** → **Set up a custom domain** :

1. Ajouter `lejournaldemilou.fr` (apex).
2. Ajouter `www.lejournaldemilou.fr` (Cloudflare propose un redirect automatique vers l'apex, ou l'inverse selon ta préférence).

Cloudflare te donne les instructions DNS à suivre.

### 4.4 DNS chez Hostinger

**Deux options** — choisis l'une des deux :

#### Option A (recommandée) — Passer les nameservers à Cloudflare

Avantages : gestion DNS complète depuis Cloudflare, HTTPS auto, protection anti-DDoS, plus rapide.

1. Ajouter `lejournaldemilou.fr` à ton compte Cloudflare : **Add site** (onglet principal du dashboard CF, pas Pages).
2. Cloudflare scanne les enregistrements DNS existants, te propose un plan Free.
3. Cloudflare te donne 2 nameservers (ex. `anna.ns.cloudflare.com`, `bob.ns.cloudflare.com`).
4. Sur Hostinger : **Domaines** → `lejournaldemilou.fr` → **DNS / Nameservers** → **Utiliser des nameservers personnalisés** → coller les 2 NS Cloudflare → **Enregistrer**.
5. Propagation DNS : 1 à 48 h (généralement < 4 h). Cloudflare t'envoie un email quand c'est actif.
6. Une fois actif, le custom domain dans Pages se propage automatiquement.

#### Option B — Garder les nameservers Hostinger

Si tu préfères garder la gestion DNS chez Hostinger :

1. Sur Hostinger : **Domaines** → `lejournaldemilou.fr` → **DNS**.
2. Ajouter les enregistrements :
   - **Type** : `CNAME`, **Nom** : `www`, **Valeur** : `lejournaldemilou.pages.dev`
   - **Type** : `A`, **Nom** : `@`, **Valeur** : voir les IPs fournies par Cloudflare Pages dans l'onglet Custom Domains (2 IPs A).
3. Enregistrer. Propagation 1-24 h.

Cloudflare émettra un certificat SSL gratuit automatiquement (Let's Encrypt).

---

## 5. Variables d'environnement

Aucune n'est nécessaire pour le build statique actuel. Les valeurs sensibles sont toutes dans `src/config/site.ts` et à remplir **avant le premier deploy** :

| Variable (dans `site.ts`) | À remplir par Julien |
|---|---|
| `SITE.klaviyo.listId` | ID de la liste newsletter dans Klaviyo |
| `SITE.klaviyo.companyId` | Account ID Klaviyo (clé publique du compte) |
| `SITE.ga4` | ID Google Analytics 4 (format `G-XXXXXXXXXX`) + **décommenter le snippet dans `BaseLayout.astro`** |
| `SITE.gsc` | Token de vérification Google Search Console (contenu du meta tag) |
| `SITE.amazonAssociates.tag` | Tracking ID Amazon Associates (actuellement `journalmilou-21`, à vérifier qu'il est bien créé dans le compte) |

---

## 6. Google Search Console

1. Après le premier deploy sur `lejournaldemilou.fr`, aller sur [search.google.com/search-console](https://search.google.com/search-console).
2. **Add property** → **URL prefix** → `https://lejournaldemilou.fr`.
3. Méthode de vérification recommandée : **HTML tag**. Copier la valeur `content="..."` et la coller dans `SITE.gsc` dans `src/config/site.ts`. Redéployer.
4. Ou : vérification DNS via Cloudflare (TXT record).
5. Soumettre `https://lejournaldemilou.fr/sitemap-index.xml` dans **Sitemaps**.

---

## 7. Klaviyo — newsletter

Le composant `<Newsletter />` pointe vers une URL du type :
`https://manage.kmail-lists.com/subscriptions/subscribe?a={companyId}&g={listId}`.

À faire dans Klaviyo :

1. Créer une **liste** dédiée : `Le Courrier de Milou`.
2. Configurer le double opt-in (recommandé RGPD).
3. Créer un flow de bienvenue (1 email, auto-déclenché) : voir skill `klaviyo-advanced`.
4. Récupérer `listId` (lettres/chiffres) et `companyId` (clé publique) → coller dans `src/config/site.ts`.

---

## 8. Google Analytics 4

Dans `src/layouts/BaseLayout.astro`, le snippet GA4 est **commenté**. Pour l'activer :

1. Créer une propriété GA4 dans [analytics.google.com](https://analytics.google.com).
2. Récupérer le Measurement ID (format `G-XXXXXXXXXX`).
3. Coller dans `SITE.ga4` (`src/config/site.ts`).
4. Décommenter les balises `<script>` GA4 dans `BaseLayout.astro` (recherche : `GA4 placeholder`).

**Important RGPD** : le snippet GA4 ne doit se déclencher qu'après consentement cookies. À brancher avec une banner consent (tarteaucitron, Axeptio, Didomi) avant prod full — ou à minima implémenter un petit banner maison.

---

## 9. Dettes et TODO connus (pour Julien)

### À remplir / configurer
- [ ] `SITE.klaviyo.listId` + `companyId`
- [ ] `SITE.ga4` + décommenter le snippet
- [ ] `SITE.gsc` (token de vérification GSC)
- [ ] Tag Amazon Associates (vérifier `journalmilou-21` créé dans le compte)
- [ ] Créer `public/og/default.jpg` (1200×630) — OG image par défaut

### Fonctionnalités stubées
- Images hero des articles : pas de fichiers image encore. Les articles sont en `heroImage` optional — quand tu ajoutes des images, crée `src/assets/articles/` et importe dans le frontmatter.
- Cookie consent banner : pas encore présent. À brancher avant d'activer GA4 (choix : Axeptio gratuit tier / Didomi / custom).
- Tracking JS affiliate clicks : les liens ont `data-affiliate="true"` et `data-merchant` — il suffit de brancher un petit snippet GA4 `gtag('event', 'affiliate_click', { merchant, href })` au click listener global.

### SEO à suivre
- Ajouter `hreflang fr-FR` si jamais version internationale (pas prioritaire).
- Créer un article par semaine (objectif SEO).
- Internal linking : les placeholders `[[slug]]` dans les MDX doivent être remplacés par des vrais `<a href="/guides/slug">` après publication (je ne l'ai pas fait automatiquement pour éviter les 404 si un article est renommé).

---

## 10. Contact

NOVARIA SASU · SIRET 993 976 323 00010 · [info@novaria-france.fr](mailto:info@novaria-france.fr)

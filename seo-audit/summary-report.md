# Rapport de synthèse SEO — lejournaldemilou.fr

*DataforSEO audit, avril 2026 — Julien Amodeo / NOVARIA*

## Chiffres-clés

- **Keywords analysés** : 680 (filtrés, volume FR ≥ 30)
- **Volume mensuel cumulé** : 1 273 560 recherches/mois (France)
- **Difficulté moyenne pondérée** : 4.0/100 — marché SOUS-compétitif
- **Budget DataforSEO dépensé** : ~$0,38 (sur $28 de crédits disponibles)

## Top 3 hubs par opportunité (ratio volume / difficulté)

1. **Race Teckel** — 858 580 recherches/mo  diff moy 0.4  ratio 858 580
2. **Race Papillon** — 234 740 recherches/mo  diff moy 3.2  ratio 73 356
3. **Alimentation Chiot** — 83 060 recherches/mo  diff moy 2.7  ratio 30 763

## Projections de trafic organique

Basées sur les 16 articles rédigés (Mois 1-4), en ciblant uniquement leurs keywords principaux.
Modèle CTR conservateur : #3 = 10%, #5 = 5%, #10 = 2%.

| Horizon | % top 10 | % top 5 | % top 3 | Trafic organique mensuel (projeté) |
|---|---|---|---|---|
| Mois 6 | 35% | 15% | 5% | **~3 021** visites/mois |
| Mois 12 | 45% | 25% | 15% | **~5 655** visites/mois |

> *Ces projections excluent les keywords secondaires et la longue traîne (typiquement +30-50% de trafic). Elles excluent aussi les 32 keywords suggérés pour les mois 5-6. Considérer comme plancher.*

## 5 Quick Wins — à publier EN PRIORITÉ

- **03-teckel-guide-complet-race** — `teckel` : 110 000 vol, diff 0 — pillar MASSIF
- **16-teckel-croise-papillon-le-mini-nanodog** — `teckel papillon` : 260 vol, diff 0 — niche unique, ZÉRO concurrent solide
- **12-croquettes-chiot-sans-cereales-comparatif** — `croquettes pour chiot` : 5 400 vol, diff 0 — commercial BOFU, affiliation Amazon directe
- **09-vermifuge-chiot-calendrier-dosage** — `vermifuge chiot` : 3 600 vol, diff 0 — demande récurrente chaque printemps
- **04-chien-papillon-guide-race-epagneul-nain-continental** — `chien papillon` : 27 100 vol, diff 4 — pillar gros volume, faible concurrence

## Insights stratégiques

### Gold #1 : le niche "Teckel × Papillon"
Seulement 7 keywords, 2 130 vol/mo cumulé, mais : AUCUN article FR dédié sérieux. Milou EST cet article. Prévoir une galerie photo mensuelle + vidéo TikTok cross-posting.

### Gold #2 : le marché FR puppy est sous-compétitif
Difficulté moyenne 4.0/100 sur 680 kws. Les 3 gros blogs FR (Wamiz, La Compagnie des Animaux, Hector Kitchen) restent généralistes. Milou peut dominer la verticale "chiot appartement + races petites" en 6-9 mois.

### Gold #3 : variantes à 27 100 vol/mois pour "chien papillon"
7 variations quasi-identiques à 27 100/mo chacune = 1 pillar intercepte la totalité. Difficulté 3-7 — un pillar bien structuré peut ranker top 5 en 3 mois.

### Menace : cannibalisation interne si mal géré
6 groupes de variantes (cf. architecture-hub-spoke.md) doivent CHACUN tenir dans un SEUL article. Écrire 5 articles pour 5 variantes tue le ranking.

### Gap détecté : "chiot appartement" (vol 30, diff 49)
Volume faible MAIS diff absurdement élevée (seule diff 49 du dataset). Signe qu'un acteur a bien verrouillé cette requête. Contourner : attaquer les variantes longues-traîne ("propreté chiot appartement", "chiot seul appartement", "chiot balcon terrasse") avant le pillar exact.

## Next actions (ordre d'exécution)

1. **Valider la stack technique** : Astro + Cloudflare Pages déjà en place — OK
2. **Publier les 16 briefs en 8 semaines** (S1 → S8 du calendrier) — Lundi/Jeudi
3. **Créer les 4 pages-pillars EN PRIORITÉ** (#1, #2, #3, #4) car elles accumulent le jus SEO
4. **Installer GSC + GA4 + tracker Ahrefs gratuit** dès S1 pour mesurer le ranking
5. **Brand @snoopy_luminy cross-post** : 1 Reel/article — levier viral + backlinks sociaux
6. **À S9, re-auditer** : faire un 2e run DataforSEO pour ajuster les briefs 17-32 sur données réelles
7. **Pas d'affiliation avant S4** — laisser la confiance s'installer, puis activer Amazon Associates FR

## Livrables dans ce dossier

- `seeds.txt` — 40 seeds de départ
- `keywords-master.xlsx` — base complète (4 sheets : All, Pillars, Top50, par hub)
- `keywords-scored.csv` — CSV brut exploitable
- `architecture-hub-spoke.md` — architecture détaillée
- `briefs/*.md` — 16 briefs prêts à rédiger
- `calendrier-editorial-6mois.md` — planning 24 semaines
- `summary-report.md` — ce document
- `api_cache/*.json` — raw API responses (pour audit / retraitement)
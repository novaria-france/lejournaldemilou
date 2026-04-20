export const SITE = {
  name: 'Le Journal de Milou',
  shortName: 'Le Journal de Milou',
  url: 'https://lejournaldemilou.fr',
  locale: 'fr-FR',
  description:
    "Le journal d'un mini-chien à Marseille — guides pratiques et carnet intime sur l'éducation, la santé et la vie d'un chiot en appartement.",
  author: {
    name: 'Julien Amodeo',
    email: 'info@novaria-france.fr',
    role: 'Éleveur à la maison de Milou, fondateur NOVARIA SASU',
    url: 'https://lejournaldemilou.fr/a-propos',
  },
  org: {
    legalName: 'NOVARIA SASU',
    siret: '993 976 323 00010',
    president: 'Julien Amodeo',
    email: 'info@novaria-france.fr',
    domain: 'novaria-france.fr',
    mediator: 'CM2C',
    rcPro: 'MMA — Cabinet César Prat',
  },
  social: {
    instagram: 'https://www.instagram.com/snoopy_luminy',
    tiktok: 'https://www.tiktok.com/@snoopy_luminy',
    youtube: 'https://www.youtube.com/@snoopy_luminy',
  },
  // Klaviyo list to wire up later. Leave placeholder.
  klaviyo: {
    listId: 'REPLACE_WITH_LIST_ID',
    companyId: 'REPLACE_WITH_COMPANY_ID',
  },
  // GA4 placeholder — uncomment snippet in BaseLayout when filled
  ga4: 'G-XXXXXXXXXX',
  // GSC verification (HTML tag content only)
  gsc: 'REPLACE_WITH_GSC_TOKEN',
  // Amazon Associates FR
  amazonAssociates: {
    tag: 'journalmilou-21',
  },
  defaultOgImage: '/og/default.jpg',
};

export const NAV_MAIN = [
  { label: 'Guides', href: '/guides' },
  { label: 'Journal', href: '/journal' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Newsletter', href: '/newsletter' },
] as const;

export const NAV_LEGAL = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'CGU', href: '/cgu' },
  { label: 'Transparence', href: '/transparence' },
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  proprete: 'Propreté',
  education: 'Éducation',
  sante: 'Santé',
  alimentation: 'Alimentation',
  accessoires: 'Accessoires',
  race: 'Race & morphologie',
  socialisation: 'Socialisation',
};

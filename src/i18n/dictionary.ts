/**
 * The shape every locale must fill. Keys name the meaning of a string, never
 * its phrasing, so each locale can choose its own register.
 */
export type FeatureId = 'split' | 'settle' | 'nudge';

export type Direction = 'owedToYou' | 'youOwe';

export interface Dictionary {
  site: {
    name: string;
    tagline: string;
    description: string;
    developer: string;
    supportEmail: string;
  };
  nav: {
    home: string;
    privacy: string;
    skipToContent: string;
    language: string;
  };
  footer: {
    privacy: string;
    deleteAccount: string;
    madeBy: string;
  };
  legal: {
    privacy: { description: string };
    deleteAccount: { description: string };
    englishOnly: string;
  };
  store: {
    comingSoon: string;
    getIt: string;
  };
  notFound: {
    heading: string;
    body: string;
    home: string;
  };
  landing: {
    how: string;
    features: string;
    privacyLabel: string;
    trySplit: string;
    intro: string[];
    highlight: string;
    lede: string;
    explore: string;
    trust: string[];
    alt: string;
    ticket: string;
    price: string;
    band: string[];
    demo: string[];
    people: string;
    minus: string;
    plus: string;
    names: string[];
    error: string;
    scenarios: {
      label: string;
      title: string;
      hint: string;
      unit: string;
      currency: 'HK$' | 'NT$' | '¥';
      loan?: boolean;
      amount: number;
      count: number;
      result: string;
    }[];
    tour: string;
    slides: { label: string; title: string; body: string; alt: string }[];
    privacy: { heading: string; body: string; link: string };
  };
  home: {
    lede: string;
    reassurance: string;
    hero: {
      label: string;
      screenAlt: string;
      records: { title: string; amount: string; outcome: string; direction: Direction }[];
    };
    features: {
      heading: string;
      screenAlt: string;
      items: { id: FeatureId; title: string; body?: string }[];
    };
    privacy: {
      heading: string;
      body: string;
      link: string;
    };
    cta: {
      heading: string;
    };
  };
}

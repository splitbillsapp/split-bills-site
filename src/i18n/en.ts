import type { Dictionary } from './dictionary';

export const en: Dictionary = {
  site: {
    name: 'Split Bills',
    tagline: 'Who owes whom, and why.',
    description:
      'Split Bills: Track shared meals, tickets, and trips. Every balance shows the expenses and repayments behind it.',
    developer: 'Andrew Sze-To',
    supportEmail: 'support@splitbillsapp.com',
  },
  nav: {
    home: 'Home',
    privacy: 'Privacy',
    skipToContent: 'Skip to content',
    language: 'Language',
  },
  footer: {
    privacy: 'Privacy policy',
    deleteAccount: 'Deleting your account',
    madeBy: 'Made by {developer}.',
  },
  legal: {
    privacy: {
      description:
        'What Split Bills stores on your phone, what is stored if you sign in, and how to delete it.',
    },
    deleteAccount: {
      description: 'How to delete your Split Bills account, in the app or by email.',
    },
    englishOnly: 'This page is available in English.',
  },
  store: {
    comingSoon: 'Coming to Google Play',
    getIt: 'Get it on Google Play',
  },
  notFound: {
    heading: 'Nothing here.',
    body: "The page you followed doesn't exist, or it moved.",
    home: 'Go to the home page',
  },
  landing: {
    how: 'How it works',
    features: 'Features',
    privacyLabel: 'Privacy',
    trySplit: 'Try a split',
    intro: ['Split the bill.', 'Keep the'],
    highlight: 'friendship.',
    lede: 'From pizza nights to trips abroad, see who owes what and how it all adds up.',
    explore: 'Explore the app',
    trust: ['No account required', 'No ads'],
    alt: 'Split Bills home screen with balances',
    ticket: 'Alex owes you',
    price: 'HK$225',
    band: ['Group dinners', 'Weekend trips', 'Everyday IOUs'],
    demo: ['One bill.', 'Everyone’s share.'],
    people: 'People',
    minus: 'Remove person',
    plus: 'Add person',
    names: ['Your share', 'Alex', 'Sam', 'Jamie', 'Kit', 'Jo'],
    error: 'Enter a whole amount from 0 to 999,999.',
    scenarios: [
      {
        label: 'Dinner',
        title: 'Pizza night',
        hint: 'You paid for dinner. Change the bill or the headcount to see what your friends owe you.',
        unit: 'Total (HKD)',
        currency: 'HK$',
        amount: 900,
        count: 4,
        result: 'You’ll get back',
      },
      {
        label: 'Japan trip',
        title: 'Train tickets',
        hint: 'You bought everyone’s tickets. Split the cost in yen and keep it separate from your HK dollar balance.',
        unit: 'Total (JPY)',
        currency: '¥',
        amount: 39000,
        count: 3,
        result: 'You’ll get back',
      },
      {
        label: 'IOU',
        title: 'Loan to Alex',
        hint: 'You lent Alex some money. Enter the amount to see the full IOU.',
        unit: 'Total (HKD)',
        currency: 'HK$',
        amount: 200,
        count: 2,
        loan: true,
        result: 'Alex owes you',
      },
    ],
    tour: 'Inside Split Bills',
    slides: [
      {
        label: 'Splits',
        title: 'Split your way.',
        body: 'Divide equally, by shares, percentages or exact amounts. You can even record multiple payers.',
        alt: 'split screen',
      },
      {
        label: 'IOUs',
        title: 'Just the two of you.',
        body: 'Keep track of a quick loan without setting up a group.',
        alt: 'iou screen',
      },
      {
        label: 'Balances',
        title: 'Where did that number come from?',
        body: 'See the expenses and repayments behind each balance, currency by currency.',
        alt: 'person screen',
      },
      {
        label: 'Nudge',
        title: 'A gentle reminder.',
        body: 'Edit the message and choose where to share it. Nothing gets sent automatically.',
        alt: 'nudge screen',
      },
      {
        label: 'Calendar',
        title: 'When was that dinner?',
        body: 'Browse the calendar to find a past expense by date.',
        alt: 'calendar screen',
      },
    ],
    privacy: {
      heading: 'Your money is your business.',
      body: 'Keep records on your phone. Sign in only if you want backup. No ads, tracking or contact access.',
      link: 'Read the privacy policy',
    },
  },
  home: {
    lede: 'Track shared meals, tickets, and trips. Every balance shows the expenses and repayments behind it.',
    reassurance: 'No account required. No ads.',
    hero: {
      label: 'A balance and the records behind it',
      screenAlt:
        "Priya's balance in Split Bills: owes you HK$520.00, you owe ¥11,000, followed by the three expenses that produced it",
      records: [
        {
          title: 'Concert tickets',
          amount: 'HK$1,560.00',
          outcome: 'Priya owes you HK$520.00',
          direction: 'owedToYou',
        },
        {
          title: 'Shinkansen tickets',
          amount: '¥39,000',
          outcome: 'You owe Priya ¥13,000',
          direction: 'youOwe',
        },
        {
          title: 'Ramen in Tokyo',
          amount: '¥6,000',
          outcome: 'Priya owes you ¥2,000',
          direction: 'owedToYou',
        },
      ],
    },
    features: {
      heading: 'Keep track, from the first IOU to the last repayment',
      screenAlt:
        'New expense: four people chosen, HK$900.00 in the dock, split equally, paid by you',
      items: [
        {
          id: 'split',
          title: 'A quick IOU or a group bill',
          body: 'Add an IOU for one person, or split a bill equally, by percentage, by shares, or by exact amounts. Multiple people can pay. Balances stay separate for each currency.',
        },
        {
          id: 'settle',
          title: 'Record repayments in seconds',
          body: 'The full balance and today’s date are filled in. Record the repayment when you’ve been paid.',
        },
        {
          id: 'nudge',
          title: 'Reminders in your own words',
          body: 'Edit your reminder, then choose when and where to send it. The app never messages anyone for you.',
        },
      ],
    },
    privacy: {
      heading: 'On your phone. Backed up only if you choose.',
      body: 'Use it without an account. Sign in for backup. No ads, analytics, tracking, or contact access.',
      link: 'Read the privacy policy',
    },
    cta: {
      heading: 'Stop keeping it all in your head.',
    },
  },
};

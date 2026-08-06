export interface Step {
  tab: string;
  n: string;
  title: string;
  body: string;
  meta: string;
  /** Original placeholder caption from the handoff — describes the intended image subject. */
  img: string;
}

export const STEPS: Step[] = [
  {
    tab: 'Apply',
    n: '01',
    title: 'Apply online in a couple of minutes',
    body: "One short form: your vehicle, your current loan and how to reach you. No documents to dig up, and the inquiry is a soft pull, so your credit score is untouched.",
    meta: '~2 minutes',
    img: 'screenshot — application form',
  },
  {
    tab: 'Match',
    n: '02',
    title: 'Meet your loan consultant',
    body: "A named consultant picks up your file the same day and calls to understand what you are trying to fix: a payment that is too high, a punitive rate, or a co-signer you want released.",
    meta: 'Same-day contact',
    img: 'photo — consultant at desk',
  },
  {
    tab: 'Shop',
    n: '03',
    title: 'We shop 50+ lenders',
    body: "Rather than you calling banks one at a time, we put your file in front of credit unions, regional banks and specialty auto lenders at once, including terms not published to the public.",
    meta: '50+ lender network',
    img: 'diagram — lender network',
  },
  {
    tab: 'Choose',
    n: '04',
    title: 'You choose the offer',
    body: "We lay the offers side by side, explain the trade-off between rate and term in dollars, and give a straight recommendation. If nothing beats your current loan, we say so.",
    meta: 'No obligation',
    img: 'screenshot — offer comparison',
  },
  {
    tab: 'Close',
    n: '05',
    title: 'We handle the paperwork',
    body: "Signing, title work, payoff of your prior lender and follow-up until it clears. Some clients are eligible to skip up to 90 days of payments after closing.",
    meta: 'Days, not weeks',
    img: 'photo — signing documents',
  },
];

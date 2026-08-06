export interface Story {
  name: string;
  location: string;
  vehicle: string;
  headline: string;
  monthly: string;
  rate: string;
  /** Original placeholder caption. Rendered as a designed portrait treatment, never a stock face. */
  image: string;
  body: string;
}

export const STORIES: Story[] = [
  {
    name: 'Famatta J.',
    location: 'New Brunswick, NJ',
    vehicle: '2017 Dodge Journey',
    headline: 'Cut $371 a month and $13,000 overall',
    monthly: '−$371',
    rate: '35.69% → 13.6%',
    image: 'client portrait',
    body: "Famatta financed her Journey at 35.69% APR, a rate the dealership never really explained. Her consultant placed the loan with a credit union at 13.6%. The payment dropped by $371 a month and roughly $13,000 came off the life of the loan, money she and her husband are putting toward a house.",
  },
  {
    name: 'Marcus T.',
    location: 'Mesa, AZ',
    vehicle: '2021 Ford F-150',
    headline: 'Kept the truck, dropped the payment',
    monthly: '−$214',
    rate: '14.2% → 7.9%',
    image: 'client portrait',
    body: "Marcus took the dealer's financing to get into the truck quickly. Eighteen months of on-time payments later, his score had moved enough to requalify. Same truck, same term, $214 less every month.",
  },
  {
    name: 'Dana R.',
    location: 'Columbus, OH',
    vehicle: '2019 Subaru Outback',
    headline: 'Removed a co-signer and saved $96',
    monthly: '−$96',
    rate: '11.4% → 8.2%',
    image: 'client portrait',
    body: "Dana wanted her father off the title before he retired. Refinancing released him from the obligation entirely and trimmed the rate at the same time.",
  },
];

import type { GenericPage } from './blocks';

// Verbatim marketing copy for the standard content pages, structured as blocks.
export const GENERIC_PAGES: GenericPage[] = [
  {
    slug: 'auto-loan-refinancing',
    eyebrow: 'Refinance',
    title: 'Auto loan refinancing',
    intro:
      'Replace the loan you were handed at the dealership with one shopped across more than fifty lenders. Average client saving: $148 a month.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Overview',
            title: 'A better loan for the car you already own.',
            paras: [
              'Refinancing pays off your existing auto loan with a new one on better terms. Nothing about the vehicle changes; you keep driving the same car, and the title simply moves to the new lender. What changes is the rate, the term, or both.',
              'Most people who come to us financed in a hurry. The dealership arranged the loan while the paperwork was already in motion, and the rate reflected that. If your credit has improved since, or market rates have moved, that original rate is almost certainly no longer the best available to you.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { k: 'Lower the rate', t: 'Pay less for the same car', d: 'A rate reduction shrinks both the monthly payment and the total interest across the life of the loan.' },
              { k: 'Extend the term', t: 'Free up monthly cash', d: 'Stretching the remaining term reduces the payment immediately. We show you exactly what that costs in interest.' },
              { k: 'Shorten the term', t: 'Own it sooner', d: 'If the budget allows, a shorter term at a lower rate can cut years and thousands off the loan.' },
              { k: 'Change the parties', t: 'Release a co-signer', d: 'Refinancing is the cleanest way to remove a co-signer from an auto loan entirely.' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Requirements',
            title: 'What lenders look for.',
            paras: ['Minimums vary by lender; these are the general thresholds across our network.'],
          },
          {
            kind: 'table',
            head: ['Criterion', 'Typical requirement'],
            rows: [
              ['Credit score', '560 minimum'],
              ['Credit history', 'Six months plus one trade line'],
              ['Income', '$1,500 per month, varies by lender'],
              ['Loan amount', '$5,000 – $150,000'],
              ['Vehicle age', 'Generally under 10 years'],
              ['Mileage', 'Generally under 150,000 miles'],
              ['Term available', '12 – 96 months'],
              ['Estimated APR**', '4.99% – 19.24%'],
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Eligibility',
            title: 'You are probably a fit if any of this sounds familiar.',
            paras: [],
          },
          {
            kind: 'checklist',
            items: [
              { t: "You've paid on time", d: 'A clean payment history is the strongest single thing you can bring to a lender.' },
              { t: 'Under 10 years, under 150k miles', d: 'Most lenders want a vehicle with useful life remaining.' },
              { t: 'Your credit has improved', d: 'A better score since signing usually means a materially better rate.' },
              { t: 'You need budget room', d: 'Lower the payment, shorten the term, or both. We show the trade-off in dollars.' },
              { t: 'You want a co-signer off', d: 'Refinancing releases them from the obligation cleanly.' },
              { t: "You're upside down", d: "Owing more than it's worth does not automatically disqualify you." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'motorcycle-refinancing',
    eyebrow: 'Refinance',
    title: 'Motorcycle refinancing',
    intro: 'Powersports loans are frequently written at higher rates than cars. That gap is exactly where refinancing pays.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Overview',
            title: 'Ride more, pay less for the privilege.',
            paras: [
              'Motorcycle financing is often arranged at the dealership alongside gear and accessories, and the rate reflects a rushed decision more than your credit. Because powersports lending is a specialty, many banks will not touch it at all, which leaves riders paying whatever the original lender quoted.',
              'iLending works with lenders who write motorcycle paper every day. We refinance street bikes, cruisers, touring bikes, sport bikes and trikes, on the same soft-pull, no-obligation basis as an auto loan.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { t: 'Most major makes', d: 'Harley-Davidson, Honda, Yamaha, Kawasaki, Suzuki, BMW, Ducati, Triumph, Indian and more.' },
              { t: 'Seasonal budgeting', d: 'Riders who only ride part of the year often restructure the term to match how they actually use the bike.' },
              { t: 'Gear and add-ons rolled in', d: 'If your original loan absorbed accessories or an extended warranty, we can often restructure the whole balance.' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Also eligible',
            title: 'Beyond two wheels.',
            paras: ['ATVs, UTVs, side-by-sides, snowmobiles, personal watercraft and other powersports vehicles are all refinanceable through our network.'],
          },
          { kind: 'media', asset: 'rider', ratio: '21/9', alt: 'Motorcyclist riding on an open highway at golden hour' },
        ],
      },
    ],
  },
  {
    slug: 'other-refinancing-services',
    eyebrow: 'Refinance',
    title: 'Other refinancing services',
    intro: 'RVs, campers, boats, watercraft, ATVs and powersports. If it has wheels or an engine, there is usually a lender for it.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Recreational lending',
            title: 'The loans banks tend to avoid.',
            paras: [
              'Recreational vehicles depreciate differently from cars, and most retail banks price that uncertainty into a high rate or simply decline the file. Specialty lenders do not; they understand the collateral, and they compete for good borrowers.',
              'We place recreational refinances with those lenders. The process is identical to an auto refinance: a short application, a soft credit inquiry, a consultant who shops your file, and a clear comparison of what came back.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { t: 'RVs and campers', d: 'Class A, B and C motorhomes, fifth wheels and travel trailers. Terms can run substantially longer than auto loans.' },
              { t: 'Boats and watercraft', d: 'Fishing boats, pontoons, cruisers and personal watercraft, refinanced on marine-specific terms.' },
              { t: 'ATVs and powersports', d: 'Quads, side-by-sides and snowmobiles, including loans that bundled multiple units.' },
              { t: 'Trailers and haulers', d: 'Enclosed trailers, toy haulers and equipment trailers financed alongside a primary vehicle.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'other-services',
    eyebrow: 'Protection',
    title: 'Other car services',
    intro: 'Vehicle protection products offered alongside a refinance, priced through the same lender network rather than a dealership finance office.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Protection products',
            title: 'Optional, disclosed, and never assumed.',
            paras: [
              'Dealership finance offices are where most protection products are sold, at markups that are rarely explained. We offer the same categories of coverage through our lender network, with the price and the terms stated plainly before you agree to anything.',
              'None of these are required to refinance, and declining them does not change your rate.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { t: 'Vehicle service contracts', d: 'Extended mechanical coverage after the factory warranty ends, with a stated deductible and covered-component list.' },
              { t: 'GAP coverage', d: 'Covers the difference between what insurance pays and what you owe if the vehicle is totalled. Most relevant when you are upside down.' },
              { t: 'Tire and wheel', d: 'Road-hazard repair and replacement, useful on larger wheel packages where a single tire is expensive.' },
              { t: 'Key replacement', d: 'Modern smart keys can cost several hundred dollars to replace at a dealership.' },
            ],
          },
          {
            kind: 'note',
            text: 'Protection products are optional, are not a condition of loan approval, and are provided by third-party administrators. Coverage, exclusions and cancellation rights are described in the contract you receive before purchase.',
          },
        ],
      },
    ],
  },
  {
    slug: 'car-refinancing-how-it-works',
    eyebrow: 'Process',
    title: 'How auto refinancing works',
    intro: 'Simple, fast, and built around your goals. Here is exactly what happens between the application and the payoff of your old loan.',
    sections: [
      {
        blocks: [
          { kind: 'prose', title: 'The five steps.', paras: [] },
          { kind: 'stepcards' },
        ],
      },
      {
        alt: true,
        blocks: [
          { kind: 'prose', eyebrow: 'Timeline', title: 'What the calendar usually looks like.', paras: [] },
          {
            kind: 'table',
            head: ['Stage', 'Typical timing', 'What you do'],
            rows: [
              ['Application', 'Day 1, two minutes', 'Fill out the form'],
              ['Consultant call', 'Day 1', 'Answer a few questions'],
              ['Lender shopping', 'Days 1–2', 'Nothing'],
              ['Offer review', 'Day 2–3', 'Choose an option'],
              ['Documents', 'Day 3–4', 'Sign electronically'],
              ['Payoff and title', 'Days 4–10', 'Nothing'],
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'After closing',
            title: 'What changes, and what does not.',
            paras: [
              'You keep the car. Your new lender pays off the prior loan directly, the title transfers between lenders, and your first payment on the new loan is typically due 30 to 45 days after closing. Some clients are eligible to skip up to 90 days of payments^, which creates immediate room in a tight month.',
              'If your prior lender was collecting through autopay, your consultant will remind you to cancel it once the payoff clears, and will confirm the account shows a zero balance.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'our-story',
    eyebrow: 'Company',
    title: 'Our story',
    intro: 'Built on a simple observation: most people never get to negotiate the loan attached to their car.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            title: 'Where this started.',
            paras: [
              'Auto lending is arranged at the point of sale, in a finance office, at the end of a long day, by someone whose incentives are not aligned with the buyer. The rate that comes out of that room follows the borrower for years, and almost nobody revisits it.',
              'iLending was formed to revisit it. Rather than asking consumers to call banks one at a time, we built the lender relationships once and reused them for every client. The result is a marketplace effect for people who would never get one on their own.',
            ],
          },
          { kind: 'media', asset: 'office', ratio: '21/9', alt: 'The iLending office in Englewood, Colorado' },
        ],
      },
      {
        alt: true,
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'Today',
            title: 'Where we are now.',
            paras: [
              'We operate nationally from Englewood, Colorado, with consultants available seven days a week. Clients save an average of $148 per month.* We have been recognised by LendingTree as a top auto refinance provider and are accredited with the Better Business Bureau.',
              'The business model is unchanged: we are paid by the lender when a loan closes, which is why comparing offers costs the borrower nothing.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'our-values',
    eyebrow: 'Company',
    title: 'Our values',
    intro: 'What we hold consultants to, whether or not a loan closes.',
    sections: [
      {
        blocks: [
          {
            kind: 'checklist',
            items: [
              { t: 'Tell people the truth about the numbers', d: 'If refinancing will not improve your position, the consultant says so and the call ends. A closed loan that costs the client money is a failure.' },
              { t: 'No surprises in the paperwork', d: 'Every fee, term and optional product is stated before signing, in dollars, not percentages alone.' },
              { t: 'One person owns your file', d: 'You get a name and a direct line, not a queue. The same consultant follows the file to payoff.' },
              { t: 'Protect the credit score', d: 'The initial inquiry is always a soft pull. A hard pull happens only with your explicit go-ahead on a specific offer.' },
              { t: 'Serve people, not credit tiers', d: 'Most of our clients took the loan they had to take, not the one they wanted. That is who this business is for.' },
              { t: 'Answer the phone', d: 'Seven days a week, including the evening hours when people actually have time to deal with this.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'careers',
    eyebrow: 'Company',
    title: 'Careers at iLending',
    intro: 'Consulting, operations, technology and compliance roles, based in Englewood, Colorado and remote.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            title: 'What it is like here.',
            paras: [
              'Loan consultants at iLending are not reading a script. They are given a book of files, a lender network, and the authority to tell a client that refinancing is not worth it. Compensation is structured so that outcome is survivable.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { t: 'Loan consultants', d: 'Licensed or license-track. Full training, seven-day coverage with real schedule choice.' },
              { t: 'Funding & operations', d: 'Title, payoff and document teams that close the files consultants originate.' },
              { t: 'Technology', d: 'Application platform, lender integrations, decisioning and data security.' },
              { t: 'Compliance', d: 'State licensing, NMLS obligations, audit and consumer protection.' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { kind: 'prose', eyebrow: 'Open roles', title: 'Currently hiring.', paras: [] },
          {
            kind: 'table',
            head: ['Role', 'Team', 'Location'],
            rows: [
              ['Senior Loan Consultant', 'Consulting', 'Englewood, CO'],
              ['Loan Consultant (Bilingual)', 'Consulting', 'Remote, US'],
              ['Funding Specialist', 'Operations', 'Englewood, CO'],
              ['Backend Engineer', 'Technology', 'Remote, US'],
              ['Compliance Analyst', 'Compliance', 'Englewood, CO'],
            ],
          },
          { kind: 'note', text: 'Illustrative listings for the redesign. Live roles to be fed from the applicant tracking system.' },
        ],
      },
    ],
  },
  {
    slug: 'about',
    eyebrow: 'Company',
    title: 'About iLending',
    intro: 'A licensed loan broker in Englewood, Colorado, working on behalf of borrowers rather than any single lender.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            title: 'A broker works for you. A bank works for the bank.',
            paras: [
              'Your bank can offer you exactly one refinance option: its own. We take your file to a network of more than fifty lenders, credit unions, regional banks and specialty auto lenders, and come back with the terms they will actually give you. Because we place volume, those terms are frequently better than the same lender would quote you directly.',
              'A loan consultant stays with your file from application to payoff. They explain each offer, flag the trade-offs between rate and term, and handle the title work and payoff with your current lender.',
              'We exist to empower better financial lives by reducing burdens and improving peace of mind. That is also why the initial inquiry is a soft pull. You should be able to find out what is possible without paying for the question.',
            ],
          },
          {
            kind: 'cards',
            items: [
              { k: 'Founded', t: 'Englewood, Colorado', d: 'Fleet Financial Inc. d/b/a iLending, headquartered at 7257 S. Tucson Way.' },
              { k: 'Licensed', t: 'NMLS ID #1716867', d: 'Verifiable through the NMLS Consumer Access registry.' },
              { k: 'Reviewed', t: 'BBB and LendingTree', d: 'Accredited with the Better Business Bureau and rated on the LendingTree marketplace.' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          {
            kind: 'linkcards',
            items: [
              { title: 'Our story', href: '/our-story', desc: 'How the company started and where it is now.' },
              { title: 'Our values', href: '/our-values', desc: 'The principles we hold consultants to.' },
              { title: 'Leadership & board', href: '/our-leadership-board', desc: 'The people accountable for the business.' },
              { title: 'Careers', href: '/careers', desc: 'Open roles and how we hire.' },
              { title: 'Lender partners', href: '/lenders', desc: 'The network behind your offers.' },
              { title: 'Press room', href: '/press-room', desc: 'Announcements and media contacts.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'lenders',
    eyebrow: 'Network',
    title: 'Lender partners',
    intro: 'More than fifty credit unions, regional banks and specialty auto lenders compete for your loan.',
    sections: [
      {
        blocks: [
          {
            kind: 'prose',
            title: 'Why the network matters.',
            paras: [
              'A single lender has one credit box. A borrower who falls outside it gets declined or priced punitively, with no indication that another institution would have said yes at a materially better rate.',
              'Our network spans conservative credit unions with the sharpest rates for strong files, regional banks with flexible term structures, and specialty lenders who write powersports, marine and credit-building paper. One application reaches all of them.',
            ],
          },
          { kind: 'logos' },
        ],
      },
      {
        alt: true,
        blocks: [
          {
            kind: 'prose',
            eyebrow: 'For institutions',
            title: 'Become a lender partner.',
            paras: [
              'iLending delivers pre-screened, fully packaged auto refinance applications with consistent documentation and verified borrower contact. If your institution is looking to grow indirect auto volume without expanding a dealer network, contact our lender relations team.',
            ],
          },
          { kind: 'cta', href: '/contact-us', label: 'Contact lender relations' },
        ],
      },
    ],
  },
];

export const GENERIC_BY_SLUG: Record<string, GenericPage> = Object.fromEntries(
  GENERIC_PAGES.map((p) => [p.slug, p]),
);

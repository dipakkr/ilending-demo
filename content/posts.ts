export interface Post {
  slug: string;
  cat: string;
  date: string;
  read: string;
  title: string;
  excerpt: string;
  /** Article body: lines beginning with "## " are H2 headings; others are paragraphs. */
  body: string[];
}

export const CATS = ['Refinancing 101', 'Credit', 'Budgeting', 'Powersports'] as const;

export const catSlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const POSTS: Post[] = [
  {
    slug: 'how-soon-can-you-refinance',
    cat: 'Refinancing 101',
    date: '18 July 2026',
    read: '6 min read',
    title: 'How soon after buying a car can you refinance?',
    excerpt:
      'Most lenders want the title transferred and a payment or two on record. In practice that means 60 to 90 days, though some will look sooner.',
    body: [
      'There is no legal waiting period on refinancing an auto loan. The constraint is practical: the new lender needs a clean title to pay off and re-lien, and your original lender needs time to file it with the state. That usually takes 30 to 60 days from purchase.',
      '## What lenders actually want to see',
      'Beyond the title, most underwriters want at least one or two payments reported on the original loan. A brand-new tradeline with no payment history gives them nothing to underwrite against, and it can look like the borrower is in distress. Two on-time payments is often enough to change the answer.',
      '## When refinancing early makes sense',
      'The case is strongest when the dealership rate is far above market for your credit profile. A borrower with a 700 score who signed at 14% because the finance office quoted one lender is leaving real money on the table every month they wait. If the gap is five points or more, the sooner the better.',
      '## When to wait',
      'If your credit is actively improving, waiting three to six months can move you into a better pricing tier and change the offer materially. Similarly, if you rolled significant negative equity into the purchase, a few months of principal reduction improves your loan-to-value and widens the lender pool.',
      'Checking costs nothing and does not affect your score, so the practical answer is: check now, and let the consultant tell you whether waiting is worth it.',
    ],
  },
  {
    slug: 'what-moves-your-auto-loan-rate',
    cat: 'Credit',
    date: '02 July 2026',
    read: '8 min read',
    title: 'What actually moves your auto loan rate',
    excerpt:
      'Score is the headline, but term, vehicle age, loan-to-value and even your state all price into the APR you are quoted.',
    body: [
      'Borrowers tend to treat the credit score as the whole story. Lenders do not. The score sets the band; four or five other variables decide where inside that band you land, and some of them are under your control at the moment you apply.',
      '## Term length',
      'Longer terms carry more risk, and lenders price for it. Moving from 72 months to 48 will frequently drop the rate by a point or more, even with everything else identical. This is the single most overlooked lever in a refinance.',
      '## Loan-to-value',
      'The ratio between what you owe and what the vehicle is worth is the lender’s exposure if the loan fails. Below roughly 100% LTV the pricing is competitive; above 120% the pool of willing lenders narrows sharply and the rate reflects that.',
      '## Vehicle age and mileage',
      'Collateral that will still be worth something in four years prices better. Most lenders draw a soft line at ten model years and 150,000 miles, and pricing degrades as you approach it.',
      '## Where you live',
      'State law governs repossession cost, title fees and permitted rate ceilings. Two identical borrowers in different states can be quoted noticeably different APRs for that reason alone.',
      '## What to do with this',
      'Ask your consultant to quote you at two or three different terms before you choose. The monthly payment and the total interest move in opposite directions, and seeing both numbers side by side is usually what makes the decision obvious.',
    ],
  },
  {
    slug: 'cost-of-stretching-your-term',
    cat: 'Budgeting',
    date: '21 June 2026',
    read: '5 min read',
    title: 'The real cost of stretching your term',
    excerpt:
      'Extending from 48 to 72 months can free up a hundred dollars a month and cost you thousands. Here is how to decide.',
    body: [
      'Stretching the term is the fastest way to lower a car payment, and the easiest way to quietly pay far more for the same vehicle. Both things are true at once, which is why the decision deserves actual arithmetic rather than instinct.',
      '## The trade in numbers',
      'On a $24,000 balance at 9%, a 48-month term is roughly $597 a month and about $4,700 in total interest. Take the same balance to 72 months and the payment drops to roughly $433, but the interest climbs to about $7,200. You free up $164 a month and pay $2,500 for the privilege.',
      '## When stretching is the right call',
      'If the alternative is missing payments, stretching is obviously correct. Payment history is worth more to your long-term financial position than the interest differential. The same logic applies if the freed-up cash retires higher-interest debt, such as a credit card at 24%.',
      '## When it is not',
      'Stretching to afford a car you were already comfortable with is how borrowers end up upside down. A longer term means slower principal reduction, which means the loan balance sits above the vehicle value for longer.',
      '## A middle path',
      'Refinance to the longer term for the lower required payment, then pay the old amount voluntarily when you can. You get the safety net without the interest cost, as long as the loan has no prepayment penalty. Ask; most in our network do not.',
    ],
  },
  {
    slug: 'upside-down-car-loan',
    cat: 'Refinancing 101',
    date: '09 June 2026',
    read: '7 min read',
    title: 'Upside down on your car loan? Read this first',
    excerpt:
      'Negative equity is common and not disqualifying. What matters is the gap, the vehicle and how the new lender treats it.',
    body: [
      'Being upside down, or having negative equity, means you owe more on the loan than the vehicle would sell for. It is extremely common in the first two years of a loan, particularly on new vehicles and on any purchase where a prior loan balance was rolled in.',
      '## Why it happens',
      'New vehicles lose a large share of their value the moment they leave the lot, while the loan balance falls on a schedule that assumes level amortisation. Long terms, small down payments and rolled-in negative equity all widen the gap.',
      '## Does it block a refinance?',
      'Not automatically. Lenders evaluate loan-to-value alongside credit, income and payment history. A borrower modestly upside down with a strong payment record is a very different file from one deeply upside down with recent delinquencies, and the network treats them differently.',
      '## What can still be done',
      'Refinancing can lower the rate even where it cannot lower the balance, which accelerates principal reduction and closes the gap faster. In some cases a shorter term at a much better rate keeps the payment flat while pulling you back to positive equity months earlier.',
      '## Protecting yourself',
      'If you remain upside down, GAP coverage matters. Without it, a total loss leaves you owing the difference between the insurance settlement and the loan balance, with no vehicle to show for it.',
    ],
  },
  {
    slug: 'why-motorcycle-loans-cost-more',
    cat: 'Powersports',
    date: '27 May 2026',
    read: '6 min read',
    title: 'Why motorcycle loans carry higher rates',
    excerpt:
      'Collateral behaviour, resale volatility and a thinner lender market all push powersports pricing above auto.',
    body: [
      'Riders often discover that the bike they financed at the dealership carries a rate several points above what a car of the same value would command. That gap is not arbitrary; it reflects how lenders think about the collateral.',
      '## Thinner collateral',
      'Motorcycles are easier to move, easier to hide and more seasonal in resale value than cars. Recovery on a defaulted loan is less predictable, and pricing absorbs that uncertainty.',
      '## A smaller lender pool',
      'Many retail banks simply do not write powersports paper. Fewer competing lenders means less pressure on rates, which is precisely the condition a broker network is built to correct.',
      '## What refinancing changes',
      'Placing the loan with a lender that writes motorcycle paper daily, rather than one treating it as an exception, frequently moves the rate several points. Riders with two years of clean payment history are usually the strongest candidates.',
      'The same logic extends to ATVs, side-by-sides, personal watercraft and snowmobiles.',
    ],
  },
  {
    slug: 'soft-pull-vs-hard-pull',
    cat: 'Credit',
    date: '14 May 2026',
    read: '4 min read',
    title: 'Soft pull vs hard pull, explained properly',
    excerpt:
      'What each one is, when it happens in a refinance, and how much a hard inquiry actually costs your score.',
    body: [
      'The distinction matters more to borrowers than almost any other piece of credit mechanics, and it is routinely explained badly.',
      '## Soft inquiry',
      'A soft pull retrieves your credit file for evaluation without recording an inquiry that other lenders can see. It has no effect on your score, and you can have as many as you like. Checking your refinance options with iLending is a soft pull.',
      '## Hard inquiry',
      'A hard pull is recorded and visible to other lenders, and typically costs a handful of points for a few months. It happens only when you authorise a specific lender to underwrite a specific offer.',
      '## Rate shopping is protected',
      'The major scoring models treat multiple auto inquiries within a short window as a single event, precisely so that comparing lenders is not punished. In practice this means a properly run refinance costs you one inquiry, not fifty.',
      '## The practical rule',
      'Never authorise a hard pull to find out whether refinancing is worth exploring. That answer should always be available on a soft pull.',
    ],
  },
];

export interface Faq {
  q: string;
  a: string;
}

// Full FAQ set (9). The home page shows the first 6; /auto-refinancing-faqs shows all 9.
export const FAQS: Faq[] = [
  {
    q: 'Will refinancing my auto loan hurt my credit score?',
    a: "No. Your initial inquiry with iLending is a soft pull and does not affect your score. A formal credit check happens only if you decide to move forward with an offer, and that typically causes a minor, temporary dip. Over time many clients see their score improve, because a lower payment makes it easier to stay current on everything else.",
  },
  {
    q: 'How much can I actually save?',
    a: "Clients save an average of $148 per month.* What you save depends on your current rate, your balance, your remaining term and your credit profile. The largest reductions tend to go to people who financed at the dealership under time pressure, or whose credit has improved since they signed. The calculator will give you a realistic estimate in a few seconds.",
  },
  {
    q: 'Why go through iLending instead of my own bank?',
    a: "Your bank can offer you one option. We bring your file to more than 50 lenders and compare the offers for you.\n\nMore lenders means a wider range of rates and terms. Because we place volume with these lenders, the terms are often better than what you would be quoted walking in yourself. The application takes minutes, your consultant handles the paperwork and the payoff, and checking costs you nothing, not even a hard inquiry.",
  },
  {
    q: "Can I refinance if I'm upside down on my loan?",
    a: "Often, yes. If your balance is higher than the vehicle's value, we look at your whole picture rather than turning you away on that number alone. Refinancing can still lower your payment, reduce strain on your budget and help protect your credit while you pay the loan down to par.",
  },
  {
    q: 'What kinds of vehicles can I refinance?',
    a: "Cars and trucks, motorcycles, RVs and campers, boats and watercraft, and ATVs, UTVs and other powersports vehicles. If it has wheels or an engine, there is usually a lender for it.",
  },
  {
    q: 'How long does the whole process take?',
    a: "Most clients finish in a few days. The application is a few minutes; after that your consultant does the shopping, and closing paperwork is handled electronically. There are no piles of documents and no branch visits.",
  },
  {
    q: 'How much does the interest rate really matter?',
    a: "It sets both your monthly payment and the total you hand over across the life of the loan. On a $25,000 balance, moving from 18% to 9% saves well over a hundred dollars a month and thousands in interest overall. If your score has improved or market rates have fallen since you signed, that gap is money you are currently giving away.",
  },
  {
    q: 'What does it cost to use iLending?',
    a: "Nothing to check your options and nothing to compare offers. Any lender fees are disclosed clearly on the offer before you agree to anything, and your consultant will walk you through them line by line.",
  },
  {
    q: 'Is iLending a lender?',
    a: "No. iLending is a licensed loan broker, Fleet Financial Inc. d/b/a iLending, NMLS ID #1716867. We are paid by the lender when a loan closes, which is why comparing offers costs you nothing.",
  },
];

export interface Leader {
  role: string;
  desc: string;
}

// Names, biographies and headshots to be supplied by iLending communications.
export const LEADERSHIP: Leader[] = [
  { role: 'Chief Executive Officer', desc: 'Sets company strategy and owns lender and capital relationships.' },
  { role: 'President & COO', desc: 'Runs consulting operations, funding and client experience.' },
  { role: 'Chief Financial Officer', desc: 'Finance, treasury and lender economics.' },
  { role: 'Chief Technology Officer', desc: 'Application platform, decisioning integrations and data security.' },
  { role: 'Chief Compliance Officer', desc: 'State licensing, NMLS obligations and consumer protection.' },
  { role: 'Chief Marketing Officer', desc: 'Brand, acquisition and partner channels.' },
  { role: 'Board Chair', desc: 'Independent chair of the board of directors.' },
  { role: 'Board Director', desc: 'Independent director, audit and risk.' },
];

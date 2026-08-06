// Business + calculator constants shared across the site.

export const COMPANY = {
  legalName: 'Fleet Financial Inc.',
  dba: 'iLending',
  nmls: '1716867',
  nmlsString: 'Fleet Financial Inc. d/b/a iLending · NMLS ID #1716867',
  nmlsUrl: 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/1716867',
  phone: '(888) 895-0087',
  phoneTel: '8888950087',
  phoneEs: '(720) 443-4726',
  phoneEsTel: '7204434726',
  hours: 'Mon–Fri 6a–7p · Sat–Sun 8a–5p MT',
  addressLine1: '7257 S. Tucson Way',
  addressLine2: 'Englewood, CO 80112',
  city: 'Englewood',
  region: 'CO',
  postalCode: '80112',
  email: 'press@ilending.com',
  privacyEmail: 'privacy@ilending.com',
  social: {
    facebook: 'https://www.facebook.com/ilendingdirect/',
    x: 'https://x.com/iLendingDIRECT',
    linkedin: 'https://www.linkedin.com/company/ilendingdirect/',
    youtube: 'https://www.youtube.com/@iLendingDIRECT',
    instagram: 'https://www.instagram.com/ilending_direct/',
  },
};

export interface Tier {
  key: string;
  label: string;
  apr: number;
}

export const TIERS: Tier[] = [
  { key: 'exc', label: 'Excellent 720+', apr: 5.49 },
  { key: 'good', label: 'Good 660–719', apr: 7.49 },
  { key: 'fair', label: 'Fair 600–659', apr: 10.99 },
  { key: 'build', label: 'Building < 600', apr: 15.49 },
];

export const CALC_DEFAULTS = {
  balance: 24000,
  apr: 17.9,
  term: 54,
  tier: 'good',
};

export const CALC_RANGES = {
  balance: { min: 5000, max: 150000, step: 500 },
  apr: { min: 2, max: 36, step: 0.1 },
  term: { min: 12, max: 96, step: 1 },
};

// Standard amortization: monthly payment for principal p, annual rate% over n months.
export function pmt(p: number, ratePct: number, n: number): number {
  const r = ratePct / 100 / 12;
  return r === 0 ? p / n : (p * r) / (1 - Math.pow(1 + r, -n));
}

export function money(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export const FOOTNOTES = {
  savings:
    '*Average monthly payment savings for all iLending clients from June 1, 2025 through December 31, 2025. Any annual savings figure is an estimated projection based on average monthly savings multiplied by twelve; individual results vary.',
  skip:
    '^The option to skip payments is not guaranteed and is subject to loan terms as determined by the new lender.',
  apr:
    '**APR (Annual Percentage Rate) is accurate as of the publication date and subject to change. Actual APR is subject to credit approval and selected term duration, and is based on variables including credit score, vehicle being refinanced, home address and length of payment terms. Actual payment amount is based on APR and term duration and subject to lender approval and credit terms.',
};

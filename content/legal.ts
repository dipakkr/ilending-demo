export interface LegalPage {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** Lines beginning with "## " are section headings; others are paragraphs. */
  body: string[];
}

export const LEGAL_UPDATED =
  'Last updated 1 July 2026. This page is illustrative placeholder copy for the redesign and is not legal advice; final language should come from counsel.';

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: 'privacy-policy',
    eyebrow: 'Legal',
    title: 'Privacy policy',
    intro: 'How iLending collects, uses, shares and protects personal information.',
    body: [
      '## Information we collect',
      'We collect information you provide directly when you apply or request contact, including name, contact details, vehicle information, employment and income, and identifiers required for credit evaluation. We also receive consumer report information from credit reporting agencies with your authorisation.',
      '## How we use information',
      'Information is used to evaluate refinancing eligibility, present it to lenders in our network, service the resulting loan, comply with legal and licensing obligations, and communicate with you about your application.',
      '## Sharing with lenders and service providers',
      'To obtain offers we share your application with lenders in our network and with service providers who support verification, document handling and communications. These parties are bound by contractual confidentiality obligations.',
      '## Credit inquiries',
      'The initial eligibility check is performed as a soft inquiry and does not affect your credit score. A hard inquiry occurs only when you authorise us to proceed with a specific lender offer.',
      '## Your choices',
      'You may opt out of marketing communications at any time, request access to or deletion of your personal information subject to applicable law, and limit certain sharing as described in our state privacy disclosures.',
      '## Security and retention',
      'We maintain administrative, technical and physical safeguards designed to protect personal information, and retain records for the period required by lending, licensing and tax regulations.',
      '## Contact',
      'Privacy enquiries: privacy@ilending.com, or 7257 S. Tucson Way, Englewood, CO 80112.',
    ],
  },
  {
    slug: 'terms-of-use',
    eyebrow: 'Legal',
    title: 'Terms of use',
    intro: 'The terms governing your use of the iLending website and tools.',
    body: [
      '## Acceptance',
      'By accessing this site you agree to these terms. If you do not agree, discontinue use of the site.',
      '## No offer of credit',
      'Nothing on this site constitutes an offer or commitment to lend. Rates, terms and calculator results are estimates for illustration only and are subject to credit approval, verification and lender underwriting.',
      '## Calculator estimates',
      'Payment and savings estimates assume level amortisation and do not account for fees, taxes, insurance, protection products or lender-specific pricing adjustments. Actual figures will differ.',
      '## Licensing',
      'iLending is a trade name of Fleet Financial Inc., NMLS ID #1716867. Licensing information is available through NMLS Consumer Access. Products and availability vary by state.',
      '## Intellectual property',
      'Site content, marks and design are owned by Fleet Financial Inc. and may not be reproduced without written permission.',
      '## Limitation of liability',
      'The site is provided on an as-is basis. To the maximum extent permitted by law, iLending disclaims liability for damages arising from use of the site or reliance on its content.',
      '## Governing law',
      'These terms are governed by the laws of the State of Colorado.',
    ],
  },
  {
    slug: 'sms-terms-of-use',
    eyebrow: 'Legal',
    title: 'SMS terms of use',
    intro: 'Terms for text message communications from iLending.',
    body: [
      '## Consent',
      'By providing your mobile number you consent to receive text messages from iLending regarding your application and refinancing options, including messages sent using automated technology. Consent is not a condition of any purchase or loan approval.',
      '## Frequency and cost',
      'Message frequency varies based on your application activity. Message and data rates may apply according to your carrier plan.',
      '## Opting out',
      'Reply STOP to any message to end texts. Reply HELP for assistance, or call (888) 895-0087.',
      '## Carrier liability',
      'Carriers are not liable for delayed or undelivered messages.',
      '## Privacy',
      'Mobile information is handled in accordance with our privacy policy and is not sold or shared with third parties for their own marketing purposes.',
    ],
  },
  {
    slug: 'state-privacy-regulations',
    eyebrow: 'Legal',
    title: 'State privacy regulations',
    intro: 'Additional disclosures and rights for residents of specific states.',
    body: [
      '## California',
      'California residents have the right to know what personal information is collected, to request deletion, to correct inaccurate information, and to opt out of sale or sharing of personal information. iLending does not sell personal information as defined by the CCPA.',
      '## Colorado, Connecticut and Virginia',
      'Residents may request access to, correction of, or deletion of personal data, obtain a portable copy, and opt out of targeted advertising and profiling with legal effects.',
      '## Nevada',
      'Nevada residents may submit a verified request directing that covered information not be sold.',
      '## Texas',
      'Texas residents have rights of access, correction, deletion and portability, and may opt out of targeted advertising.',
      '## Submitting a request',
      'Submit privacy requests to privacy@ilending.com or call (888) 895-0087. We will verify your identity before acting on a request and will respond within the period required by applicable law.',
      '## Appeals',
      'If a request is declined you may appeal by writing to Privacy Appeals, 7257 S. Tucson Way, Englewood, CO 80112.',
    ],
  },
];

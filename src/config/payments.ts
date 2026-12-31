/**
 * Centralized Stripe Payment Links configuration for HarborLine Visuals.
 *
 * To activate direct checkout on any fixed package, paste the hosted
 * `https://buy.stripe.com/...` URL created in your Stripe Dashboard below.
 * Leave a value empty (`''`) to keep that package on the manual invoice flow.
 */
export const STUDIO_BILLING_EMAIL = 'harborlinevisuals@gmail.com';

export const STRIPE_PAYMENT_LINKS: Partial<Record<string, string>> = {
  'First-Time Customer Special ($60)': 'https://buy.stripe.com/14A5kFd1Wejc8r8fnt9R602',
  'Standard 30-second reel ($80)': 'https://buy.stripe.com/6oU9AVfa43Ey22K4IP9R605',
  'Branded and unbranded versions ($90)': 'https://buy.stripe.com/9B69AV9PKfngazg8Z59R600',
  'Luxury coastal property reel ($120)': 'https://buy.stripe.com/4gM4gB1je4ICazgdfl9R603',
  'Day-to-night transformation (+$25 add-on)': 'https://buy.stripe.com/bJe6oJd1W6QKdLs6QX9R601',
  '3-Reel Bundle ($220)': 'https://buy.stripe.com/00w28te604IC4aS6QX9R606',
  '5-Reel Bundle ($350)': 'https://buy.stripe.com/fZudRb0faa2WfTAa399R604',
};

export const PAYMENT_METHODS_NOTE =
  'Visa, Mastercard, Amex, Apple Pay & Google Pay · Automatic receipt via Stripe';

export const PAYMENT_STEPS = [
  {
    step: '01',
    title: 'Choose Your Package & Pay',
    description:
      'Pay securely online through Stripe for any fixed reel package or bundle—or request a custom invoice for full walkthroughs.',
  },
  {
    step: '02',
    title: 'Share Your Photos & Footage',
    description:
      'Send your iCloud, Google Drive, Dropbox, or WeTransfer link along with the property address and any editing notes.',
  },
  {
    step: '03',
    title: 'Receive Your Finished Edit',
    description:
      'Our editing desk delivers your polished HD/4K video within 24–72 hours of receiving your footage—including 1 revision round (additional rounds $20).',
  },
] as const;

const ALLOWED_STRIPE_HOSTS = new Set([
  'buy.stripe.com',
  'checkout.stripe.com',
  'invoice.stripe.com',
]);

/**
 * Validates that a configured payment URL is a genuine HTTPS Stripe hosted link.
 * Returns `null` when unconfigured or invalid so the UI never renders a broken link.
 */
export function getStripePaymentUrl(projectType: string): string | null {
  const raw = STRIPE_PAYMENT_LINKS[projectType]?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    if (!ALLOWED_STRIPE_HOSTS.has(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function hasAnyStripePaymentLink(): boolean {
  return Object.keys(STRIPE_PAYMENT_LINKS).some((key) => Boolean(getStripePaymentUrl(key)));
}

export function buildPaymentRequestMailto(
  projectType: string,
  referenceCode?: string
): string {
  const subject = referenceCode
    ? `Stripe Payment Link Request — ${referenceCode}`
    : `Stripe Payment Link Request — ${projectType}`;
  const bodyLines = [
    'Hi HarborLine Visuals,',
    '',
    `Please send a secure Stripe payment link for: ${projectType}.`,
    ...(referenceCode ? [`Reference code: ${referenceCode}`] : []),
    '',
    'Thank you!',
  ];
  return `mailto:${STUDIO_BILLING_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

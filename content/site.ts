/** Who you are and how to reach you. Used by the nav, footer, contact page and metadata. */
export const site = {
  name: 'Ebubechukwu Ugbor',
  role: 'AI Engineer',
  description:
    'Ebubechukwu Ugbor is an AI engineer in Abuja who builds web, mobile and desktop apps.',

  /** Your live address, used for social previews. Vercel fills in its main domain by itself. */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000',

  /** Shown in the nav next to a live clock. `timeZone` is an IANA name. */
  location: { city: 'Abuja', timeZone: 'Africa/Lagos' },

  email: 'ugbore2@gmail.com',

  socials: [
    { label: 'X (Twitter)', handle: '@UgborEbube', url: 'https://x.com/UgborEbube' },
    { label: 'Instagram', handle: '@3bube', url: 'https://www.instagram.com/3bube/' },
    {
      label: 'LinkedIn',
      handle: 'ebubechukwu-ugbor',
      url: 'https://www.linkedin.com/in/ebubechukwu-ugbor/',
    },
    { label: 'GitHub', handle: '@3bube', url: 'https://github.com/3bube' },
  ],
};

export const emailHref = `mailto:${site.email}`;

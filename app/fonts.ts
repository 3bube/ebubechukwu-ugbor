import localFont from 'next/font/local';

/** Body text. */
export const sans = localFont({
  src: './fonts/open-sauce-sans-500.woff2',
  weight: '500',
  variable: '--font-sans',
});

/** Large titles. */
export const display = localFont({
  src: './fonts/open-sauce-two-500.woff2',
  weight: '500',
  variable: '--font-display',
});

/** Photo on the home page. The greeting replaces your name while it is hovered. */
export const avatar = {
  src: '/images/ebubechukwu-home.jpg',
  alt: 'Ebubechukwu Ugbor in a striped brown polo, looking to the side',
  greeting: 'Hey',
};

/** The line on the About card. */
export const aboutNote = 'I build apps of all kinds.';

/** Projects shown on the Portfolio card, by slug. Phones show the first two. */
export const featuredProjects = ['the-night', 'clooza', 'richland-academy'];

/**
 * The small card in the bottom corner. To update the resume, replace the PDF in `public/files/`.
 * The current one has no phone number, because anyone can open it.
 */
export const extraCard = { title: 'Resume', href: '/files/ebubechukwu-ugbor-cv.pdf' };

/** Logos in the scrolling "Stack" card. They keep their own colours. */
export const stack = [
  { name: 'TypeScript', logo: '/images/stack/typescript.svg' },
  { name: 'Python', logo: '/images/stack/python.svg' },
  { name: 'Next.js', logo: '/images/stack/nextdotjs.svg' },
  { name: 'React Native', logo: '/images/stack/react.svg' },
  { name: 'Node.js', logo: '/images/stack/nodedotjs.svg' },
  { name: 'FastAPI', logo: '/images/stack/fastapi.svg' },
  { name: 'PostgreSQL', logo: '/images/stack/postgresql.svg' },
  { name: 'Supabase', logo: '/images/stack/supabase.svg' },
];

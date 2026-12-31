export type Project = {
  slug: string;
  title: string;
  category: string;
  client: string;
  role: string;
  /** Leave out what you don't want shown. */
  year?: string;
  liveUrl?: string;
  summary: string;
  challenge: string;
  objective: string;
  results: string;
  /** Card image on the portfolio page and hero image on the project page. */
  cover: string;
  /**
   * Up to six images, or none. The first two go above the story and the next two below it.
   * The fifth and sixth sit side by side and are cropped tall.
   */
  gallery: string[];
};

export const portfolio = {
  title: "A few things I've built, from AI apps to a story game",
};

/** Images live in `public/images/projects/<slug>/` as cover.jpg, 01.jpg, 02.jpg and so on. */
function images(slug: string, galleryCount: number): Pick<Project, 'cover' | 'gallery'> {
  const file = (name: string) => `/images/projects/${slug}/${name}.jpg`;
  return {
    cover: file('cover'),
    gallery: Array.from({ length: galleryCount }, (_, index) => file(`0${index + 1}`)),
  };
}

/** Order here is the order on the portfolio page and of the Prev / Next links. */
export const projects: Project[] = [
  {
    slug: 'reframer',
    title: 'Reframer',
    category: 'Desktop App',
    client: 'My own product',
    role: 'Founder and Engineer',
    year: '2026',
    summary:
      'Reframer is a Mac app that turns a published Framer website into a Next.js project. You paste a link, it builds the project on your Mac, then it compares every page with the original and tells you how close it got.',
    challenge:
      'A Framer site looks great, but you don’t get its code. If you want to host it yourself, change it freely or hand it to a developer, you usually have to rebuild it from scratch.',
    objective:
      'I wanted going from link to project to take one sitting, with no plugin and no access to the Framer project. I also wanted the app to be honest about its results instead of promising a perfect copy.',
    results:
      'Reframer converts whole sites and scores them page by page as Match, Close or Needs Work, so you know exactly what to check. I’m still building it, and it will be a paid app.',
    ...images('reframer', 3),
  },
  {
    slug: 'skn-sana',
    title: 'Skn Sana',
    category: 'AI Mobile App',
    client: 'In development',
    role: 'AI Engineer',
    year: '2026',
    summary:
      'Skn Sana is an AI skincare app. It analyses your skin, then recommends products and routines that fit your needs, environment and daily habits.',
    challenge:
      'Most skincare advice is generic, and it is hard to tell which products suit you. For the person building the app, third-party skin analysis APIs are also expensive.',
    objective:
      'The aim is to go from a photo and a short quiz to a personal routine. I’m building a React Native app with a FastAPI backend, and exploring self-trained machine learning models to replace the costly APIs.',
    results:
      'The app is in development. It already covers photo capture, skin analysis, results, product matches and routines, and it has a waitlist page.',
    ...images('skn-sana', 1),
  },
  {
    slug: 'the-night',
    title: 'The Night',
    category: 'Browser Game',
    client: 'Personal project',
    role: 'Game Developer',
    year: '2026',
    summary:
      'The Night is a third-person story game that follows the Nativity in ten chapters. You play an unnamed traveler who witnesses the story and helps the people in it.',
    challenge:
      'I wanted a full 3D story with towns, characters and voices to run in a browser, while staying faithful to the text it is based on.',
    objective:
      'I built it with React and Three.js. The people are sculpted models and the voices are ElevenLabs recordings. Everything else you see and hear is generated in code.',
    results:
      'All ten chapters are playable. Automated tests check the scripture word for word, and a playtest script plays every chapter and errand with real key presses.',
    ...images('the-night', 6),
  },
  {
    slug: 'clooza',
    title: 'Clooza',
    category: 'Mobile App',
    client: 'Clooza',
    role: 'Mobile Developer',
    year: '2026 – Present',
    liveUrl: 'https://apps.apple.com/us/app/clooza/id6815207826',
    summary:
      'Clooza is a social app that brings music, events, shopping and community together in one place. I work on its mobile app, which is live on the App Store.',
    challenge:
      'A feed, a music player, event pages and a shop all live in one app. Each has its own screens and data, but moving between them has to feel quick and simple.',
    objective:
      'As a full-time mobile developer on the team, I turn product requirements and designs into reusable React Native features for Android and iOS, and connect them to the backend APIs.',
    results:
      'I made the app more responsive by cutting unnecessary re-renders and simplifying navigation. I also integrate native device features and take part in code reviews, testing and releases.',
    ...images('clooza', 0),
  },
  {
    slug: 'nodica',
    title: 'Nodica',
    category: 'AI Web App',
    client: 'Personal project',
    role: 'Full-Stack Developer',
    liveUrl: 'https://nodica-flax.vercel.app',
    summary:
      'Nodica is an AI web app that evaluates startup ideas. You describe an idea in plain language, and it returns structured feedback across more than five validation dimensions.',
    challenge:
      'Founders often fall in love with an idea before checking whether it holds up. A chat reply from an AI model helps, but it is hard to compare or act on.',
    objective:
      'I designed the prompts and the response parsing that turn a model’s output into insight cards, charts and metrics, then built a dashboard around them.',
    results:
      'I built it with Next.js and Supabase and deployed it with persistent sessions, so people can come back to their results.',
    ...images('nodica', 0),
  },
  {
    slug: 'richland-academy',
    title: 'Richland Academy',
    category: 'School Platform',
    client: 'Richland Academy, Abuja',
    role: 'Full-Stack Developer',
    year: '2025 – Present',
    liveUrl: 'https://www.richlandacademy.com.ng',
    summary:
      'Richland Academy is a preschool, primary and secondary school in Abuja. I designed and built the platform it uses to manage academics and day-to-day operations.',
    challenge:
      'Students, teachers, administrators and back-office departments all need different information, and each group should only see what belongs to it.',
    objective:
      'I worked directly with school staff to gather requirements, then built separate portals with role-based access using Next.js, TypeScript and PostgreSQL.',
    results:
      'The school has portals for students, teachers and administrators, plus an operations system used by the Accounts, Bursary, Resource Management and Audit departments.',
    ...images('richland-academy', 1),
  },
  {
    slug: 'sheer-luxury',
    title: 'Sheer Luxury',
    category: 'Hotel Website',
    client: 'Sheer Luxury Apartments & Suites, Abuja',
    role: 'Web Developer',
    liveUrl: 'https://www.sheerluxuryabuja.com',
    summary:
      'Sheer Luxury Apartments & Suites is a hotel in Abuja. I built its website, where guests can explore the rooms and facilities and reserve a stay.',
    challenge:
      'Guests want to see the rooms, check what the hotel offers and find out where it is before they book. The site had to answer all of that quickly and still feel like a luxury stay.',
    objective:
      'I built the site with Next.js around the hotel’s navy and gold look. The booking bar is the first thing guests see, with pages for rooms, facilities, the gallery, offers and contact.',
    results:
      'The site is live. Guests can compare room types, read reviews, find the Jabi and Garki branches on a map, and continue to the hotel’s online booking page.',
    ...images('sheer-luxury', 2),
  },
];

export const projectPath = (project: Project) => `/portfolio/${project.slug}`;

/** The project for a slug, with its neighbours for the Prev / Next links. */
export function findProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], previous: projects[index - 1], next: projects[index + 1] };
}

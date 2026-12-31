export const about = {
  title: 'About',
  bio: "I'm Ebube, I build apps of all kinds. I really enjoy building, and I enjoy making money from it too. I live in Abuja, and when I'm not coding I'm playing video games or basketball.",
  portrait: {
    src: '/images/ebubechukwu-about.jpg',
    alt: 'Ebubechukwu Ugbor sitting with arms crossed in front of a bookshelf',
  },
  services: ['AI Products', 'Web Apps', 'Mobile Apps'],
};

export type Testimonial = { quote: string; author: string; company: string };

/** Real quotes only. The section stays hidden while this list is empty. */
export const testimonials: Testimonial[] = [];

export type Job = { period: string; position: string; company: string; summary: string };

export const experience: Job[] = [
  {
    period: 'Jan 2026 – Present',
    position: 'Mobile Developer',
    company: 'Clooza',
    summary:
      'I develop and maintain a cross-platform React Native app for Android and iOS, turning designs into reusable features and connecting them to backend APIs. I made the app more responsive by cutting unnecessary re-renders and simplifying navigation.',
  },
  {
    period: 'Aug 2025 – Present',
    position: 'Full-Stack Developer',
    company: 'Richland Academy',
    summary:
      'I designed and built a school management platform with Next.js, TypeScript and PostgreSQL, with separate portals for students, teachers and administrators. I also built the internal operations system used by the Accounts, Bursary, Resource Management and Audit departments.',
  },
  {
    period: 'Jan 2026 – Apr 2026',
    position: 'Full-Stack Mobile Developer',
    company: 'Kosmotech Digital Solutions',
    summary:
      'I built a ride-hailing app for Android and iOS with React Native, plus its NestJS backend for authentication, booking, driver management and trip history. Ride requests and trip status update in real time between riders and drivers.',
  },
  {
    period: 'Aug 2025 – Dec 2025',
    position: 'Frontend Developer',
    company: 'Adept Engineering',
    summary:
      'I built the Next.js frontend of an acquisition management system with multiple workflows and user roles. I created 15+ reusable components, delivered 8+ features and reduced page load times by 40%.',
  },
  {
    period: 'Feb 2025 – Dec 2025',
    position: 'Backend Developer',
    company: 'CSI Chronicles',
    summary:
      'I built the backend of a mobile forensics game with TypeScript and Supabase, supporting 1,000+ test sessions during internal playtesting. I designed the player, progression and session data and delivered 15+ secure API endpoints.',
  },
  {
    period: 'Mar 2025 – Oct 2025',
    position: 'Full-Stack Developer',
    company: 'Refreeg',
    summary:
      'I worked on the funding, wallet and campaign workflows of a blockchain-powered crowdfunding platform. I built and optimized 10+ features with Next.js and reduced UI latency by 25%.',
  },
  {
    period: 'Jan 2025 – Aug 2025',
    position: 'Frontend Developer',
    company: 'Schetia',
    summary:
      'I built and maintained 10+ React Native features for a startup, working with designers and backend developers. I created 20+ reusable components and reduced average screen load times by 35%.',
  },
  {
    period: 'Jul 2024 – Oct 2025',
    position: 'Full-Stack Developer Intern',
    company: 'Digiware',
    summary:
      'I helped a team of four build and deploy a retail management system with ASP.NET and SQL Server. It covered inventory and sales, and cut manual inventory reconciliation time by about 30%.',
  },
  {
    period: 'Jul 2023 – Oct 2023',
    position: 'Frontend Developer Intern',
    company: 'Neocloud Technologies',
    summary:
      'I helped develop a banking system prototype with React and Node.js, including an interactive data dashboard.',
  },
];

// ─────────────────────────────────────────────────────────────────────────
// PROFILE — identity, contact links, bio, and news.
// This single-page academic site reads everything from here + research.ts.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Yelin Kim',
  title: 'CV/ML Lead Scientist · Computer Vision, Robotics, AR/VR',
  affiliation: 'Amazon · Last Mile New Initiatives',
  location: 'Santa Cruz & Sunnyvale, CA',
  email: 'lynnyelinkim@gmail.com',
  photo: '/profile.svg', // placeholder — replace with a square photo (e.g. /profile.jpg) in public/

  links: {
    scholar: 'https://scholar.google.com/citations?user=90Yb_90AAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/yelinkim',
    github: '', // optional — leave '' to hide
  },
};

// First-person bio. Each string is a paragraph. Keep it short and human.
export const bio: string[] = [
  `I am a Science Tech Lead working at the intersection of computer vision, multimodal
   machine learning, and edge AI. At Amazon I lead the AI technical strategy for AR delivery
   glasses — building perception systems that have to run in real time, on-device, within
   tight power budgets.`,
  `Before Amazon I was a tenure-track Assistant Professor and director of the INSPIRE Lab,
   and I still care deeply about research: 30+ peer-reviewed publications, 4 granted U.S.
   patents, a CVPR 2026 Highlight, Best Paper at ACM Multimedia, and a Google Faculty
   Research Award along the way.`,
  `Outside the lab, I play music — most recently on stage at CVPR 2026 — and keep a running
   list of the books and films I love.`,
];

// News — newest first. Add a line at the top whenever something happens.
export type NewsItem = { date: string; text: string; link?: string };

export const news: NewsItem[] = [
  { date: 'Jun 2026', text: 'Performed live with my band at CVPR 2026 🎸' },
  {
    date: 'Apr 2026',
    text: 'AsymLoc accepted to CVPR 2026 as a Highlight.',
  },
  { date: 'Feb 2026', text: 'Two new egocentric-vision preprints on arXiv.' },
  { date: 'Jul 2025', text: 'Two papers accepted to ICCV 2025.' },
];

/**
 * Central portfolio data for DEVAGUPTHAPU V V RAMHEMANTH.
 * Project and certification sections are intentionally left ready for future details.
 */
export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'DEVAGUPTHAPU V V RAMHEMANTH',
  displayName: 'Ram Hemanth',
  firstName: 'HEMANTH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A HEMANTH ORIGINAL',
  role: 'CSE • Artificial Intelligence & Machine Learning Student',
  tagline: ['CSE AIML Student', 'Python', 'C', 'Web Development'],
  intro: 'I am a second-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at VNR VJIET, Hyderabad. I enjoy learning programming and web development, exploring new technologies, and building practical solutions. I have also served as Class Representative for three consecutive semesters and volunteer with the Krithomedh Club.',
  location: 'Hyderabad, Telangana, India',
  email: 'hemanth.10dvv@gmail.com',
  phone: '+91-8522823342',
  links: {
    linkedin: 'https://www.linkedin.com/in/ram-hemanth-dvv-385469373/',
    github: 'https://github.com/Ramhemanth09',
    leetcode: 'https://leetcode.com/problemset/',
  },
  resumePdf: '/assets/Hemanth_Resume.pdf',
  portrait: {
    src: '/assets/hemanth-portrait.png',
    srcSet: '/assets/hemanth-portrait.png',
    alt: 'Illustrated full-body portrait of Ram Hemanth',
  },
  interests: ['Artificial Intelligence', 'Web Development', 'Programming', 'Learning new technologies'],
};

export const education = [
  {
    school: 'VNR Vignana Jyothi Institute of Engineering and Technology',
    place: 'Hyderabad, Telangana',
    degree: 'B.Tech — Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    period: '2025 – 2029',
    score: 'CGPA 8.0 (as provided)',
  },
  {
    school: 'Narayana Junior College',
    place: 'India',
    degree: 'Intermediate — MPC',
    period: '2023 – 2025',
    score: '909 / 1000',
  },
  {
    school: 'Gowtham Model School',
    place: 'India',
    degree: 'SSC',
    period: '2023',
    score: 'GPA 8.6',
  },
];

export const experience = [
  {
    company: 'VNR VJIET',
    role: 'Class Representative',
    place: 'Hyderabad',
    period: 'Three consecutive semesters – Present',
    points: [
      'Served as Class Representative for three consecutive semesters and continuing.',
      'Help communicate class updates, coordinate with faculty, and support class activities.',
    ],
  },
  {
    company: 'Krithomedh Club',
    role: 'Volunteer',
    place: 'VNR VJIET',
    period: 'Present',
    points: [
      'Volunteer and contribute to club activities and initiatives.',
    ],
  },
];

export type Metric = { value: string; label: string };
export type Project = {
  id: string; title: string; year: string; genre: string; logline: string;
  stack: string[]; build: string[]; features: string[]; metrics: Metric[];
  github?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'projects-coming-soon',
    title: 'Projects Coming Soon',
    year: 'In progress',
    genre: 'Portfolio • Updates',
    logline: 'Project details will be added here as Hemanth shares the final descriptions and repository links.',
    stack: ['C', 'Python', 'Web Development'],
    build: ['This space is reserved for Hemanth’s projects. Detailed descriptions and links will be added later.'],
    features: ['Project overview', 'Technology stack', 'GitHub repository', 'Live demo'],
    metrics: [{ value: 'Soon', label: 'project showcase' }],
    palette: ocean,
    motif: 'shield',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  {
    id: 'class-representative',
    title: 'Class Representative',
    org: 'VNR VJIET',
    detail: 'Served as CR for three consecutive semesters and continuing.',
    laurel: 'Leadership',
  },
  {
    id: 'club-volunteer',
    title: 'Club Volunteer',
    org: 'Krithomedh Club',
    detail: 'Volunteering and contributing to club activities.',
    laurel: 'Volunteering',
  },
];

export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages', title: 'Programming Languages', subtitle: 'Core programming skills',
    skills: [
      { name: 'C', mono: 'C' },
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'web', title: 'Web Development', subtitle: 'Building for the web',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Web Development', mono: 'Wd' },
    ],
  },
];
export const skillEvidence: Record<string, string[]> = {};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  {
    number: 1, title: 'The Foundation', period: '2023 – 2025',
    synopsis: 'The school and intermediate years that built the foundation for engineering.',
    episodes: [
      { code: 'S01 E01', title: 'School Years', description: 'Gowtham Model School — SSC GPA 8.6 (2023).', tags: ['SSC', 'GPA 8.6'], runtime: '2023', palette: amber },
      { code: 'S01 E02', title: 'Intermediate', description: 'Narayana Junior College — MPC, 909 / 1000 (2023–2025).', tags: ['MPC', '909 / 1000'], runtime: '2023 – 2025', palette: violet },
    ],
  },
  {
    number: 2, title: 'The Engineering Chapter', period: '2025 – 2029',
    synopsis: 'Pursuing Computer Science and Engineering with an Artificial Intelligence and Machine Learning specialization at VNR VJIET.',
    episodes: [
      { code: 'S02 E01', title: 'CSE • AIML', description: 'B.Tech at VNR VJIET, Hyderabad. Currently in the second year with a CGPA of 8.0 as provided.', tags: ['B.Tech', 'CSE AIML', 'CGPA 8.0'], runtime: '2025 – 2029', palette: ocean },
      { code: 'S02 E02', title: 'The Class Representative', description: 'Serving as Class Representative for three consecutive semesters and continuing.', tags: ['Leadership', 'Coordination'], runtime: 'Three semesters+', palette: jade },
      { code: 'S02 E03', title: 'The Volunteer', description: 'Volunteering with the Krithomedh Club.', tags: ['Krithomedh', 'Volunteering'], runtime: 'Present', palette: crimson },
    ],
  },
  {
    number: 3, title: 'What’s Next', period: 'Now building',
    synopsis: 'A continuing journey of learning, creating projects, and growing as a developer.',
    episodes: [
      { code: 'S03 E01', title: 'Projects in Production', description: 'Project details and repository links will be added as they are shared.', tags: ['C', 'Python', 'Web Development'], runtime: 'Coming soon', palette: violet },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Current degree', title: 'CSE • AIML', detail: 'VNR VJIET · 2025–2029', palette: ocean },
  { label: 'Programming', title: 'C • Java • Python', detail: 'Programming languages', palette: amber },
  { label: 'Web skills', title: 'Web Development', detail: 'Building for the web', palette: jade },
  { label: 'Leadership', title: 'Class Representative', detail: 'Three consecutive semesters and continuing', palette: crimson },
  { label: 'Volunteering', title: 'Krithomedh Club', detail: 'Club volunteer', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.Tech · CSE AIML', lines: ['VNR Vignana Jyothi Institute of Engineering and Technology', 'Hyderabad · 2025 – 2029'], chips: ['Second Year', 'CGPA 8.0'] },
  { kicker: 'Skills', title: 'Learning by building.', lines: ['C · Java · Python', 'Web Development'], chips: ['C', 'Java', 'Python', 'Web'] },
  { kicker: 'Leadership', title: 'Class Representative', lines: ['Three consecutive semesters and continuing', 'Supporting communication and coordination in class'] },
  { kicker: 'Volunteering', title: 'Krithomedh Club', lines: ['Volunteer at the club', 'Contributing to club activities'] },
  { kicker: 'Projects', title: 'Coming soon', lines: ['Project showcases and GitHub links will be added here.'] },
  { kicker: 'Next chapter', title: 'Always learning', lines: ['Exploring technology, programming and new ways to build.'] },
];

export type ProfileId = 'hemanth' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'hemanth', name: 'Hemanth', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Education, leadership & skills first', color: '#4cc9ff', order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects and technology first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'about', 'picks', 'moments', 'story'] },
  { id: 'creative', name: 'Creative', blurb: 'The journey and highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Introduction', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: 'Project showcase • Details coming soon', palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: 'Education, skills & leadership', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Leadership', card: 'Leadership & Volunteering', meta: `${achievements.length} Highlights`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};

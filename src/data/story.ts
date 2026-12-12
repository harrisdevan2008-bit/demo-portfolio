export interface StoryChapter {
  id: string;
  kicker: string;
  title: string;
  content: string;
  highlights?: string[];
}

export const STORY_DATA: StoryChapter[] = [
  {
    id: 'intro',
    kicker: 'Chapter 01',
    title: 'Introduction',
    content:
      '[PLACEHOLDER: Introduce yourself, your creative philosophy, and how you bridge engineering with visual storytelling.]',
  },
  {
    id: 'education',
    kicker: 'Chapter 02',
    title: 'Education & Background',
    content:
      '[PLACEHOLDER: Add your degree, institution, dates, and formative experiences here.]',
    highlights: ['[PLACEHOLDER: Degree / Program]', '[PLACEHOLDER: Institution]', '[PLACEHOLDER: Years]'],
  },
  {
    id: 'skills',
    kicker: 'Chapter 03',
    title: 'Skills & Craft',
    content:
      '[PLACEHOLDER: Describe your core toolkit across Web Development, App Development, Video Editing, UI/UX, and Graphic Design.]',
    highlights: [
      'React & TypeScript',
      'Mobile App UI',
      'Video Editing & Pacing',
      'UI/UX Prototyping',
      'Brand & Poster Design',
    ],
  },
  {
    id: 'journey-goals',
    kicker: 'Chapter 04',
    title: 'Interests, Journey & Goals',
    content:
      '[PLACEHOLDER: Share what inspires your work, how your journey evolved, and the kinds of ambitious projects you want to build next.]',
  },
];

export type DoorColorKey = 'blue' | 'black' | 'green' | 'red';

export interface DoorEntry {
  id: string;
  color: DoorColorKey;
  title: string;
  subtitle: string;
  description: string;
  targetSectionId?: string;
  targetSectionLabel?: string;
  items: {
    label: string;
    detail: string;
    href?: string;
  }[];
}

export const DOORS_SECTION_META = {
  kicker: '02 / Interactive Portals',
  heading: 'MAGIC HAPPENS BEHIND THE DOORS',
  subheading:
    'Select a door to step inside a discipline. Each portal opens a curated overview and connects directly to its full showcase.',
};

export const DOORS_DATA: DoorEntry[] = [
  {
    id: 'door-blue',
    color: 'blue',
    title: 'Video Editing Projects',
    subtitle: 'Blue Portal',
    description:
      '[PLACEHOLDER: Overview of your video editing, showreel direction, pacing, and visual storytelling work.]',
    targetSectionId: 'video',
    targetSectionLabel: 'Explore Video Section',
    items: [
      { label: '[PLACEHOLDER: Video Project 01]', detail: '[PLACEHOLDER: Showreel / Commercial Cut]' },
      { label: '[PLACEHOLDER: Video Project 02]', detail: '[PLACEHOLDER: Documentary / Narrative Edit]' },
      { label: '[PLACEHOLDER: Video Project 03]', detail: '[PLACEHOLDER: Motion & Color Study]' },
    ],
  },
  {
    id: 'door-black',
    color: 'black',
    title: 'Web Development Projects',
    subtitle: 'Obsidian Portal',
    description:
      '[PLACEHOLDER: Overview of responsive web applications, interactive frontends, and full-stack builds.]',
    targetSectionId: 'web-development',
    targetSectionLabel: 'Explore Web Development',
    items: [
      { label: '[PLACEHOLDER: Web Project 01]', detail: '[PLACEHOLDER: Interactive Web Experience]' },
      { label: '[PLACEHOLDER: Web Project 02]', detail: '[PLACEHOLDER: Full-Stack Platform]' },
      { label: '[PLACEHOLDER: Web Project 03]', detail: '[PLACEHOLDER: Design System & Frontend]' },
    ],
  },
  {
    id: 'door-green',
    color: 'green',
    title: 'Additional Information',
    subtitle: 'Emerald Portal',
    description:
      '[PLACEHOLDER: Overview of 2024 milestones, background highlights, and additional creative notes.]',
    targetSectionId: 'additional-2024',
    targetSectionLabel: 'View 2024 Timeline',
    items: [
      { label: '[PLACEHOLDER: 2024 Highlight 01]', detail: '[PLACEHOLDER: Activity or Milestone]' },
      { label: '[PLACEHOLDER: 2024 Highlight 02]', detail: '[PLACEHOLDER: Experience or Role]' },
      { label: '[PLACEHOLDER: Story & Background]', detail: '[PLACEHOLDER: Education & Journey]', href: '#my-story' },
    ],
  },
  {
    id: 'door-red',
    color: 'red',
    title: 'Hobbies',
    subtitle: 'Crimson Portal',
    description: 'Personal interests outside of design and development.',
    items: [
      { label: 'Cricket', detail: '' },
      { label: 'Coding', detail: '' },
    ],
  },
];

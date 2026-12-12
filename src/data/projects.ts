export interface AppProject {
  id: string;
  name: string;
  iconLabel: string;
  category: string;
  description: string;
  techStack: string[];
  status: string;
  previewImage?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface WebProject {
  id: string;
  title: string;
  domainLabel: string;
  description: string;
  techStack: string[];
  previewImage?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface VideoProject {
  id: string;
  title: string;
  role: string;
  duration: string;
  description: string;
  provider: 'youtube' | 'vimeo';
  embedId: string;
  isShowreel?: boolean;
}

export interface UiUxProject {
  id: string;
  title: string;
  type: string;
  description: string;
  processSteps: string[];
  tools: string[];
  previewImage?: string;
  prototypeUrl?: string;
}

export interface GraphicProject {
  id: string;
  title: string;
  category: 'Posters' | 'Branding' | 'Social Media' | 'Other';
  year: string;
  description: string;
  image?: string;
}

export const APP_PROJECTS: AppProject[] = [
  {
    id: 'app-1',
    name: 'Mobile App 1',
    iconLabel: 'A1',
    category: '[PLACEHOLDER: Mobile Category]',
    description:
      '[PLACEHOLDER: Concise summary of the app, problem solved, and user experience highlights.]',
    techStack: ['[PLACEHOLDER: Framework]', '[PLACEHOLDER: State]', '[PLACEHOLDER: Backend]'],
    status: '[PLACEHOLDER: In Development / Released]',
    // Place your screenshot in public/images/projects/apps/ and uncomment:
    // previewImage: '/images/projects/apps/app-1.png',
    githubUrl: '[PLACEHOLDER: https://github.com/username/app-1]',
    liveUrl: '[PLACEHOLDER: https://example.com/app-1]',
  },
  {
    id: 'app-2',
    name: 'Mobile App 2',
    iconLabel: 'A2',
    category: '[PLACEHOLDER: Productivity / Media]',
    description:
      '[PLACEHOLDER: Second app showcase entry. Replace text and drop image into public/images/projects/apps/.]',
    techStack: ['[PLACEHOLDER: React Native]', '[PLACEHOLDER: TypeScript]'],
    status: '[PLACEHOLDER: Prototype]',
    // previewImage: '/images/projects/apps/app-2.png',
    githubUrl: '[PLACEHOLDER: https://github.com/username/app-2]',
  },
];

export const WEB_PROJECTS: WebProject[] = [
  {
    id: 'web-1',
    title: '[PLACEHOLDER: Web Project 01]',
    domainLabel: 'placeholder-project-01.dev',
    description:
      '[PLACEHOLDER: Web platform description, architecture choices, and key interactive features.]',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    // Place your screenshot in public/images/projects/websites/ and uncomment:
    // previewImage: '/images/projects/websites/web-1.png',
    liveDemoUrl: '[PLACEHOLDER: https://example.com]',
    githubUrl: '[PLACEHOLDER: https://github.com/username/web-1]',
  },
  {
    id: 'web-2',
    title: '[PLACEHOLDER: Web Project 02]',
    domainLabel: 'placeholder-project-02.dev',
    description:
      '[PLACEHOLDER: Second web development project entry editable in src/data/projects.ts.]',
    techStack: ['Next.js', 'TypeScript', 'Framer Motion'],
    // previewImage: '/images/projects/websites/web-2.png',
    liveDemoUrl: '[PLACEHOLDER: https://example.com]',
    githubUrl: '[PLACEHOLDER: https://github.com/username/web-2]',
  },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'video-showreel',
    title: '[PLACEHOLDER: Main Showreel]',
    role: 'Editor & Colorist',
    duration: '[00:00]',
    description:
      '[PLACEHOLDER: Featured showreel highlighting pacing, transitions, sound design, and visual narrative.]',
    provider: 'youtube',
    embedId: '[PLACEHOLDER_YOUTUBE_ID]',
    isShowreel: true,
  },
  {
    id: 'video-2',
    title: '[PLACEHOLDER: Video Project 02]',
    role: 'Videographer & Editor',
    duration: '[00:00]',
    description:
      '[PLACEHOLDER: Short description of the film, commercial, or music visual edit.]',
    provider: 'vimeo',
    embedId: '[PLACEHOLDER_VIMEO_ID]',
  },
];

export const UIUX_PROJECTS: UiUxProject[] = [
  {
    id: 'uiux-1',
    title: '[PLACEHOLDER: UI/UX Case Study 01]',
    type: 'Interface & Prototype',
    description:
      '[PLACEHOLDER: Problem statement, user flow exploration, wireframe iterations, and interactive prototype summary.]',
    processSteps: ['Research', 'Wireframes', 'Visual System', 'Interactive Prototype'],
    tools: ['Figma', '[PLACEHOLDER: Prototyping Tool]'],
    // Place your UI screen in public/images/projects/uiux/ and uncomment:
    // previewImage: '/images/projects/uiux/uiux-1.png',
    prototypeUrl: '[PLACEHOLDER: https://figma.com/...]',
  },
];

export const GRAPHIC_PROJECTS: GraphicProject[] = [
  {
    id: 'graphic-1',
    title: '[PLACEHOLDER: Poster Design 01]',
    category: 'Posters',
    year: '[YYYY]',
    description: '[PLACEHOLDER: Typography and visual composition study.]',
    // Place your artwork in public/images/projects/graphics/ and uncomment:
    // image: '/images/projects/graphics/graphic-1.png',
  },
  {
    id: 'graphic-2',
    title: '[PLACEHOLDER: Brand Identity 01]',
    category: 'Branding',
    year: '[YYYY]',
    description: '[PLACEHOLDER: Logo mark, palette, and visual guidelines.]',
    // image: '/images/projects/graphics/graphic-2.png',
  },
  {
    id: 'graphic-3',
    title: '[PLACEHOLDER: Social Campaign 01]',
    category: 'Social Media',
    year: '[YYYY]',
    description: '[PLACEHOLDER: Series of campaign graphics and grid layouts.]',
    // image: '/images/projects/graphics/graphic-3.png',
  },
];

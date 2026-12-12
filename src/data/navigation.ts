export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'web-development', label: 'Web Development', href: '#web-development' },
  { id: 'app-development', label: 'App Development', href: '#app-development' },
  { id: 'video', label: 'Video', href: '#video' },
  { id: 'uiux-design', label: 'UI/UX Design', href: '#uiux-design' },
  { id: 'graphic-design', label: 'Graphic Design', href: '#graphic-design' },
  { id: 'my-story', label: 'My Story', href: '#my-story' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

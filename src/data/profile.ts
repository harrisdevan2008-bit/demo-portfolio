import portraitAsset from '../../formal profile.jpeg';

export interface RoleCalendarCell {
  id: string;
  label: string;
  role: 'Videographer' | 'UX/UI Designer' | 'Graphic Designer';
  tag: string;
  note: string;
}

export interface ProfileData {
  nameDisplay: string;
  headingPrefix: string;
  tagline: string;
  locationPlaceholder: string;
  availabilityPlaceholder: string;
  photoSrc: string;
  photoAlt: string;
  calendarTitle: string;
  calendarSubtitle: string;
  rolesCalendar: RoleCalendarCell[];
}

export const PROFILE_DATA: ProfileData = {
  headingPrefix: "HI, I'M",
  nameDisplay: 'Harris Devan',
  tagline:
    '[PLACEHOLDER: Short cinematic tagline describing your multidisciplinary craft across web, apps, video, UI/UX, and graphic design.]',
  locationPlaceholder: 'Thanjavur, India',
  availabilityPlaceholder: '[PLACEHOLDER: Open for select collaborations]',
  photoSrc: portraitAsset,
  photoAlt: 'Portrait of Harris Devan',
  calendarTitle: 'Skills',
  calendarSubtitle: 'Harris Devan',
  rolesCalendar: [
    {
      id: 'cell-1',
      label: '01',
      role: 'Videographer',
      tag: 'Motion & Edit',
      note: '[PLACEHOLDER: Narrative cuts & visual pacing]',
    },
    {
      id: 'cell-2',
      label: '02',
      role: 'UX/UI Designer',
      tag: 'Systems & Flow',
      note: '[PLACEHOLDER: Interactive interfaces & prototypes]',
    },
    {
      id: 'cell-3',
      label: '03',
      role: 'Graphic Designer',
      tag: 'Visual Identity',
      note: '[PLACEHOLDER: Posters, typography & brand systems]',
    },
    {
      id: 'cell-4',
      label: '04',
      role: 'Videographer',
      tag: 'Color & Sound',
      note: '[PLACEHOLDER: Rhythm-driven reels & storytelling]',
    },
    {
      id: 'cell-5',
      label: '05',
      role: 'UX/UI Designer',
      tag: 'Product Craft',
      note: '[PLACEHOLDER: Wireframes to polished components]',
    },
    {
      id: 'cell-6',
      label: '06',
      role: 'Graphic Designer',
      tag: 'Print & Social',
      note: '[PLACEHOLDER: Editorial layouts & key visuals]',
    },
  ],
};

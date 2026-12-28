/** Icons that content files may use. To add one: its name here and its import in components/Icon.astro. */
export const ICON_NAMES = [
  'balloon-heart',
  'basket',
  'book',
  'briefcase',
  'camera-video',
  'chat-dots',
  'clock',
  'cup-hot',
  'file-earmark-text',
  'geo-alt',
  'hand-thumbs-up',
  'house-heart',
  'laptop',
  'music-note-beamed',
  'p-square',
  'people',
  'shield-check',
  'sun',
  'tools',
  'translate',
  'tree',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

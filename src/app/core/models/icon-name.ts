export const ICON_NAMES = [
  'home',
  'briefcase',
  'trophy',
  'folder',
  'code',
  'user',
  'book',
  'mail',
  'linkedin',
  'github',
  'instagram',
  'facebook',
  'email',
  'whatsapp',
  'location',
  'download',
  'file-down',
  'badge-check',
  'external',
  'send',
  'layout',
  'server',
  'monitor',
  'database',
  'puzzle',
  'globe',
  'settings',
  'calendar',
  'sparkles',
  'language',
  'arrow-up',
  'bolt',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function isIconName(value: string): value is IconName {
  return (ICON_NAMES as readonly string[]).includes(value);
}

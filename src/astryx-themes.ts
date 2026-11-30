import {y2kTheme} from '@astryxdesign/theme-y2k/built';
import '@astryxdesign/theme-y2k/theme.css';
import '@astryxdesign/theme-y2k/fonts.css';

export const themes = {
  y2k: y2kTheme,
} as const;

export type ThemeSlug = keyof typeof themes;

export const defaultThemeSlug: ThemeSlug = 'y2k';

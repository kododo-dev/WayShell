import type { ShellUser, WayDefinition } from '../contract.js';

/** A Way as the shell lists it; mirrors WayInfo in ShellPage.cs. */
export interface WayInfo {
  id: string;
  name: string;
  /** The name in other languages by their code; `name` in the rest. */
  names?: Record<string, string>;
  /** A short line under the name in the menu, e.g. the library in a demo. */
  hint?: string | null;
  /** Name of a Material icon for the panel's menu, e.g. `Settings`. */
  icon: string | null;
  /** Not listed in the panel's menu, still opened at `#/{id}/`. */
  hidden?: boolean;
  /** The Way's own page (single mode), with the app's path base. */
  url: string;
  apiBase: string;
  moduleUrl: string;
  cssUrl: string | null;
  settings: Record<string, unknown>;
  /** The module itself instead of `moduleUrl`, as WayDevHost passes it. */
  definition?: WayDefinition;
}

export interface ShellLink {
  title: string;
  url: string;
  /** Name of a Material icon, e.g. `Home`; an arrow when missing. */
  icon?: string | null;
}

/** Written into the page by the backend; mirrors ShellSettings in ShellPage.cs. */
export interface ShellSettings {
  title: string;
  homeUrl: string | null;
  /** The app's logo before the title. */
  logoUrl?: string | null;
  /** The app's color as `#rrggbb`; blue when missing. */
  accentColor?: string | null;
  /** A note above every Way, e.g. that the app is a public demo. */
  notice?: string | null;
  language: string | null;
  links: ShellLink[];
  user: ShellUser | null;
  /** `single`: the page of one Way. `panel`: UseWayShell's page with every Way the user may open. */
  mode: 'single' | 'panel';
  /** The Way of the page in `single` mode; `null` in the panel. */
  wayId: string | null;
  /** In the panel the Ways it shows; on a Way's page that Way and the others the user may open, for links. */
  ways: WayInfo[];
}

/** The Way's name in the language the shell shows; a name for `pl-PL` also serves `pl`. */
export function wayName(way: WayInfo, language: string): string {
  const names = way.names ?? {};
  if (names[language]) return names[language];
  const regional = Object.keys(names).find((key) => key.split('-')[0].toLowerCase() === language);
  return (regional && names[regional]) || way.name;
}

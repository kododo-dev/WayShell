import {
  alpha, createTheme, darken, decomposeColor, getContrastRatio, lighten, recomposeColor, type Theme, type ThemeOptions,
} from '@mui/material';
import type { WayOptions } from '../contract.js';

export type ThemeMode = 'light' | 'dark';

const THEME_KEY = 'way-shell:theme';
const DEFAULT_ACCENT = '#1d5fd1';
const FONT = "'Inter Variable', Inter, 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif";

/** The mode the user chose last, on any Way of this origin, else the system's. */
export function initialThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // storage blocked
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function rememberThemeMode(mode: ThemeMode) {
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    // not remembered, still switched
  }
}

const paperFor = (mode: ThemeMode) => (mode === 'dark' ? '#1f2227' : '#ffffff');
const selectedOpacity = (mode: ThemeMode) => (mode === 'dark' ? 0.2 : 0.11);
// Added under the pointer and on keyboard focus; text must stay readable there too.
const selectedHoverOpacity = (mode: ThemeMode) => selectedOpacity(mode) + 0.06;

/** `color` at `opacity` over `background`, as the eye sees it. */
function over(background: string, color: string, opacity: number): string {
  const back = decomposeColor(background).values;
  const front = decomposeColor(color).values;
  const values = back.map((value, i) => Math.round(value + (front[i] - value) * opacity)) as [number, number, number];
  return recomposeColor({ type: 'rgb', values });
}

/** The background of a selected row under the pointer or focus, the strongest of a selected row's backgrounds. */
export function selectedBackground(mode: ThemeMode, main: string): string {
  return over(paperFor(mode), main, selectedHoverOpacity(mode));
}

/**
 * The app's color, darker in the light theme or lighter in the dark one as needed for text in it to be read (4.5:1)
 * on a selected row, whose background is made of this color too.
 */
export function accentFor(mode: ThemeMode, accent: string | null | undefined): string {
  const dark = mode === 'dark';
  const base = accent && /^#[0-9a-f]{6}$/i.test(accent) ? accent : DEFAULT_ACCENT;
  for (let step = 0; step < 20; step++) {
    const color = dark ? lighten(base, step / 20) : darken(base, step / 20);
    if (getContrastRatio(color, selectedBackground(mode, color)) >= 4.5) return color;
  }
  return dark ? '#ffffff' : '#000000';
}

/** The look of every Way: colors, type and the shapes of shared parts. */
function shellThemeOptions(mode: ThemeMode, accent: string | null | undefined): ThemeOptions {
  const dark = mode === 'dark';
  const main = accentFor(mode, accent);
  const edge = dark ? '#626975' : '#9aa1ab';
  const paper = paperFor(mode);
  const status = { error: dark ? '#ffaaa3' : '#a61b1b', warning: dark ? '#f3c878' : '#7a4b00', success: dark ? '#8fd3ab' : '#1b5e3a', info: dark ? '#8ab4ff' : '#1565c0' };
  const touch = { '@media (pointer: coarse)': { minHeight: 44 } };
  return {
    palette: {
      mode,
      primary: { main, contrastText: getContrastRatio('#fff', main) >= 4.5 ? '#fff' : '#14161a' },
      background: { default: dark ? '#17191d' : '#f5f5f5', paper },
      text: dark ? { primary: '#eceef1', secondary: '#a7aeb9' } : { primary: '#1c1f24', secondary: '#565d68' },
      divider: dark ? '#33373e' : '#e0e2e6',
      error: { main: status.error },
      warning: { main: status.warning },
      success: { main: status.success },
      info: { main: status.info },
    },
    typography: { fontFamily: FONT, button: { textTransform: 'none', fontWeight: 500 } },
    // Not theme.shape: every `borderRadius: 2` in a Way's sx would change with it.
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 8,
            whiteSpace: 'nowrap',
            minHeight: 40,
            ...touch,
            variants: [{ props: { variant: 'outlined', color: 'inherit' }, style: { borderColor: edge, backgroundColor: paper } }],
          },
          sizeSmall: { minHeight: 32, ...touch },
        },
      },
      MuiTextField: { defaultProps: { size: 'small' } },
      MuiFormControl: { defaultProps: { size: 'small' } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 8 }, notchedOutline: { borderColor: edge } } },
      MuiCard: { defaultProps: { variant: 'outlined' } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, rounded: { borderRadius: 10 } } },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 12 } } },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            variants: (['error', 'warning', 'success', 'info'] as const).map((severity) => ({
              props: { variant: 'standard' as const, severity },
              style: {
                backgroundColor: alpha(status[severity], dark ? 0.16 : 0.1),
                color: status[severity],
                '& .MuiAlert-icon': { color: status[severity] },
              },
            })),
          },
        },
      },
      MuiChip: { styleOverrides: { root: { borderRadius: 6 } } },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            '&.Mui-selected': { backgroundColor: alpha(main, selectedOpacity(mode)) },
            '&.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': { backgroundColor: alpha(main, selectedHoverOpacity(mode)) },
          },
        },
      },
    },
  };
}

export function shellTheme(mode: ThemeMode, accent?: string | null): Theme {
  return createTheme(shellThemeOptions(mode, accent));
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Plain objects merged key by key; anything else from `overrides` wins. */
function merge(base: Record<string, unknown>, overrides: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(overrides))
    result[key] = isObject(value) && isObject(result[key]) ? merge(result[key], value) : value;
  return result;
}

/**
 * The shell's theme with a Way's overrides, while that Way is shown. Built from the merged options, not on top of the
 * built theme: there typography variants already carry the shell's font, so a Way's font would not reach them.
 */
export function wayTheme(mode: ThemeMode, accent: string | null | undefined, overrides: WayOptions['theme']): Theme | null {
  if (!overrides) return null;
  const options = typeof overrides === 'function' ? overrides(mode) : overrides;
  return createTheme(merge(shellThemeOptions(mode, accent) as Record<string, unknown>, options as Record<string, unknown>) as ThemeOptions);
}

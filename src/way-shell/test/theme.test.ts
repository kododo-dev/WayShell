import { getContrastRatio } from '@mui/material';
import { describe, expect, it } from 'vitest';
import { wayName } from '../src/app/settings.js';
import { accentFor, selectedBackground, shellTheme } from '../src/app/theme.js';

describe('accentFor', () => {
  it('keeps a color that can be read', () => {
    expect(accentFor('light', '#08695f')).toMatch(/^(#08695f|rgb\(8, 105, 95\))$/);
  });

  it.each(['#ffff00', '#000000', '#ffffff', '#1d5fd1', '#e91e63'])('makes %s readable in both themes', (accent) => {
    for (const mode of ['light', 'dark'] as const) {
      const theme = shellTheme(mode, accent);
      const { main, contrastText } = theme.palette.primary;
      expect(getContrastRatio(contrastText, main)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(main, selectedBackground(mode, main))).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(main, theme.palette.background.paper)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps the default blue readable on a selected row in the dark theme', () => {
    const main = accentFor('dark', null);
    expect(getContrastRatio(main, selectedBackground('dark', main))).toBeGreaterThanOrEqual(4.5);
  });

  it('is blue without a color or with something else', () => {
    expect(accentFor('light', 'red; }')).toBe(accentFor('light', null));
  });
});

describe('wayName', () => {
  const way = { id: 'config', name: 'Settings', names: { pl: 'Ustawienia' }, icon: null, url: '', apiBase: '', moduleUrl: '', cssUrl: null, settings: {} };

  it('is the name in the language, else the default one', () => {
    expect(wayName(way, 'pl')).toBe('Ustawienia');
    expect(wayName(way, 'en')).toBe('Settings');
    expect(wayName({ ...way, names: undefined }, 'pl')).toBe('Settings');
  });

  it('takes a name given for a region of the language', () => {
    expect(wayName({ ...way, names: { 'pl-PL': 'Ustawienia' } }, 'pl')).toBe('Ustawienia');
    expect(wayName({ ...way, names: { 'pl-PL': 'Ustawienia', pl: 'Opcje' } }, 'pl')).toBe('Opcje');
    expect(wayName({ ...way, names: { 'pt-BR': 'Configurações' } }, 'pl')).toBe('Settings');
  });
});

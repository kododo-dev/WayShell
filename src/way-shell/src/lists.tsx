import type { MouseEvent, ReactNode } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { isPlainClick } from './layout.js';
import { useShell } from './shell.js';

/** The space around a page under its header. */
export const pageSx = { flex: 1, minHeight: 0, overflow: 'auto', px: { xs: 2, md: 3.5 }, pb: 4, pt: 0.5 };

/** Wide enough for columns: of the list itself, which a side panel makes narrower. */
export const wideList = '@container (min-width: 640px)';

/** Around rows with {@link columnsSx}. */
export const listSx = { containerType: 'inline-size' };

/** A row of a table: the columns are the same in every row, also where a value is missing. Below one another when narrow. */
export const columnsSx = (columns: string) => ({
  display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignItems: 'center', columnGap: 2, rowGap: 0.25, px: 2.5, py: 1.25, minHeight: 62,
  '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
  [wideList]: { gridTemplateColumns: columns },
});

export interface ListHeadProps {
  columns: string;
  names: string[];
}

/** The names of the columns; on narrow lists there are none. */
export function ListHead({ columns, names }: ListHeadProps) {
  return (
    <Box
      aria-hidden
      sx={{
        display: 'none', gridTemplateColumns: columns, columnGap: 2, px: 2.5, py: 1, borderBottom: 1, borderColor: 'divider',
        [wideList]: { display: 'grid' },
      }}
    >
      {names.map((n, i) => <Typography key={i} noWrap color="textSecondary" sx={{ fontSize: '0.8125rem', fontWeight: 500 }}>{n}</Typography>)}
    </Box>
  );
}

export interface ListLinkProps {
  columns: string;
  /** Within the Way, as for `navigate(wayId, path)`. */
  path: string;
  children: ReactNode;
}

/** A row of a table that opens a page. */
export function ListLink({ columns, path, children }: ListLinkProps) {
  const { navigate, href, wayId } = useShell();
  return (
    <Link
      href={href(wayId, path) ?? undefined}
      underline="none"
      color="inherit"
      onClick={(e: MouseEvent) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        navigate(wayId, path);
      }}
      sx={{
        ...columnsSx(columns), minHeight: 52, fontSize: '0.875rem', overflowWrap: 'anywhere',
        '&:hover': { bgcolor: 'action.hover' },
        '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: '-2px' },
      }}
    >
      {children}
    </Link>
  );
}

export interface FactProps {
  name: string;
  children: ReactNode;
}

/** A value with its name, in a `<dl>`. */
export function Fact({ name, children }: FactProps) {
  return (
    <Box>
      <Typography component="dt" color="textSecondary" sx={{ fontSize: '0.8125rem' }}>{name}</Typography>
      <Typography component="dd" sx={{ m: 0, fontSize: '0.9rem', overflowWrap: 'anywhere' }}>{children}</Typography>
    </Box>
  );
}

/** Code and identifiers. */
export const codeSx = { fontFamily: "'IBM Plex Mono', Consolas, monospace", fontSize: '0.8125rem' };

/** The colors of the series of a chart, in this order. They do not change with the app's color. */
export const chartColors = (mode: 'light' | 'dark') =>
  mode === 'dark' ? ['#3f8cff', '#d97706', '#1fa58a', '#a77bf0', '#b8952e', '#e0609f'] : ['#1d5fd1', '#c2570c', '#0e8a72', '#8a4fd0', '#b8860b', '#c2388f'];

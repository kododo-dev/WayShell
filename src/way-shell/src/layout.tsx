import { createContext, useContext, useEffect, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Box, IconButton, Tooltip, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { shellText } from './i18n.js';

interface Layout {
  /** Opens the side menu on narrow screens. */
  openMobileMenu(): void;
  isMobile: boolean;
  /** Element of the side menu a Way's {@link WayMenu} renders into. */
  menuSlot: HTMLElement | null;
  /** A mounted PageHeader carries the menu button, so the shell hides its own bar on narrow screens. */
  registerHeader(): () => void;
  /** A mounted WayMenu: the shell lets the user fold the Way's items. */
  registerMenu(): () => void;
  language: string;
}

export const LayoutContext = createContext<Layout>({
  openMobileMenu: () => {},
  isMobile: false,
  menuSlot: null,
  registerHeader: () => () => {},
  registerMenu: () => () => {},
  language: 'en',
});

export const useLayout = () => useContext(LayoutContext);

/** A plain click on a link; the browser itself opens the others in a new tab or window. */
export const isPlainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/** A Way's own items in the shell's side menu, in the panel under the Way's name; rendered there through a portal. */
export function WayMenu({ children }: { children: ReactNode }) {
  const { menuSlot, registerMenu } = useLayout();
  useEffect(() => registerMenu(), [registerMenu]);
  return menuSlot ? createPortal(children, menuSlot) : null;
}

export interface PageHeaderProps {
  title: ReactNode;
  /** Shown under the title, e.g. a count or a path. */
  subtitle?: ReactNode;
  /** Buttons and fields on the right. */
  children?: ReactNode;
}

/** The header bar of a Way's page, with the menu button on narrow screens. */
export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  const theme = useTheme();
  const { openMobileMenu, registerHeader, language } = useLayout();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => registerHeader(), [registerHeader]);

  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        flexWrap: 'wrap',
        px: { xs: 2, md: 3.5 },
        pt: { xs: 2, md: 3 },
        pb: { xs: 1, md: 1.5 },
        flexShrink: 0,
      }}
    >
      {isMobile && (
        <Tooltip title={shellText(language, 'openMenu')}>
          <IconButton size="small" onClick={openMobileMenu} aria-label={shellText(language, 'openMenu')}>
            <MenuIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      <Box sx={{ minWidth: 0, flex: children ? '0 1 auto' : 1 }}>
        <Typography component="h1" noWrap sx={{ fontSize: '1.44rem', fontWeight: 600, lineHeight: 1.2 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography color="textSecondary" noWrap component="div" sx={{ fontSize: '0.82rem' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {children && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: { xs: '1 1 auto', md: 1 }, maxWidth: '100%', justifyContent: 'flex-end', minWidth: 0 }}>{children}</Box>}
    </Box>
  );
}

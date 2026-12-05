import { useId, useState, type MouseEvent, type ReactNode } from 'react';
import {
  Avatar, Box, IconButton, Link, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip, Typography,
  alpha,
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LanguageIcon from '@mui/icons-material/Language';
import LightModeIcon from '@mui/icons-material/LightMode';
import LogoutIcon from '@mui/icons-material/Logout';
import { useLocation, useNavigate } from 'react-router-dom';
import { SHELL_LANGUAGES, shellText } from '../i18n.js';
import { isPlainClick } from '../layout.js';
import { ArrowOutwardIcon, iconFor } from './icons.js';
import { wayName, type ShellSettings } from './settings.js';
import type { ThemeMode } from './theme.js';

const itemText = (active: boolean) => ({
  '& .MuiListItemText-primary': { fontSize: '0.875rem', fontWeight: active ? 600 : 400, color: 'text.primary' },
});
const itemButton = { minHeight: 40, borderRadius: '8px', px: 1.5, py: 0.5 };

function Header({ settings, children }: { settings: ShellSettings; children: ReactNode }) {
  const title = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
      {settings.logoUrl && <Box component="img" src={settings.logoUrl} alt="" sx={{ height: 32, maxWidth: 96, objectFit: 'contain', flexShrink: 0 }} />}
      <Typography noWrap sx={{ fontSize: '1rem', fontWeight: 600 }}>{settings.title}</Typography>
    </Box>
  );
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, pl: 2.5, pr: 1.5, py: 2, flexShrink: 0 }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {settings.homeUrl ? <Link href={settings.homeUrl} underline="none" color="inherit">{title}</Link> : title}
      </Box>
      {children}
    </Box>
  );
}

function Preferences({ themeMode, onToggleTheme, language, onLanguage }: {
  themeMode: ThemeMode;
  onToggleTheme(): void;
  language: string;
  onLanguage(language: string): void;
}) {
  const [languageMenu, setLanguageMenu] = useState<HTMLElement | null>(null);
  const dark = themeMode === 'dark';
  return (
    <>
      <Tooltip title={shellText(language, 'language')}>
        <IconButton size="small" aria-label={shellText(language, 'language')} onClick={(e) => setLanguageMenu(e.currentTarget)}>
          <LanguageIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={languageMenu} open={!!languageMenu} onClose={() => setLanguageMenu(null)}>
        {Object.entries(SHELL_LANGUAGES).map(([code, name]) => (
          <MenuItem key={code} selected={code === language} onClick={() => { onLanguage(code); setLanguageMenu(null); }}>
            {name}
          </MenuItem>
        ))}
      </Menu>
      <Tooltip title={shellText(language, dark ? 'switchToLight' : 'switchToDark')}>
        <IconButton size="small" aria-label={shellText(language, dark ? 'switchToLight' : 'switchToDark')} onClick={onToggleTheme}>
          {dark ? <LightModeIcon sx={{ fontSize: 18 }} /> : <DarkModeIcon sx={{ fontSize: 18 }} />}
        </IconButton>
      </Tooltip>
    </>
  );
}

/** The Ways of the panel; the open one has its own pages under its name. */
function WayList({ settings, language, hasMenu, onNavigate, menuSlotRef }: {
  settings: ShellSettings;
  language: string;
  hasMenu: boolean;
  onNavigate(): void;
  menuSlotRef(element: HTMLElement | null): void;
}) {
  const navigate = useNavigate();
  const menuId = useId();
  const current = useLocation().pathname.split('/')[1];
  const [folded, setFolded] = useState<string | null>(null);
  // Any way out of a Way, also a link or navigate(), unfolds its pages for the next visit.
  const [shown, setShown] = useState(current);
  if (shown !== current) {
    setShown(current);
    setFolded(null);
  }
  const listed = settings.ways.filter((w) => !w.hidden);
  return (
    <Box component="nav" sx={{ px: 1.5, pb: 1.5 }}>
      {listed.map((w) => {
        const Icon = iconFor(w.icon);
        const active = w.id === current;
        const foldable = active && hasMenu;
        const open = active && folded !== w.id;
        return (
          <Box key={w.id}>
            {/* The open Way's row only folds its pages: a button then, on the same element so focus stays as its menu appears. */}
            <ListItemButton
              component="a"
              href={foldable ? undefined : `${window.location.pathname}${window.location.search}#/${w.id}/`}
              selected={active && !hasMenu}
              aria-current={active && !hasMenu ? 'page' : undefined}
              aria-expanded={foldable ? open : undefined}
              aria-controls={foldable ? menuId : undefined}
              onClick={(e: MouseEvent) => {
                if (foldable) {
                  setFolded(open ? w.id : null);
                  return;
                }
                if (!isPlainClick(e)) return;
                e.preventDefault();
                navigate(`/${w.id}/`);
                onNavigate();
              }}
              sx={itemButton}
            >
              <ListItemIcon sx={{ minWidth: 34, color: active ? 'primary.main' : 'text.secondary' }}><Icon sx={{ fontSize: 20 }} /></ListItemIcon>
              <ListItemText
                primary={wayName(w, language)}
                secondary={w.hint ?? undefined}
                sx={{ ...itemText(active), my: 0, '& .MuiListItemText-secondary': { fontSize: '0.75rem', color: 'text.secondary' } }}
              />
              {foldable && <ExpandMoreIcon aria-hidden sx={{ fontSize: 18, color: 'text.secondary', transform: open ? 'none' : 'rotate(-90deg)' }} />}
            </ListItemButton>
            {active && <Box ref={menuSlotRef} id={menuId} data-testid="way-menu" sx={{ '--way-menu-indent': '46px', display: open ? 'block' : 'none' }} />}
          </Box>
        );
      })}
      {/* A Way the menu does not list still has its own pages. */}
      {!listed.some((w) => w.id === current) && <Box ref={menuSlotRef} data-testid="way-menu" />}
    </Box>
  );
}

const trimSlash = (path: string) => path.replace(/\/+$/, '') || '/';

function isCurrent(url: string) {
  try {
    return trimSlash(new URL(url, document.baseURI).pathname) === trimSlash(window.location.pathname);
  } catch {
    return false;
  }
}

function HostLinks({ links }: { links: ShellSettings['links'] }) {
  return (
    <List disablePadding sx={{ px: 1.5, py: 1, flexShrink: 0 }}>
      {links.map((link, index) => {
        const current = isCurrent(link.url);
        const Icon = iconFor(link.icon, ArrowOutwardIcon);
        return (
          <ListItem key={`${index}:${link.url}`} disablePadding>
            <ListItemButton component="a" href={link.url} selected={current} aria-current={current ? 'page' : undefined} sx={itemButton}>
              <ListItemIcon sx={{ minWidth: 34, color: current ? 'primary.main' : 'text.secondary' }}><Icon sx={{ fontSize: 18 }} /></ListItemIcon>
              <ListItemText primary={link.title} sx={itemText(current)} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}

const letters = (text: string) =>
  text.split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map((x) => [...x][0].toUpperCase()).join('');

/** Of the part before `@` in an email; without any letters the avatar shows its person icon. */
export const initials = (name: string) => letters(name.split('@')[0]) || letters(name) || undefined;

function User({ user, language }: { user: NonNullable<ShellSettings['user']>; language: string }) {
  return (
    <>
      <Avatar aria-hidden sx={{ width: 32, height: 32, fontSize: '0.75rem', fontWeight: 600, bgcolor: (theme) => alpha(theme.palette.primary.main, 0.14), color: 'primary.main' }}>
        {initials(user.name)}
      </Avatar>
      <Typography noWrap sx={{ flex: 1, minWidth: 0, fontSize: '0.875rem' }} data-testid="shell-user">
        {user.accountUrl ? <Link href={user.accountUrl} underline="hover" color="inherit">{user.name}</Link> : user.name}
      </Typography>
      {user.signOutUrl && (
        // A form, not a link: signing out changes state, so it is a POST the host can protect against CSRF.
        <form method="post" action={user.signOutUrl} style={{ margin: 0 }}>
          <Tooltip title={shellText(language, 'signOut')}>
            <IconButton type="submit" size="small" aria-label={shellText(language, 'signOut')}>
              <LogoutIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </form>
      )}
    </>
  );
}

/**
 * The side menu: the app's logo and title with the language and theme, the Ways of the panel with the pages a Way's
 * WayMenu renders, the host's links and the user.
 */
export function SideMenu(props: {
  settings: ShellSettings;
  themeMode: ThemeMode;
  onToggleTheme(): void;
  language: string;
  onLanguage(language: string): void;
  onNavigate(): void;
  menuSlotRef(element: HTMLElement | null): void;
  /** The Way put items into the menu. */
  hasMenu: boolean;
}) {
  const { settings, language, onNavigate, menuSlotRef, hasMenu } = props;
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <Header settings={settings}><Preferences {...props} /></Header>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        {settings.mode === 'panel'
          ? <WayList settings={settings} language={language} hasMenu={hasMenu} onNavigate={onNavigate} menuSlotRef={menuSlotRef} />
          : <Box ref={menuSlotRef} data-testid="way-menu" sx={{ px: 1.5 }} />}
      </Box>
      {settings.links.length > 0 && <HostLinks links={settings.links} />}
      {settings.user && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mx: 1.5, px: 1, py: 1.25, borderTop: 1, borderColor: 'divider', flexShrink: 0 }}>
          <User user={settings.user} language={language} />
        </Box>
      )}
    </Box>
  );
}

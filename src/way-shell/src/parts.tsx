import type { MouseEvent, ReactNode } from 'react';
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, InputAdornment, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, Paper, Skeleton, TextField, Typography, alpha,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import SearchIcon from '@mui/icons-material/Search';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { shellText } from './i18n.js';
import { isPlainClick, useLayout } from './layout.js';
import { useShell } from './shell.js';

export interface WayMenuItemProps {
  /** Within the Way, as for `navigate(wayId, path)`. */
  path: string;
  label: ReactNode;
  selected?: boolean;
  icon?: ReactNode;
  /** On the right, e.g. a count. */
  end?: ReactNode;
}

/** One of a Way's pages in its `WayMenu`. */
export function WayMenuItem({ path, label, selected = false, icon, end }: WayMenuItemProps) {
  const { navigate, href, wayId } = useShell();
  return (
    <ListItemButton
      component="a"
      href={href(wayId, path) ?? undefined}
      selected={selected}
      aria-current={selected ? 'page' : undefined}
      onClick={(e: MouseEvent) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        navigate(wayId, path);
      }}
      sx={{ minHeight: 40, borderRadius: '8px', py: 0.5, pl: 'var(--way-menu-indent, 12px)', pr: 1.5 }}
    >
      {icon && <ListItemIcon sx={{ minWidth: 32 }}>{icon}</ListItemIcon>}
      <ListItemText
        primary={label}
        slotProps={{ primary: { noWrap: true, sx: { fontSize: '0.875rem', fontWeight: selected ? 600 : 400, color: selected ? 'primary.main' : 'text.primary' } } }}
      />
      {end}
    </ListItemButton>
  );
}

export interface SectionProps {
  title?: ReactNode;
  /** On the right of the title. */
  actions?: ReactNode;
  /** Content that goes edge to edge, e.g. a table or a list. */
  flush?: boolean;
  children: ReactNode;
}

/** A card of a page. */
export function Section({ title, actions, flush = false, children }: SectionProps) {
  return (
    <Paper component="section" variant="outlined" sx={{ overflow: 'hidden' }}>
      {(title || actions) && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, px: 2.5, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
          {title ? <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 600 }}>{title}</Typography> : <span />}
          {actions}
        </Box>
      )}
      <Box sx={flush ? undefined : { p: 2.5 }}>{children}</Box>
    </Paper>
  );
}

export interface EmptyStateProps {
  title: ReactNode;
  text?: ReactNode;
  /** What to do about it, e.g. a button clearing the filters. */
  action?: ReactNode;
}

/** In place of a list with nothing in it. */
export function EmptyState({ title, text, action }: EmptyStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, px: 3, py: 6, textAlign: 'center' }}>
      <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
      {text && <Typography color="textSecondary" sx={{ fontSize: '0.875rem' }}>{text}</Typography>}
      {action && <Box sx={{ mt: 1 }}>{action}</Box>}
    </Box>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  children?: ReactNode;
  /** What the confirming button does, e.g. `Delete account`. */
  confirm: string;
  /** It cannot be undone. */
  danger?: boolean;
  /** The confirming button is off, e.g. while it runs or until the user types a name. */
  disabled?: boolean;
  onConfirm(): void;
  onClose(): void;
}

export function ConfirmDialog({ open, title, children, confirm, danger = false, disabled = false, onConfirm, onClose }: ConfirmDialogProps) {
  const { language } = useLayout();
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontSize: '1.125rem', fontWeight: 600 }}>{title}</DialogTitle>
      {children && <DialogContent>{typeof children === 'string' ? <DialogContentText>{children}</DialogContentText> : children}</DialogContent>}
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button variant="outlined" color="inherit" onClick={onClose}>{shellText(language, 'cancel')}</Button>
        <Button variant="contained" color={danger ? 'error' : 'primary'} disabled={disabled} onClick={onConfirm}>{confirm}</Button>
      </DialogActions>
    </Dialog>
  );
}

export interface StatusTagProps {
  /** `neutral` for a plain fact; the others only for what needs attention. */
  level?: 'neutral' | 'warning' | 'error';
  children: ReactNode;
}

/** A short state of a row. The levels differ by icon, not only by color. */
export function StatusTag({ level = 'neutral', children }: StatusTagProps) {
  const Icon = level === 'error' ? ErrorOutlineIcon : level === 'warning' ? WarningAmberIcon : null;
  return (
    <Box
      component="span"
      sx={(theme) => ({
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        px: 1.1,
        py: 0.3,
        borderRadius: '6px',
        whiteSpace: 'nowrap',
        fontSize: '0.8125rem',
        fontWeight: 500,
        color: level === 'neutral' ? 'text.secondary' : `${level}.main`,
        bgcolor: level === 'neutral' ? 'action.hover' : alpha(theme.palette[level].main, theme.palette.mode === 'dark' ? 0.18 : 0.1),
      })}
    >
      {Icon && <Icon aria-hidden sx={{ fontSize: 16 }} />}
      {children}
    </Box>
  );
}

export interface SearchFieldProps {
  value: string;
  onChange(value: string): void;
  /** Shown in the empty field and read by screen readers. Default: `Search`. */
  label?: string;
}

export function SearchField({ value, onChange, label }: SearchFieldProps) {
  const { language } = useLayout();
  const text = label ?? shellText(language, 'search');
  return (
    <TextField
      value={value}
      placeholder={text}
      onChange={(e) => onChange(e.target.value)}
      sx={{ width: '100%', maxWidth: 420, '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }}
      slotProps={{
        htmlInput: { 'aria-label': text },
        input: {
          startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton size="small" aria-label={shellText(language, 'clear')} onClick={() => onChange('')}><ClearIcon fontSize="small" /></IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
}

/** In place of a list that is being loaded. */
export function LoadingRows({ rows = 5 }: { rows?: number }) {
  const { language } = useLayout();
  return (
    <Box role="status" aria-label={shellText(language, 'loading')}>
      <List disablePadding aria-hidden>
        {Array.from({ length: rows }, (_, i) => (
          <ListItem key={i} divider={i < rows - 1} sx={{ py: 1.5 }}>
            <ListItemText primary={<Skeleton width={`${30 + (i * 13) % 25}%`} />} secondary={<Skeleton width={`${45 + (i * 17) % 25}%`} />} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

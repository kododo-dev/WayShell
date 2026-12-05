// The demo Way's UI. The demo mounts it twice (Hello and Reports), so it reads which Way it is from the shell.
import { useEffect, useState } from 'react';
import {
  Alert, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Switch, TextField, Typography,
} from '@mui/material';
import WavingHandIcon from '@mui/icons-material/WavingHand';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import {
  ApiError, ConfirmDialog, EmptyState, LoadingRows, PageHeader, SearchField, Section, SessionExpiredError, StatusTag, WayMenu, WayMenuItem,
  defineWay, useI18n, useShell,
} from '@kododo-dev/way-shell';
import './way.css';

interface Hello {
  way: string;
  user: string | null;
  time: string;
}

// The paths are relative to the Way: router links outside the module's own <Routes> resolve against the whole current
// path of the shell's splat route.
function Menu() {
  const { t } = useI18n();
  const path = useParams()['*'] ?? '';
  return (
    <WayMenu>
      <div data-testid="demo-menu">
        <WayMenuItem path="" label={t('overview')} selected={path === ''} />
        <WayMenuItem path="details" label={t('details')} selected={path === 'details'} />
        <WayMenuItem path="parts" label={t('parts')} selected={path === 'parts'} />
      </div>
    </WayMenu>
  );
}

function Home() {
  const shell = useShell();
  const { t } = useI18n();
  const [hello, setHello] = useState<Hello | string>();
  const [open, setOpen] = useState(false);
  const [expiry, setExpiry] = useState<string>();
  // A link, not navigate(): it also opens in a new tab. Only when the user may open the other Way.
  const otherWay = shell.href(shell.wayId === 'hello' ? 'reports' : 'hello');

  useEffect(() => {
    shell.api.post<Hello>('Hello').then(setHello, (e: Error) => setHello(e.message));
  }, [shell.api]);

  const expire = () =>
    shell.api.post('Expire').catch((e: unknown) =>
      setExpiry(e instanceof SessionExpiredError ? 'session expired' : e instanceof ApiError ? e.messages.join(' ') : String(e)),
    );

  return (
    <>
      <PageHeader title={t('title', { way: shell.wayId })} subtitle={t('subtitle')}>
        <Button size="small" variant="outlined" onClick={() => setOpen(true)}>{t('dialog')}</Button>
      </PageHeader>
      <Stack spacing={2} className="demo-way" data-way={shell.wayId} sx={{ p: 3 }}>
        <Typography variant="h5">
          <WavingHandIcon color="primary" /> {t('hello', { name: shell.user?.name ?? t('anonymous') })}
        </Typography>
        <Card>
          <CardContent>
            <Typography>{t('language')}: {shell.language}, theme: {shell.themeMode}</Typography>
            <Typography data-testid="api">
              API: {hello === undefined ? '…' : typeof hello === 'string' ? `error ${hello}` : `${hello.way} at ${hello.time}`}
            </Typography>
          </CardContent>
        </Card>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" component={Link} to="details">{t('details')}</Button>
          {otherWay && <Button href={otherWay}>{t('otherWay')}</Button>}
          <Button color="warning" onClick={expire}>{t('expire')}</Button>
        </Stack>
        {expiry && <Alert severity="info" data-testid="expiry">{expiry}</Alert>}
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>{shell.wayId}</DialogTitle>
          <DialogContent>{t('dialogBody')}</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>{t('close')}</Button>
          </DialogActions>
        </Dialog>
      </Stack>
    </>
  );
}

function Details() {
  const { wayId } = useShell();
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t('details')} />
      <Stack spacing={2} sx={{ p: 3 }} data-testid="details">
        <Alert severity="info">{t('detailsBody', { way: wayId })}</Alert>
        <Button component={Link} to="..">{t('back')}</Button>
      </Stack>
    </>
  );
}

function Parts() {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <PageHeader title={t('parts')}>
        <Button variant="outlined" color="inherit">{t('back')}</Button>
        <Button variant="contained" onClick={() => setConfirm(true)}>{t('dialog')}</Button>
      </PageHeader>
      <Stack spacing={2} sx={{ px: { xs: 2, md: 3.5 }, pb: 4 }}>
        <SearchField value={search} onChange={setSearch} />
        <Section title="Form" actions={<StatusTag level="warning">Not saved</StatusTag>}>
          <Stack spacing={2}>
            <TextField label="Name" defaultValue="Acme" />
            <TextField label="Email" defaultValue="jan" error helperText="The @ is missing." />
            <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
              <Switch defaultChecked slotProps={{ input: { 'aria-label': 'On' } }} />
              <StatusTag>Editor</StatusTag>
              <StatusTag level="error">Locked</StatusTag>
              <Button color="error" variant="outlined">Delete</Button>
              <Button variant="contained" disabled>Off</Button>
            </Stack>
          </Stack>
        </Section>
        <Alert severity="info">Saved.</Alert>
        <Alert severity="warning">Someone else changed this.</Alert>
        <Alert severity="error">The server does not answer.</Alert>
        <Section title="Loading" flush><LoadingRows rows={3} /></Section>
        <Section title="Empty" flush>
          <EmptyState title="Nobody found" text="Check the spelling or clear the filters." action={<Button variant="outlined" color="inherit">Clear</Button>} />
        </Section>
      </Stack>
      <ConfirmDialog open={confirm} title="Delete the account?" confirm="Delete" danger onConfirm={() => setConfirm(false)} onClose={() => setConfirm(false)}>
        It cannot be undone.
      </ConfirmDialog>
    </>
  );
}

function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route index element={<Home />} />
        <Route path="details" element={<Details />} />
        <Route path="parts" element={<Parts />} />
      </Routes>
    </>
  );
}

export default defineWay({
  App,
  translations: {
    en: {
      title: 'Demo: {way}',
      subtitle: 'A module built with wayModule()',
      hello: 'Hello, {name}',
      anonymous: 'stranger',
      language: 'Language',
      overview: 'Overview',
      details: 'Details',
      parts: 'Parts',
      detailsBody: 'Details of {way}: a route inside the module.',
      back: 'Back',
      dialog: 'Dialog',
      dialogBody: "A dialog rendered by the module, in the shell's theme.",
      close: 'Close',
      otherWay: 'Other Way',
      expire: 'Expire session',
    },
    pl: {
      title: 'Demo: {way}',
      subtitle: 'Moduł zbudowany presetem wayModule()',
      hello: 'Cześć, {name}',
      anonymous: 'nieznajomy',
      language: 'Język',
      overview: 'Przegląd',
      details: 'Szczegóły',
      parts: 'Części',
      detailsBody: 'Szczegóły {way}: trasa wewnątrz modułu.',
      back: 'Wróć',
      dialog: 'Okno',
      dialogBody: 'Okno modułu w motywie powłoki.',
      close: 'Zamknij',
      otherWay: 'Inny Way',
      expire: 'Wygaś sesję',
    },
  },
});

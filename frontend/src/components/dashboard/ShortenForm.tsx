import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import {
  buildShortUrl,
  useCreateLinkMutation,
  type CreateLinkPayload,
} from '../../features/links/api/links';

const toLocalInputValue = (date: Date) => {
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
};

const isPast = (localValue: string) => new Date(localValue).getTime() <= Date.now();

export default function ShortenForm() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [expiryError, setExpiryError] = useState(false);
  const [minExpiry, setMinExpiry] = useState('');
  const [optionsOpen, setOptionsOpen] = useState(false);
  const createLink = useCreateLinkMutation();

  const shortUrl = createLink.data ? buildShortUrl(createLink.data.short_code) : null;
  const filledOptions = Number(title.trim() !== '') + Number(expiresAt !== '');

  const resetForm = () => {
    setUrl('');
    setTitle('');
    setExpiresAt('');
    setExpiryError(false);
    setOptionsOpen(false);
  };

  const handleToggleOptions = () => {
    if (!optionsOpen) setMinExpiry(toLocalInputValue(new Date()));
    setOptionsOpen((prev) => !prev);
  };

  const handleExpiryChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setExpiresAt(value);
    setExpiryError(value !== '' && isPast(value));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const originalUrl = url.trim();
    if (!originalUrl) return;

    if (expiresAt !== '' && isPast(expiresAt)) {
      setExpiryError(true);
      setOptionsOpen(true);
      return;
    }

    const trimmedTitle = title.trim();
    const payload: CreateLinkPayload = {
      original_url: originalUrl,
      title: trimmedTitle !== '' ? trimmedTitle : undefined,
      expires_at: expiresAt !== '' ? new Date(expiresAt).toISOString() : undefined,
    };

    createLink.mutate(payload, { onSuccess: resetForm });
  };

  const handleCopy = () => {
    if (shortUrl) navigator.clipboard.writeText(shortUrl);
  };

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Shorten a new link
        </Typography>
        <Stack component="form" onSubmit={handleSubmit} noValidate spacing={1}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              size="small"
              type="url"
              label="Paste your long URL"
              placeholder="https://example.com/very/long/link"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={createLink.isPending || !url.trim() || expiryError}
              sx={{ whiteSpace: 'nowrap', px: 4 }}
            >
              {createLink.isPending ? <CircularProgress size={22} color="inherit" /> : 'Shorten'}
            </Button>
          </Stack>

          <Box>
            <Button
              type="button"
              size="small"
              color="inherit"
              onClick={handleToggleOptions}
              endIcon={optionsOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              sx={{ textTransform: 'none', color: 'text.secondary' }}
            >
              {filledOptions > 0 ? `Options (${filledOptions})` : 'Add title or expiration'}
            </Button>
          </Box>

          <Collapse in={optionsOpen}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
              <TextField
                fullWidth
                size="small"
                label="Title (optional)"
                placeholder="e.g. Summer campaign"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                slotProps={{ htmlInput: { maxLength: 255 } }}
              />
              <TextField
                fullWidth
                size="small"
                type="datetime-local"
                label="Expiration date (optional)"
                value={expiresAt}
                onChange={handleExpiryChange}
                error={expiryError}
                helperText={expiryError ? 'Expiration must be in the future' : ' '}
                slotProps={{
                  inputLabel: { shrink: true },
                  htmlInput: { min: minExpiry || undefined },
                }}
              />
            </Stack>
          </Collapse>
        </Stack>

        {createLink.error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {createLink.error.message}
          </Alert>
        )}
        {shortUrl && (
          <Alert
            severity="success"
            sx={{ mt: 2 }}
            action={
              <IconButton size="small" aria-label="copy short link" onClick={handleCopy}>
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            }
          >
            Your short link: <strong>{shortUrl}</strong>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
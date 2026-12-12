import { notificationChannelsApi } from '@/features/notification-channel/api/notificationChannels';
import type { TelegramConnectLink } from '@/features/notification-channel/types';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useCallback, useEffect, useRef, useState } from 'react';

interface Props {
  onClose: () => void;
  onConnected: (username: string | null) => void;
}

export default function TelegramConnectDialog({ onClose, onConnected }: Props) {
  const [link, setLink] = useState<TelegramConnectLink | null>(null);
  const [expired, setExpired] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const requested = useRef(false);

  const createLink = useCallback(async () => {
    setLink(null);
    setExpired(false);
    setFailed(false);
    setCopied(false);
    try {
      setLink(await notificationChannelsApi.telegramConnect());
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    void createLink();
  }, [createLink]);

  useEffect(() => {
    if (!link) return;
    const timeout = window.setTimeout(() => setExpired(true), Date.parse(link.expires_at) - Date.now());
    return () => window.clearTimeout(timeout);
  }, [link]);

  useEffect(() => {
    if (!link || expired) return;
    const interval = window.setInterval(async () => {
      try {
        const channels = await notificationChannelsApi.list();
        const telegram = channels.find((item) => item.channel === 'TELEGRAM');
        if (telegram?.connected) {
          window.clearInterval(interval);
          onConnected(null);
          onClose();
        }
      } catch {
        return;
      }
    }, 3000);
    return () => window.clearInterval(interval);
  }, [link, expired, onClose, onConnected]);

  const copyLink = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const renderContent = () => {
    if (failed) return <Alert severity="error">Couldn't create a link. Please try again.</Alert>;
    if (expired) return <Alert severity="warning">This link has expired.</Alert>;
    if (!link) return <CircularProgress />;

    return (
      <>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
          Open our bot and press Start. This window will close automatically.
        </Typography>
        <Button variant="contained" href={link.url} target="_blank" rel="noopener noreferrer" fullWidth>
          Open Telegram
        </Button>
        <Button size="small" onClick={copyLink}>
          {copied ? 'Link copied' : 'Copy link'}
        </Button>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <CircularProgress size={14} />
          <Typography variant="caption" color="text.secondary">
            Waiting for confirmation...
          </Typography>
        </Stack>
      </>
    );
  };

  return (
    <Dialog open onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Connect Telegram</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          {renderContent()}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        {(failed || expired) && (
          <Button variant="contained" onClick={createLink}>
            Get new link
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
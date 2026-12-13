import {
  useTelegramConnectionStatus,
  useTelegramConnectLink,
} from '@/features/notification-channel/hooks/useTelegramConnect';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';

interface Props {
  onClose: () => void;
  onConnected: () => void;
}

export default function TelegramConnectDialog({ onClose, onConnected }: Props) {
  const { data: link, isError, isFetching, refetch } = useTelegramConnectLink();
  const [expiredAt, setExpiredAt] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const expired = !!link && expiredAt === link.expires_at;
  const failed = isError && !isFetching;
  const { data: connected } = useTelegramConnectionStatus(!!link && !expired);

  useEffect(() => {
    if (!link) return;
    const timeout = window.setTimeout(
      () => setExpiredAt(link.expires_at),
      Date.parse(link.expires_at) - Date.now(),
    );
    return () => window.clearTimeout(timeout);
  }, [link]);

  useEffect(() => {
    if (!connected) return;
    onConnected();
    onClose();
  }, [connected, onConnected, onClose]);

  const copyLink = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.url);
      setCopiedUrl(link.url);
    } catch {
      setCopiedUrl(null);
    }
  };

  const renderContent = () => {
    if (failed) return <Alert severity="error">Couldn't create a link. Please try again.</Alert>;
    if (!link || isFetching) return <CircularProgress />;
    if (expired) return <Alert severity="warning">This link has expired.</Alert>;

    return (
      <>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
          Open our bot and press Start. This window will close automatically.
        </Typography>
        <Button variant="contained" href={link.url} target="_blank" rel="noopener noreferrer" fullWidth>
          Open Telegram
        </Button>
        <Button size="small" onClick={copyLink}>
          {copiedUrl === link.url ? 'Link copied' : 'Copy link'}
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
          <Button variant="contained" onClick={() => refetch()}>
            Get new link
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
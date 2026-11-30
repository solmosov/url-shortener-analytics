import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useTelegramLinkMutation, useTelegramVerifyMutation } from '../hooks/useTelegramConnect';

type TelegramConnectDialogProps = {
  onClose: () => void;
  onConnected: (username: string | null) => void;
};

export default function TelegramConnectDialog({ onClose, onConnected }: TelegramConnectDialogProps) {
  const link = useTelegramLinkMutation();
  const verify = useTelegramVerifyMutation();
  const { mutate: createLink } = link;

  useEffect(() => {
    createLink();
  }, [createLink]);

  const handleVerify = () => {
    if (!link.data) return;
    verify.mutate(link.data.code, {
      onSuccess: (result) => {
        onConnected(result.username);
        onClose();
      },
    });
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Connect Telegram</DialogTitle>
      <DialogContent>
        {link.isPending && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <CircularProgress size={28} />
          </Box>
        )}

        {link.error && <Alert severity="error">{link.error.message}</Alert>}

        {link.data && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              1. Open our bot in Telegram and press Start.
            </Typography>
            <Button
              variant="outlined"
              component="a"
              href={link.data.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Telegram
            </Button>
            <Typography variant="body2" color="text.secondary">
              2. Come back here and verify the connection.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Your code: <Box component="span" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>{link.data.code}</Box>
            </Typography>
            {verify.error && <Alert severity="error">{verify.error.message}</Alert>}
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleVerify} disabled={!link.data || verify.isPending}>
          {verify.isPending ? <CircularProgress size={22} color="inherit" /> : 'Verify connection'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DownloadIcon from '@mui/icons-material/Download';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Modal from '@mui/material/Modal';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { QRCodeCanvas } from 'qrcode.react';
import { useLayoutEffect, useState } from 'react';

export interface QrPreview {
  id: string;
  title: string | null;
  shortCode: string;
  shortUrl: string;
  isActive: boolean;
  origin: { x: number; y: number; size: number };
}

interface QrPreviewModalProps {
  open: boolean;
  preview: QrPreview | null;
  copied: boolean;
  onClose: () => void;
  onExited: () => void;
  onCopy: (id: string, shortCode: string) => void;
  onDownload: (id: string, shortCode: string) => void;
}

export default function QrPreviewModal({
  open,
  preview,
  copied,
  onClose,
  onExited,
  onCopy,
  onDownload,
}: QrPreviewModalProps) {
  const reducedMotion = useReducedMotion();
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [target, setTarget] = useState<QrPreview['origin'] | null>(null);

  useLayoutEffect(() => {
    if (!slot) return;
    const measure = () => {
      const rect = slot.getBoundingClientRect();
      setTarget({ x: rect.left, y: rect.top, size: rect.width });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      setTarget(null);
    };
  }, [slot]);

  if (!preview) return null;

  const collapsed = {
    x: preview.origin.x,
    y: preview.origin.y,
    width: preview.origin.size,
    height: preview.origin.size,
    padding: 4,
    borderRadius: 4,
    opacity: preview.isActive ? 1 : 0.4,
  };

  const spring = reducedMotion
    ? { duration: 0 }
    : ({ type: 'spring', duration: 0.55, bounce: 0.16 } as const);

  return (
    <Modal open hideBackdrop onClose={onClose} aria-labelledby="qr-preview-title">
      <Box
        tabIndex={-1}
        sx={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
          outline: 'none',
        }}
      >
        <AnimatePresence onExitComplete={onExited}>
          {open && (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.55)',
                backdropFilter: 'blur(4px)',
              }}
            />
          )}

          {open && (
            <motion.div
              key="panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 360 }}
            >
              <Paper sx={{ p: 2.5, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Typography id="qr-preview-title" variant="h6" noWrap sx={{ flex: 1, fontWeight: 700 }}>
                    {preview.title}
                  </Typography>
                  <IconButton size="small" aria-label="close" onClick={onClose}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Box
                  ref={setSlot}
                  sx={{ width: 'min(100%, calc(100dvh - 260px))', aspectRatio: '1', mx: 'auto' }}
                />

                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="center"
                  sx={{ mt: 1.5, wordBreak: 'break-all' }}
                >
                  {preview.shortUrl}
                </Typography>

                {!preview.isActive && (
                  <Typography variant="body2" color="warning.main" align="center" sx={{ mt: 0.5 }}>
                    This link is inactive
                  </Typography>
                )}

                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <Button
                    fullWidth
                    sx={{ whiteSpace: 'nowrap' }}
                    variant="outlined"
                    color={copied ? 'success' : 'primary'}
                    startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
                    onClick={() => onCopy(preview.id, preview.shortCode)}
                  >
                    {copied ? 'Copied' : 'Copy link'}
                  </Button>
                  <Button
                    fullWidth
                    sx={{ whiteSpace: 'nowrap' }}
                    variant="contained"
                    startIcon={<DownloadIcon />}
                    onClick={() => onDownload(preview.id, preview.shortCode)}
                  >
                    Download PNG
                  </Button>
                </Box>
              </Paper>
            </motion.div>
          )}

          {open && target && (
            <motion.div
              key="qr"
              initial={collapsed}
              animate={{
                x: target.x,
                y: target.y,
                width: target.size,
                height: target.size,
                padding: 8,
                borderRadius: 8,
                opacity: 1,
              }}
              exit={collapsed}
              transition={spring}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                display: 'flex',
                boxSizing: 'border-box',
                background: '#fff',
                border: '1px solid rgba(0, 0, 0, 0.12)',
              }}
            >
              <QRCodeCanvas
                value={preview.shortUrl}
                size={512}
                marginSize={2}
                level="M"
                style={{ width: '100%', height: '100%' }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Modal>
  );
}
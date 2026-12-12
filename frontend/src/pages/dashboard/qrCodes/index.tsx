import Pagination from '@/components/pagination';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DownloadIcon from '@mui/icons-material/Download';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import { QRCodeCanvas } from 'qrcode.react';
import { useEffect, useState, type MouseEvent } from 'react';
import { buildShortUrl, useLinksQuery } from '../../../features/links/api/links';
import usePagination from '../../../hooks/usePagination';
import QrPreviewModal, { type QrPreview } from './components/QrPreviewModal';

export default function QrCodesPage() {
  const { page, setPage, setSize, params } = usePagination({ initialSize: 10 });
  const { data, isPending, isFetching, error } = useLinksQuery(params);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [preview, setPreview] = useState<QrPreview | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const links = data?.content ?? [];

  useEffect(() => {
    if (data && data.content.length === 0 && page > 0) {
      setPage(Math.max(0, data.total_pages - 1));
    }
  }, [data, page, setPage]);

  const handleCopy = (id: string, shortCode: string) => {
    navigator.clipboard.writeText(buildShortUrl(shortCode));
    setCopiedId(id);
    setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1500);
  };

  const handleDownload = (id: string, shortCode: string) => {
    const canvas = document.getElementById(`qr-${id}`) as HTMLCanvasElement | null;
    if (!canvas) return;
    const anchor = document.createElement('a');
    anchor.href = canvas.toDataURL('image/png');
    anchor.download = `qr-${shortCode}.png`;
    anchor.click();
  };

  const handleOpenPreview = (
    event: MouseEvent<HTMLButtonElement>,
    link: Omit<QrPreview, 'origin'>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPreview({
      ...link,
      origin: { x: rect.left, y: rect.top, size: rect.width },
    });
    setPreviewOpen(true);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        QR Codes
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error.message}
        </Alert>
      )}

      <Card variant="outlined">
        <Box sx={{ height: 4 }}>{isFetching && !isPending && <LinearProgress />}</Box>
        <TableContainer>
          <Table size="small" sx={{ minWidth: 560 }}>
            <TableHead>
              <TableRow>
                <TableCell>QR code</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Short link</TableCell>
                <TableCell>Original URL</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {isPending && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <CircularProgress size={24} />
                  </TableCell>
                </TableRow>
              )}

              {!isPending && links.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No QR codes yet. Create a link first.</Typography>
                  </TableCell>
                </TableRow>
              )}

              {links.map((link) => {
                const shortUrl = buildShortUrl(link.short_code);

                return (
                  <TableRow key={link.id} hover>
                    <TableCell sx={{ width: 72 }}>
                      <Tooltip title="Enlarge QR code">
                        <ButtonBase
                          aria-label="enlarge qr code"
                          focusRipple
                          onClick={(event) =>
                            handleOpenPreview(event, {
                              id: link.id,
                              title: link.title,
                              shortCode: link.short_code,
                              shortUrl,
                              isActive: link.is_active,
                            })
                          }
                          sx={{ borderRadius: 1, cursor: 'zoom-in', '&.Mui-focusVisible': { boxShadow: 4 } }}
                        >
                          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                            <Box
                              sx={{
                                width: 56,
                                height: 56,
                                p: 0.5,
                                bgcolor: '#fff',
                                border: 1,
                                borderColor: 'divider',
                                borderRadius: 1,
                                display: 'flex',
                                opacity: link.is_active ? 1 : 0.4,
                                visibility: preview?.id === link.id ? 'hidden' : 'visible',
                              }}
                            >
                              <QRCodeCanvas
                                id={`qr-${link.id}`}
                                value={shortUrl}
                                size={512}
                                marginSize={2}
                                level="M"
                                style={{ width: '100%', height: '100%' }}
                              />
                            </Box>
                          </motion.div>
                        </ButtonBase>
                      </Tooltip>
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {link.title}
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Link href={shortUrl} target="_blank" rel="noopener noreferrer" underline="hover">
                        {link.short_code}
                      </Link>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 320 }}>
                      <Tooltip title={link.original_url} placement="top-start">
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {link.original_url}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title={copiedId === link.id ? 'Copied' : 'Copy link'}>
                        <IconButton
                          size="small"
                          aria-label="copy short link"
                          onClick={() => handleCopy(link.id, link.short_code)}
                        >
                          {copiedId === link.id ? (
                            <CheckIcon fontSize="small" color="success" />
                          ) : (
                            <ContentCopyIcon fontSize="small" />
                          )}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Download PNG">
                        <IconButton
                          size="small"
                          aria-label="download qr code"
                          onClick={() => handleDownload(link.id, link.short_code)}
                        >
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        {data && (
          <Pagination
            page={data.number}
            size={data.size}
            totalElements={data.total_elements}
            onPageChange={setPage}
            onSizeChange={setSize}
            sizeOptions={[5, 10, 20]}
          />
        )}
      </Card>

      <QrPreviewModal
        open={previewOpen}
        preview={preview}
        copied={preview !== null && copiedId === preview.id}
        onClose={() => setPreviewOpen(false)}
        onExited={() => setPreview(null)}
        onCopy={handleCopy}
        onDownload={handleDownload}
      />
    </Box>
  );
}
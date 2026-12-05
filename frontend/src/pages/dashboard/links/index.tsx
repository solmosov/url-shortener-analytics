import Pagination from '@/components/pagination';
import { DeleteOutlined } from '@mui/icons-material';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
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
import { useEffect, useState } from 'react';
import {
  buildShortUrl,
  useDeleteLinkMutation,
  useLinksQuery,
} from '../../../features/links/api/links';
import usePagination from '../../../hooks/usePagination';

function formatDate(value?: string) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  });
}

export default function LinksPage() {
  const { page, setPage, setSize, params } = usePagination({ initialSize: 10 });
  const { data, isPending, isFetching, error } = useLinksQuery(params);
  const deleteLink = useDeleteLinkMutation();
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this link? This action cannot be undone.')) {
      deleteLink.mutate(id);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Links
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error.message}
        </Alert>
      )}

      {deleteLink.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {deleteLink.error.message}
        </Alert>
      )}

      <Card variant="outlined">
        <Box sx={{ height: 4 }}>{isFetching && !isPending && <LinearProgress />}</Box>
        <TableContainer>
          <Table size="small" sx={{ minWidth: 640 }}>
            <TableHead>
              <TableRow>
                <TableCell>Short link</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Original URL</TableCell>
                <TableCell align="right">Clicks</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Expires</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {isPending && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <CircularProgress size={24} />
                  </TableCell>
                </TableRow>
              )}

              {!isPending && links.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No links yet.</Typography>
                  </TableCell>
                </TableRow>
              )}

              {links.map((link) => {
                const shortUrl = buildShortUrl(link.short_code);
                const isDeleting = deleteLink.isPending && deleteLink.variables === link.id;

                return (
                  <TableRow key={link.id} hover>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Link href={shortUrl} target="_blank" rel="noopener noreferrer" underline="hover">
                        {link.short_code}
                      </Link>
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {link.title}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 320 }}>
                      <Tooltip title={link.original_url} placement="top-start">
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {link.original_url}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="right">{link.total_clicks}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={link.is_active ? 'Active' : 'Inactive'}
                        color={link.is_active ? 'success' : 'default'}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(link.expires_at)}</TableCell>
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
                      <Tooltip title="Delete">
                        <span>
                          <IconButton
                            size="small"
                            aria-label="delete link"
                            disabled={isDeleting}
                            onClick={() => handleDelete(link.id)}
                          >
                            {isDeleting ? (
                              <CircularProgress size={18} />
                            ) : (
                              <DeleteOutlined fontSize="small" />
                            )}
                          </IconButton>
                        </span>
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
          />
        )}
      </Card>
    </Box>
  );
}
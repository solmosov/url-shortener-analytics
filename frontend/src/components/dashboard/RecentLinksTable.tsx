import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { DeleteOutlined } from '@mui/icons-material';
import Alert from '@mui/material/Alert';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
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
import { useState } from 'react';
import {
  buildShortUrl,
  useDeleteLinkMutation,
  useLinksQuery,
  type Link as ShortLink,
} from '../../features/links/api/links';

function formatDate(value?: string) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getStatus(link: ShortLink) {
  const expired = !!link.expires_at && new Date(link.expires_at).getTime() < Date.now();
  if (expired) return { label: 'Expired', color: 'warning' as const };
  if (!link.is_active) return { label: 'Inactive', color: 'default' as const };
  return { label: 'Active', color: 'success' as const };
}

export default function RecentLinksTable() {
  const { data, isPending, isFetching, error } = useLinksQuery({
    page: 0,
    size: 10,
    sort: 'createdAt,desc',
  });
  const deleteLink = useDeleteLinkMutation();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const links = data?.content ?? [];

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
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Recent links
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

        <TableContainer>
          {isFetching && !isPending && <LinearProgress />}
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Short link</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Original URL</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Title</TableCell>
                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Created</TableCell>
                <TableCell align="right">Clicks</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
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
                const status = getStatus(link);
                const isDeleting = deleteLink.isPending && deleteLink.variables === link.id;

                return (
                  <TableRow key={link.id} hover>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Link
                        href={buildShortUrl(link.short_code)}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                      >
                        {link.short_code}
                      </Link>
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {link.title}
                    </TableCell>
                    <TableCell
                      sx={{
                        display: { xs: 'none', md: 'table-cell' },
                        maxWidth: 260,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Tooltip title={link.original_url} placement="top-start">
                        <span>{link.original_url}</span>
                      </Tooltip>
                    </TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' }, whiteSpace: 'nowrap' }}>
                      {formatDate(link.created_at)}
                    </TableCell>
                    <TableCell align="right">{link.total_clicks.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip size="small" label={status.label} color={status.color} />
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title={copiedId === link.id ? 'Copied' : 'Copy link'}>
                        <IconButton
                          size="small"
                          aria-label="copy link"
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
                            {isDeleting ? <CircularProgress size={18} /> : <DeleteOutlined fontSize="small" />}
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
      </CardContent>
    </Card>
  );
}
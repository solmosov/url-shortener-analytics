import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

export default function ShortenForm() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!url.trim()) return;
    const code = Math.random().toString(36).slice(2, 8);
    setResult(`sho.rt/${code}`);
    setUrl('');
  };

  const handleCopy = () => {
    if (result) navigator.clipboard.writeText(result);
  };

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Shorten a new link
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            fullWidth
            size="small"
            label="Paste your long URL"
            placeholder="https://example.com/very/long/link"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ whiteSpace: 'nowrap', px: 4 }}
          >
            Shorten
          </Button>
        </Stack>
        {result && (
          <Alert
            severity="success"
            sx={{ mt: 2 }}
            action={
              <IconButton
                size="small"
                aria-label="copy short link"
                onClick={handleCopy}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            }
          >
            Your short link: <strong>{result}</strong>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

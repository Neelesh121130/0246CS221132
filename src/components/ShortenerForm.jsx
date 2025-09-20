import React, { useState } from 'react';
import { TextField, Button, Grid, Snackbar, Alert } from '@mui/material';
import axios from 'axios';

const ShortenerForm = ({ onShorten }) => {
  const [urls, setUrls] = useState(['']);
  const [error, setError] = useState('');

  const handleChange = (index, value) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const handleAdd = () => {
    if (urls.length < 5) setUrls([...urls, '']);
  };

  const handleSubmit = async () => {
    try {
      const responses = await Promise.all(
        urls.map(url =>
          axios.post('https://your-api.com/shorten', {
            originalUrl: url,
            validityMinutes: 30,
          })
        )
      );
      onShorten(responses.map(res => res.data));
    } catch (err) {
      setError('Failed to shorten URLs. Please check inputs.');
    }
  };

  return (
    <Grid container spacing={2}>
      {urls.map((url, i) => (
        <Grid item xs={12} md={6} key={i}>
          <TextField
            fullWidth
            label={`URL ${i + 1}`}
            value={url}
            onChange={e => handleChange(i, e.target.value)}
          />
        </Grid>
      ))}
      <Grid item xs={12}>
        <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
        <Button variant="outlined" onClick={handleAdd} disabled={urls.length >= 5}>Add URL</Button>
      </Grid>
      <Snackbar open={!!error} autoHideDuration={6000} onClose={() => setError('')}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Grid>
  );
};

export default ShortenerForm;
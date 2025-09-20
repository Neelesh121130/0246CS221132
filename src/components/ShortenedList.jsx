import React from 'react';
import { Card, CardContent, Typography, IconButton, Grid } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const ShortenedList = ({ links }) => {
  const copyToClipboard = (text) => navigator.clipboard.writeText(text);

  return (
    <Grid container spacing={2}>
      {links.map((link, i) => (
        <Grid item xs={12} md={6} key={i}>
          <Card>
            <CardContent>
              <Typography variant="body2">Original: {link.originalUrl}</Typography>
              <Typography variant="body1">
                Short: {link.shortUrl}
                <IconButton onClick={() => copyToClipboard(link.shortUrl)}>
                  <ContentCopyIcon />
                </IconButton>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ShortenedList;
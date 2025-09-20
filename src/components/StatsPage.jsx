import React, { useEffect, useState } from 'react';
import { Typography, List, ListItem, ListItemText } from '@mui/material';
import axios from 'axios';

const StatsPage = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    axios.get('https://your-api.com/stats')
      .then(res => setStats(res.data))
      .catch(() => {});
  }, []);

  return (
    <>
      <Typography variant="h5">URL Statistics</Typography>
      <List>
        {stats.map((item, i) => (
          <ListItem key={i}>
            <ListItemText
              primary={`Short URL: ${item.shortUrl}`}
              secondary={`Clicks: ${item.clicks} | Created: ${item.createdAt} | Expires: ${item.expiresAt}`}
            />
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default StatsPage;
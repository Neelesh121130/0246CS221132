import React, { useState } from 'react';
import { Container, Typography } from '@mui/material';
import ShortenerForm from './components/ShortenerForm';
import ShortenedList from './components/ShortenedList';
import StatsPage from './components/StatsPage';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  const [shortenedLinks, setShortenedLinks] = useState([]);

  return (
    <Router>
      <Container>
        <Typography variant="h4" gutterBottom>URL Shortener</Typography>
        <Link to="/">Home</Link> | <Link to="/stats">Stats</Link>
        <Routes>
          <Route path="/" element={
            <>
              <ShortenerForm onShorten={setShortenedLinks} />
              <ShortenedList links={shortenedLinks} />
            </>
          } />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

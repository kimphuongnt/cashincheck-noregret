import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BackgroundFX from './components/BackgroundFX';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { GlobalStyles } from '@mui/material';
import Box from '@mui/material/Box';

import Header from './components/Header';
import Footer from './components/Footer';
import FontLoader from './components/FontLoader';
import HomePage from './pages/HomePage';
import SignupPage from './pages/SignupPage';

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: "'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <FontLoader />
      <GlobalStyles
        styles={{
          body: {
            margin: 0,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            color: '#0F172A',
            backgroundColor: 'transparent',
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh'
          },
          ':root': { '--snap-gap': '0px' },
          'html, body, #root': { height: '100%' },
        }}
      />
      <BrowserRouter>
        <Header />
        <BackgroundFX />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

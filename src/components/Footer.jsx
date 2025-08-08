import Box from '@mui/material/Box';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        backgroundColor: '#000000',
        color: '#ffffff',
        textAlign: 'center',
        py: 2,
        fontFamily: 'Roboto, sans-serif',
        fontSize: '16px',
      }}
    >
       © 2025 CashInCheck. All rights reserved
    </Box>
  );
}

export default Footer;

import { Box, Typography, Container } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: '#1a237e',
        color: 'white'
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body1" align="center">
          Madaraka Express Railway System
        </Typography>
        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
          © {new Date().getFullYear()} Kenya Railways. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
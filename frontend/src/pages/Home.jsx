import { Container, Box, Typography, Grid, Paper } from '@mui/material';
import SearchForm from '../components/SearchForm';

const Home = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>
          Welcome to Madaraka Express
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Book your train tickets online
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <SearchForm />
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6">Fast & Comfortable</Typography>
            <Typography>Experience high-speed rail travel</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6">Affordable Prices</Typography>
            <Typography>Competitive fares for all passengers</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6">Modern Facilities</Typography>
            <Typography>Enjoy our premium onboard services</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Home;
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { Train as TrainIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar>
          <TrainIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Madaraka Express
          </Typography>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/book">Book Ticket</Button>
          <Button color="inherit" component={Link} to="/my-tickets">My Tickets</Button>
          <Button color="inherit" component={Link} to="/admin">Admin</Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;

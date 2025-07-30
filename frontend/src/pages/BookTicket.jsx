import { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Button, 
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { fetchTrains } from '../services/api';
import TrainList from '../components/TrainList';
import BookingForm from '../components/BookingForm';

const BookTicket = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const searchTrains = async (searchParams) => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await fetchTrains(searchParams);
      setTrains(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch trains');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (train) => {
    setSelectedTrain(train);
    setOpenDialog(true);
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Book Your Ticket
      </Typography>
      
      <SearchForm onSubmit={searchTrains} />
      
      {loading && <Typography>Loading trains...</Typography>}
      {error && <Typography color="error">{error}</Typography>}
      
      <TrainList 
        trains={trains} 
        onBook={handleBookNow} 
      />
      
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Book Ticket</DialogTitle>
        <DialogContent>
          {selectedTrain && (
            <BookingForm 
              train={selectedTrain} 
              onSuccess={() => setOpenDialog(false)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default BookTicket;
import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { createBooking } from '../services/api';

const BookingForm = ({ train, onSuccess, onClose }) => {
  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: '' }]);
  const [loading, setLoading] = useState(false);

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;
    setPassengers(updatedPassengers);
  };

  const addPassenger = () => {
    setPassengers([...passengers, { name: '', age: '', gender: '' }]);
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      const updatedPassengers = [...passengers];
      updatedPassengers.splice(index, 1);
      setPassengers(updatedPassengers);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await createBooking({
        trainId: train._id,
        seats: passengers.length,
        journeyDate: new Date(),
        passengers
      });
      onSuccess();
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={true} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Book Ticket for {train.name}</DialogTitle>
      <DialogContent>
        <Typography variant="subtitle1" gutterBottom>
          From: {train.source} → To: {train.destination}
        </Typography>
        <Typography variant="body1" gutterBottom>
          Departure: {new Date(train.departureTime).toLocaleString()}
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          Passenger Details
        </Typography>
        
        {passengers.map((passenger, index) => (
          <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Full Name"
                value={passenger.name}
                onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth
                label="Age"
                type="number"
                value={passenger.age}
                onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                required
                inputProps={{ min: 1, max: 100 }}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Gender</InputLabel>
                <Select
                  value={passenger.gender}
                  label="Gender"
                  onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                  required
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={2}>
              {passengers.length > 1 && (
                <Button 
                  variant="outlined" 
                  color="error"
                  onClick={() => removePassenger(index)}
                  fullWidth
                >
                  Remove
                </Button>
              )}
            </Grid>
          </Grid>
        ))}
        
        <Button 
          variant="outlined" 
          onClick={addPassenger}
          sx={{ mt: 1 }}
        >
          Add Passenger
        </Button>
        
        <Typography variant="h6" sx={{ mt: 3 }}>
          Total Fare: KES {train.farePerSeat * passengers.length}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          disabled={loading || passengers.some(p => !p.name || !p.age || !p.gender)}
        >
          {loading ? 'Processing...' : 'Confirm Booking'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookingForm;
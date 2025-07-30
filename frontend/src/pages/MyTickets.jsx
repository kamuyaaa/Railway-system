import { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Button, Grid, Box } from '@mui/material';
import { Receipt as TicketIcon, Cancel as CancelIcon } from '@mui/icons-material';
import { getMyBookings, cancelBooking } from '../services/api';

const MyTickets = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await getMyBookings();
        setBookings(data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    try {
      await cancelBooking(bookingId);
      setBookings(bookings.filter(booking => booking._id !== bookingId));
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  if (loading) return <Typography>Loading your tickets...</Typography>;

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        My Tickets
      </Typography>
      
      {bookings.length === 0 ? (
        <Typography>You don't have any tickets yet.</Typography>
      ) : (
        <Grid container spacing={3}>
          {bookings.map((booking) => (
            <Grid item xs={12} key={booking._id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between">
                    <Box>
                      <Typography variant="h6">
                        <TicketIcon color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                        {booking.train?.name} (#{booking.train?.trainNumber})
                      </Typography>
                      <Typography>
                        {new Date(booking.journeyDate).toLocaleDateString()} • {booking.passengers.length} passengers
                      </Typography>
                      <Typography>
                        PNR: {booking.pnr} • Status: {booking.status}
                      </Typography>
                      <Typography variant="h6" sx={{ mt: 1 }}>
                        KES {booking.totalFare}
                      </Typography>
                    </Box>
                    <Box>
                      {booking.status === 'confirmed' && (
                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={<CancelIcon />}
                          onClick={() => handleCancel(booking._id)}
                        >
                          Cancel
                        </Button>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default MyTickets;
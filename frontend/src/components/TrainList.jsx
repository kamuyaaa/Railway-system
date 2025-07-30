import { 
  Card, 
  CardContent, 
  Grid, 
  Typography, 
  Button, 
  Divider, 
  Chip,
  Box
} from '@mui/material';
import { 
  Train as TrainIcon,
  Schedule as ScheduleIcon,
  LocationOn as LocationIcon,
  EventSeat as SeatIcon
} from '@mui/icons-material';

const TrainList = ({ trains, onBook }) => {
  if (trains.length === 0) {
    return (
      <Typography variant="body1" sx={{ mt: 2 }}>
        No trains found. Please try different search criteria.
      </Typography>
    );
  }

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {trains.map((train) => (
        <Grid item xs={12} key={train._id}>
          <Card elevation={3}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>
                    <TrainIcon color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                    {train.name} (#{train.trainNumber})
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationIcon color="action" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      {train.source} → {train.destination}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <ScheduleIcon color="action" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      Dep: {new Date(train.departureTime).toLocaleTimeString()} • 
                      Arr: {new Date(train.arrivalTime).toLocaleTimeString()}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <SeatIcon color="action" sx={{ mr: 1 }} />
                    <Typography variant="body1">
                      Available seats: {train.availableSeats} • Fare: KES {train.farePerSeat}
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={4} sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center',
                  alignItems: 'flex-end'
                }}>
                  <Chip 
                    label={train.status.toUpperCase()} 
                    color={train.status === 'active' ? 'success' : 'error'} 
                    sx={{ mb: 2 }}
                  />
                  <Button 
                    variant="contained" 
                    onClick={() => onBook(train)}
                    disabled={train.status !== 'active' || train.availableSeats <= 0}
                  >
                    Book Now
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default TrainList;
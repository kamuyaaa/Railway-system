import { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Tabs, 
  Tab, 
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { getRevenueReport, getTrainUtilization } from '../services/api';
import TrainForm from '../components/TrainForm';

const Admin = () => {
  const [tabValue, setTabValue] = useState(0);
  const [revenueData, setRevenueData] = useState(null);
  const [utilizationData, setUtilizationData] = useState([]);
  const [openTrainForm, setOpenTrainForm] = useState(false);

  useEffect(() => {
    if (tabValue === 0) {
      fetchRevenueData();
    } else {
      fetchUtilizationData();
    }
  }, [tabValue]);

  const fetchRevenueData = async () => {
    try {
      const { data } = await getRevenueReport();
      setRevenueData(data);
    } catch (error) {
      console.error('Error fetching revenue data:', error);
    }
  };

  const fetchUtilizationData = async () => {
    try {
      const { data } = await getTrainUtilization();
      setUtilizationData(data);
    } catch (error) {
      console.error('Error fetching utilization data:', error);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Admin Dashboard
      </Typography>
      
      <Tabs value={tabValue} onChange={handleTabChange}>
        <Tab label="Revenue Report" />
        <Tab label="Train Utilization" />
      </Tabs>
      
      <Box sx={{ mt: 3 }}>
        {tabValue === 0 ? (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Revenue Summary
            </Typography>
            {revenueData ? (
              <Box>
                <Typography>Total Bookings: {revenueData.totalBookings}</Typography>
                <Typography>Total Revenue: KES {revenueData.totalRevenue}</Typography>
                <Typography>Cancelled Bookings: {revenueData.cancelledBookings}</Typography>
                <Typography>Refunded Amount: KES {revenueData.refundedAmount}</Typography>
              </Box>
            ) : (
              <Typography>Loading revenue data...</Typography>
            )}
          </Paper>
        ) : (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Train Utilization</Typography>
              <Button 
                variant="contained" 
                startIcon={<AddIcon />}
                onClick={() => setOpenTrainForm(true)}
              >
                Add Train
              </Button>
            </Box>
            
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Train</TableCell>
                    <TableCell align="right">Bookings</TableCell>
                    <TableCell align="right">Seats Booked</TableCell>
                    <TableCell align="right">Revenue</TableCell>
                    <TableCell align="right">Utilization</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {utilizationData.map((train) => (
                    <TableRow key={train._id}>
                      <TableCell>{train.trainName} ({train.trainNumber})</TableCell>
                      <TableCell align="right">{train.totalBookings}</TableCell>
                      <TableCell align="right">{train.totalSeatsBooked}/{train.totalSeats}</TableCell>
                      <TableCell align="right">KES {train.totalRevenue}</TableCell>
                      <TableCell align="right">{train.utilizationPercentage?.toFixed(1)}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
      
      <TrainForm open={openTrainForm} onClose={() => setOpenTrainForm(false)} />
    </Container>
  );
};

export default Admin;
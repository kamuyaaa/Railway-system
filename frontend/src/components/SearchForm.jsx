import { useState } from 'react';
import { 
  TextField, 
  Button, 
  Grid, 
  InputAdornment, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Box 
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { Search as SearchIcon } from '@mui/icons-material';

const SearchForm = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(null);
  const [passengers, setPassengers] = useState(1);
  const [classType, setClassType] = useState('economy');

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic will be implemented later
    console.log({ from, to, date, passengers, classType });
  };

  return (
    <Box component="form" onSubmit={handleSearch}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <DatePicker
            label="Travel Date"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            renderInput={(params) => <TextField fullWidth {...params} required />}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <TextField
            fullWidth
            label="Passengers"
            type="number"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            inputProps={{ min: 1, max: 10 }}
            required
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <FormControl fullWidth>
            <InputLabel>Class</InputLabel>
            <Select
              value={classType}
              label="Class"
              onChange={(e) => setClassType(e.target.value)}
            >
              <MenuItem value="economy">Economy</MenuItem>
              <MenuItem value="business">Business</MenuItem>
              <MenuItem value="first">First Class</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            type="submit"
            sx={{ height: '56px' }}
          >
            Search Trains
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SearchForm;
import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Divider, 
  Chip, FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, IconButton, Tooltip
} from '@mui/material';
import { 
  Add, Edit, Delete, DirectionsBus, LocationOn, 
  AccessTime, CalendarToday, Person, CheckCircle,
  Cancel, Search, FilterList, Visibility, PlayArrow,
  Stop, Schedule, Route
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const TripsPage = () => {
  const [trips, setTrips] = useState([]);
  const [filteredTrips, setFilteredTrips] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRoute, setFilterRoute] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    tripNumber: '',
    route: '',
    busNumber: '',
    driver: '',
    departureTime: '',
    arrivalTime: '',
    departureStop: '',
    arrivalStop: '',
    status: 'scheduled',
    seats: 40,
    bookedSeats: 0,
    fare: 50,
    date: new Date().toISOString().split('T')[0]
  });

  const sampleTrips = [
    {
      id: '1',
      tripNumber: 'TRP-001',
      route: 'Route 8A',      busNumber: 'DL-01-AB-1234',
      driver: 'Rajesh Kumar',
      departureTime: '06:00',
      arrivalTime: '08:30',
      departureStop: 'Dwarka Sector 21',
      arrivalStop: 'Connaught Place',
      status: 'completed',
      seats: 40,
      bookedSeats: 38,
      fare: 50,
      date: '2024-03-25',
      revenue: 1900
    },
    {
      id: '2',
      tripNumber: 'TRP-002',
      route: 'Route 12B',
      busNumber: 'DL-02-CD-5678',
      driver: 'Amit Singh',
      departureTime: '07:00',
      arrivalTime: '09:45',
      departureStop: 'Rohini Sector 18',
      arrivalStop: 'Karol Bagh',
      status: 'in-progress',
      seats: 40,
      bookedSeats: 35,
      fare: 55,
      date: '2024-03-25',
      revenue: 1925
    },
    {
      id: '3',
      tripNumber: 'TRP-003',
      route: 'Route 15C',
      busNumber: 'DL-03-EF-9012',
      driver: 'Suresh Yadav',
      departureTime: '08:00',
      arrivalTime: '10:30',
      departureStop: 'Najafgarh',
      arrivalStop: 'Rajouri Garden',
      status: 'scheduled',
      seats: 40,
      bookedSeats: 28,
      fare: 45,
      date: '2024-03-25',
      revenue: 0
    },
    {
      id: '4',
      tripNumber: 'TRP-004',      route: 'Route 20D',
      busNumber: 'DL-04-GH-3456',
      driver: 'Vikram Sharma',
      departureTime: '09:00',
      arrivalTime: '11:15',
      departureStop: 'Karol Bagh',
      arrivalStop: 'Nehru Place',
      status: 'cancelled',
      seats: 40,
      bookedSeats: 15,
      fare: 60,
      date: '2024-03-25',
      revenue: 0
    },
    {
      id: '5',
      tripNumber: 'TRP-005',
      route: 'Route 25E',
      busNumber: 'DL-05-IJ-7890',
      driver: 'Dinesh Kumar',
      departureTime: '10:00',
      arrivalTime: '12:30',
      departureStop: 'Janakpuri',
      arrivalStop: 'Lajpat Nagar',
      status: 'scheduled',
      seats: 40,
      bookedSeats: 32,
      fare: 50,
      date: '2024-03-25',
      revenue: 0
    }
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'trips'), (snapshot) => {
      const tripsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (tripsList.length === 0) {
        setTrips(sampleTrips);
        setFilteredTrips(sampleTrips);
      } else {
        setTrips(tripsList);
        setFilteredTrips(tripsList);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = [...trips];
    if (searchTerm) {      filtered = filtered.filter(t => 
        t.tripNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.busNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.driver?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.route?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      filtered = filtered.filter(t => t.status === filterStatus);
    }
    if (filterRoute !== 'all') {
      filtered = filtered.filter(t => t.route === filterRoute);
    }
    setFilteredTrips(filtered);
  }, [trips, searchTerm, filterStatus, filterRoute]);

  const handleOpenDialog = (trip = null) => {
    if (trip) {
      setSelectedTrip(trip);
      setFormData(trip);
    } else {
      setSelectedTrip(null);
      setFormData({
        tripNumber: `TRP-${String(trips.length + 1).padStart(3, '0')}`,
        route: '', busNumber: '', driver: '',
        departureTime: '', arrivalTime: '',
        departureStop: '', arrivalStop: '',
        status: 'scheduled', seats: 40, bookedSeats: 0,
        fare: 50, date: new Date().toISOString().split('T')[0]
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedTrip(null);
  };

  const handleSubmit = async () => {
    try {
      const revenue = formData.status === 'completed' ? formData.fare * formData.bookedSeats : 0;
      const tripData = { ...formData, revenue, updatedAt: new Date().toISOString() };
      
      if (selectedTrip) {
        await updateDoc(doc(db, 'trips', selectedTrip.id), tripData);
        setSuccessMessage('Trip updated successfully!');
      } else {
        await addDoc(collection(db, 'trips'), { ...tripData, createdAt: new Date().toISOString() });
        setSuccessMessage('Trip added successfully!');      }
      handleCloseDialog();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Error: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await deleteDoc(doc(db, 'trips', id));
        setSuccessMessage('Trip deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        setErrorMessage('Error: ' + error.message);
        setTimeout(() => setErrorMessage(''), 5000);
      }
    }
  };

  const handleStatusChange = async (trip, newStatus) => {
    try {
      const revenue = newStatus === 'completed' ? trip.fare * trip.bookedSeats : 0;
      await updateDoc(doc(db, 'trips', trip.id), { 
        status: newStatus, 
        revenue,
        updatedAt: new Date().toISOString() 
      });
      setSuccessMessage(`Trip marked as ${newStatus}`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Error: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'success';
      case 'in-progress': return 'info';
      case 'scheduled': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {      case 'completed': return <CheckCircle />;
      case 'in-progress': return <PlayArrow />;
      case 'scheduled': return <Schedule />;
      case 'cancelled': return <Cancel />;
      default: return <Schedule />;
    }
  };

  const stats = {
    total: trips.length,
    scheduled: trips.filter(t => t.status === 'scheduled').length,
    inProgress: trips.filter(t => t.status === 'in-progress').length,
    completed: trips.filter(t => t.status === 'completed').length,
    cancelled: trips.filter(t => t.status === 'cancelled').length,
    totalRevenue: trips.filter(t => t.status === 'completed').reduce((sum, t) => sum + (t.revenue || 0), 0)
  };

  const routes = [...new Set(trips.map(t => t.route).filter(r => r))];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>🚌 Trip Management</Typography>
          <Typography variant="body2" color="textSecondary">Manage bus trips and schedules</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Add Trip
        </Button>
      </Box>

      {successMessage && <Alert severity="success" sx={{ mb: 3 }}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 3 }}>{errorMessage}</Alert>}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography>
              <Typography variant="body2" color="textSecondary">Total Trips</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="warning.main">{stats.scheduled}</Typography>
              <Typography variant="body2" color="textSecondary">Scheduled</Typography>            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="success.main">{stats.completed}</Typography>
              <Typography variant="body2" color="textSecondary">Completed</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="secondary">₹{(stats.totalRevenue/1000).toFixed(1)}K</Typography>
              <Typography variant="body2" color="textSecondary">Revenue</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField fullWidth placeholder="🔍 Search trips..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}>
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="scheduled">Scheduled</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Route</InputLabel>
              <Select value={filterRoute} label="Route" onChange={(e) => setFilterRoute(e.target.value)}>
                <MenuItem value="all">All Routes</MenuItem>
                {routes.map(route => <MenuItem key={route} value={route}>{route}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button variant="outlined" fullWidth startIcon={<FilterList />} onClick={() => { setSearchTerm(''); setFilterStatus('all'); setFilterRoute('all'); }}>Clear</Button>          </Grid>
        </Grid>
      </Paper>

      {/* Trips Table */}
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Trip</strong></TableCell>
                <TableCell><strong>Route</strong></TableCell>
                <TableCell><strong>Bus/Driver</strong></TableCell>
                <TableCell><strong>Timing</strong></TableCell>
                <TableCell><strong>Stops</strong></TableCell>
                <TableCell><strong>Seats</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Revenue</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTrips.map((trip) => (
                <TableRow key={trip.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">{trip.tripNumber}</Typography>
                      <Typography variant="caption" color="textSecondary">{trip.date}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Chip label={trip.route} size="small" variant="outlined" /></TableCell>
                  <TableCell>
                    <Typography variant="body2">🚌 {trip.busNumber}</Typography>
                    <Typography variant="caption" color="textSecondary">👨‍✈️ {trip.driver}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">🕐 {trip.departureTime}</Typography>
                    <Typography variant="caption" color="textSecondary">🏁 {trip.arrivalTime}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">{trip.departureStop}</Typography>
                    <Typography variant="caption">→ {trip.arrivalStop}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{trip.bookedSeats}/{trip.seats}</Typography>
                    <Typography variant="caption" color="textSecondary">₹{trip.fare}/seat</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip icon={getStatusIcon(trip.status)} label={trip.status} size="small" color={getStatusColor(trip.status)} />
                  </TableCell>                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">₹{trip.revenue || 0}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View"><IconButton size="small"><Visibility fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title="Edit"><IconButton size="small" color="info" onClick={() => handleOpenDialog(trip)}><Edit fontSize="small" /></IconButton></Tooltip>
                      {trip.status === 'scheduled' && <Tooltip title="Start Trip"><IconButton size="small" color="success" onClick={() => handleStatusChange(trip, 'in-progress')}><PlayArrow fontSize="small" /></IconButton></Tooltip>}
                      {trip.status === 'in-progress' && <Tooltip title="Complete Trip"><IconButton size="small" color="success" onClick={() => handleStatusChange(trip, 'completed')}><CheckCircle fontSize="small" /></IconButton></Tooltip>}
                      {trip.status !== 'completed' && <Tooltip title="Cancel"><IconButton size="small" color="error" onClick={() => handleStatusChange(trip, 'cancelled')}><Cancel fontSize="small" /></IconButton></Tooltip>}
                      <Tooltip title="Delete"><IconButton size="small" color="error" onClick={() => handleDelete(trip.id)}><Delete fontSize="small" /></IconButton></Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {filteredTrips.length === 0 && <TableRow><TableCell colSpan={9} align="center" sx={{ py: 5 }}><Typography color="textSecondary">No trips found</Typography></TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add/Edit Trip Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{selectedTrip ? 'Edit Trip' : 'Add New Trip'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Trip Number" value={formData.tripNumber} onChange={(e) => setFormData({...formData, tripNumber: e.target.value})} /></Grid>
            <Grid item xs={12} sm={4}><FormControl fullWidth><InputLabel>Route</InputLabel><Select value={formData.route} label="Route" onChange={(e) => setFormData({...formData, route: e.target.value})}>{['Route 8A','Route 12B','Route 15C','Route 20D','Route 25E'].map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}</Select></FormControl></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Bus Number" value={formData.busNumber} onChange={(e) => setFormData({...formData, busNumber: e.target.value})} placeholder="DL-01-AB-1234" /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Driver" value={formData.driver} onChange={(e) => setFormData({...formData, driver: e.target.value})} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Date" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} InputLabelProps={{ shrink: true }} /></Grid>
            <Grid item xs={12} sm={3}><TextField fullWidth label="Departure" type="time" value={formData.departureTime} onChange={(e) => setFormData({...formData, departureTime: e.target.value})} InputLabelProps={{ shrink: true }} /></Grid>
            <Grid item xs={12} sm={3}><TextField fullWidth label="Arrival" type="time" value={formData.arrivalTime} onChange={(e) => setFormData({...formData, arrivalTime: e.target.value})} InputLabelProps={{ shrink: true }} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Fare (₹)" type="number" value={formData.fare} onChange={(e) => setFormData({...formData, fare: parseInt(e.target.value)})} /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Departure Stop" value={formData.departureStop} onChange={(e) => setFormData({...formData, departureStop: e.target.value})} /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Arrival Stop" value={formData.arrivalStop} onChange={(e) => setFormData({...formData, arrivalStop: e.target.value})} /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Total Seats" type="number" value={formData.seats} onChange={(e) => setFormData({...formData, seats: parseInt(e.target.value)})} /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Booked Seats" type="number" value={formData.bookedSeats} onChange={(e) => setFormData({...formData, bookedSeats: parseInt(e.target.value)})} /></Grid>
            <Grid item xs={12} sm={4}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={formData.status} label="Status" onChange={(e) => setFormData({...formData, status: e.target.value})}><MenuItem value="scheduled">Scheduled</MenuItem><MenuItem value="in-progress">In Progress</MenuItem><MenuItem value="completed">Completed</MenuItem><MenuItem value="cancelled">Cancelled</MenuItem></Select></FormControl></Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained"disabled={!formData.route || !formData.busNumber}>{selectedTrip ? 'Update':'Add'}Trip</Button>
          </DialogActions>
          </Dialog>
          </Box>
  );
};
export default TripsPage;
import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Grid, Button, Chip, 
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, IconButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Card, CardContent, Paper
} from '@mui/material';
import { Add, Edit, Delete, DirectionsBus, Speed, People } from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

const Fleet = () => {
  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingBus, setEditingBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    busNumber: '', driver: '', driverPhone: '', driverId: '',
    route: '', status: 'stopped', speed: 0, passengers: 0,
    location: { lat: 28.6139, lng: 77.2090 }
  });

  const sampleBuses = [
    { id: '1', busNumber: 'DL-01-AB-1234', driver: 'Rajesh Kumar', driverPhone: '+91 9876543210', route: 'Route 8A', status: 'moving', speed: 45, passengers: 32 },
    { id: '2', busNumber: 'DL-02-CD-5678', driver: 'Amit Singh', driverPhone: '+91 9876543211', route: 'Route 12B', status: 'moving', speed: 38, passengers: 28 },
    { id: '3', busNumber: 'DL-03-EF-9012', driver: 'Suresh Yadav', driverPhone: '+91 9876543212', route: 'Route 15C', status: 'moving', speed: 42, passengers: 45 },
    { id: '4', busNumber: 'DL-04-GH-3456', driver: 'Vikram Sharma', driverPhone: '+91 9876543213', route: 'Route 20D', status: 'moving', speed: 40, passengers: 38 },
    { id: '5', busNumber: 'DL-05-IJ-7890', driver: 'Ramesh Chandra', driverPhone: '+91 9876543214', route: 'Route 25E', status: 'stopped', speed: 0, passengers: 15 },
    { id: '6', busNumber: 'DL-06-KL-2345', driver: 'Dinesh Kumar', driverPhone: '+91 9876543215', route: 'Route 30F', status: 'stopped', speed: 0, passengers: 22 },
    { id: '7', busNumber: 'DL-07-MN-6789', driver: 'Prakash Verma', driverPhone: '+91 9876543216', route: 'Route 35G', status: 'moving', speed: 35, passengers: 40 },
    { id: '8', busNumber: 'DL-08-OP-0123', driver: 'Sanjay Gupta', driverPhone: '+91 9876543217', route: 'Route 40H', status: 'maintenance', speed: 0, passengers: 0 },
    { id: '9', busNumber: 'DL-09-QR-4567', driver: 'Manoj Tiwari', driverPhone: '+91 9876543218', route: 'Route 45I', status: 'moving', speed: 48, passengers: 35 },
    { id: '10', busNumber: 'DL-10-ST-8901', driver: 'Ravi Shankar', driverPhone: '+91 9876543219', route: 'Route 50J', status: 'stopped', speed: 0, passengers: 18 },
    { id: '11', busNumber: 'DL-11-UV-2345', driver: 'Arun Kumar', driverPhone: '+91 9876543220', route: 'Route 55K', status: 'moving', speed: 43, passengers: 30 },
    { id: '12', busNumber: 'DL-12-WX-6789', driver: 'Sunil Yadav', driverPhone: '+91 9876543221', route: 'Route 60L', status: 'moving', speed: 39, passengers: 36 },
    { id: '13', busNumber: 'DL-13-YZ-0123', driver: 'Pankaj Singh', driverPhone: '+91 9876543222', route: 'Route 65M', status: 'stopped', speed: 0, passengers: 20 },
    { id: '14', busNumber: 'DL-14-AB-4567', driver: 'Deepak Sharma', driverPhone: '+91 9876543223', route: 'Route 70N', status: 'moving', speed: 41, passengers: 33 },
    { id: '15', busNumber: 'DL-15-CD-8901', driver: 'Mukesh Kumar', driverPhone: '+91 9876543224', route: 'Route 75O', status: 'maintenance', speed: 0, passengers: 0 },
    { id: '16', busNumber: 'DL-16-EF-2345', driver: 'Rakesh Verma', driverPhone: '+91 9876543225', route: 'Route 80P', status: 'moving', speed: 44, passengers: 37 },
    { id: '17', busNumber: 'DL-17-GH-6789', driver: 'Sachin Gupta', driverPhone: '+91 9876543226', route: 'Route 85Q', status: 'stopped', speed: 0, passengers: 25 },
    { id: '18', busNumber: 'DL-18-IJ-0123', driver: 'Ashok Kumar', driverPhone: '+91 9876543227', route: 'Route 90R', status: 'moving', speed: 46, passengers: 31 },
    { id: '19', busNumber: 'DL-19-KL-4567', driver: 'Naveen Singh', driverPhone: '+91 9876543228', route: 'Route 95S', status: 'moving', speed: 37, passengers: 29 },
    { id: '20', busNumber: 'DL-20-MN-8901', driver: 'Pawan Kumar', driverPhone: '+91 9876543229', route: 'Route 100T', status: 'stopped', speed: 0, passengers: 17 },
    { id: '21', busNumber: 'DL-21-OP-2345', driver: 'Vinod Sharma', driverPhone: '+91 9876543230', route: 'Route 105U', status: 'moving', speed: 42, passengers: 34 },
    { id: '22', busNumber: 'DL-22-QR-6789', driver: 'Hemant Yadav', driverPhone: '+91 9876543231', route: 'Route 110V', status: 'maintenance', speed: 0, passengers: 0 },
    { id: '23', busNumber: 'DL-23-ST-0123', driver: 'Kamal Singh', driverPhone: '+91 9876543232', route: 'Route 115W', status: 'moving', speed: 40, passengers: 39 },
    { id: '24', busNumber: 'DL-24-UV-4567', driver: 'Lalit Kumar', driverPhone: '+91 9876543233', route: 'Route 120X', status: 'stopped', speed: 0, passengers: 21 },
  ];
  // Load buses from localStorage or use sample data
  useEffect(() => {
    const storedBuses = localStorage.getItem('smartyatra_buses');
    if (storedBuses) {
      setBuses(JSON.parse(storedBuses));
    } else {
      localStorage.setItem('smartyatra_buses', JSON.stringify(sampleBuses));
      setBuses(sampleBuses);
    }
    setLoading(false);
  }, []);

  const handleOpenDialog = (bus = null) => {
    if (bus) {
      setEditingBus(bus);
      setFormData(bus);
    } else {
      setEditingBus(null);
      setFormData({
        busNumber: '', driver: '', driverPhone: '', driverId: '',
        route: '', status: 'stopped', speed: 0, passengers: 0,
        location: { lat: 28.6139, lng: 77.2090 }
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingBus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedDriver = drivers.find(d => d.id === formData.driverId);
    const submitData = {
      ...formData,
      driver: selectedDriver ? selectedDriver.name : formData.driver,
      driverPhone: selectedDriver ? selectedDriver.phone : formData.driverPhone
    };

    let updatedBuses;
    if (editingBus) {
      updatedBuses = buses.map(b => b.id === editingBus.id ? { ...submitData, id: editingBus.id } : b);
      alert('✅ Bus updated!');
    } else {
      const newBus = { ...submitData, id: Date.now().toString() };
      updatedBuses = [...buses, newBus];
      alert('✅ Bus added!');
    }    localStorage.setItem('smartyatra_buses', JSON.stringify(updatedBuses));
    setBuses(updatedBuses);
    handleCloseDialog();
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this bus?')) {
      const updatedBuses = buses.filter(b => b.id !== id);
      localStorage.setItem('smartyatra_buses', JSON.stringify(updatedBuses));
      setBuses(updatedBuses);
      alert('✅ Bus deleted!');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      if (name === 'driverId' && value) {
        const selectedDriver = drivers.find(d => d.id === value);
        if (selectedDriver) {
          newData.driver = selectedDriver.name;
          newData.driverPhone = selectedDriver.phone;
        }
      }
      return newData;
    });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">🚌 Fleet Management</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()} sx={{ bgcolor: '#1976d2' }}>
          Add New Bus
        </Button>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="primary">{buses.length}</Typography>
            <Typography variant="body2">Total Buses</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="success.main">{buses.filter(b => b.status === 'moving').length}</Typography>
            <Typography variant="body2">Moving</Typography>
          </CardContent></Card>        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="warning.main">{buses.filter(b => b.status === 'stopped').length}</Typography>
            <Typography variant="body2">Stopped</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#ffebee' }}><CardContent>
            {/* ✅ FIXED: Changed b.maintenance to b.status === 'maintenance' */}
            <Typography variant="h4" fontWeight="bold" color="error">{buses.filter(b => b.status === 'maintenance').length}</Typography>
            <Typography variant="body2">Maintenance</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">All Buses</Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                <TableCell><strong>Bus Number</strong></TableCell>
                <TableCell><strong>Driver</strong></TableCell>
                <TableCell><strong>Route</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Speed</strong></TableCell>
                <TableCell><strong>Passengers</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={7} align="center"><Typography color="textSecondary" py={3}>🔄 Loading...</Typography></TableCell></TableRow>
              ) : buses.map((bus) => (
                <TableRow key={bus.id} hover>
                  <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DirectionsBus color="primary" />
                    <Typography variant="body2" fontWeight="bold">{bus.busNumber}</Typography>
                  </Box></TableCell>
                  <TableCell>
                    <Typography variant="body2">{bus.driver}</Typography>
                    <Typography variant="caption" color="textSecondary">{bus.driverPhone}</Typography>
                  </TableCell>
                  <TableCell>{bus.route}</TableCell>
                  <TableCell><Chip label={bus.status} size="small" color={bus.status === 'moving' ? 'success' : bus.status === 'maintenance' ? 'error' : 'warning'} /></TableCell>
                  <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><Speed fontSize="small" />{bus.speed} km/h</Box></TableCell>
                  <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><People fontSize="small" />{bus.passengers}</Box></TableCell>
                  <TableCell>
                    <IconButton size="small" color="primary" onClick={() => handleOpenDialog(bus)}><Edit fontSize="small" /></IconButton>                    <IconButton size="small" color="error" onClick={() => handleDelete(bus.id)}><Delete fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingBus ? 'Edit Bus' : 'Add New Bus'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField fullWidth label="Bus Number" name="busNumber" value={formData.busNumber} onChange={handleChange} required placeholder="DL-01-AB-1234" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Driver Name" name="driver" value={formData.driver} onChange={handleChange} required placeholder="Rajesh Kumar" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Phone" name="driverPhone" value={formData.driverPhone} onChange={handleChange} required placeholder="+91 98765 43210" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Route" name="route" value={formData.route} onChange={handleChange} required placeholder="Route 8A" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth select label="Status" name="status" value={formData.status} onChange={handleChange} SelectProps={{ native: true }}>
                  <option value="moving">Moving</option>
                  <option value="stopped">Stopped</option>
                  <option value="maintenance">Maintenance</option>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth type="number" label="Speed (km/h)" name="speed" value={formData.speed} onChange={handleChange} InputProps={{ inputProps: { min: 0, max: 120 } }} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth type="number" label="Passengers" name="passengers" value={formData.passengers} onChange={handleChange} InputProps={{ inputProps: { min: 0 } }} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">{editingBus ? 'Update' : 'Add'} Bus</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};
export default Fleet;
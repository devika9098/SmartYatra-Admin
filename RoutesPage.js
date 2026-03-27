import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Divider, 
  Chip, FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, IconButton, Tooltip, Stepper, Step, StepLabel
} from '@mui/material';
import { 
  Add, Edit, Delete, Route, LocationOn, DirectionsBus,
  AccessTime, AttachMoney, Visibility, CheckCircle,
  Search, FilterList, Map as MapIcon
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const RoutesPage = () => {
  const [routes, setRoutes] = useState([]);
  const [filteredRoutes, setFilteredRoutes] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    routeNumber: '',
    routeName: '',
    startLocation: '',
    endLocation: '',
    totalDistance: '',
    estimatedTime: '',
    fare: '',
    stops: [],
    status: 'active',
    busesAssigned: 0,
    tripsToday: 0,
    description: ''
  });

  const [stopInput, setStopInput] = useState('');

  const sampleRoutes = [
    {
      id: '1',
      routeNumber: 'Route 8A',
      routeName: 'Dwarka to CP',      startLocation: 'Dwarka Sector 21',
      endLocation: 'Connaught Place',
      totalDistance: '28 km',
      estimatedTime: '2h 30m',
      fare: 50,
      stops: ['Dwarka S-21', 'Janakpuri', 'Rajouri Garden', 'Karol Bagh', 'CP'],
      status: 'active',
      busesAssigned: 4,
      tripsToday: 12,
      description: 'Main route connecting West Delhi to Central Delhi',
      revenue: 245000
    },
    {
      id: '2',
      routeNumber: 'Route 12B',
      routeName: 'Rohini to KB',
      startLocation: 'Rohini Sector 18',
      endLocation: 'Karol Bagh',
      totalDistance: '22 km',
      estimatedTime: '2h 45m',
      fare: 55,
      stops: ['Rohini S-18', 'Pitampura', 'Shalimar Bagh', 'KB'],
      status: 'active',
      busesAssigned: 3,
      tripsToday: 10,
      description: 'North to Central Delhi connector',
      revenue: 220000
    },
    {
      id: '3',
      routeNumber: 'Route 15C',
      routeName: 'Najafgarh to RG',
      startLocation: 'Najafgarh',
      endLocation: 'Rajouri Garden',
      totalDistance: '18 km',
      estimatedTime: '2h 30m',
      fare: 45,
      stops: ['Najafgarh', 'Dabri', 'Janakpuri', 'RG'],
      status: 'active',
      busesAssigned: 5,
      tripsToday: 15,
      description: 'South-West Delhi route',
      revenue: 268000
    },
    {
      id: '4',
      routeNumber: 'Route 20D',
      routeName: 'KB to Nehru Place',
      startLocation: 'Karol Bagh',
      endLocation: 'Nehru Place',      totalDistance: '15 km',
      estimatedTime: '2h 15m',
      fare: 60,
      stops: ['KB', 'Patel Nagar', 'Rajendra Place', 'Nehru Place'],
      status: 'maintenance',
      busesAssigned: 2,
      tripsToday: 0,
      description: 'Central to South Delhi - Under maintenance',
      revenue: 0
    },
    {
      id: '5',
      routeNumber: 'Route 25E',
      routeName: 'Janakpuri to LN',
      startLocation: 'Janakpuri',
      endLocation: 'Lajpat Nagar',
      totalDistance: '20 km',
      estimatedTime: '2h 30m',
      fare: 50,
      stops: ['Janakpuri', 'Tilak Nagar', 'Safdarjung', 'LN'],
      status: 'active',
      busesAssigned: 3,
      tripsToday: 11,
      description: 'West to South-East connector',
      revenue: 215000
    }
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'routes'), (snapshot) => {
      const routesList = snapshot.docs.map(r => ({ id: r.id, ...r.data() }));
      if (routesList.length === 0) {
        setRoutes(sampleRoutes);
        setFilteredRoutes(sampleRoutes);
      } else {
        setRoutes(routesList);
        setFilteredRoutes(routesList);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = [...routes];
    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.routeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.startLocation.toLowerCase().includes(searchTerm.toLowerCase())
      );    }
    if (filterStatus !== 'all') {
      filtered = filtered.filter(r => r.status === filterStatus);
    }
    setFilteredRoutes(filtered);
  }, [routes, searchTerm, filterStatus]);

  const handleOpenDialog = (route = null) => {
    if (route) {
      setSelectedRoute(route);
      setFormData(route);
    } else {
      setSelectedRoute(null);
      setFormData({
        routeNumber: '', routeName: '', startLocation: '', endLocation: '',
        totalDistance: '', estimatedTime: '', fare: '', stops: [],
        status: 'active', busesAssigned: 0, tripsToday: 0, description: ''
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedRoute(null);
    setStopInput('');
  };

  const handleAddStop = () => {
    if (stopInput.trim() && !formData.stops.includes(stopInput.trim())) {
      setFormData({ ...formData, stops: [...formData.stops, stopInput.trim()] });
      setStopInput('');
    }
  };

  const handleRemoveStop = (index) => {
    const newStops = [...formData.stops];
    newStops.splice(index, 1);
    setFormData({ ...formData, stops: newStops });
  };

  const handleSubmit = async () => {
    try {
      if (selectedRoute) {
        await updateDoc(doc(db, 'routes', selectedRoute.id), formData);
        setSuccessMessage('Route updated successfully!');
      } else {
        await addDoc(collection(db, 'routes'), { ...formData, createdAt: new Date().toISOString(), revenue: 0 });
        setSuccessMessage('Route added successfully!');
      }      handleCloseDialog();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Error: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this route?')) {
      try {
        await deleteDoc(doc(db, 'routes', id));
        setSuccessMessage('Route deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        setErrorMessage('Error: ' + error.message);
        setTimeout(() => setErrorMessage(''), 5000);
      }
    }
  };

  const handleStatusToggle = async (route) => {
    try {
      const newStatus = route.status === 'active' ? 'maintenance' : 'active';
      await updateDoc(doc(db, 'routes', route.id), { status: newStatus });
      setSuccessMessage(`Route marked as ${newStatus}`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Error: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const getStatusColor = (status) => status === 'active' ? 'success' : 'warning';

  const stats = {
    total: routes.length,
    active: routes.filter(r => r.status === 'active').length,
    maintenance: routes.filter(r => r.status === 'maintenance').length,
    totalRevenue: routes.reduce((sum, r) => sum + (r.revenue || 0), 0),
    totalBuses: routes.reduce((sum, r) => sum + (r.busesAssigned || 0), 0)
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>🗺️ Route Management</Typography>
          <Typography variant="body2" color="textSecondary">Manage bus routes and stops</Typography>        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Add Route
        </Button>
      </Box>

      {successMessage && <Alert severity="success" sx={{ mb: 3 }}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 3 }}>{errorMessage}</Alert>}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography><Typography variant="body2" color="textSecondary">Total Routes</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h3" fontWeight="bold" color="success.main">{stats.active}</Typography><Typography variant="body2" color="textSecondary">Active</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h3" fontWeight="bold" color="warning.main">{stats.maintenance}</Typography><Typography variant="body2" color="textSecondary">Maintenance</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}><CardContent><Typography variant="h3" fontWeight="bold" color="secondary">₹{(stats.totalRevenue/1000).toFixed(1)}K</Typography><Typography variant="body2" color="textSecondary">Total Revenue</Typography></CardContent></Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}><TextField fullWidth placeholder="🔍 Search routes..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} InputProps={{ startAdornment: <Search sx={{ mr: 1 }} /> }} /></Grid>
          <Grid item xs={12} md={4}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}><MenuItem value="all">All</MenuItem><MenuItem value="active">Active</MenuItem><MenuItem value="maintenance">Maintenance</MenuItem></Select></FormControl></Grid>
          <Grid item xs={12} md={2}><Button variant="outlined" fullWidth onClick={() => { setSearchTerm(''); setFilterStatus('all'); }}>Clear</Button></Grid>
        </Grid>
      </Paper>

      {/* Routes Table */}
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Route</strong></TableCell>
                <TableCell><strong>Path</strong></TableCell>
                <TableCell><strong>Distance/Time</strong></TableCell>
                <TableCell><strong>Fare</strong></TableCell>
                <TableCell><strong>Stops</strong></TableCell>
                <TableCell><strong>Buses</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Revenue</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>            </TableHead>
            <TableBody>
              {filteredRoutes.map((route) => (
                <TableRow key={route.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">{route.routeNumber}</Typography>
                      <Typography variant="caption" color="textSecondary">{route.routeName}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">📍 {route.startLocation}</Typography>
                    <Typography variant="caption">🏁 {route.endLocation}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">🛣️ {route.totalDistance}</Typography>
                    <Typography variant="caption">⏱️ {route.estimatedTime}</Typography>
                  </TableCell>
                  <TableCell><Chip label={`₹${route.fare}`} size="small" /></TableCell>
                  <TableCell><Chip label={`${route.stops?.length || 0} stops`} size="small" variant="outlined" /></TableCell>
                  <TableCell><Typography variant="body2">🚌 {route.busesAssigned}</Typography></TableCell>
                  <TableCell><Chip label={route.status} size="small" color={getStatusColor(route.status)} /></TableCell>
                  <TableCell><Typography variant="body2" fontWeight="bold">₹{(route.revenue || 0)/1000}K</Typography></TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View"><IconButton size="small" onClick={() => { setSelectedRoute(route); setViewDialogOpen(true); }}><Visibility fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title="Edit"><IconButton size="small" color="info" onClick={() => handleOpenDialog(route)}><Edit fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title={route.status === 'active' ? 'Set Maintenance' : 'Set Active'}>
                        <IconButton size="small" color={route.status === 'active' ? 'warning' : 'success'} onClick={() => handleStatusToggle(route)}>
                          {route.status === 'active' ? <AccessTime fontSize="small" /> : <CheckCircle fontSize="small" />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete"><IconButton size="small" color="error" onClick={() => handleDelete(route.id)}><Delete fontSize="small" /></IconButton></Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRoutes.length === 0 && <TableRow><TableCell colSpan={9} align="center" sx={{ py: 5 }}><Typography color="textSecondary">No routes found</Typography></TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add/Edit Route Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{selectedRoute ? 'Edit Route' : 'Add New Route'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Route Number" value={formData.routeNumber} onChange={(e) => setFormData({...formData, routeNumber: e.target.value})} placeholder="Route 8A" /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Route Name" value={formData.routeName} onChange={(e) => setFormData({...formData, routeName: e.target.value})} placeholder="Dwarka to CP" /></Grid>            <Grid item xs={12} sm={4}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={formData.status} label="Status" onChange={(e) => setFormData({...formData, status: e.target.value})}><MenuItem value="active">Active</MenuItem><MenuItem value="maintenance">Maintenance</MenuItem></Select></FormControl></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Start Location" value={formData.startLocation} onChange={(e) => setFormData({...formData, startLocation: e.target.value})} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="End Location" value={formData.endLocation} onChange={(e) => setFormData({...formData, endLocation: e.target.value})} /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Distance" value={formData.totalDistance} onChange={(e) => setFormData({...formData, totalDistance: e.target.value})} placeholder="28 km" /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Est. Time" value={formData.estimatedTime} onChange={(e) => setFormData({...formData, estimatedTime: e.target.value})} placeholder="2h 30m" /></Grid>
            <Grid item xs={12} sm={4}><TextField fullWidth label="Fare (₹)" type="number" value={formData.fare} onChange={(e) => setFormData({...formData, fare: parseInt(e.target.value)})} /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} multiline rows={2} /></Grid>
            
            {/* Stops Management */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>🛑 Route Stops</Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <TextField fullWidth size="small" placeholder="Add a stop..." value={stopInput} onChange={(e) => setStopInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddStop()} />
                <Button variant="contained" size="small" onClick={handleAddStop}>Add</Button>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {formData.stops.map((stop, index) => (
                  <Chip key={index} label={`${index + 1}. ${stop}`} onDelete={() => handleRemoveStop(index)} size="small" />
                ))}
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!formData.routeNumber || !formData.startLocation}>{selectedRoute ? 'Update' : 'Add'} Route</Button>
        </DialogActions>
      </Dialog>

      {/* View Route Details Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Route Details - {selectedRoute?.routeNumber}</DialogTitle>
        <DialogContent>
          {selectedRoute && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <MapIcon sx={{ fontSize: 40, color: '#1976d2' }} />
                <Box>
                  <Typography variant="h6">{selectedRoute.routeName}</Typography>
                  <Chip label={selectedRoute.status} size="small" color={getStatusColor(selectedRoute.status)} />
                </Box>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Start</Typography><Typography>📍 {selectedRoute.startLocation}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">End</Typography><Typography>🏁 {selectedRoute.endLocation}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Distance</Typography><Typography>🛣️ {selectedRoute.totalDistance}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Time</Typography><Typography>⏱️ {selectedRoute.estimatedTime}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Fare</Typography><Typography>💰 ₹{selectedRoute.fare}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Buses</Typography><Typography>🚌 {selectedRoute.busesAssigned}</Typography></Grid>                <Grid item xs={12}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>🛑 Stops ({selectedRoute.stops?.length})</Typography>
                  <Stepper activeStep={-1} orientation="vertical">
                    {selectedRoute.stops?.map((stop, index) => (
                      <Step key={index}><StepLabel><Typography variant="body2">{stop}</Typography></StepLabel></Step>
                    ))}
                      </Stepper>
                      </Grid>
                      </Grid>
                      </Box>
                    )}
                      </DialogContent>
                      <DialogActions><Button onClick={() => setViewDialogOpen(false)}>Close</Button></DialogActions>
                      </Dialog>
                      </Box>
                    );
                    };

                    export default RoutesPage;
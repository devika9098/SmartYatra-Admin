import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Divider, 
  Chip, Avatar, IconButton, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow,
  FormControl, InputLabel, Select, MenuItem,
  FormControlLabel, Switch
} from '@mui/material';
import { 
  Add, Edit, Delete, Person, DirectionsBus, 
  Phone, Email, Badge, CalendarToday, Star,
  CheckCircle, Cancel, Search, FilterList,
  Upload, Visibility, Verified
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const DriversPage = () => {
  const [drivers, setDrivers] = useState([]);
  const [filteredDrivers, setFilteredDrivers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    licenseNumber: '',
    licenseExpiry: '',
    address: '',
    emergencyContact: '',
    bloodGroup: '',
    status: 'active',
    assignedBus: '',
    joiningDate: '',
    salary: '',
    rating: 5
  });

  // Sample drivers data
  const sampleDrivers = [
    {
      id: '1',      name: 'Rajesh Kumar',
      email: 'rajesh@smartyatra.com',
      phone: '+91 9876543210',
      licenseNumber: 'DL-123456789',
      licenseExpiry: '2025-12-31',
      address: 'Dwarka, Delhi',
      emergencyContact: '+91 9876543211',
      bloodGroup: 'B+',
      status: 'active',
      assignedBus: 'DL-01-AB-1234',
      joiningDate: '2023-01-15',
      salary: '25000',
      rating: 4.5,
      totalTrips: 450,
      completedTrips: 445,
      documents: { license: 'uploaded', idProof: 'uploaded' }
    },
    {
      id: '2',
      name: 'Amit Singh',
      email: 'amit@smartyatra.com',
      phone: '+91 9876543212',
      licenseNumber: 'DL-987654321',
      licenseExpiry: '2025-06-30',
      address: 'Rohini, Delhi',
      emergencyContact: '+91 9876543213',
      bloodGroup: 'O+',
      status: 'active',
      assignedBus: 'DL-02-CD-5678',
      joiningDate: '2023-03-20',
      salary: '26000',
      rating: 4.8,
      totalTrips: 380,
      completedTrips: 378,
      documents: { license: 'uploaded', idProof: 'uploaded' }
    },
    {
      id: '3',
      name: 'Suresh Yadav',
      email: 'suresh@smartyatra.com',
      phone: '+91 9876543214',
      licenseNumber: 'DL-456789123',
      licenseExpiry: '2024-12-31',
      address: 'Najafgarh, Delhi',
      emergencyContact: '+91 9876543215',
      bloodGroup: 'A+',
      status: 'on-leave',
      assignedBus: 'DL-03-EF-9012',
      joiningDate: '2022-11-10',
      salary: '24000',      rating: 4.2,
      totalTrips: 520,
      completedTrips: 510,
      documents: { license: 'uploaded', idProof: 'pending' }
    },
    {
      id: '4',
      name: 'Vikram Sharma',
      email: 'vikram@smartyatra.com',
      phone: '+91 9876543216',
      licenseNumber: 'DL-789123456',
      licenseExpiry: '2025-03-31',
      address: 'Karol Bagh, Delhi',
      emergencyContact: '+91 9876543217',
      bloodGroup: 'AB+',
      status: 'inactive',
      assignedBus: '',
      joiningDate: '2023-06-01',
      salary: '25000',
      rating: 3.9,
      totalTrips: 280,
      completedTrips: 270,
      documents: { license: 'pending', idProof: 'uploaded' }
    }
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'drivers'), (snapshot) => {
      const driversList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (driversList.length === 0) {
        setDrivers(sampleDrivers);
        setFilteredDrivers(sampleDrivers);
      } else {
        setDrivers(driversList);
        setFilteredDrivers(driversList);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = [...drivers];
    if (searchTerm) {
      filtered = filtered.filter(d => 
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.phone?.includes(searchTerm) ||
        d.assignedBus?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {      filtered = filtered.filter(d => d.status === filterStatus);
    }
    setFilteredDrivers(filtered);
  }, [drivers, searchTerm, filterStatus]);

  const handleOpenDialog = (driver = null) => {
    if (driver) {
      setSelectedDriver(driver);
      setFormData(driver);
    } else {
      setSelectedDriver(null);
      setFormData({
        name: '', email: '', phone: '', licenseNumber: '',
        licenseExpiry: '', address: '', emergencyContact: '',
        bloodGroup: '', status: 'active', assignedBus: '',
        joiningDate: '', salary: '', rating: 5
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedDriver(null);
  };

  const handleSubmit = async () => {
    try {
      if (selectedDriver) {
        await updateDoc(doc(db, 'drivers', selectedDriver.id), formData);
        setSuccessMessage('Driver updated successfully!');
      } else {
        await addDoc(collection(db, 'drivers'), {
          ...formData,
          createdAt: new Date().toISOString(),
          totalTrips: 0,
          completedTrips: 0,
          documents: { license: 'pending', idProof: 'pending' }
        });
        setSuccessMessage('Driver added successfully!');
      }
      handleCloseDialog();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Error: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const handleDelete = async (id) => {    if (window.confirm('Are you sure you want to delete this driver?')) {
      try {
        await deleteDoc(doc(db, 'drivers', id));
        setSuccessMessage('Driver deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        setErrorMessage('Error: ' + error.message);
        setTimeout(() => setErrorMessage(''), 5000);
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'success';
      case 'on-leave': return 'warning';
      case 'inactive': return 'error';
      default: return 'default';
    }
  };

  const stats = {
    total: drivers.length,
    active: drivers.filter(d => d.status === 'active').length,
    onLeave: drivers.filter(d => d.status === 'on-leave').length,
    inactive: drivers.filter(d => d.status === 'inactive').length
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>👨‍✈️ Drivers Management</Typography>
          <Typography variant="body2" color="textSecondary">Manage all bus drivers</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Add Driver
        </Button>
      </Box>

      {successMessage && <Alert severity="success" sx={{ mb: 3 }}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 3 }}>{errorMessage}</Alert>}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography>              <Typography variant="body2" color="textSecondary">Total Drivers</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="success.main">{stats.active}</Typography>
              <Typography variant="body2" color="textSecondary">Active</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="warning.main">{stats.onLeave}</Typography>
              <Typography variant="body2" color="textSecondary">On Leave</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#ffebee' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold" color="error">{stats.inactive}</Typography>
              <Typography variant="body2" color="textSecondary">Inactive</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="🔍 Search by name, phone, bus..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}>
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="on-leave">On Leave</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button variant="outlined" fullWidth startIcon={<FilterList />} onClick={() => { setSearchTerm(''); setFilterStatus('all'); }}>
              Clear
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Drivers Table */}
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Driver</strong></TableCell>
                <TableCell><strong>Contact</strong></TableCell>
                <TableCell><strong>License</strong></TableCell>
                <TableCell><strong>Bus</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Rating</strong></TableCell>
                <TableCell><strong>Trips</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDrivers.map((driver) => (
                <TableRow key={driver.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ bgcolor: '#1976d2' }}>{driver.name.charAt(0)}</Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight="bold">{driver.name}</Typography>
                        <Typography variant="caption" color="textSecondary">ID: {driver.id}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">📞 {driver.phone}</Typography>
                    <Typography variant="caption" color="textSecondary">📧 {driver.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{driver.licenseNumber}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      Expires: {driver.licenseExpiry}
                    </Typography>
                  </TableCell>
                  <TableCell>                    {driver.assignedBus ? (
                      <Chip icon={<DirectionsBus />} label={driver.assignedBus} size="small" />
                    ) : (
                      <Typography variant="caption" color="textSecondary">Not Assigned</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Chip label={driver.status} size="small" color={getStatusColor(driver.status)} />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Star sx={{ color: '#ff9800', fontSize: 20 }} />
                      <Typography variant="body2">{driver.rating}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{driver.completedTrips} / {driver.totalTrips}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <IconButton size="small" color="primary" onClick={() => { setViewDialogOpen(true); setSelectedDriver(driver); }}>
                        <Visibility fontSize="small" />
                      </IconButton>
                      <IconButton size="small" color="info" onClick={() => handleOpenDialog(driver)}>
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton size="small" color="error" onClick={() => handleDelete(driver.id)}>
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {filteredDrivers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                    <Typography color="textSecondary">No drivers found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add/Edit Driver Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{selectedDriver ? 'Edit Driver' : 'Add New Driver'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="License Number" value={formData.licenseNumber} onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="License Expiry" type="date" value={formData.licenseExpiry} onChange={(e) => setFormData({...formData, licenseExpiry: e.target.value})} InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Blood Group" value={formData.bloodGroup} onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Emergency Contact" value={formData.emergencyContact} onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Joining Date" type="date" value={formData.joiningDate} onChange={(e) => setFormData({...formData, joiningDate: e.target.value})} InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Salary (₹)" type="number" value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select value={formData.status} label="Status" onChange={(e) => setFormData({...formData, status: e.target.value})}>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="on-leave">On Leave</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Assigned Bus" value={formData.assignedBus} onChange={(e) => setFormData({...formData, assignedBus: e.target.value})} placeholder="DL-01-AB-1234" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!formData.name || !formData.phone}>
            {selectedDriver ? 'Update' : 'Add'} Driver
          </Button>        </DialogActions>
      </Dialog>

      {/* View Driver Details Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Driver Details - {selectedDriver?.name}</DialogTitle>
        <DialogContent>
          {selectedDriver && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ width: 60, height: 60, bgcolor: '#1976d2' }}>{selectedDriver.name.charAt(0)}</Avatar>
                <Box>
                  <Typography variant="h6">{selectedDriver.name}</Typography>
                  <Chip label={selectedDriver.status} size="small" color={getStatusColor(selectedDriver.status)} />
                </Box>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Email</Typography><Typography>{selectedDriver.email}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Phone</Typography><Typography>{selectedDriver.phone}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">License</Typography><Typography>{selectedDriver.licenseNumber}</Typography></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Bus</Typography><Typography>{selectedDriver.assignedBus || 'Not Assigned'}</Typography></Grid>
               <Grid item xs={6}><Typography variant="body2" color="textSecondary">Rating</Typography><Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><Star sx={{ color: '#ff9800',fontSize:16}} />{selectedDriver.rating}</Box></Grid>
                <Grid item xs={6}><Typography variant="body2" color="textSecondary">Tyips</Typography><Typography>{selectedDriver.completedTrips}/{selectedDriver.totalTrips}</Typography></Grid>
                </Grid>
                </Box>
          )}
          </DialogContent>
          <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          </DialogActions>
          </Dialog>
          </Box>
         );
        };
          export default DriversPage;
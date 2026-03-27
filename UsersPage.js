import React, { useState } from 'react';
import { Box, Typography, Paper, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Chip, Avatar, IconButton, TextField } from '@mui/material';
import { Edit, Delete, Add, Person, DirectionsBus, Search } from '@mui/icons-material';

// Dummy Users Data
const driversData = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh@smartyatra.com', phone: '+91 9876543210', bus: 'DL-01-AB-1234', status: 'active', rating: 4.8 },
  { id: 2, name: 'Amit Singh', email: 'amit@smartyatra.com', phone: '+91 9876543211', bus: 'DL-02-CD-5678', status: 'active', rating: 4.6 },
  { id: 3, name: 'Suresh Yadav', email: 'suresh@smartyatra.com', phone: '+91 9876543212', bus: 'DL-03-EF-9012', status: 'inactive', rating: 4.9 },
  { id: 4, name: 'Vikram Sharma', email: 'vikram@smartyatra.com', phone: '+91 9876543213', bus: 'DL-04-GH-3456', status: 'active', rating: 4.5 },
  { id: 5, name: 'Ramesh Chandra', email: 'ramesh@smartyatra.com', phone: '+91 9876543214', bus: 'DL-05-IJ-7890', status: 'active', rating: 4.7 },
  { id: 6, name: 'Dinesh Kumar', email: 'dinesh@smartyatra.com', phone: '+91 9876543215', bus: 'DL-06-KL-2345', status: 'active', rating: 4.4 },
  { id: 7, name: 'Prakash Verma', email: 'prakash@smartyatra.com', phone: '+91 9876543216', bus: 'DL-07-MN-6789', status: 'inactive', rating: 4.6 },
  { id: 8, name: 'Sanjay Gupta', email: 'sanjay@smartyatra.com', phone: '+91 9876543217', bus: 'DL-08-OP-0123', status: 'active', rating: 4.8 },
  { id: 9, name: 'Manoj Tiwari', email: 'manoj@smartyatra.com', phone: '+91 9876543218', bus: 'DL-09-QR-4567', status: 'active', rating: 4.3 },
  { id: 10, name: 'Pankaj Joshi', email: 'pankaj@smartyatra.com', phone: '+91 9876543219', bus: 'DL-10-ST-8901', status: 'active', rating: 4.9 },
];

const passengersData = [
  { id: 1, name: 'Sanskriti Singh', email: 'sanskriti@gmail.com', phone: '+91 9123456789', trips: 45, status: 'active' },
  { id: 2, name: 'Devika Chandrakar', email: 'devika@gmail.com', phone: '+91 9123456790', trips: 32, status: 'active' },
  { id: 3, name: 'Laxmi', email: 'Laxmi@gmail.com', phone: '+91 9123456791', trips: 28, status: 'inactive' },
  { id: 4, name: 'Muskan Thakur', email: 'Muskan@gmail.com', phone: '+91 9123456792', trips: 56, status: 'active' },
  { id: 5, name: 'Ashish', email: 'ashish@gmail.com', phone: '+91 9123456793', trips: 45, status: 'active' },
  { id: 6, name: ' Pooja Kansari', email: 'pooja@gmail.com', phone: '+91 9123456794', trips: 32, status: 'active' },
  { id: 7, name: 'Neha Gupta', email: 'neha@gmail.com', phone: '+91 9123456795', trips: 28, status: 'inactive' },
  { id: 8, name: 'Arjun Patel', email: 'arjun@gmail.com', phone: '+91 9123456796', trips: 56, status: 'active' },
  { id: 9, name: 'Kavita Singh', email: 'kavita@gmail.com', phone: '+91 9123456797', trips: 23, status: 'active' },
  { id: 10, name: 'Rohan Kumar', email: 'rohan@gmail.com', phone: '+91 9123456798', trips: 67, status: 'active' },
  { id: 11, name: 'Sneha Reddy', email: 'sneha@gmail.com', phone: '+91 9123456799', trips: 19, status: 'active' },
  { id: 12, name: 'Aakash Joshi', email: 'aakash@gmail.com', phone: '+91 9123456800', trips: 41, status: 'inactive' },
  { id: 13, name: 'Divya Singh', email: 'Divya@gmail.com', phone: '+91 9123456801', trips: 38, status: 'active' },
  { id: 14, name: 'Karan Malhotra', email: 'karan@gmail.com', phone: '+91 9123456802', trips: 52, status: 'active' },

];

const UsersPage = () => {
  const [activeTab, setActiveTab] = useState('drivers');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status) => {
    return status === 'active' ? '#388e3c' : '#757575';
  };

  const filteredDrivers = driversData.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPassengers = passengersData.filter(passenger =>
    passenger.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    passenger.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          👥 Users Management
        </Typography>
        <Button variant="contained" startIcon={<Add />} sx={{ bgcolor: '#1976d2' }}>
          Add User
        </Button>
      </Box>

      {/* Tabs */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>        <Button
          variant={activeTab === 'drivers' ? 'contained' : 'outlined'}
          onClick={() => setActiveTab('drivers')}
          startIcon={<DirectionsBus />}
          sx={{ minWidth: 150 }}
        >
          Drivers
        </Button>
        <Button
          variant={activeTab === 'passengers' ? 'contained' : 'outlined'}
          onClick={() => setActiveTab('passengers')}
          startIcon={<Person />}
          sx={{ minWidth: 150 }}
        >
          Passengers
        </Button>
      </Box>

      {/* Search Bar */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
          }}
        />
      </Paper>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e3f2fd' }}>
            <Typography variant="h4" color="primary" fontWeight="bold">
              {driversData.length}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Total Drivers
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e9' }}>
            <Typography variant="h4" sx={{ color: '#388e3c', fontWeight: 'bold' }}>
              {driversData.filter(d => d.status === 'active').length}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Active Drivers            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#fff3e0' }}>
            <Typography variant="h4" sx={{ color: '#f57c00', fontWeight: 'bold' }}>
              {passengersData.length}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Total Passengers
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Drivers Table */}
      {activeTab === 'drivers' && (
        <Paper elevation={3}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Driver</strong></TableCell>
                  <TableCell><strong>Contact</strong></TableCell>
                  <TableCell><strong>Bus</strong></TableCell>
                  <TableCell><strong>Rating</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDrivers.map((driver) => (
                  <TableRow key={driver.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ bgcolor: '#1976d2' }}>
                          {driver.name.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {driver.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {driver.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{driver.phone}</Typography>                    </TableCell>
                    <TableCell>
                      <Chip label={driver.bus} size="small" color="primary" variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="body2">⭐ {driver.rating}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={driver.status} 
                        size="small"
                        sx={{ 
                          bgcolor: getStatusColor(driver.status), 
                          color: 'white' 
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <Edit />
                      </IconButton>
                      <IconButton size="small" color="error">
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Passengers Table */}
      {activeTab === 'passengers' && (
        <Paper elevation={3}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Passenger</strong></TableCell>
                  <TableCell><strong>Contact</strong></TableCell>
                  <TableCell><strong>Total Trips</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>                {filteredPassengers.map((passenger) => (
                  <TableRow key={passenger.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ bgcolor: '#388e3c' }}>
                          {passenger.name.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {passenger.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {passenger.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{passenger.phone}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={`${passenger.trips} trips`} size="small" color="success" />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={passenger.status} 
                        size="small"
                        sx={{ 
                          bgcolor: getStatusColor(passenger.status), 
                          color: 'white' 
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <Edit />
                      </IconButton>
                      <IconButton size="small" color="error">
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );};

export default UsersPage;
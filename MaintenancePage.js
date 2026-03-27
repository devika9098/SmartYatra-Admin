import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Chip,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, IconButton, Tooltip,
  FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { 
  Build, Warning, CheckCircle, Schedule,
  Add, Edit, Delete, Visibility, LocalHospital
} from '@mui/icons-material';

const MaintenancePage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const maintenanceRecords = [
    { id: 1, busNumber: 'DL-01-AB-1234', type: 'Regular Service', issue: 'Oil change, brake check', status: 'completed', scheduledDate: '2024-03-20', completedDate: '2024-03-21', cost: 2500, mechanic: 'Ramesh' },
    { id: 2, busNumber: 'DL-02-CD-5678', type: 'Emergency Repair', issue: 'Engine overheating', status: 'in-progress', scheduledDate: '2024-03-24', completedDate: '-', cost: 8000, mechanic: 'Suresh' },
    { id: 3, busNumber: 'DL-03-EF-9012', type: 'Tire Replacement', issue: 'Front tires worn out', status: 'scheduled', scheduledDate: '2024-03-26', completedDate: '-', cost: 12000, mechanic: 'TBD' },
    { id: 4, busNumber: 'DL-04-GH-3456', type: 'AC Repair', issue: 'AC not cooling', status: 'completed', scheduledDate: '2024-03-18', completedDate: '2024-03-19', cost: 5000, mechanic: 'Ramesh' },
    { id: 5, busNumber: 'DL-05-IJ-7890', type: 'Regular Service', issue: 'Full checkup', status: 'completed', scheduledDate: '2024-03-15', completedDate: '2024-03-16', cost: 3000, mechanic: 'Suresh' },
  ];

  const stats = {
    total: 48,
    completed: 42,
    inProgress: 4,
    scheduled: 2,
    totalCost: 125000
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'success';
      case 'in-progress': return 'warning';
      case 'scheduled': return 'info';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>🔧 Bus Maintenance</Typography>
          <Typography variant="body2" color="textSecondary">Track and manage bus maintenance</Typography>
        </Box>        <Button variant="contained" startIcon={<Add />} onClick={() => setOpenDialog(true)}>Add Record</Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography><Typography variant="body2">Total Records</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h3" fontWeight="bold" color="success.main">{stats.completed}</Typography><Typography variant="body2">Completed</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h3" fontWeight="bold" color="warning.main">{stats.inProgress}</Typography><Typography variant="body2">In Progress</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#f3e5f5' }}><CardContent><Typography variant="h3" fontWeight="bold" color="secondary">₹{(stats.totalCost/1000).toFixed(1)}K</Typography><Typography variant="body2">Total Cost</Typography></CardContent></Card></Grid>
      </Grid>

      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Bus</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Issue</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Scheduled</strong></TableCell>
                <TableCell><strong>Completed</strong></TableCell>
                <TableCell><strong>Cost</strong></TableCell>
                <TableCell><strong>Mechanic</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {maintenanceRecords.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell><Chip label={record.busNumber} size="small" /></TableCell>
                  <TableCell>{record.type}</TableCell>
                  <TableCell>{record.issue}</TableCell>
                  <TableCell><Chip label={record.status} size="small" color={getStatusColor(record.status)} /></TableCell>
                  <TableCell>{record.scheduledDate}</TableCell>
                  <TableCell>{record.completedDate}</TableCell>
                  <TableCell><Typography fontWeight="bold">₹{record.cost}</Typography></TableCell>
                  <TableCell>{record.mechanic}</TableCell>
                  <TableCell>
                    <Tooltip title="View"><IconButton size="small"><Visibility fontSize="small" /></IconButton></Tooltip>
                    <Tooltip title="Edit"><IconButton size="small" color="info"><Edit fontSize="small" /></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton size="small" color="error"><Delete fontSize="small" /></IconButton></Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>        <DialogTitle>Add Maintenance Record</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}><TextField fullWidth label="Bus Number" placeholder="DL-01-AB-1234" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Type" placeholder="Regular Service / Emergency" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Issue" multiline rows={2} /></Grid>
            <Grid item xs={12}><FormControl fullWidth><InputLabel>Status</InputLabel><Select><MenuItem value="scheduled">Scheduled</MenuItem><MenuItem value="in-progress">In Progress</MenuItem><MenuItem value="completed">Completed</MenuItem></Select></FormControl></Grid>
            <Grid item xs={6}><TextField fullWidth label="Scheduled Date" type="date" InputLabelProps={{ shrink: true }} /></Grid>
            <Grid item xs={6}><TextField fullWidth label="Cost (₹)" type="number" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Mechanic" /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained">Add Record</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MaintenancePage;
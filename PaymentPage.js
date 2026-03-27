import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Chip, Button, TextField,
  FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { 
  AttachMoney, CreditCard, Download, Search,
  CheckCircle, Pending, Cancel
} from '@mui/icons-material';

const PaymentPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const transactions = [
    { id: 'TXN001', user: 'Rahul Sharma', type: 'Booking', amount: 450, status: 'completed', date: '2024-03-25', method: 'UPI' },
    { id: 'TXN002', user: 'Priya Singh', type: 'Booking', amount: 550, status: 'completed', date: '2024-03-25', method: 'Card' },
    { id: 'TXN003', user: 'Amit Kumar', type: 'Refund', amount: 250, status: 'pending', date: '2024-03-24', method: 'Wallet' },
    { id: 'TXN004', user: 'Sneha Patel', type: 'Booking', amount: 600, status: 'failed', date: '2024-03-24', method: 'Net Banking' },
    { id: 'TXN005', user: 'Vikram Yadav', type: 'Booking', amount: 500, status: 'completed', date: '2024-03-24', method: 'UPI' },
  ];

  const stats = {
    totalRevenue: 45280,
    todayRevenue: 3450,
    pendingRefunds: 1250,
    successRate: 94
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>💳 Payment & Billing</Typography>
          <Typography variant="body2" color="textSecondary">Transaction history and revenue</Typography>
        </Box>
        <Button variant="contained" startIcon={<Download />}>Export Report</Button>
      </Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h3" fontWeight="bold" color="primary">₹{(stats.totalRevenue/1000).toFixed(1)}K</Typography><Typography variant="body2">Total Revenue</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h3" fontWeight="bold" color="success.main">₹{stats.todayRevenue}</Typography><Typography variant="body2">Today's Revenue</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h3" fontWeight="bold" color="warning.main">₹{stats.pendingRefunds}</Typography><Typography variant="body2">Pending Refunds</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}><CardContent><Typography variant="h3" fontWeight="bold" color="secondary">{stats.successRate}%</Typography><Typography variant="body2">Success Rate</Typography></CardContent></Card>
        </Grid>
      </Grid>

      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}><TextField fullWidth placeholder="🔍 Search transactions..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></Grid>
          <Grid item xs={12} md={4}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}><MenuItem value="all">All</MenuItem><MenuItem value="completed">Completed</MenuItem><MenuItem value="pending">Pending</MenuItem><MenuItem value="failed">Failed</MenuItem></Select></FormControl></Grid>
        </Grid>
      </Paper>

      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Txn ID</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Method</strong></TableCell>
                <TableCell><strong>Amount</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((txn) => (
                <TableRow key={txn.id} hover>
                  <TableCell><Typography variant="body2" fontWeight="bold">{txn.id}</Typography></TableCell>
                  <TableCell>{txn.user}</TableCell>
                  <TableCell><Chip label={txn.type} size="small" /></TableCell>
                  <TableCell>{txn.method}</TableCell>
                  <TableCell><Typography fontWeight="bold">₹{txn.amount}</Typography></TableCell>
                  <TableCell><Chip icon={txn.status === 'completed' ? <CheckCircle /> : txn.status === 'pending' ? <Pending /> : <Cancel />} label={txn.status} size="small" color={getStatusColor(txn.status)} /></TableCell>
                  <TableCell>{txn.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>        </TableContainer>
      </Paper>
    </Box>
  );
};

export default PaymentPage;
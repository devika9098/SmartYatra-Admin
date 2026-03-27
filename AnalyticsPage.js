import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Chip
} from '@mui/material';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Download, TrendingUp, TrendingDown, AttachMoney, 
  DirectionsBus, People, Receipt } from '@mui/icons-material';

const AnalyticsPage = () => {
  const [dateRange, setDateRange] = useState('week');

  // Revenue Data
  const revenueData = [
    { day: 'Mon', revenue: 42000, bookings: 156 },
    { day: 'Tue', revenue: 45000, bookings: 168 },
    { day: 'Wed', revenue: 48000, bookings: 175 },
    { day: 'Thu', revenue: 45280, bookings: 162 },
    { day: 'Fri', revenue: 52000, bookings: 189 },
    { day: 'Sat', revenue: 58000, bookings: 210 },
    { day: 'Sun', revenue: 55000, bookings: 198 },
  ];

  // Bus Performance Data
  const busPerformanceData = [
    { bus: 'DL-01-AB-1234', trips: 45, revenue: 125000, occupancy: 85, rating: 4.5 },
    { bus: 'DL-02-CD-5678', trips: 42, revenue: 118000, occupancy: 78, rating: 4.6 },
    { bus: 'DL-03-EF-9012', trips: 38, revenue: 95000, occupancy: 72, rating: 4.2 },
    { bus: 'DL-04-GH-3456', trips: 44, revenue: 122000, occupancy: 82, rating: 4.7 },
    { bus: 'DL-05-IJ-7890', trips: 40, revenue: 110000, occupancy: 80, rating: 4.4 },
  ];

  // Route Performance
  const routeData = [
    { route: 'Route 8A', trips: 156, revenue: 245000, passengers: 1245 },
    { route: 'Route 12B', trips: 142, revenue: 220000, passengers: 1120 },
    { route: 'Route 15C', trips: 168, revenue: 268000, passengers: 1380 },
    { route: 'Route 20D', trips: 135, revenue: 198000, passengers: 980 },
    { route: 'Route 25E', trips: 148, revenue: 215000, passengers: 1095 },
  ];

  // Passenger Distribution
  const passengerData = [
    { name: 'Morning (6-12)', passengers: 1450 },    { name: 'Afternoon (12-18)', passengers: 1280 },
    { name: 'Evening (18-24)', passengers: 1620 },
    { name: 'Night (0-6)', passengers: 420 },
  ];

  // Payment Methods
  const paymentData = [
    { name: 'UPI', value: 45, color: '#1976d2' },
    { name: 'Card', value: 25, color: '#388e3c' },
    { name: 'Cash', value: 20, color: '#f57c00' },
    { name: 'Wallet', value: 10, color: '#9c27b0' },
  ];

  const stats = {
    totalRevenue: 345280,
    totalBookings: 1258,
    totalPassengers: 4770,
    avgOccupancy: 82,
    revenueGrowth: 12.5,
    bookingsGrowth: 8.3
  };

  const handleExportPDF = () => {
    alert('PDF Export functionality would generate report here');
  };

  const handleExportCSV = () => {
    alert('CSV Export functionality would download data here');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>📈 Analytics & Reports</Typography>
          <Typography variant="body2" color="textSecondary">Performance metrics and insights</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <FormControl size="small">
            <InputLabel>Date Range</InputLabel>
            <Select value={dateRange} label="Date Range" onChange={(e) => setDateRange(e.target.value)}>
              <MenuItem value="today">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
              <MenuItem value="year">This Year</MenuItem>
            </Select>
          </FormControl>
          <Button variant="outlined" startIcon={<Download />} onClick={handleExportCSV}>CSV</Button>
          <Button variant="contained" startIcon={<Download />} onClick={handleExportPDF}>PDF</Button>        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Total Revenue</Typography>
                  <Typography variant="h4" fontWeight="bold" color="primary">₹{(stats.totalRevenue/1000).toFixed(1)}K</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TrendingUp fontSize="small" sx={{ color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">+{stats.revenueGrowth}%</Typography>
                  </Box>
                </Box>
                <AttachMoney sx={{ fontSize: 48, color: '#1976d2', opacity: 0.3 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Total Bookings</Typography>
                  <Typography variant="h4" fontWeight="bold" color="success.main">{stats.totalBookings}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TrendingUp fontSize="small" sx={{ color: 'success.main' }} />
                    <Typography variant="caption" color="success.main">+{stats.bookingsGrowth}%</Typography>
                  </Box>
                </Box>
                <Receipt sx={{ fontSize: 48, color: '#388e3c', opacity: 0.3 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Total Passengers</Typography>
                  <Typography variant="h4" fontWeight="bold" color="warning.main">{stats.totalPassengers}</Typography>
                </Box>
                <People sx={{ fontSize: 48, color: '#f57c00', opacity: 0.3 }} />              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="textSecondary">Avg Occupancy</Typography>
                  <Typography variant="h4" fontWeight="bold" color="secondary">{stats.avgOccupancy}%</Typography>
                </Box>
                <DirectionsBus sx={{ fontSize: 48, color: '#9c27b0', opacity: 0.3 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>💰 Revenue Trend</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#1976d2" fill="#1976d2" fillOpacity={0.3} name="Revenue (₹)" />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>💳 Payment Methods</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={paymentData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={80} dataKey="value">
                  {paymentData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>👥 Passenger Distribution</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={passengerData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="passengers" fill="#388e3c" name="Passengers" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>📊 Route Performance</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={routeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="route" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="#1976d2" name="Revenue (₹)" />
                <Bar dataKey="passengers" fill="#388e3c" name="Passengers" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Bus Performance Table */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>🚌 Bus Performance</Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Bus Number</strong></TableCell>
                <TableCell><strong>Trips</strong></TableCell>
                <TableCell><strong>Revenue</strong></TableCell>
                <TableCell><strong>Occupancy</strong></TableCell>
                <TableCell><strong>Rating</strong></TableCell>                <TableCell><strong>Performance</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {busPerformanceData.map((bus) => (
                <TableRow key={bus.bus} hover>
                  <TableCell><Chip label={bus.bus} size="small" /></TableCell>
                  <TableCell>{bus.trips}</TableCell>
                  <TableCell>₹{(bus.revenue/1000).toFixed(1)}K</TableCell>
                  <TableCell>{bus.occupancy}%</TableCell>
                  <TableCell>⭐ {bus.rating}</TableCell>
                  <TableCell>
                    <Chip 
                      label={bus.occupancy >= 80 ? 'Excellent' : bus.occupancy >= 70 ? 'Good' : 'Average'} 
                      size="small" 
                      color={bus.occupancy >= 80 ? 'success' : bus.occupancy >= 70 ? 'info' : 'warning'} 
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default AnalyticsPage;
import React, { useState, useEffect } from 'react';
import { 
  Grid, Paper, Typography, Box, Card, CardContent, 
  List, ListItem, ListItemIcon, ListItemText, Divider, Chip,
  IconButton
} from '@mui/material';
import { 
  DirectionsBus, People, AttachMoney, Warning, 
  TrendingUp, TrendingDown, Speed, LocationOn,
  Refresh, AccessTime, LocalPolice, CheckCircle
} from '@mui/icons-material';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { db } from '../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBuses: 24,
    movingBuses: 0,
    stoppedBuses: 0,
    maintenanceBuses: 0,
    activeSOS: 0,
    totalDrivers: 24,
    totalPassengers: 0,
    tripsToday: 156
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  const sampleBuses = [
    { id: '1', busNumber: 'DL-01-AB-1234', driver: 'Rajesh Kumar', status: 'moving', speed: 45, passengers: 32 },
    { id: '2', busNumber: 'DL-02-CD-5678', driver: 'Amit Singh', status: 'moving', speed: 38, passengers: 28 },
    { id: '3', busNumber: 'DL-03-EF-9012', driver: 'Suresh Yadav', status: 'stopped', speed: 0, passengers: 45 },
    { id: '4', busNumber: 'DL-04-GH-3456', driver: 'Vikram Sharma', status: 'moving', speed: 40, passengers: 38 },
    { id: '5', busNumber: 'DL-05-IJ-7890', driver: 'Ramesh Chandra', status: 'maintenance', speed: 0, passengers: 0 },
    { id: '6', busNumber: 'DL-06-KL-2345', driver: 'Dinesh Kumar', status: 'moving', speed: 42, passengers: 30 },
  ];

  const sampleActivity = [
    { id: '1', type: 'bus', message: 'DL-01-AB-1234 - moving', time: '2 mins ago', status: 'moving' },
    { id: '2', type: 'sos', message: '🚨 SOS: DL-03-EF-9012', time: '5 mins ago', priority: 'high' },
    { id: '3', type: 'bus', message: 'DL-05-IJ-7890 - stopped', time: '10 mins ago', status: 'stopped' },
    { id: '4', type: 'bus', message: 'DL-08-OP-0123 - maintenance', time: '15 mins ago', status: 'maintenance' },
    { id: '5', type: 'bus', message: 'DL-12-WX-6789 - moving', time: '20 mins ago', status: 'moving' },
  ];
  const revenueData = [
    { day: 'Mon', revenue: 42000 },
    { day: 'Tue', revenue: 45000 },
    { day: 'Wed', revenue: 48000 },
    { day: 'Thu', revenue: 45280 },
    { day: 'Fri', revenue: 52000 },
    { day: 'Sat', revenue: 58000 },
    { day: 'Sun', revenue: 55000 },
  ];

  const busUtilizationData = [
    { name: 'Route 8A', utilization: 85 },
    { name: 'Route 12B', utilization: 72 },
    { name: 'Route 15C', utilization: 90 },
    { name: 'Route 20D', utilization: 65 },
    { name: 'Route 25E', utilization: 78 },
  ];

  const passengerData = [
    { name: 'Morning (6-12)', passengers: 450 },
    { name: 'Afternoon (12-18)', passengers: 380 },
    { name: 'Evening (18-24)', passengers: 520 },
    { name: 'Night (0-6)', passengers: 120 },
  ];

  useEffect(() => {
    const unsubscribeBuses = onSnapshot(collection(db, 'buses'), (snapshot) => {
      const busesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      const moving = busesList.filter(b => b.status === 'moving').length;
      const stopped = busesList.filter(b => b.status === 'stopped').length;
      const maintenance = busesList.filter(b => b.status === 'maintenance').length;
      const totalPassengers = busesList.reduce((sum, b) => sum + (b.passengers || 0), 0);

      setStats(prev => ({
        ...prev,
        totalBuses: busesList.length > 0 ? busesList.length : 24,
        movingBuses: busesList.length > 0 ? moving : 14,
        stoppedBuses: busesList.length > 0 ? stopped : 7,
        maintenanceBuses: busesList.length > 0 ? maintenance : 3,
        totalPassengers: busesList.length > 0 ? totalPassengers : 687
      }));

      if (busesList.length > 0) {
        setBuses(busesList.slice(0, 6));
        const activity = busesList.slice(0, 5).map(bus => ({
          id: bus.id,
          type: 'bus',
          message: `${bus.busNumber} - ${bus.status}`,          time: new Date().toLocaleTimeString(),
          status: bus.status
        }));
        setRecentActivity(activity);
      } else {
        setBuses(sampleBuses);
        setRecentActivity(sampleActivity);
      }
      setLoading(false);
    });

    const unsubscribeSOS = onSnapshot(collection(db, 'sosAlerts'), (snapshot) => {
      const alerts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const active = alerts.filter(a => a.status === 'active');

      setStats(prev => ({ ...prev, activeSOS: active.length > 0 ? active.length : 2 }));
      setActiveAlerts(active.slice(0, 5));
    });

    return () => { unsubscribeBuses(); unsubscribeSOS(); };
  }, []);

  const busStatusData = [
    { name: 'Moving', value: stats.movingBuses, color: '#4caf50' },
    { name: 'Stopped', value: stats.stoppedBuses, color: '#ff9800' },
    { name: 'Maintenance', value: stats.maintenanceBuses, color: '#f44336' },
  ].filter(d => d.value > 0);

  const statsCards = [
    {
      title: 'Total Buses',
      value: stats.totalBuses,
      Icon: DirectionsBus,
      color: '#1976d2',
      bgcolor: '#e3f2fd',
      change: '+2',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: '1,234',
      Icon: People,
      color: '#388e3c',
      bgcolor: '#e8f5e9',
      change: '+12%',
      trend: 'up'
    },
    {
      title: "Today's Revenue",
      value: '₹45,280',      Icon: AttachMoney,
      color: '#f57c00',
      bgcolor: '#fff3e0',
      change: '+8%',
      trend: 'up'
    },
    {
      title: 'SOS Alerts',
      value: stats.activeSOS,
      Icon: Warning,
      color: '#d32f2f',
      bgcolor: '#ffebee',
      change: stats.activeSOS > 0 ? 'Active' : 'None',
      trend: stats.activeSOS === 0 ? 'down' : 'up'
    }
  ];

  const quickActions = [
    { title: 'Live Fleet', desc: 'Track buses in real-time', Icon: LocationOn, color: '#1976d2', bg: '#e3f2fd', path: '/live-map' },
    { title: 'SOS Panel', desc: `${stats.activeSOS} active alerts`, Icon: Warning, color: '#d32f2f', bg: '#ffebee', path: '/sos' },
    { title: 'Users', desc: 'Manage drivers & passengers', Icon: People, color: '#388e3c', bg: '#e8f5e9', path: '/users' },
    { title: 'Settings', desc: 'System configuration', Icon: Speed, color: '#f57c00', bg: '#fff3e0', path: '/settings' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'moving': return '#4caf50';
      case 'stopped': return '#ff9800';
      case 'maintenance': return '#f44336';
      default: return '#757575';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>📊 Live Overview</Typography>
          <Typography variant="body2" color="textSecondary">Real-time monitoring of SmartYatra fleet</Typography>
        </Box>
        <IconButton onClick={() => window.location.reload()} color="primary">
          <Refresh />
        </IconButton>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((stat, index) => {
          const IconComponent = stat.Icon;          return (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper 
                elevation={3} 
                sx={{ 
                  p: 3, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  bgcolor: stat.bgcolor,
                  borderLeft: `4px solid ${stat.color}`,
                  borderRadius: 2,
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' }
                }}
              >
                <Box>
                  <Typography variant="body2" color="textSecondary" gutterBottom>{stat.title}</Typography>
                  <Typography variant="h3" fontWeight="bold" sx={{ color: stat.color }}>{stat.value}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                    {stat.trend === 'up' ? (
                      <TrendingUp fontSize="small" sx={{ color: 'success.main' }} />
                    ) : (
                      <TrendingDown fontSize="small" sx={{ color: 'error.main' }} />
                    )}
                    <Typography variant="caption" sx={{ color: stat.trend === 'up' ? 'success.main' : 'error.main', fontWeight: 500 }}>
                      {stat.change}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ color: stat.color }}>
                  <IconComponent sx={{ fontSize: 40 }} />
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {quickActions.map((action, idx) => {
          const IconComponent = action.Icon;
          return (
            <Grid item xs={6} sm={3} key={idx}>
              <Paper 
                onClick={() => window.location.href = action.path}
                sx={{ 
                  p: 2, cursor: 'pointer', transition: 'all 0.2s', 
                  '&:hover': { bgcolor: action.bg, transform: 'translateY(-2px)' },                  display: 'flex', alignItems: 'center', gap: 2
                }}
              >
                <IconComponent sx={{ color: action.color, fontSize: 32 }} />
                <Box>
                  <Typography variant="h6" fontWeight="bold">{action.title}</Typography>
                  <Typography variant="caption" color="textSecondary">{action.desc}</Typography>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Charts Row 1 - Revenue and Route Utilization */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>💰 Weekly Revenue Trend</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} contentStyle={{ borderRadius: 8 }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#1976d2" strokeWidth={3} name="Revenue (₹)" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>📈 Route Utilization</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={busUtilizationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" />
                <Tooltip formatter={(value) => `${value}%`} contentStyle={{ borderRadius: 8 }} />
                <Bar dataKey="utilization" fill="#388e3c" name="Utilization %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* ✅ Bus Status Distribution - FULL WIDTH BIG BOX */}
      <Grid container spacing={3} sx={{ mb: 3 }}>        <Grid item xs={12}>
          <Paper elevation={3} sx={{ 
            p: 6, 
            borderRadius: 3, 
            minHeight: '700px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#fafafa'
          }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4 }}>🚌 Bus Status Distribution</Typography>
            <ResponsiveContainer width="100%" height={550}>
              <PieChart>
                <Pie
                  data={busStatusData}
                  cx="50%" 
                  cy="50%" 
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={220}
                  dataKey="value"
                >
                  {busStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={50}/>
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 2 - Passenger Distribution and Recent Activity */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>👥 Passenger Distribution by Time</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={passengerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="passengers" fill="#f57c00" name="Passengers" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>🕐 Recent Activity</Typography>
            <Divider sx={{ mb: 2 }} />
            <List sx={{ maxHeight: 250, overflow: 'auto' }}>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, index) => {
                  const ActivityIcon = activity.type === 'sos' ? Warning : DirectionsBus;
                  return (
                    <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                      <ListItemIcon>
                        <ActivityIcon color={activity.type === 'sos' ? 'error' : 'primary'} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={activity.message} 
                        secondary={activity.time} 
                      />
                      {activity.type === 'sos' && <Chip label="URGENT" size="small" color="error" />}
                    </ListItem>
                  );
                })
              ) : (
                <Typography align="center" color="textSecondary" py={2}>No recent activity</Typography>
              )}
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Live Bus Status */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mt: 3 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>🚌 Live Bus Status</Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          {buses.length > 0 ? (
            buses.map((bus) => (
              <Grid item xs={12} sm={6} md={4} key={bus.id}>
                <Paper sx={{ p: 2, borderLeft: `4px solid ${getStatusColor(bus.status)}` }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography fontWeight="bold">{bus.busNumber}</Typography>
                    <Chip label={bus.status} size="small" sx={{ bgcolor: getStatusColor(bus.status), color: 'white' }} />
                  </Box>
                  <Typography variant="body2" color="textSecondary">{bus.driver}</Typography>
                  <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                    <Typography variant="caption">🚀 {bus.speed} km/h</Typography>
                    <Typography variant="caption">👥 {bus.passengers} passengers</Typography>
                  </Box>                </Paper>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography align="center" color="textSecondary" py={3}>
                {loading ? '🔄 Loading buses...' : 'No buses found'}
              </Typography>
            </Grid>
          )}
        </Grid>
      </Paper>
    </Box>
  );
};

export default Dashboard;
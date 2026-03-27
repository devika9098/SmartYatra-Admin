import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Chip,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, IconButton, Tooltip,
  FormControl, InputLabel, Select, MenuItem, Badge
} from '@mui/material';
import { 
  Notifications, Send, Email, Sms, PushPin,
  CheckCircle, AccessTime, Delete, Schedule,
  NotificationsActive, Message
} from '@mui/icons-material';

const NotificationsPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [notificationType, setNotificationType] = useState('push');
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    recipient: 'all',
    priority: 'normal'
  });

  const notifications = [
    { id: 1, type: 'push', title: 'New Bus Added', message: 'Bus DL-06-KL-9999 added to fleet', sentTo: 'All Users', status: 'delivered', time: '10 mins ago', icon: '🚌' },
    { id: 2, type: 'sms', title: 'Route Update', message: 'Route 8A temporarily suspended', sentTo: 'Active Passengers', status: 'delivered', time: '1 hour ago', icon: '📱' },
    { id: 3, type: 'email', title: 'Monthly Report', message: 'Your monthly travel summary is ready', sentTo: 'Premium Users', status: 'sent', time: '3 hours ago', icon: '📧' },
    { id: 4, type: 'push', title: 'Emergency Alert', message: 'Heavy traffic on Route 15C', sentTo: 'All Users', status: 'delivered', time: '5 hours ago', icon: '⚠️' },
    { id: 5, type: 'sms', title: 'Payment Reminder', message: 'Your wallet balance is low', sentTo: '50 Users', status: 'failed', time: '1 day ago', icon: '💰' },
  ];

  const stats = {
    total: 248,
    sent: 235,
    pending: 8,
    failed: 5,
    openRate: 78
  };

  const handleSend = () => {
    alert(`Notification sent via ${notificationType.toUpperCase()}!\nTo: ${formData.recipient}\nTitle: ${formData.title}\nMessage: ${formData.message}`);
    setOpenDialog(false);
    setFormData({ title: '', message: '', recipient: 'all', priority: 'normal' });
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'push': return '📱';      case 'sms': return '💬';
      case 'email': return '📧';
      default: return '🔔';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return 'success';
      case 'sent': return 'info';
      case 'pending': return 'warning';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>🔔 Notifications Center</Typography>
          <Typography variant="body2" color="textSecondary">Send and manage notifications</Typography>
        </Box>
        <Button variant="contained" startIcon={<Send />} onClick={() => setOpenDialog(true)}>
          Send Notification
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography><Typography variant="body2">Total Sent</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h3" fontWeight="bold" color="success.main">{stats.sent}</Typography><Typography variant="body2">Delivered</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h3" fontWeight="bold" color="warning.main">{stats.pending}</Typography><Typography variant="body2">Pending</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card sx={{ bgcolor: '#f3e5f5' }}><CardContent><Typography variant="h3" fontWeight="bold" color="secondary">{stats.openRate}%</Typography><Typography variant="body2">Open Rate</Typography></CardContent></Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">⚡ Quick Actions</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={3}><Button fullWidth variant="outlined" startIcon={<NotificationsActive />} onClick={() => { setNotificationType('push'); setOpenDialog(true); }}>📱 Push Notification</Button></Grid>          <Grid item xs={12} sm={3}><Button fullWidth variant="outlined" startIcon={<Sms />} onClick={() => { setNotificationType('sms'); setOpenDialog(true); }}>💬 Send SMS</Button></Grid>
          <Grid item xs={12} sm={3}><Button fullWidth variant="outlined" startIcon={<Email />} onClick={() => { setNotificationType('email'); setOpenDialog(true); }}>📧 Send Email</Button></Grid>
          <Grid item xs={12} sm={3}><Button fullWidth variant="outlined" startIcon={<Schedule />}>📅 Schedule</Button></Grid>
        </Grid>
      </Paper>

      {/* Notifications Table */}
      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Title</strong></TableCell>
                <TableCell><strong>Message</strong></TableCell>
                <TableCell><strong>Sent To</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Time</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {notifications.map((notif) => (
                <TableRow key={notif.id} hover>
                  <TableCell>
                    <Typography fontSize={24}>{getTypeIcon(notif.type)}</Typography>
                    <Typography variant="caption" color="textSecondary">{notif.type}</Typography>
                  </TableCell>
                  <TableCell><Typography fontWeight="bold">{notif.title}</Typography></TableCell>
                  <TableCell><Typography variant="body2" color="textSecondary">{notif.message}</Typography></TableCell>
                  <TableCell><Chip label={notif.sentTo} size="small" /></TableCell>
                  <TableCell><Chip label={notif.status} size="small" color={getStatusColor(notif.status)} /></TableCell>
                  <TableCell><Typography variant="body2">{notif.time}</Typography></TableCell>
                  <TableCell>
                    <Tooltip title="Resend"><IconButton size="small" color="info"><Send fontSize="small" /></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton size="small" color="error"><Delete fontSize="small" /></IconButton></Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Send Notification Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {notificationType === 'push' ? <NotificationsActive /> : notificationType === 'sms' ? <Sms /> : <Email />}
            Send {notificationType === 'push' ? 'Push' : notificationType === 'sms' ? 'SMS' : 'Email'} Notification          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select value={notificationType} label="Type" onChange={(e) => setNotificationType(e.target.value)}>
                  <MenuItem value="push">📱 Push Notification</MenuItem>
                  <MenuItem value="sms">💬 SMS</MenuItem>
                  <MenuItem value="email">📧 Email</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Recipient</InputLabel>
                <Select value={formData.recipient} label="Recipient" onChange={(e) => setFormData({...formData, recipient: e.target.value})}>
                  <MenuItem value="all">All Users</MenuItem>
                  <MenuItem value="active">Active Passengers</MenuItem>
                  <MenuItem value="premium">Premium Users</MenuItem>
                  <MenuItem value="drivers">Drivers Only</MenuItem>
                  <MenuItem value="custom">Custom Group</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select value={formData.priority} label="Priority" onChange={(e) => setFormData({...formData, priority: e.target.value})}>
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="normal">Normal</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="urgent">Urgent</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}><TextField fullWidth label="Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Notification title" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} multiline rows={4} placeholder="Enter your message..." /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSend} variant="contained" startIcon={<Send />} disabled={!formData.title || !formData.message}>
            Send Now
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );};

export default NotificationsPage;
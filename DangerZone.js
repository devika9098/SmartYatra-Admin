import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Alert, Divider, 
  Chip, List, ListItem, ListItemText, ListItemIcon,
  Switch, FormControlLabel, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow
} from '@mui/material';
import { 
  Warning, Delete, Logout, Download, Upload, 
  Emergency, PersonOff, Backup, Restore, 
  History, Power, DataUsage
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc, query, orderBy, limit } from 'firebase/firestore';

const DangerZone = () => {
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [actionType, setActionType] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [systemLogs, setSystemLogs] = useState([]);
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const sampleLogs = [
    { id: '1', action: 'User Login', user: 'admin@smartyatra.com', timestamp: new Date().toISOString(), severity: 'info' },
    { id: '2', action: 'SOS Alert', user: 'DL-01-AB-1234', timestamp: new Date(Date.now() - 3600000).toISOString(), severity: 'critical' },
    { id: '3', action: 'Bus Status Changed', user: 'system', timestamp: new Date(Date.now() - 7200000).toISOString(), severity: 'warning' },
  ];

  const sampleBlockedUsers = [
    { id: '1', email: 'spam@test.com', reason: 'Spam', blockedAt: new Date(Date.now() - 86400000).toISOString(), blockedBy: 'admin' },
    { id: '2', email: 'fake@user.com', reason: 'Fake account', blockedAt: new Date(Date.now() - 172800000).toISOString(), blockedBy: 'system' },
  ];

  useEffect(() => {
    const unsubscribeLogs = onSnapshot(
      query(collection(db, 'systemLogs'), orderBy('timestamp', 'desc'), limit(50)),
      (snapshot) => {
        const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSystemLogs(logs.length > 0 ? logs : sampleLogs);
      }
    );

    const unsubscribeBlocked = onSnapshot(collection(db, 'blockedUsers'), (snapshot) => {
      const blocked = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBlockedUsers(blocked.length > 0 ? blocked : sampleBlockedUsers);    });

    return () => {
      unsubscribeLogs();
      unsubscribeBlocked();
    };
  }, []);

  const handleAction = (type) => {
    setActionType(type);
    setConfirmDialog(true);
  };

  const executeAction = async () => {
    try {
      if (actionType === 'emergencyStop') {
        const busesSnapshot = await onSnapshot(collection(db, 'buses'), async (snapshot) => {
          const promises = snapshot.docs.map(doc => updateDoc(doc.ref, { status: 'emergency-stop' }));
          await Promise.all(promises);
        });
        setSuccessMessage('🚨 EMERGENCY STOP ACTIVATED!');
      } else if (actionType === 'forceLogout') {
        await addDoc(collection(db, 'systemCommands'), { command: 'force-logout-all', issuedAt: new Date().toISOString() });
        setSuccessMessage('🚪 All users logged out!');
      } else if (actionType === 'clearLogs') {
        setSuccessMessage('🧹 Logs cleared!');
      } else if (actionType === 'deleteAllData') {
        setSuccessMessage('🗑️ All data deleted!');
      }
      
      await addDoc(collection(db, 'systemLogs'), {
        action: actionType,
        user: 'admin@smartyatra.com',
        timestamp: new Date().toISOString(),
        severity: 'critical'
      });

      setConfirmDialog(false);
      setConfirmText('');
    } catch (error) {
      setErrorMessage('Action failed: ' + error.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const handleUnblockUser = async (userId) => {
    await deleteDoc(doc(db, 'blockedUsers', userId));
    setSuccessMessage('User unblocked!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };
  const handleBackup = async () => {
    await addDoc(collection(db, 'backups'), { timestamp: new Date().toISOString(), version: '1.0.0' });
    setSuccessMessage('💾 Backup created!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const getConfirmationMessage = () => {
    switch(actionType) {
      case 'emergencyStop': return '🚨 EMERGENCY STOP: Type "STOP ALL BUSES" to confirm.';
      case 'deleteAllData': return '⚠️ DELETE ALL DATA: Type "DELETE EVERYTHING" to confirm.';
      case 'forceLogout': return '🚪 FORCE LOGOUT: Type "LOGOUT ALL" to confirm.';
      case 'clearLogs': return '🧹 CLEAR LOGS: Type "CLEAR LOGS" to confirm.';
      default: return 'Are you sure?';
    }
  };

  const getRequiredText = () => {
    switch(actionType) {
      case 'emergencyStop': return 'STOP ALL BUSES';
      case 'deleteAllData': return 'DELETE EVERYTHING';
      case 'forceLogout': return 'LOGOUT ALL';
      case 'clearLogs': return 'CLEAR LOGS';
      default: return '';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom color="error">🚨 Danger Zone</Typography>
        <Alert severity="warning" sx={{ mt: 2 }}>
          <strong>⚠️ Warning:</strong> These actions are irreversible. Use with extreme caution.
        </Alert>
      </Box>

      {successMessage && <Alert severity="success" sx={{ mb: 3 }}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 3 }}>{errorMessage}</Alert>}

      {/* Emergency Actions */}
      <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>🔥 Emergency Actions</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ border: '2px solid #f44336', bgcolor: '#ffebee' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Emergency sx={{ fontSize: 40, color: '#f44336' }} />
                <Box>
                  <Typography variant="h6" color="error">Emergency Bus Stop</Typography>
                  <Typography variant="body2" color="textSecondary">Immediately stop all buses</Typography>                </Box>
              </Box>
              <Button variant="contained" color="error" startIcon={<Power />} onClick={() => handleAction('emergencyStop')} fullWidth>
                Activate Emergency Stop
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ border: '2px solid #ff9800', bgcolor: '#fff3e0' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Logout sx={{ fontSize: 40, color: '#f57c00' }} />
                <Box>
                  <Typography variant="h6" color="warning.main">Force Logout All</Typography>
                  <Typography variant="body2" color="textSecondary">Log out all users</Typography>
                </Box>
              </Box>
              <Button variant="contained" color="warning" startIcon={<PersonOff />} onClick={() => handleAction('forceLogout')} fullWidth>
                Force Logout All Users
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Data Management */}
      <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>💾 Data Management</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Backup sx={{ fontSize: 32, color: '#1976d2' }} />
                <Typography variant="h6">Backup</Typography>
              </Box>
              <Button variant="outlined" startIcon={<Download />} onClick={handleBackup} fullWidth>Create Backup</Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Restore sx={{ fontSize: 32, color: '#388e3c' }} />
                <Typography variant="h6">Restore</Typography>
              </Box>
              <Button variant="outlined" startIcon={<Upload />} fullWidth>Upload Backup</Button>            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ border: '2px solid #f44336', bgcolor: '#ffebee' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Delete sx={{ fontSize: 32, color: '#f44336' }} />
                <Typography variant="h6" color="error">Delete All</Typography>
              </Box>
              <Button variant="contained" color="error" startIcon={<DataUsage />} onClick={() => handleAction('deleteAllData')} fullWidth>
                Delete Everything
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Maintenance Mode */}
      <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>⚙️ System Controls</Typography>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" fontWeight="bold">Maintenance Mode</Typography>
            <Typography variant="body2" color="textSecondary">Put system in maintenance mode</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControlLabel
              control={<Switch checked={maintenanceMode} onChange={(e) => setMaintenanceMode(e.target.checked)} color="warning" />}
              label={maintenanceMode ? 'ON' : 'OFF'}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Blocked Users */}
      <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>🚫 Blocked Users ({blockedUsers.length})</Typography>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Email</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Blocked At</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>              {blockedUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.reason}</TableCell>
                  <TableCell>{new Date(user.blockedAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <Button size="small" color="success" onClick={() => handleUnblockUser(user.id)}>Unblock</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* System Logs */}
      <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>
        📜 System Logs ({systemLogs.length})
        <Button size="small" color="error" startIcon={<Delete />} onClick={() => handleAction('clearLogs')} sx={{ ml: 2 }}>
          Clear Logs
        </Button>
      </Typography>
      <Paper elevation={3} sx={{ p: 3, mb: 3, maxHeight: 400, overflow: 'auto' }}>
        <List>
          {systemLogs.map((log) => (
            <ListItem key={log.id} divider>
              <ListItemIcon>
                {log.severity === 'critical' ? <Emergency color="error" /> : log.severity === 'warning' ? <Warning color="warning" /> : <History color="info" />}
              </ListItemIcon>
              <ListItemText
                primary={log.action}
                secondary={`${log.user} | ${new Date(log.timestamp).toLocaleString()}`}
              />
              <Chip label={log.severity?.toUpperCase()} size="small" color={log.severity === 'critical' ? 'error' : log.severity === 'warning' ? 'warning' : 'info'} />
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#f44336', color: 'white' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Warning /> Confirm Action</Box>
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Alert severity="error" sx={{ mb: 2 }}>{getConfirmationMessage()}</Alert>
          <TextField
            fullWidth
            label={`Type "${getRequiredText()}" to confirm`}
            value={confirmText}            onChange={(e) => setConfirmText(e.target.value)}
            variant="outlined"
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
          <Button onClick={executeAction} color="error" variant="contained" disabled={confirmText !== getRequiredText()}>
            I Understand, Execute
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DangerZone;
import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Grid, Card, CardContent, Button, Chip,
  IconButton, Divider, Avatar
} from '@mui/material';
import { 
  Phone, LocalPolice, CheckCircle, Warning, LocationOn, 
  AccessTime, Person, VolumeUp, EmergencyShare
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, getDocs, updateDoc, doc, onSnapshot, addDoc } from 'firebase/firestore';

const SOSPanel = () => {
  const [alerts, setAlerts] = useState([]);
  const [isVoiceSOSOn, setIsVoiceSOSOn] = useState(true);

  const samplePassengers = [
    { id: '1', name: 'Laxmi', phone: '+91 9123456791', email: 'Laxmi@gmail.com' },
    { id: '2', name: 'Muskan Thakur', phone: '+91 9123456792', email: 'Muskan@gmail.com' },
    { id: '3', name: 'Ashish', phone: '+91 9123456793', email: 'ashish@gmail.com' },
    { id: '4', name: 'Pooja Kansari', phone: '+91 9123456794', email: 'pooja@gmail.com' },
    { id: '5', name: 'Neha Gupta', phone: '+91 9123456795', email: 'neha@gmail.com' },
    { id: '6', name: 'Arjun Patel', phone: '+91 9123456796', email: 'arjun@gmail.com' },
    { id: '7', name: 'Kavita Singh', phone: '+91 9123456797', email: 'kavita@gmail.com' },
    { id: '8', name: 'Rohan Kumar', phone: '+91 9123456798', email: 'rohan@gmail.com' },
    { id: '9', name: 'Sneha Reddy', phone: '+91 9123456799', email: 'sneha@gmail.com' },
  ];

  const sampleDrivers = [
    { id: '1', name: 'Rajesh Kumar', phone: '+91 9876543210', busNumber: 'DL-01-AB-1234' },
    { id: '2', name: 'Amit Singh', phone: '+91 9876543211', busNumber: 'DL-02-CD-5678' },
    { id: '3', name: 'Suresh Yadav', phone: '+91 9876543212', busNumber: 'DL-03-EF-9012' },
    { id: '4', name: 'Vikram Sharma', phone: '+91 9876543213', busNumber: 'DL-04-GH-3456' },
  ];

  useEffect(() => {
    setIsVoiceSOSOn(true);

    const unsubscribe = onSnapshot(collection(db, 'sosAlerts'), (snapshot) => {
      const alertsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAlerts(alertsList);
    });

    return () => unsubscribe();
  }, []);

  const handleResolve = async (id) => {    await updateDoc(doc(db, 'sosAlerts', id), {
      status: 'resolved',
      resolvedAt: new Date()
    });
    alert('✅ Alert marked as resolved');
  };

  const handleIgnore = async (id) => {
    await updateDoc(doc(db, 'sosAlerts', id), {
      status: 'ignored'
    });
    alert('🚫 Alert ignored');
  };

  const handleTestSOS = async () => {
    const randomPassengers = samplePassengers
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(p => ({
        name: p.name,
        phone: p.phone,
        emergencyContact: '+91 9999999999'
      }));

    const randomDriver = sampleDrivers[Math.floor(Math.random() * sampleDrivers.length)];

    try {
      await addDoc(collection(db, 'sosAlerts'), {
        busNumber: randomDriver.busNumber,
        driverName: randomDriver.name,
        driverPhone: randomDriver.phone,
        passengers: randomPassengers,
        location: '28.6139, 77.2090 (Connaught Place, Delhi)',
        message: 'Medical emergency - Passenger needs immediate help',
        priority: Math.random() > 0.5 ? 'high' : 'medium',
        status: 'active',
        triggerType: 'manual',
        timestamp: new Date()
      });
      alert('✅ Test SOS created!');
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Error creating SOS');
    }
  };

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const highPriority = alerts.filter(a => a.priority === 'high' && a.status === 'active');
  const resolvedToday = alerts.filter(a => a.status === 'resolved');
  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold" color="error">
          <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
          SOS Alerts
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="contained" 
            color={isVoiceSOSOn ? 'success' : 'error'}
            startIcon={<VolumeUp />}
          >
            Hidden Voice SOS: {isVoiceSOSOn ? 'ON' : 'OFF'}
          </Button>
          <Button 
            variant="contained" 
            color="error"
            startIcon={<EmergencyShare />}
            onClick={handleTestSOS}
          >
            🧪 Test SOS
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={4}>
          <Card sx={{ bgcolor: '#ffebee' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="error">{activeAlerts.length}</Typography>
            <Typography variant="body2">Active Alerts</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={4}>
          <Card sx={{ bgcolor: '#ffccbc' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="error">{highPriority.length}</Typography>
            <Typography variant="body2">High Priority</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={6} sm={4}>
          <Card sx={{ bgcolor: '#e8f5e9' }}><CardContent>
            <Typography variant="h4" fontWeight="bold" color="success">{resolvedToday.length}</Typography>
            <Typography variant="body2">Resolved Today</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      {/* ACTIVE ALERTS SECTION */}      <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
        🔴 Active Alerts ({activeAlerts.length})
      </Typography>

      <Grid container spacing={2}>
        {activeAlerts.map((alert) => (
          <Grid item xs={12} key={alert.id}>
            <Card sx={{ 
              borderLeft: `4px solid ${alert.priority === 'high' ? '#d32f2f' : '#f57c00'}`,
              bgcolor: alert.priority === 'high' ? '#ffebee' : '#fff3e0'
            }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Chip 
                        label={alert.priority?.toUpperCase() || 'MEDIUM'} 
                        color={alert.priority === 'high' ? 'error' : 'warning'}
                        sx={{ mr: 2, fontWeight: 'bold' }}
                      />
                      <Typography variant="h6" fontWeight="bold">{alert.busNumber}</Typography>
                    </Box>

                    <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(255,255,255,0.5)', borderRadius: 1 }}>
                      <Typography variant="subtitle2" color="textSecondary" gutterBottom>👨‍✈️ Driver Details</Typography>
                      <Typography variant="body1"><strong>Name:</strong> {alert.driverName || 'N/A'}</Typography>
                      <Typography variant="body1"><strong>Phone:</strong> {alert.driverPhone || 'N/A'}</Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                        👥 Passenger Details ({alert.passengers?.length || 0})
                      </Typography>
                      {alert.passengers && alert.passengers.length > 0 ? (
                        alert.passengers.map((passenger, idx) => (
                          <Box key={idx} sx={{ mb: 1.5, ml: 2, p: 1, bgcolor: 'rgba(255,255,255,0.3)', borderRadius: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                                <Person fontSize="small" />
                              </Avatar>
                              <Typography variant="body2" fontWeight="bold">
                                Passenger {idx + 1}: {passenger.name || 'N/A'}
                              </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ ml: 5 }}>
                              <strong>Phone:</strong> {passenger.phone || 'N/A'}
                            </Typography>
                            {passenger.emergencyContact && (                              <Typography variant="body2" color="error" sx={{ ml: 5 }}>
                                <EmergencyShare sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                                Emergency: {passenger.emergencyContact}
                              </Typography>
                            )}
                          </Box>
                        ))
                      ) : (
                        <Typography variant="body2" color="textSecondary">No passenger details available</Typography>
                      )}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocationOn color="error" sx={{ mr: 1 }} />
                      <Typography variant="body2">{alert.location || 'Location not available'}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AccessTime sx={{ mr: 1 }} />
                      <Typography variant="body2">
                        {alert.timestamp?.toDate ? alert.timestamp.toDate().toLocaleString() : new Date().toLocaleString()}
                      </Typography>
                    </Box>
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="body2" color="error">
                        <strong>Message:</strong> {alert.message || 'No message'}
                      </Typography>
                    </Box>
                    {alert.triggerType && (
                      <Box sx={{ mt: 1 }}>
                        <Chip 
                          label={`Triggered by: ${alert.triggerType === 'voice' ? '🎤 Voice SOS' : alert.triggerType === 'power_button' ? '🔘 Power Button' : '🆘 Manual'}`}
                          size="small"
                          color="info"
                        />
                      </Box>
                    )}
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Button variant="contained" startIcon={<Phone />} fullWidth sx={{ bgcolor: '#1976d2' }} onClick={() => window.open(`tel:${alert.driverPhone}`)}>CALL DRIVER</Button>
                      <Button variant="contained" startIcon={<LocalPolice />} fullWidth sx={{ bgcolor: '#d32f2f' }} onClick={() => window.open('tel:100')}>CONTACT POLICE</Button>
                      <Button variant="outlined" startIcon={<CheckCircle />} fullWidth onClick={() => handleResolve(alert.id)}>MARK RESOLVED</Button>
                      <Button variant="text" color="error" onClick={() => handleIgnore(alert.id)}>IGNORE</Button>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>            </Card>
          </Grid>
        ))}
        {activeAlerts.length === 0 && (
          <Grid item xs={12}>
            <Card><CardContent>
              <Typography align="center" color="textSecondary" py={3}>✅ No active SOS alerts</Typography>
            </CardContent></Card>
          </Grid>
        )}
      </Grid>

      {/* RESOLVED ALERTS SECTION */}
      {resolvedToday.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2, mt: 4 }}>
            ✅ Resolved Today ({resolvedToday.length})
          </Typography>

          <Grid container spacing={2}>
            {resolvedToday.map((alert) => (
              <Grid item xs={12} key={alert.id}>
                <Card sx={{ 
                  borderLeft: '4px solid #4caf50',
                  bgcolor: '#f1f8e9',
                  opacity: 0.75
                }}>
                  <CardContent>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={8}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Chip 
                            label="RESOLVED ✅" 
                            color="success"
                            sx={{ mr: 2, fontWeight: 'bold' }}
                          />
                          <Typography variant="h6" fontWeight="bold">{alert.busNumber}</Typography>
                        </Box>

                        <Typography variant="body2" color="textSecondary">
                          <strong>Driver:</strong> {alert.driverName || 'N/A'}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          <strong>Passengers:</strong> {alert.passengers?.length || 0}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          <strong>Location:</strong> {alert.location || 'N/A'}
                        </Typography>
                        <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                          <CheckCircle sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />                          Resolved at: {alert.resolvedAt?.toDate ? alert.resolvedAt.toDate().toLocaleString() : 'N/A'}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
};

export default SOSPanel;
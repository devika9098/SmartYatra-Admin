import React, { useState, useEffect } from 'react';
import { 
  Box, Paper, Typography, Grid, Chip, Card, CardContent, 
  Tabs, Tab, List, ListItem, ListItemIcon, ListItemText, 
  Divider, Button, IconButton
} from '@mui/material';
import { LoadScript, GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
import { 
  DirectionsBus, Warning, People, LocationOn, Speed, 
  Phone, Navigation, AccessTime, LocalPolice, CheckCircle
} from '@mui/icons-material';
import { db } from '../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';

const LiveMap = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedBus, setSelectedBus] = useState(null);
  const [buses, setBuses] = useState([]);
  const [sosAlerts, setSosAlerts] = useState([]);
  const [mapLoaded, setMapLoaded] = useState(false);

  const sampleBuses = [
    { id: '1', busNumber: 'DL-01-AB-1234', driver: 'Rajesh Kumar', driverPhone: '+91 9876543210', location: { lat: 28.6139, lng: 77.2090 }, status: 'moving', speed: 45, passengers: 32, route: 'Route 8A', lastUpdate: 'Just now', passengerList: [{ name: 'Laxmi', phone: '+91 9123456791' }, { name: 'Muskan Thakur', phone: '+91 9123456792' }] },
    { id: '2', busNumber: 'DL-02-CD-5678', driver: 'Amit Singh', driverPhone: '+91 9876543211', location: { lat: 28.5355, lng: 77.3910 }, status: 'moving', speed: 38, passengers: 28, route: 'Route 12B', lastUpdate: '1 min ago', passengerList: [{ name: 'Ashish', phone: '+91 9123456793' }] },
    { id: '3', busNumber: 'DL-03-EF-9012', driver: 'Suresh Yadav', driverPhone: '+91 9876543212', location: { lat: 28.5244, lng: 77.1855 }, status: 'stopped', speed: 0, passengers: 45, route: 'Route 15C', lastUpdate: '2 mins ago', passengerList: [{ name: 'Pooja Kansari', phone: '+91 9123456794' }, { name: 'Neha Gupta', phone: '+91 9123456795' }] },
    { id: '4', busNumber: 'DL-04-GH-3456', driver: 'Vikram Sharma', driverPhone: '+91 9876543213', location: { lat: 28.7041, lng: 77.1025 }, status: 'moving', speed: 40, passengers: 38, route: 'Route 20D', lastUpdate: 'Just now', passengerList: [{ name: 'Arjun Patel', phone: '+91 9123456796' }] },
    { id: '5', busNumber: 'DL-05-IJ-7890', driver: 'Ramesh Chandra', driverPhone: '+91 9876543214', location: { lat: 28.4595, lng: 77.0266 }, status: 'maintenance', speed: 0, passengers: 0, route: 'Route 25E', lastUpdate: '5 mins ago', passengerList: [] },
    { id: '6', busNumber: 'DL-06-KL-2345', driver: 'Dinesh Kumar', driverPhone: '+91 9876543215', location: { lat: 28.6692, lng: 77.4538 }, status: 'stopped', speed: 0, passengers: 22, route: 'Route 30F', lastUpdate: '3 mins ago', passengerList: [{ name: 'Kavita Singh', phone: '+91 9123456797' }] },
    { id: '7', busNumber: 'DL-07-MN-6789', driver: 'Prakash Verma', driverPhone: '+91 9876543216', location: { lat: 28.4089, lng: 77.3178 }, status: 'moving', speed: 35, passengers: 40, route: 'Route 35G', lastUpdate: 'Just now', passengerList: [{ name: 'Rohan Kumar', phone: '+91 9123456798' }, { name: 'Sneha Reddy', phone: '+91 9123456799' }] },
    { id: '8', busNumber: 'DL-08-OP-0123', driver: 'Sanjay Gupta', driverPhone: '+91 9876543217', location: { lat: 28.6139, lng: 77.2090 }, status: 'maintenance', speed: 0, passengers: 0, route: 'Route 40H', lastUpdate: '10 mins ago', passengerList: [] },
    { id: '9', busNumber: 'DL-09-QR-4567', driver: 'Manoj Tiwari', driverPhone: '+91 9876543218', location: { lat: 28.5706, lng: 77.3272 }, status: 'moving', speed: 48, passengers: 35, route: 'Route 45I', lastUpdate: 'Just now', passengerList: [{ name: 'Laxmi', phone: '+91 9123456791' }] },
    { id: '10', busNumber: 'DL-10-ST-8901', driver: 'Ravi Shankar', driverPhone: '+91 9876543219', location: { lat: 28.6304, lng: 77.2177 }, status: 'stopped', speed: 0, passengers: 18, route: 'Route 50J', lastUpdate: '4 mins ago', passengerList: [] },
    { id: '11', busNumber: 'DL-11-UV-2345', driver: 'Arun Kumar', driverPhone: '+91 9876543220', location: { lat: 28.6562, lng: 77.2410 }, status: 'moving', speed: 43, passengers: 30, route: 'Route 55K', lastUpdate: 'Just now', passengerList: [{ name: 'Muskan Thakur', phone: '+91 9123456792' }] },
    { id: '12', busNumber: 'DL-12-WX-6789', driver: 'Sunil Yadav', driverPhone: '+91 9876543221', location: { lat: 28.5921, lng: 77.2297 }, status: 'moving', speed: 39, passengers: 36, route: 'Route 60L', lastUpdate: '1 min ago', passengerList: [{ name: 'Ashish', phone: '+91 9123456793' }, { name: 'Pooja Kansari', phone: '+91 9123456794' }] },
    { id: '13', busNumber: 'DL-13-YZ-0123', driver: 'Pankaj Singh', driverPhone: '+91 9876543222', location: { lat: 28.6289, lng: 77.2065 }, status: 'stopped', speed: 0, passengers: 20, route: 'Route 65M', lastUpdate: '2 mins ago', passengerList: [] },
    { id: '14', busNumber: 'DL-14-AB-4567', driver: 'Deepak Sharma', driverPhone: '+91 9876543223', location: { lat: 28.6448, lng: 77.2167 }, status: 'moving', speed: 41, passengers: 33, route: 'Route 70N', lastUpdate: 'Just now', passengerList: [{ name: 'Neha Gupta', phone: '+91 9123456795' }] },
    { id: '15', busNumber: 'DL-15-CD-8901', driver: 'Mukesh Kumar', driverPhone: '+91 9876543224', location: { lat: 28.6139, lng: 77.2090 }, status: 'maintenance', speed: 0, passengers: 0, route: 'Route 75O', lastUpdate: '15 mins ago', passengerList: [] },
    { id: '16', busNumber: 'DL-16-EF-2345', driver: 'Rakesh Verma', driverPhone: '+91 9876543225', location: { lat: 28.6512, lng: 77.2315 }, status: 'moving', speed: 44, passengers: 37, route: 'Route 80P', lastUpdate: 'Just now', passengerList: [{ name: 'Arjun Patel', phone: '+91 9123456796' }] },
    { id: '17', busNumber: 'DL-17-GH-6789', driver: 'Sachin Gupta', driverPhone: '+91 9876543226', location: { lat: 28.6195, lng: 77.2088 }, status: 'stopped', speed: 0, passengers: 25, route: 'Route 85Q', lastUpdate: '3 mins ago', passengerList: [{ name: 'Kavita Singh', phone: '+91 9123456797' }, { name: 'Rohan Kumar', phone: '+91 9123456798' }] },
    { id: '18', busNumber: 'DL-18-IJ-0123', driver: 'Ashok Kumar', driverPhone: '+91 9876543227', location: { lat: 28.6378, lng: 77.2273 }, status: 'moving', speed: 46, passengers: 31, route: 'Route 90R', lastUpdate: 'Just now', passengerList: [] },
    { id: '19', busNumber: 'DL-19-KL-4567', driver: 'Naveen Singh', driverPhone: '+91 9876543228', location: { lat: 28.6221, lng: 77.2197 }, status: 'moving', speed: 37, passengers: 29, route: 'Route 95S', lastUpdate: '1 min ago', passengerList: [{ name: 'Sneha Reddy', phone: '+91 9123456799' }] },
    { id: '20', busNumber: 'DL-20-MN-8901', driver: 'Pawan Kumar', driverPhone: '+91 9876543229', location: { lat: 28.6467, lng: 77.2344 }, status: 'stopped', speed: 0, passengers: 17, route: 'Route 100T', lastUpdate: '5 mins ago', passengerList: [] },
    { id: '21', busNumber: 'DL-21-OP-2345', driver: 'Vinod Sharma', driverPhone: '+91 9876543230', location: { lat: 28.6089, lng: 77.2156 }, status: 'moving', speed: 42, passengers: 34, route: 'Route 105U', lastUpdate: 'Just now', passengerList: [{ name: 'Laxmi', phone: '+91 9123456791' }, { name: 'Muskan Thakur', phone: '+91 9123456792' }] },
    { id: '22', busNumber: 'DL-22-QR-6789', driver: 'Hemant Yadav', driverPhone: '+91 9876543231', location: { lat: 28.6139, lng: 77.2090 }, status: 'maintenance', speed: 0, passengers: 0, route: 'Route 110V', lastUpdate: '20 mins ago', passengerList: [] },
    { id: '23', busNumber: 'DL-23-ST-0123', driver: 'Kamal Singh', driverPhone: '+91 9876543232', location: { lat: 28.6334, lng: 77.2234 }, status: 'moving', speed: 40, passengers: 39, route: 'Route 115W', lastUpdate: 'Just now', passengerList: [{ name: 'Ashish', phone: '+91 9123456793' }] },
    { id: '24', busNumber: 'DL-24-UV-4567', driver: 'Lalit Kumar', driverPhone: '+91 9876543233', location: { lat: 28.6156, lng: 77.2112 }, status: 'stopped', speed: 0, passengers: 21, route: 'Route 120X', lastUpdate: '2 mins ago', passengerList: [{ name: 'Pooja Kansari', phone: '+91 9123456794' }] },
  ];

  const sampleSOS = [
    { id: '1', busNumber: 'DL-03-EF-9012', driver: 'Suresh Yadav', driverPhone: '+91 9876543212', location: 'Connaught Place, Delhi', type: 'medical', message: 'Medical emergency - Passenger needs help', time: '2 mins ago', status: 'active', coordinates: { lat: 28.5244, lng: 77.1855 }, passengers: [{ name: 'Pooja Kansari', phone: '+91 9123456794', emergencyContact: '+91 9999999999' }] },    { id: '2', busNumber: 'DL-08-OP-0123', driver: 'Sanjay Gupta', driverPhone: '+91 9876543217', location: 'Karol Bagh, Delhi', type: 'safety', message: 'Suspicious activity detected', time: '5 mins ago', status: 'active', coordinates: { lat: 28.6139, lng: 77.2090 }, passengers: [] },
  ];

  useEffect(() => {
    const unsubscribeBuses = onSnapshot(collection(db, 'buses'), (snapshot) => {
      if (!snapshot.empty) {
        const busesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBuses(busesList);
      } else {
        setBuses(sampleBuses);
      }
    });
    const unsubscribeSOS = onSnapshot(collection(db, 'sosAlerts'), (snapshot) => {
      if (!snapshot.empty) {
        const sosList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSosAlerts(sosList.filter(s => s.status === 'active'));
      } else {
        setSosAlerts(sampleSOS);
      }
    });
    return () => { unsubscribeBuses(); unsubscribeSOS(); };
  }, []);

  const containerStyle = { width: '100%', height: '500px' };
  const center = { lat: 28.6139, lng: 77.2090 };
  const apiKey = "AIzaSyARVpoPwRSaO3OXruKi_oOXX-ypFSF3sUg";

  const getBusIcon = (status) => {
    const colors = {
      moving: 'http://maps.google.com/mapfiles/ms/icons/green-dot.png',
      stopped: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
      maintenance: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
    };
    return {
      url: colors[status] || colors.stopped,
      scaledSize: new window.google.maps.Size(40, 40)
    };
  };

  const getSOSIcon = () => ({
    url: 'http://maps.google.com/mapfiles/ms/icons/purple-dot.png',
    scaledSize: new window.google.maps.Size(40, 40)
  });

  const movingBuses = buses.filter(b => b.status === 'moving').length;
  const stoppedBuses = buses.filter(b => b.status === 'stopped').length;
  const maintenanceBuses = buses.filter(b => b.status === 'maintenance').length;

  return (
    <Box>      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>🗺️ Live Bus Tracking</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h4" fontWeight="bold" color="primary">{buses.length}</Typography><Typography variant="body2">Total Buses</Typography></CardContent></Card></Grid>
          <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h4" fontWeight="bold" color="success.main">{movingBuses}</Typography><Typography variant="body2">Moving</Typography></CardContent></Card></Grid>
          <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h4" fontWeight="bold" color="warning.main">{stoppedBuses}</Typography><Typography variant="body2">Stopped</Typography></CardContent></Card></Grid>
          <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#ffebee' }}><CardContent><Typography variant="h4" fontWeight="bold" color="error">{maintenanceBuses}</Typography><Typography variant="body2">Maintenance</Typography></CardContent></Card></Grid>
        </Grid>
      </Box>

      <Tabs value={activeTab} onChange={(e, val) => setActiveTab(val)} sx={{ mb: 3 }}>
        <Tab label="🗺️ Map" /><Tab label={`🚨 SOS (${sosAlerts.length})`} /><Tab label="🚌 All Buses" />
      </Tabs>

      {activeTab === 0 && (
        <Paper elevation={3} sx={{ p: 2 }}>
          <LoadScript googleMapsApiKey={apiKey} onLoad={() => setMapLoaded(true)} onError={(err) => { console.error('Map Error:', err); setMapLoaded(false); }}>
            <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={11}>
              {buses.map((bus) => (<Marker key={`bus-${bus.id}`} position={bus.location} icon={getBusIcon(bus.status)} onClick={() => setSelectedBus(bus)} />))}
              {sosAlerts.map((alert) => (<Marker key={`sos-${alert.id}`} position={alert.coordinates || center} icon={getSOSIcon()} onClick={() => setSelectedBus({ ...alert, isSOS: true })} />))}
              
              {selectedBus && !selectedBus.isSOS && (
                <InfoWindow position={selectedBus.location} onCloseClick={() => setSelectedBus(null)}>
                  <div>
                    <Box sx={{ minWidth: '250px', p: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h6" fontWeight="bold">{selectedBus.busNumber}</Typography>
                        <Chip label={selectedBus.status} size="small" color={selectedBus.status === 'moving' ? 'success' : selectedBus.status === 'maintenance' ? 'error' : 'warning'} />
                      </Box>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2" sx={{ mb: 0.5 }}><strong>👨‍✈️ Driver:</strong> {selectedBus.driver}</Typography>
                      <Typography variant="body2" sx={{ mb: 0.5 }}><strong>📞 Phone:</strong> {selectedBus.driverPhone}</Typography>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2" sx={{ mb: 0.5 }}><strong>🛣️ Route:</strong> {selectedBus.route}</Typography>
                      <Divider sx={{ my: 1 }} />
                      <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                        <Typography variant="body2"><strong>🚀 Speed:</strong> {selectedBus.speed} km/h</Typography>
                        <Typography variant="body2"><strong>👥 Passengers:</strong> {selectedBus.passengers}</Typography>
                      </Box>
                      {selectedBus.passengerList?.length > 0 && (
                        <><Typography variant="body2" sx={{ mb: 0.5 }}><strong>👤 Passengers:</strong></Typography>
                          {selectedBus.passengerList.map((p, idx) => (<Typography key={idx} variant="caption" display="block">• {p.name} ({p.phone})</Typography>))}</>
                      )}
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="caption" color="textSecondary"><AccessTime fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />Updated: {selectedBus.lastUpdate}</Typography>
                      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                        <Button size="small" variant="contained" startIcon={<Phone />} sx={{ bgcolor: '#1976d2' }} onClick={() => window.open(`tel:${selectedBus.driverPhone}`)}>Call</Button>
                        <Button size="small" variant="outlined" startIcon={<Navigation />} onClick={() => window.open(`https://maps.google.com/?q=${selectedBus.location?.lat},${selectedBus.location?.lng}`, '_blank')}>Navigate</Button>
                      </Box>
                    </Box>                  </div>
                </InfoWindow>
              )}

              {selectedBus?.isSOS && (
                <InfoWindow position={selectedBus.coordinates || center} onCloseClick={() => setSelectedBus(null)}>
                  <div>
                    <Box sx={{ minWidth: '280px', p: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Warning color="error" /><Typography variant="h6" fontWeight="bold" color="error">🚨 SOS ALERT</Typography></Box>
                      <Chip label={selectedBus.type?.toUpperCase()} color="error" size="small" sx={{ mb: 1 }} />
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2"><strong>🚌 Bus:</strong> {selectedBus.busNumber}</Typography>
                      <Typography variant="body2"><strong>👨‍✈️ Driver:</strong> {selectedBus.driver}</Typography>
                      <Typography variant="body2"><strong>📞 Phone:</strong> {selectedBus.driverPhone}</Typography>
                      <Typography variant="body2"><strong>📍 Location:</strong> {selectedBus.location}</Typography>
                      <Typography variant="body2" color="error" sx={{ my: 1 }}><strong>⚠️ {selectedBus.message}</strong></Typography>
                      {selectedBus.passengers?.length > 0 && (
                        <><Typography variant="body2"><strong>👥 Passengers:</strong></Typography>
                          {selectedBus.passengers.map((p, idx) => (<Box key={idx} sx={{ ml: 2 }}><Typography variant="body2">• {p.name}</Typography><Typography variant="caption">📞 {p.phone}</Typography>{p.emergencyContact && <Typography variant="caption" color="error"> 🚨 {p.emergencyContact}</Typography>}</Box>))}</>
                      )}
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 1 }}><AccessTime fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />{selectedBus.time}</Typography>
                      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                        <Button size="small" variant="contained" startIcon={<Phone />} sx={{ bgcolor: '#1976d2' }} onClick={() => window.open(`tel:${selectedBus.driverPhone}`)}>Call Driver</Button>
                        <Button size="small" variant="contained" startIcon={<LocalPolice />} sx={{ bgcolor: '#d32f2f' }} onClick={() => window.open('tel:100')}>Police</Button>
                      </Box>
                    </Box>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
          {!mapLoaded && <Box sx={{ p: 4, textAlign: 'center' }}><Typography>🔄 Loading Map...</Typography></Box>}
        </Paper>
      )}

      {activeTab === 1 && (
        <Grid container spacing={2}>
          {sosAlerts.map((alert) => (
            <Grid item xs={12} key={alert.id}>
              <Paper sx={{ p: 2, bgcolor: '#ffebee', borderLeft: '4px solid #d32f2f' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <Box>
                    <Typography variant="h6" color="error" fontWeight="bold">🚨 {alert.type?.toUpperCase()} ALERT</Typography>
                    <Typography><strong>Bus:</strong> {alert.busNumber} - {alert.driver}</Typography>
                    <Typography><strong>Location:</strong> {alert.location}</Typography>
                    <Typography color="error"><strong>Message:</strong> {alert.message}</Typography>
                    {alert.passengers?.length > 0 && (
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body2"><strong>Passengers:</strong></Typography>
                        {alert.passengers.map((p, idx) => (<Typography key={idx} variant="body2">• {p.name} - {p.phone}</Typography>))}                      </Box>
                    )}
                    <Typography variant="caption" color="textSecondary">{alert.time}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="contained" startIcon={<Phone />} sx={{ bgcolor: '#1976d2' }} onClick={() => window.open(`tel:${alert.driverPhone}`)}>Call</Button>
                    <Button size="small" variant="contained" startIcon={<CheckCircle />} sx={{ bgcolor: '#4caf50' }}>Resolve</Button>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          ))}
          {sosAlerts.length === 0 && <Typography align="center" color="textSecondary" py={3}>✅ No active SOS alerts</Typography>}
        </Grid>
      )}

      {activeTab === 2 && (
        <List>
          {buses.map((bus) => (
            <ListItem key={bus.id} sx={{ borderBottom: '1px solid #eee' }}>
              <ListItemIcon>
                <DirectionsBus color={bus.status === 'moving' ? 'success' : bus.status === 'maintenance' ? 'error' : 'warning'} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography fontWeight="bold">{bus.busNumber}</Typography>
                    <Chip label={bus.status} size="small" color={bus.status === 'moving' ? 'success' : bus.status === 'maintenance' ? 'error' : 'warning'} />
                  </Box>
                }
                secondary={
                  <>
                    <Typography component="span">{bus.driver} • {bus.route}</Typography>
                    <br />
                    <Typography component="span" color="textSecondary">
                      <Speed fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                      {bus.speed} km/h • 
                      <People fontSize="small" sx={{ verticalAlign: 'middle', mx: 0.5 }} />
                      {bus.passengers} passengers
                    </Typography>
                  </>
                }
              />
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton size="small" color="primary" onClick={() => { setSelectedBus(bus); setActiveTab(0); }}>
                  <LocationOn />
                </IconButton>
                <IconButton size="small" color="success" onClick={() => window.open(`tel:${bus.driverPhone}`)}>
                  <Phone />
                </IconButton>
              </Box>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default LiveMap;
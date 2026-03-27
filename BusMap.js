import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Chip } from '@mui/material';
import { DirectionsBus } from '@mui/icons-material';

const BusMap = () => {
  const [buses] = useState([
    { id: '1', busNumber: 'DL-01-AB-1234', driver: 'Rajesh Kumar', status: 'moving', speed: 45 },
    { id: '2', busNumber: 'DL-02-CD-5678', driver: 'Amit Singh', status: 'stopped', speed: 0 },
    { id: '3', busNumber: 'DL-03-EF-9012', driver: 'Suresh Yadav', status: 'moving', speed: 38 },
  ]);

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        🚌 Live Bus Tracking
      </Typography>
      
      <Paper elevation={3} sx={{ p: 3, bgcolor: '#f5f5f5' }}>
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <DirectionsBus sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="textSecondary">
            Live Map Coming Soon
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Google Maps API configuration pending
          </Typography>
        </Box>
      </Paper>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          📋 Active Buses: {buses.length}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
          {buses.map((bus) => (
            <Paper key={bus.id} elevation={2} sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DirectionsBus color="primary" />
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    {bus.busNumber}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {bus.driver}
                  </Typography>
                </Box>
              </Box>
              <Chip 
                label={bus.status}
                size="small"
                sx={{ mt: 1 }}
                color={bus.status === 'moving' ? 'success' : 'warning'}
              />
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default BusMap;
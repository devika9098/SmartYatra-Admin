import React, { useState, useEffect } from 'react';
import { Snackbar, Alert, Box, Typography } from '@mui/material';
import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore';

const HiddenVoiceSOS = () => {
  const [powerPressCount, setPowerPressCount] = useState(0);
  const [lastPressTime, setLastPressTime] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [isListening, setIsListening] = useState(true);

  const samplePassengers = [
    { name: 'Laxmi', phone: '+91 9123456791', emergencyContact: '+91 9999999999' },
    { name: 'Muskan Thakur', phone: '+91 9123456792', emergencyContact: '+91 9999999998' },
    { name: 'Ashish', phone: '+91 9123456793', emergencyContact: '+91 9999999997' },
    { name: 'Pooja Kansari', phone: '+91 9123456794', emergencyContact: '+91 9999999996' },
  ];

  const sampleDrivers = [
    { name: 'Rajesh Kumar', phone: '+91 9876543210', busNumber: 'DL-01-AB-1234' },
    { name: 'Amit Singh', phone: '+91 9876543211', busNumber: 'DL-02-CD-5678' },
  ];

  // Power Button Detection (3x ESC in 2 seconds)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - lastPressTime < 2000) {
          const newCount = powerPressCount + 1;
          setPowerPressCount(newCount);
          if (newCount >= 3) {
            triggerSOS('power_button');
            setPowerPressCount(0);
          }
        } else {
          setPowerPressCount(1);
        }
        setLastPressTime(now);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [powerPressCount, lastPressTime]);

  // Voice Detection
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();      
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
        if (transcript.includes('help me') || transcript.includes('emergency') || transcript.includes('bachao')) {
          triggerSOS('voice');
        }
      };

      recognition.start();
      setIsListening(true);
      return () => recognition.stop();
    }
  }, []);

  const triggerSOS = async (triggerType) => {
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const randomDriver = sampleDrivers[Math.floor(Math.random() * sampleDrivers.length)];
      const randomPassengers = samplePassengers.sort(() => 0.5 - Math.random()).slice(0, 3);

      await addDoc(collection(db, 'sosAlerts'), {
        busNumber: randomDriver.busNumber,
        driverName: randomDriver.name,
        driverPhone: randomDriver.phone,
        passengers: randomPassengers,
        location: `${position.coords.latitude}, ${position.coords.longitude}`,
        message: `Hidden SOS triggered via ${triggerType === 'voice' ? 'voice command' : 'power button'}`,
        priority: 'high',
        status: 'active',
        triggerType: triggerType,
        timestamp: new Date()
      });

      setShowAlert(true);
      if (navigator.vibrate) navigator.vibrate([500, 200, 500, 200, 500]);
    } catch (error) {
      console.error('Error triggering SOS:', error);
    }
  };

  return (
    <>
      <Box sx={{ position: 'fixed', bottom: 10, right: 10, opacity: 0.3, pointerEvents: 'none', zIndex: 9999 }}>        <Typography variant="caption" sx={{ color: isListening ? 'success.main' : 'error.main' }}>
          {isListening ? '🎤 Voice SOS: ON' : '🔇 Voice SOS: OFF'}
        </Typography>
      </Box>
      <Snackbar 
        open={showAlert} 
        autoHideDuration={6000} 
        onClose={() => setShowAlert(false)} 
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>🚨 SOS Sent Successfully! Help is on the way!</Alert>
      </Snackbar>
    </>
  );
};

export default HiddenVoiceSOS;
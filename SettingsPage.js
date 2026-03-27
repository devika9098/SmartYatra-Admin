import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Switch, TextField, Button, 
  Divider, Alert, Select, MenuItem, FormControl, InputLabel,
  Chip, Avatar, IconButton, Tooltip
} from '@mui/material';
import { 
  Save, NotificationsActive, Security, Payment, ColorLens,
  Person, DirectionsBus, Email, Api, Backup, Palette, Upload,
  Delete, Download, Help
} from '@mui/icons-material';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    // === EXISTING SETTINGS (UNCHANGED) ===
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    sosAlerts: true,
    
    // System
    autoDispatch: true,
    realTimeTracking: true,
    maintenanceMode: false,
    
    // Pricing
    baseFare: 10,
    perKmRate: 2.5,
    flashPricing: false,
    
    // Security
    twoFactorAuth: false,
    sessionTimeout: 30,

    // === NEW SETTINGS ADDED ===
    // Profile
    adminName: 'Admin User',
    adminEmail: 'admin@smartyatra.com',
    adminPhone: '+91 9876543210',
    companyName: 'SmartYatra Pvt Ltd',
    
    // Bus Configuration
    defaultSeats: 40,
    acEnabled: true,
    wifiAvailable: true,
    chargingPoints: true,
    
    // Route Management
    defaultRoute: 'Route 8A',    peakStart: '08:00',
    peakEnd: '10:00',
    holidayMode: false,
    
    // Payment
    paymentGateway: 'Razorpay',
    refundPolicy: '24 hours',
    cancellationCharge: 10,
    walletEnabled: true,
    
    // Templates
    bookingTemplate: 'Thank you for booking! Bus: {busNumber}, Time: {time}',
    sosTemplate: '🚨 SOS Alert from {busNumber} at {location}',
    
    // API Keys
    googleMapsKey: 'AIzaSy***',
    smsGatewayKey: 'SMS_***',
    weatherApiKey: 'WX_***',
    
    // Backup
    autoBackup: true,
    backupFrequency: 'daily',
    
    // Theme
    darkMode: false,
    primaryColor: '#1976d2',
    fontSize: 'medium',
  });

  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState('notifications');

  const handleToggle = (field) => {
    setSettings({ ...settings, [field]: !settings[field] });
  };

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    // Save to Firebase/Backend here
    console.log('Saving settings:', settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const sections = [
    { id: 'notifications', label: '🔔 Notifications', icon: <NotificationsActive /> },
    { id: 'system', label: '⚙️ System', icon: <Security /> },    { id: 'pricing', label: '💰 Pricing', icon: <Payment /> },
    { id: 'security', label: '🔒 Security', icon: <Security /> },
    { id: 'profile', label: '👤 Profile', icon: <Person /> },
    { id: 'bus', label: '🚌 Bus Config', icon: <DirectionsBus /> },
    { id: 'route', label: '🗺️ Routes', icon: <DirectionsBus /> },
    { id: 'payment', label: '💳 Payment', icon: <Payment /> },
    { id: 'templates', label: '📧 Templates', icon: <Email /> },
    { id: 'api', label: '🔌 API Keys', icon: <Api /> },
    { id: 'backup', label: '💾 Backup', icon: <Backup /> },
    { id: 'theme', label: '🎨 Theme', icon: <Palette /> },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>⚙️ System Settings</Typography>
          <Typography variant="body2" color="textSecondary">Configure your SmartYatra admin panel</Typography>
        </Box>
        <Button variant="contained" startIcon={<Save />} onClick={handleSave} sx={{ bgcolor: '#1976d2' }}>
          Save All Changes
        </Button>
      </Box>

      {saved && <Alert severity="success" sx={{ mb: 3 }}>✅ Settings saved successfully!</Alert>}

      <Grid container spacing={3}>
        {/* Left Sidebar - Section Navigation */}
        <Grid item xs={12} md={3}>
          <Paper elevation={2} sx={{ p: 2, position: 'sticky', top: 20, maxHeight: '80vh', overflow: 'auto' }}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>SECTIONS</Typography>
            {sections.map((section) => (
              <Button
                key={section.id}
                fullWidth
                onClick={() => {
                  setActiveSection(section.id);
                  document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  justifyContent: 'flex-start',
                  gap: 1,
                  mb: 0.5,
                  bgcolor: activeSection === section.id ? '#e3f2fd' : 'transparent',
                  color: activeSection === section.id ? '#1976d2' : 'text.primary',
                  '&:hover': { bgcolor: '#e3f2fd' }
                }}
              >
                {section.icon}                <Typography variant="body2">{section.label}</Typography>
              </Button>
            ))}
          </Paper>
        </Grid>

        {/* Right Content - Settings Sections */}
        <Grid item xs={12} md={9}>
          <Grid container spacing={3}>

            {/* === EXISTING SECTIONS (UNCHANGED) === */}
            
            {/* Notifications Settings */}
            <Grid item xs={12} id="notifications">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <NotificationsActive sx={{ color: '#1976d2' }} />
                  <Typography variant="h6">🔔 Notifications</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ mb: 2 }}>
                  {['emailNotifications', 'smsNotifications', 'pushNotifications', 'sosAlerts'].map((field) => (
                    <Box key={field} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box>
                        <Typography variant="body1">{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {field === 'emailNotifications' && 'Receive email alerts'}
                          {field === 'smsNotifications' && 'Receive SMS alerts'}
                          {field === 'pushNotifications' && 'Browser push notifications'}
                          {field === 'sosAlerts' && 'Emergency notifications'}
                        </Typography>
                      </Box>
                      <Switch checked={settings[field]} onChange={() => handleToggle(field)} color={field === 'sosAlerts' ? 'error' : 'primary'} />
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>

            {/* System Settings */}
            <Grid item xs={12} id="system">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Security sx={{ color: '#388e3c' }} />
                  <Typography variant="h6">⚙️ System</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ mb: 2 }}>
                  {['autoDispatch', 'realTimeTracking', 'maintenanceMode'].map((field) => (
                    <Box key={field} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>                      <Box>
                        <Typography variant="body1">{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {field === 'autoDispatch' && 'Automatic bus assignment'}
                          {field === 'realTimeTracking' && 'Live bus tracking'}
                          {field === 'maintenanceMode' && 'System under maintenance'}
                        </Typography>
                      </Box>
                      <Switch checked={settings[field]} onChange={() => handleToggle(field)} color={field === 'maintenanceMode' ? 'warning' : 'primary'} />
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>

            {/* Pricing Settings */}
            <Grid item xs={12} id="pricing">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Payment sx={{ color: '#f57c00' }} />
                  <Typography variant="h6">💰 Pricing</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ mb: 2 }}>
                  <TextField fullWidth label="Base Fare (₹)" type="number" value={settings.baseFare} onChange={(e) => handleChange('baseFare', parseFloat(e.target.value))} sx={{ mb: 2 }} />
                  <TextField fullWidth label="Per KM Rate (₹)" type="number" value={settings.perKmRate} onChange={(e) => handleChange('perKmRate', parseFloat(e.target.value))} sx={{ mb: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body1">Flash Pricing</Typography>
                      <Typography variant="caption" color="textSecondary">Dynamic pricing during peak hours</Typography>
                    </Box>
                    <Switch checked={settings.flashPricing} onChange={() => handleToggle('flashPricing')} color="warning" />
                  </Box>
                </Box>
              </Paper>
            </Grid>

            {/* Security Settings */}
            <Grid item xs={12} id="security">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Security sx={{ color: '#d32f2f' }} />
                  <Typography variant="h6">🔒 Security</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box>
                      <Typography variant="body1">Two-Factor Auth</Typography>
                      <Typography variant="caption" color="textSecondary">Extra security layer</Typography>                    </Box>
                    <Switch checked={settings.twoFactorAuth} onChange={() => handleToggle('twoFactorAuth')} color="error" />
                  </Box>
                  <TextField fullWidth label="Session Timeout (minutes)" type="number" value={settings.sessionTimeout} onChange={(e) => handleChange('sessionTimeout', parseInt(e.target.value))} />
                </Box>
              </Paper>
            </Grid>

            {/* === NEW SECTIONS ADDED === */}

            {/* Profile Settings */}
            <Grid item xs={12} id="profile">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Person sx={{ color: '#9c27b0' }} />
                  <Typography variant="h6">👤 Profile Settings</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Admin Name" value={settings.adminName} onChange={(e) => handleChange('adminName', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Admin Email" type="email" value={settings.adminEmail} onChange={(e) => handleChange('adminEmail', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Admin Phone" value={settings.adminPhone} onChange={(e) => handleChange('adminPhone', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Company Name" value={settings.companyName} onChange={(e) => handleChange('companyName', e.target.value)} />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="outlined" startIcon={<Upload />} component="label">
                      Upload Profile Photo
                      <input type="file" hidden />
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Bus Configuration */}
            <Grid item xs={12} id="bus">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <DirectionsBus sx={{ color: '#00acc1' }} />
                  <Typography variant="h6">🚌 Bus Configuration</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Default Seats" type="number" value={settings.defaultSeats} onChange={(e) => handleChange('defaultSeats', parseInt(e.target.value))} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Bus Type</InputLabel>
                      <Select value="semi-deluxe" label="Bus Type">
                        <MenuItem value="ordinary">Ordinary</MenuItem>
                        <MenuItem value="semi-deluxe">Semi-Deluxe</MenuItem>
                        <MenuItem value="deluxe">Deluxe</MenuItem>
                        <MenuItem value="volvo">Volvo AC</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  {['acEnabled', 'wifiAvailable', 'chargingPoints'].map((field) => (
                    <Grid item xs={12} sm={4} key={field}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                        <Typography variant="body2">{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Typography>
                        <Switch checked={settings[field]} onChange={() => handleToggle(field)} size="small" />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>

            {/* Route Management */}
            <Grid item xs={12} id="route">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <DirectionsBus sx={{ color: '#7b1fa2' }} />
                  <Typography variant="h6">🗺️ Route Management</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Default Route</InputLabel>
                      <Select value={settings.defaultRoute} label="Default Route" onChange={(e) => handleChange('defaultRoute', e.target.value)}>
                        <MenuItem value="Route 8A">Route 8A</MenuItem>
                        <MenuItem value="Route 12B">Route 12B</MenuItem>
                        <MenuItem value="Route 15C">Route 15C</MenuItem>
                        <MenuItem value="Route 20D">Route 20D</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField fullWidth label="Peak Start" type="time" value={settings.peakStart} onChange={(e) => handleChange('peakStart', e.target.value)} InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={12} sm={3}>                    <TextField fullWidth label="Peak End" type="time" value={settings.peakEnd} onChange={(e) => handleChange('peakEnd', e.target.value)} InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="body1">Holiday Mode</Typography>
                        <Typography variant="caption" color="textSecondary">Reduced service on holidays</Typography>
                      </Box>
                      <Switch checked={settings.holidayMode} onChange={() => handleToggle('holidayMode')} />
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Payment Settings */}
            <Grid item xs={12} id="payment">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Payment sx={{ color: '#388e3c' }} />
                  <Typography variant="h6">💳 Payment Settings</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Payment Gateway</InputLabel>
                      <Select value={settings.paymentGateway} label="Payment Gateway" onChange={(e) => handleChange('paymentGateway', e.target.value)}>
                        <MenuItem value="Razorpay">Razorpay</MenuItem>
                        <MenuItem value="Paytm">Paytm</MenuItem>
                        <MenuItem value="Stripe">Stripe</MenuItem>
                        <MenuItem value="Cash">Cash Only</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Refund Policy</InputLabel>
                      <Select value={settings.refundPolicy} label="Refund Policy" onChange={(e) => handleChange('refundPolicy', e.target.value)}>
                        <MenuItem value="12 hours">12 Hours</MenuItem>
                        <MenuItem value="24 hours">24 Hours</MenuItem>
                        <MenuItem value="48 hours">48 Hours</MenuItem>
                        <MenuItem value="no-refund">No Refund</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Cancellation Charge (%)" type="number" value={settings.cancellationCharge} onChange={(e) => handleChange('cancellationCharge', parseInt(e.target.value))} />
                  </Grid>
                  <Grid item xs={12} sm={6}>                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#e8f5e9', borderRadius: 1 }}>
                      <Box>
                        <Typography variant="body1">Wallet/Pay Later</Typography>
                        <Typography variant="caption" color="textSecondary">Enable wallet payments</Typography>
                      </Box>
                      <Switch checked={settings.walletEnabled} onChange={() => handleToggle('walletEnabled')} color="success" />
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Email/SMS Templates */}
            {/* Email/SMS Templates */}
            <Grid item xs={12} id="templates">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Email sx={{ color: '#1976d2' }} />
                  <Typography variant="h6">📧 Message Templates</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Booking Confirmation Template
                    </Typography>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      value={settings.bookingTemplate}
                      onChange={(e) => handleChange('bookingTemplate', e.target.value)}
                      helperText="Use {busNumber}, {time}, {date} as variables"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      SOS Alert Template
                    </Typography>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      value={settings.sosTemplate}
                      onChange={(e) => handleChange('sosTemplate', e.target.value)}
                      helperText="Use {busNumber}, {location}, {time} as variables"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="outlined" size="small" startIcon={<Help />}>
                      View All Variables
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* API Integration */}
            <Grid item xs={12} id="api">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Api sx={{ color: '#f57c00' }} />
                  <Typography variant="h6">🔌 API Integration</Typography>                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Google Maps API Key"
                      value={settings.googleMapsKey}
                      onChange={(e) => handleChange('googleMapsKey', e.target.value)}
                      type="password"
                      helperText="For live tracking & maps"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="SMS Gateway API Key"
                      value={settings.smsGatewayKey}
                      onChange={(e) => handleChange('smsGatewayKey', e.target.value)}
                      type="password"
                      helperText="For SMS notifications"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Weather API Key"
                      value={settings.weatherApiKey}
                      onChange={(e) => handleChange('weatherApiKey', e.target.value)}
                      type="password"
                      helperText="For weather-based alerts"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Alert severity="info" icon={<Security />}>
                      <Typography variant="body2">
                        🔐 API keys are encrypted and stored securely. Never share them publicly.
                      </Typography>
                    </Alert>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Backup & Restore */}
            <Grid item xs={12} id="backup">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Backup sx={{ color: '#388e3c' }} />
                  <Typography variant="h6">💾 Backup & Restore</Typography>                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box>
                        <Typography variant="body1">Auto Backup</Typography>
                        <Typography variant="caption" color="textSecondary">
                          Automatic daily backups
                        </Typography>
                      </Box>
                      <Switch
                        checked={settings.autoBackup}
                        onChange={() => handleToggle('autoBackup')}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Backup Frequency</InputLabel>
                      <Select
                        value={settings.backupFrequency}
                        label="Backup Frequency"
                        onChange={(e) => handleChange('backupFrequency', e.target.value)}
                      >
                        <MenuItem value="hourly">Hourly</MenuItem>
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Button variant="outlined" startIcon={<Download />} fullWidth>
                        📥 Download Backup
                      </Button>
                      <Button variant="outlined" startIcon={<Upload />} fullWidth>
                        📤 Restore Backup
                      </Button>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Alert severity="warning">
                      <Typography variant="body2">
                        ⚠️ Restoring a backup will overwrite current data. Proceed with caution.
                      </Typography>
                    </Alert>
                  </Grid>
                </Grid>              </Paper>
            </Grid>

            {/* Theme & Appearance */}
            <Grid item xs={12} id="theme">
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Palette sx={{ color: '#9c27b0' }} />
                  <Typography variant="h6">🎨 Theme & Appearance</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="body1">Dark Mode</Typography>
                        <Typography variant="caption" color="textSecondary">
                          Switch to dark theme
                        </Typography>
                      </Box>
                      <Switch
                        checked={settings.darkMode}
                        onChange={() => handleToggle('darkMode')}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Font Size</InputLabel>
                      <Select
                        value={settings.fontSize}
                        label="Font Size"
                        onChange={(e) => handleChange('fontSize', e.target.value)}
                      >
                        <MenuItem value="small">Small</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="large">Large</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" gutterBottom>Primary Color</Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {['#1976d2', '#388e3c', '#f57c00', '#d32f2f', '#9c27b0', '#00acc1'].map((color) => (
                        <Tooltip key={color} title={color}>
                          <IconButton 
                            onClick={() => handleChange('primaryColor', color)}
                            sx={{ 
                              bgcolor: color, 
                              width: 40,                               height: 40,
                              border: settings.primaryColor === color ? '3px solid #333' : '2px solid transparent'
                            }}
                          />
                        </Tooltip>
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="outlined" startIcon={<Upload />} component="label">
                      Upload Custom Logo
                      <input type="file" hidden accept="image/*" />
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Save Button - Sticky Bottom */}
            <Grid item xs={12}>
              <Paper 
                elevation={3} 
                sx={{ 
                  p: 2, 
                  position: 'sticky', 
                  bottom: 0, 
                  bgcolor: 'background.paper', 
                  zIndex: 10 
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="textSecondary">
                    {Object.keys(settings).length} settings configured
                  </Typography>
                  <Button 
                    variant="contained" 
                    size="large" 
                    startIcon={<Save />} 
                    onClick={handleSave} 
                    sx={{ 
                      bgcolor: '#1976d2', 
                      '&:hover': { bgcolor: '#1565c0' } 
                    }}
                  >
                    💾 Save All Changes
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SettingsPage;
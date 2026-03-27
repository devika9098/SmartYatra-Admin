import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, ListItemButton, Toolbar, Box, Typography, Avatar, Chip } from '@mui/material';
import { Dashboard, DirectionsBus, Warning, People, Settings, Logout, Map, Emergency, ReportProblem, TrendingUp, Route, Payments, Notifications, Star } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { DirectionsBus as BusIcon } from '@mui/icons-material';
import { Person } from '@mui/icons-material';
import { Build } from '@mui/icons-material';
//import { Payment } from '@mui/icons-material';


const drawerWidth = 260;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', badge: null },
  { text: 'Live Map', icon: <Map />, path: '/live-map', badge: '📍live' },
  { text: 'Live Fleet', icon: <DirectionsBus />, path: '/fleet', badge: null },
  { text: 'SOS Alerts', icon: <Emergency />, path: '/sos', badge: '3', badgeColor: 'error' },
  { text: 'Users', icon: <People />, path: '/users', badge: null },
  { text: 'Complaints', icon: <ReportProblem />, path: '/complaints', badge: '5', badgeColor: 'warning' },
  { text: 'Drivers', icon: <Person />, path: '/drivers', badge: null },
  { text: 'Danger Zone', icon: <Warning />, path: '/danger-zone', badge: '🚨', badgeColor: 'error' },
  { text: 'Trips', icon: <DirectionsBus />, path: '/trips', badge: null },
  { text: 'Routes', icon: <Route />, path: '/routes', badge: null },
  { text: 'Payments', icon: <Payments />, path: '/Payments', badge: null },
  { text: 'Analytics', icon: <TrendingUp />, path: '/analytics', badge: null },
  { text: 'Notifications', icon: <Notifications />, path: '/notifications', badge: '3' },
  { text: 'Maintenance', icon: <Build />, path: '/maintenance', badge: null },
  { text: 'Reviews', icon: <Star />, path: '/reviews', badge: null },
  { text: 'Settings', icon: <Settings />, path: '/settings', badge: null },
  
];

const Sidebar = () => {
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <Drawer 
      variant="permanent" 
      sx={{ 
        width: drawerWidth, 
        flexShrink: 0, 
        '& .MuiDrawer-paper': { 
          width: drawerWidth, 
          boxSizing: 'border-box',
          bgcolor: '#1a1a2e',
          color: 'white',
          borderRight: 'none',
          boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
          display: 'flex',              // ✅ Flex Container          flexDirection: 'column'       // ✅ Vertical Layout
        } 
      }}
    >
      {/* Logo Section */}
      <Toolbar sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        py: 2,
        bgcolor: '#16213e',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        flexShrink: 0                   // ✅ Logo Fixed
      }}>
        <Box
          sx={{
            width: 50,
            height: 50,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mr: 2,
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
        >
          <BusIcon sx={{ fontSize: 30, color: 'white' }} />
        </Box>
        <Box>
          <Typography variant="h6" fontWeight="bold" sx={{ color: 'white' }}>
            SmartYatra
          </Typography>
          <Typography variant="caption" color="rgba(255,255,255,0.6)">
            Admin Panel
          </Typography>
        </Box>
      </Toolbar>

      {/* User Info */}
      <Box sx={{ px: 2, py: 2, bgcolor: 'rgba(255,255,255,0.05)', mx: 2, borderRadius: 2, mb: 2, flexShrink: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ 
            width: 40, 
            height: 40, 
            bgcolor: '#667eea',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}>
            A          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight="bold">
              Admin User
            </Typography>
            <Typography variant="caption" color="rgba(255,255,255,0.6)">
              admin@smartyatra.com
            </Typography>
          </Box>
          <Chip label="Online" size="small" sx={{ 
            bgcolor: '#388e3c', 
            color: 'white', 
            fontSize: '0.65rem',
            height: 20
          }} />
        </Box>
      </Box>

      {/* Menu Items - Scrollable */}
      <List sx={{ px: 1, flexGrow: 1, overflowY: 'auto' }}>
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  minHeight: 48,
                  bgcolor: active ? 'rgba(102, 126, 234, 0.2)' : 'transparent',
                  borderLeft: active ? '3px solid #667eea' : '3px solid transparent',
                  '&:hover': {
                    bgcolor: 'rgba(102, 126, 234, 0.15)',
                    transform: 'translateX(4px)',
                    transition: 'all 0.2s ease'
                  }
                }}
              >
                <ListItemIcon sx={{ 
                  color: active ? '#667eea' : 'rgba(255,255,255,0.7)',
                  minWidth: 40,
                  '& svg': { fontSize: 22 }
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  sx={{                     '& .MuiListItemText-primary': { 
                      color: active ? 'white' : 'rgba(255,255,255,0.85)',
                      fontWeight: active ? 600 : 400,
                      fontSize: '0.95rem'
                    } 
                  }} 
                />
                {item.badge && (
                  <Chip 
                    label={item.badge} 
                    size="small" 
                    sx={{ 
                      bgcolor: item.badgeColor || '#f57c00', 
                      color: 'white', 
                      height: 22,
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      minWidth: 22
                    }} 
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 1, flexShrink: 0 }} />
      
      {/* Logout Button */}
      <List sx={{ px: 1, flexShrink: 0 }}>
        <ListItem disablePadding>
          <ListItemButton 
            onClick={handleLogout}
            sx={{
              borderRadius: 2,
              py: 1.5,
              px: 2,
              minHeight: 48,
              color: '#ff6b6b',
              '&:hover': {
                bgcolor: 'rgba(255, 107, 107, 0.15)',
                transform: 'translateX(4px)',
                transition: 'all 0.2s ease'
              }
            }}
          >
            <ListItemIcon sx={{ color: '#ff6b6b', minWidth: 40 }}>
              <Logout sx={{ fontSize: 22 }} />
            </ListItemIcon>            <ListItemText 
              primary="Logout" 
              sx={{ 
                '& .MuiListItemText-primary': { 
                  color: '#ff6b6b',
                  fontWeight: 500,
                  fontSize: '0.95rem'
                } 
              }} 
            />
          </ListItemButton>
        </ListItem>
      </List>

      {/* Footer - Always at Bottom of Sidebar */}
      <Box sx={{ 
        p: 2, 
        textAlign: 'center',
        bgcolor: 'rgba(0,0,0,0.3)',
        mt: 'auto',              // ✅ Push to Bottom
        flexShrink: 0            // ✅ Don't Shrink
      }}>
        <Typography variant="caption" color="rgba(255,255,255,0.4)">
          v1.0.0 • SmartYatra © 2026
        </Typography>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
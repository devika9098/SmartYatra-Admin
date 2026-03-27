import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Grid, Card, CardContent, 
  Button, Chip, Avatar, Rating,
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, IconButton, Tooltip
} from '@mui/material';
import { Star, ThumbUp, ThumbDown, Delete, Check } from '@mui/icons-material';

const ReviewsPage = () => {
  const reviews = [
    { id: 1, user: 'Rahul Sharma', bus: 'DL-01-AB-1234', route: 'Route 8A', rating: 5, comment: 'Excellent service! Bus was clean and on time.', date: '2024-03-24', status: 'approved', helpful: 12 },
    { id: 2, user: 'Priya Singh', bus: 'DL-02-CD-5678', route: 'Route 12B', rating: 4, comment: 'Good experience, but AC could be better.', date: '2024-03-23', status: 'approved', helpful: 8 },
    { id: 3, user: 'Amit Kumar', bus: 'DL-03-EF-9012', route: 'Route 15C', rating: 2, comment: 'Bus was late by 30 minutes. Not satisfied.', date: '2024-03-22', status: 'pending', helpful: 5 },
    { id: 4, user: 'Sneha Patel', bus: 'DL-04-GH-3456', route: 'Route 20D', rating: 5, comment: 'Driver was very polite and safe driving.', date: '2024-03-21', status: 'approved', helpful: 15 },
    { id: 5, user: 'Vikram Yadav', bus: 'DL-05-IJ-7890', route: 'Route 25E', rating: 3, comment: 'Average experience. Nothing special.', date: '2024-03-20', status: 'rejected', helpful: 3 },
  ];

  const stats = {
    total: 458,
    approved: 425,
    pending: 28,
    rejected: 5,
    avgRating: 4.3
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>⭐ Reviews & Ratings</Typography>
        <Typography variant="body2" color="textSecondary">Manage user feedback and reviews</Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e3f2fd' }}><CardContent><Typography variant="h3" fontWeight="bold" color="primary">{stats.total}</Typography><Typography variant="body2">Total Reviews</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#e8f5e9' }}><CardContent><Typography variant="h3" fontWeight="bold" color="success.main">{stats.approved}</Typography><Typography variant="body2">Approved</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#fff3e0' }}><CardContent><Typography variant="h3" fontWeight="bold" color="warning.main">{stats.pending}</Typography><Typography variant="body2">Pending</Typography></CardContent></Card></Grid>
        <Grid item xs={6} sm={3}><Card sx={{ bgcolor: '#f3e5f5' }}><CardContent><Typography variant="h3" fontWeight="bold" color="secondary">{stats.avgRating} ⭐</Typography><Typography variant="body2">Avg Rating</Typography></CardContent></Card></Grid>
      </Grid>

      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Bus/Route</strong></TableCell>
                <TableCell><strong>Rating</strong></TableCell>
                <TableCell><strong>Comment</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Helpful</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar>{review.user.charAt(0)}</Avatar>
                      <Typography>{review.user}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">🚌 {review.bus}</Typography>
                    <Typography variant="caption">{review.route}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Star sx={{ color: '#ff9800', fontSize: 20 }} />
                      <Typography fontWeight="bold">{review.rating}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Typography variant="body2" color="textSecondary">{review.comment}</Typography></TableCell>
                  <TableCell>{review.date}</TableCell>
                  <TableCell><Chip label={`👍 ${review.helpful}`} size="small" /></TableCell>
                  <TableCell>
                    <Chip 
                      label={review.status} 
                      size="small" 
                      color={review.status === 'approved' ? 'success' : review.status === 'pending' ? 'warning' : 'error'} 
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Approve"><IconButton size="small" color="success"><Check fontSize="small" /></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton size="small" color="error"><Delete fontSize="small" /></IconButton></Tooltip>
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

export default ReviewsPage;
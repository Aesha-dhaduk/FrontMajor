import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
  Grid,
} from '@mui/material';
import {
  Search,
  EventAvailable,
  People,
  AccessTime,
  CheckCircle,
  Cancel,
  Pending,
  Visibility,
  Edit,
  Delete,
} from '@mui/icons-material';

const ReservationRecords = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  console.log('ReservationRecords component rendered');
  console.log('Environment API URL:', process.env.REACT_APP_API_URL);

  useEffect(() => {
    console.log('useEffect triggered, calling fetchReservations');
    fetchReservations();
  }, []);

  // Add refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refreshing reservations...');
      fetchReservations();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      console.log('Fetching reservations from:', `${process.env.REACT_APP_API_URL}/reservation/`);
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/reservation/`);
      console.log('API Response:', response);
      console.log('Reservations data:', response.data.data);
      setReservations(response.data.data);
    } catch (error) {
      console.error('Error fetching reservations:', error);
      console.error('Error details:', error.response);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle />;
      case 'pending': return <Pending />;
      case 'cancelled': return <Cancel />;
      default: return <Pending />;
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleViewReservation = (reservation) => {
    setSelectedReservation(reservation);
    setViewDialogOpen(true);
  };

  const handleDeleteReservation = async (reservationId) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/reservation/${reservationId}`);
      setSuccessMessage('Reservation deleted successfully!');
      fetchReservations(); // Refresh list
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error deleting reservation:', error);
    }
  };

  const handleRefresh = () => {
    setSuccessMessage('Data refreshed successfully!');
    fetchReservations();
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const filteredReservations = reservations.filter((reservation) =>
    `${reservation.firstName} ${reservation.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.contact.includes(searchTerm) ||
    reservation.time.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedReservations = filteredReservations.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  console.log('Current reservations state:', reservations);
  console.log('Filtered reservations:', filteredReservations);
  console.log('Paginated reservations:', paginatedReservations);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (reservations.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <Typography variant="h6" color="text.secondary">
          No reservations found. Check console for debugging information.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#CC3333' }}>
        Reservation Records
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <TextField
              placeholder="Search reservations..."
              value={searchTerm}
              onChange={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 300 }}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                variant="outlined" 
                onClick={handleRefresh}
                sx={{ borderColor: '#CC3333', color: '#CC3333' }}
              >
                Refresh
              </Button>
              <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
                New Reservation
              </Button>
            </Box>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Guests</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Contact</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedReservations.map((reservation) => (
                  <TableRow
                    key={reservation._id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(204, 51, 51, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {reservation.serialId || paginatedReservations.indexOf(reservation) + 1}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {reservation.firstName} {reservation.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {reservation.email}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <EventAvailable sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                        {new Date(reservation.date).toLocaleDateString()}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                        {reservation.time}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <People sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                        {reservation.peopleCount}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {reservation.contact}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label="Confirmed"
                        color="success"
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewReservation(reservation)}
                            sx={{ color: '#CC3333' }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteReservation(reservation._id)}
                            sx={{ color: '#f44336' }}
                          >
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination
              count={Math.ceil(filteredReservations.length / rowsPerPage)}
              page={page}
              onChange={handleChangePage}
              color="primary"
              sx={{ '& .MuiPaginationItem-root': { color: '#CC3333' } }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* View Reservation Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Reservation Details</DialogTitle>
        <DialogContent>
          {selectedReservation && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Customer Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body1">
                      <strong>Name:</strong> {selectedReservation.firstName} {selectedReservation.lastName}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Email:</strong> {selectedReservation.email}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Phone:</strong> {selectedReservation.contact}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Reservation Details
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body1">
                      <strong>Date:</strong> {new Date(selectedReservation.date).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Time:</strong> {selectedReservation.time}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Guests:</strong> {selectedReservation.peopleCount}
                    </Typography>
                    <Typography variant="body1">
                      <strong>ID:</strong> {selectedReservation.serialId || 'N/A'}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Booked on:</strong> {new Date(selectedReservation.createdAt || Date.now()).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReservationRecords;

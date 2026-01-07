import React, { useState, useEffect } from 'react';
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

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockReservations = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1234567890',
          date: '2024-01-25',
          time: '19:00',
          guests: 4,
          status: 'confirmed',
          specialRequests: 'Window seat preferred, vegetarian options',
          tableNumber: 'T5',
          createdAt: '2024-01-20 10:30 AM',
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          phone: '+1234567891',
          date: '2024-01-25',
          time: '20:30',
          guests: 2,
          status: 'pending',
          specialRequests: 'Anniversary celebration',
          tableNumber: 'T3',
          createdAt: '2024-01-21 14:15 PM',
        },
        {
          id: 3,
          name: 'Bob Johnson',
          email: 'bob.johnson@example.com',
          phone: '+1234567892',
          date: '2024-01-24',
          time: '18:00',
          guests: 6,
          status: 'confirmed',
          specialRequests: 'Birthday party - need cake',
          tableNumber: 'T8',
          createdAt: '2024-01-19 09:45 AM',
        },
        {
          id: 4,
          name: 'Alice Brown',
          email: 'alice.brown@example.com',
          phone: '+1234567893',
          date: '2024-01-26',
          time: '19:30',
          guests: 3,
          status: 'cancelled',
          specialRequests: 'None',
          tableNumber: 'T2',
          createdAt: '2024-01-22 16:20 PM',
        },
        {
          id: 5,
          name: 'Charlie Wilson',
          email: 'charlie.wilson@example.com',
          phone: '+1234567894',
          date: '2024-01-25',
          time: '21:00',
          guests: 2,
          status: 'confirmed',
          specialRequests: 'Allergic to nuts',
          tableNumber: 'T6',
          createdAt: '2024-01-23 11:10 AM',
        },
      ];
      setReservations(mockReservations);
    } catch (error) {
      console.error('Error fetching reservations:', error);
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

  const handleConfirmReservation = async (reservationId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setReservations(prev => 
        prev.map(reservation => 
          reservation.id === reservationId 
            ? { ...reservation, status: 'confirmed' }
            : reservation
        )
      );
      
      setSuccessMessage('Reservation confirmed successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error confirming reservation:', error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const filteredReservations = reservations.filter((reservation) =>
    reservation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.phone.includes(searchTerm) ||
    reservation.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedReservations = filteredReservations.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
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
            <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
              New Reservation
            </Button>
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
                  <TableCell sx={{ fontWeight: 'bold' }}>Table</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedReservations.map((reservation) => (
                  <TableRow
                    key={reservation.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(204, 51, 51, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        #{reservation.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {reservation.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {reservation.email}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <EventAvailable sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                        {reservation.date}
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
                        {reservation.guests}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {reservation.tableNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(reservation.status)}
                        label={reservation.status}
                        color={getStatusColor(reservation.status)}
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
                        <Tooltip title="Edit">
                          <IconButton size="small" sx={{ color: '#4CAF50' }}>
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        {reservation.status === 'pending' && (
                          <Tooltip title="Confirm">
                            <IconButton
                              size="small"
                              onClick={() => handleConfirmReservation(reservation.id)}
                              sx={{ color: '#2196F3' }}
                            >
                              <CheckCircle />
                            </IconButton>
                          </Tooltip>
                        )}
                        <Tooltip title="Delete">
                          <IconButton size="small" sx={{ color: '#f44336' }}>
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
                      <strong>Name:</strong> {selectedReservation.name}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Email:</strong> {selectedReservation.email}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Phone:</strong> {selectedReservation.phone}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Reservation Details
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body1">
                      <strong>Date:</strong> {selectedReservation.date}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Time:</strong> {selectedReservation.time}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Guests:</strong> {selectedReservation.guests}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Table:</strong> {selectedReservation.tableNumber}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Status:</strong>{' '}
                      <Chip
                        icon={getStatusIcon(selectedReservation.status)}
                        label={selectedReservation.status}
                        color={getStatusColor(selectedReservation.status)}
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    </Typography>
                  </Box>
                </Grid>
                {selectedReservation.specialRequests && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle1" gutterBottom>
                      Special Requests
                    </Typography>
                    <Typography variant="body1">
                      {selectedReservation.specialRequests}
                    </Typography>
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Booked on:</strong> {selectedReservation.createdAt}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          {selectedReservation?.status === 'pending' && (
            <Button 
              variant="contained" 
              sx={{ bgcolor: '#4CAF50' }}
              onClick={() => {
                handleConfirmReservation(selectedReservation.id);
                setViewDialogOpen(false);
              }}
            >
              Confirm Reservation
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReservationRecords;

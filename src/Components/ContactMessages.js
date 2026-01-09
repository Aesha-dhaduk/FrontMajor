import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Chip,
  TextField,
  InputAdornment,
  Pagination,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  CircularProgress,
  Switch,
  FormControlLabel,
  FormGroup
} from '@mui/material';
import {
  Search,
  Message,
  Email,
  Person,
  AccessTime,
  Visibility,
  Delete,
  Reply,
  Star,
  StarBorder,
  CheckCircle,
} from '@mui/icons-material';

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [tempStatus, setTempStatus] = useState('unread');

  useEffect(() => {
    fetchMessages();
  }, []);

  // Sync tempStatus when selectedMessage changes
  useEffect(() => {
    if (selectedMessage) {
      setTempStatus(selectedMessage.status);
    }
  }, [selectedMessage]);

  // Add refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMessages();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/contact/`);
      setMessages(response.data.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'unread': return 'error';
      case 'read': return 'warning';
      case 'replied': return 'success';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'reservation': '#2196F3',
      'feedback': '#4CAF50',
      'catering': '#FF9800',
      'dietary': '#9C27B0',
      'employment': '#607D8B',
      'complaint': '#F44336',
      'general': '#757575',
    };
    return colors[category] || '#757575';
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleViewMessage = async (message) => {
    setSelectedMessage(message);
    setViewDialogOpen(true);
    
    // Mark as read if it's currently unread
    if (message.status === 'unread') {
      try {
        const response = await axios.patch(`${process.env.REACT_APP_API_URL}/contact/${message._id}/read`);
        
        // Update the selected message with the new status
        setSelectedMessage(response.data.data);
        
        // Update the messages list to reflect the change
        setMessages(prev => 
          prev.map(msg => 
            msg._id === message._id ? { ...msg, status: 'read' } : msg
          )
        );
        
        setSuccessMessage('Message marked as read successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        console.error('Error marking message as read:', error);
      }
    }
  };

  const handleMarkAsRead = async (messageId) => {
    try {
      const response = await axios.patch(`${process.env.REACT_APP_API_URL}/contact/${messageId}/read`);
      
      // Update the messages list to reflect the change
      setMessages(prev => 
        prev.map(msg => 
          msg._id === messageId ? { ...msg, status: 'read' } : msg
        )
      );
      
      setSuccessMessage('Message marked as read successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const handleMarkAsUnread = async (messageId) => {
    try {
      const response = await axios.patch(`${process.env.REACT_APP_API_URL}/contact/${messageId}/unread`);
      
      // Update the messages list to reflect the change
      setMessages(prev => 
        prev.map(msg => 
          msg._id === messageId ? { ...msg, status: 'unread' } : msg
        )
      );
      
      // Update selected message if it's currently selected
      if (selectedMessage && selectedMessage._id === messageId) {
        setSelectedMessage(prev => ({ ...prev, status: 'unread' }));
      }
      
      setSuccessMessage('Message marked as unread successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error marking message as unread:', error);
    }
  };

  const handleUpdateStatus = async () => {
    if (!selectedMessage || selectedMessage.status === tempStatus) {
      return; // No change needed
    }

    setUpdatingStatus(true);
    
    try {
      const endpoint = tempStatus === 'unread' ? 'read' : 'unread';
      const response = await axios.patch(`${process.env.REACT_APP_API_URL}/contact/${selectedMessage._id}/${endpoint}`);
      
      // Update selected message with new status
      const updatedMessage = { ...selectedMessage, status: tempStatus };
      setSelectedMessage(updatedMessage);
      
      // Update temp status to match
      setTempStatus(tempStatus);
      
      // Update messages list to reflect the change immediately
      setMessages(prev => 
        prev.map(msg => 
          msg._id === selectedMessage._id ? updatedMessage : msg
        )
      );
      
      setSuccessMessage(`Message status updated to ${tempStatus === 'unread' ? 'Read' : 'Unread'} successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error updating message status:', error);
      setSuccessMessage('Failed to update message status. Please try again.');
      setTimeout(() => setSuccessMessage(''), 3000);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleCloseDialog = () => {
    setViewDialogOpen(false);
    fetchMessages(); // Refresh main page data
  };

  const handleDelete = async (messageId) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/contact/${messageId}`);
      fetchMessages(); // Refresh the list
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const filteredMessages = messages.filter((message) =>
    message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (message.comment && message.comment.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (message.contact && message.contact.includes(searchTerm))
  );

  const paginatedMessages = filteredMessages.slice(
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
        Contact Messages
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
              placeholder="Search messages..."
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
                onClick={() => fetchMessages()}
                sx={{ borderColor: '#CC3333', color: '#CC3333' }}
              >
                Refresh
              </Button>
              <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
                Compose Reply
              </Button>
            </Box>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Message</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedMessages.map((message) => (
                  <TableRow
                    key={message._id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(204, 51, 51, 0.05)',
                      },
                      backgroundColor: message.status === 'unread' ? 'rgba(204, 51, 51, 0.05)' : 'transparent',
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {paginatedMessages.indexOf(message) + 1}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {message.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {message.email}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {message.comment ? message.comment.substring(0, 50) + '...' : 'No message'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="body2">
                          {new Date(message.createdAt || Date.now()).toLocaleDateString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(message.createdAt || Date.now()).toLocaleTimeString()}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={message.status === 'unread' ? 'Unread' : 'Read'}
                        color={message.status === 'unread' ? 'error' : 'success'}
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewMessage(message)}
                            sx={{ color: '#CC3333' }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        {message.status === 'unread' ? (
                          <Tooltip title="Mark as Read">
                            <IconButton
                              size="small"
                              onClick={() => handleMarkAsRead(message._id)}
                              sx={{ color: '#4CAF50' }}
                            >
                              <CheckCircle />
                            </IconButton>
                          </Tooltip>
                        ) : (
                          <Tooltip title="Mark as Unread">
                            <IconButton
                              size="small"
                              onClick={() => handleMarkAsUnread(message._id)}
                              sx={{ color: '#FF9800' }}
                            >
                              <StarBorder />
                            </IconButton>
                          </Tooltip>
                        )}
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(message._id)}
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
              count={Math.ceil(filteredMessages.length / rowsPerPage)}
              page={page}
              onChange={handleChangePage}
              color="primary"
              sx={{ '& .MuiPaginationItem-root': { color: '#CC3333' } }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* View Message Dialog */}
      <Dialog open={viewDialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Message Details</DialogTitle>
        <DialogContent>
          {selectedMessage && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Sender Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Person sx={{ mr: 1, color: '#666' }} />
                      <Typography variant="body1">
                        <strong>Name:</strong> {selectedMessage.name}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Email sx={{ mr: 1, color: '#666' }} />
                      <Typography variant="body1">
                        <strong>Email:</strong> {selectedMessage.email}
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      <strong>Phone:</strong> {selectedMessage.contact}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Address:</strong> {selectedMessage.address}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Message Details
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTime sx={{ mr: 1, color: '#666' }} />
                      <Typography variant="body2">
                        {new Date(selectedMessage.createdAt || Date.now()).toLocaleDateString()} at {new Date(selectedMessage.createdAt || Date.now()).toLocaleTimeString()}
                      </Typography>
                    </Box>
                    <FormGroup sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <FormControlLabel 
                        control={
                          <Switch
                            checked={tempStatus === 'read'}
                            onChange={(e) => setTempStatus(e.target.checked ? 'read' : 'unread')}
                            color="primary"
                          />
                        }
                        label="Status"
                      />
                      <Typography variant="body2" sx={{ fontWeight: 'bold', color: tempStatus === 'read' ? '#4CAF50' : '#f44336' }}>
                        {tempStatus === 'read' ? 'Read' : 'Unread'}
                      </Typography>
                    </FormGroup>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>
                    Message Content
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: '#f9f9f9', borderRadius: 2 }}>
                    <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                      {selectedMessage.comment}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>
            Close
          </Button>
          {selectedMessage && (
            <Button 
              variant="contained" 
              onClick={handleUpdateStatus}
              disabled={updatingStatus || selectedMessage.status === tempStatus}
              sx={{ bgcolor: '#2196F3' }}
            >
              {updatingStatus ? (
                <>
                  <CircularProgress size={16} sx={{ mr: 1, color: 'white' }} />
                  Updating...
                </>
              ) : (
                `Update to ${tempStatus === 'unread' ? 'Read' : 'Unread'}`
              )}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ContactMessages;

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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
  CircularProgress,
  Chip,
  IconButton,
  Tooltip,
  Grid,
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

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockMessages = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1234567890',
          subject: 'Inquiry about private dining',
          message: 'I would like to inquire about booking a private dining area for a corporate event on February 15th. We expect around 20 people and would like to discuss menu options.',
          date: '2024-01-20',
          time: '14:30',
          status: 'unread',
          priority: 'high',
          category: 'reservation',
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          phone: '+1234567891',
          subject: 'Feedback on dining experience',
          message: 'I had an amazing experience at your restaurant last weekend. The food was exceptional and the service was outstanding. Special thanks to Chef Michael for the vegetarian recommendations!',
          date: '2024-01-19',
          time: '09:15',
          status: 'read',
          priority: 'medium',
          category: 'feedback',
        },
        {
          id: 3,
          name: 'Bob Johnson',
          email: 'bob.johnson@example.com',
          phone: '+1234567892',
          subject: 'Catering quote request',
          message: 'We are planning a wedding reception for June 20th and would like to receive a catering quote for approximately 150 guests. Please include options for vegetarian and gluten-free meals.',
          date: '2024-01-18',
          time: '16:45',
          status: 'read',
          priority: 'high',
          category: 'catering',
        },
        {
          id: 4,
          name: 'Alice Brown',
          email: 'alice.brown@example.com',
          phone: '+1234567893',
          subject: 'Allergy information',
          message: 'My daughter has a severe nut allergy. Can you confirm that your kitchen can accommodate nut-free meal preparation? We are planning to visit this weekend.',
          date: '2024-01-18',
          time: '11:20',
          status: 'replied',
          priority: 'high',
          category: 'dietary',
        },
        {
          id: 5,
          name: 'Charlie Wilson',
          email: 'charlie.wilson@example.com',
          phone: '+1234567894',
          subject: 'Employment inquiry',
          message: 'I am an experienced sous chef with 5 years of fine dining experience. I would like to inquire about any open positions in your kitchen team.',
          date: '2024-01-17',
          time: '10:30',
          status: 'unread',
          priority: 'medium',
          category: 'employment',
        },
      ];
      setMessages(mockMessages);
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

  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setViewDialogOpen(true);
    
    // Mark as read
    if (message.status === 'unread') {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === message.id ? { ...msg, status: 'read' } : msg
        )
      );
    }
  };

  const handleMarkAsRead = async (messageId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === messageId ? { ...msg, status: 'read' } : msg
        )
      );
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const handleDelete = async (messageId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setMessages(prev => prev.filter(msg => msg.id !== messageId));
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
    message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.message.toLowerCase().includes(searchTerm.toLowerCase())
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
            <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
              Compose Reply
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Priority</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedMessages.map((message) => (
                  <TableRow
                    key={message.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(204, 51, 51, 0.05)',
                      },
                      backgroundColor: message.status === 'unread' ? 'rgba(204, 51, 51, 0.05)' : 'transparent',
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        #{message.id}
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
                        {message.subject}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={message.category}
                        size="small"
                        sx={{
                          bgcolor: getCategoryColor(message.category),
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={message.priority}
                        color={getPriorityColor(message.priority)}
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="body2">
                          {message.date}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {message.time}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={message.status}
                        color={getStatusColor(message.status)}
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Message">
                          <IconButton
                            size="small"
                            onClick={() => handleViewMessage(message)}
                            sx={{ color: '#CC3333' }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        {message.status === 'unread' && (
                          <Tooltip title="Mark as Read">
                            <IconButton
                              size="small"
                              onClick={() => handleMarkAsRead(message.id)}
                              sx={{ color: '#4CAF50' }}
                            >
                              <CheckCircle/>
                            </IconButton>
                          </Tooltip>
                        )}
                        <Tooltip title="Reply">
                          <IconButton size="small" sx={{ color: '#2196F3' }}>
                            <Reply />
                          </IconButton>
                        </Tooltip>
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
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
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
                      <strong>Phone:</strong> {selectedMessage.phone}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Message Details
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body1">
                      <strong>Subject:</strong> {selectedMessage.subject}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                      <Chip
                        label={selectedMessage.category}
                        size="small"
                        sx={{
                          bgcolor: getCategoryColor(selectedMessage.category),
                          color: 'white',
                        }}
                      />
                      <Chip
                        label={selectedMessage.priority}
                        color={getPriorityColor(selectedMessage.priority)}
                        size="small"
                      />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTime sx={{ mr: 1, color: '#666' }} />
                      <Typography variant="body2">
                        {selectedMessage.date} at {selectedMessage.time}
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      <strong>Status:</strong>{' '}
                      <Chip
                        label={selectedMessage.status}
                        color={getStatusColor(selectedMessage.status)}
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>
                    Message Content
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: '#f9f9f9', borderRadius: 2 }}>
                    <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                      {selectedMessage.message}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          <Button variant="contained" sx={{ bgcolor: '#2196F3' }}>
            Reply
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ContactMessages;

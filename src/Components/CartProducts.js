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
  Button,
  IconButton,
  Tooltip,
  TextField,
  InputAdornment,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Grid,
} from '@mui/material';
import {
  ShoppingCart,
  Add,
  Remove,
  Delete,
  AttachMoney,
  Restaurant,
  Person,
  AccessTime,
  Visibility,
  Edit,
  Search,
} from '@mui/icons-material';

const CartProducts = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockCartItems = [
        {
          id: 1,
          productName: 'Grilled Salmon',
          category: 'Main Course',
          price: 24.99,
          quantity: 2,
          customerName: 'John Doe',
          customerEmail: 'john.doe@example.com',
          customerPhone: '+1234567890',
          addedAt: '2024-01-20 10:30 AM',
          image: 'https://picsum.photos/seed/salmon/300/200',
          specialInstructions: 'Medium rare, no lemon',
        },
        {
          id: 2,
          productName: 'Caesar Salad',
          category: 'Salads',
          price: 12.99,
          quantity: 1,
          customerName: 'Jane Smith',
          customerEmail: 'jane.smith@example.com',
          customerPhone: '+1234567891',
          addedAt: '2024-01-20 11:15 AM',
          image: 'https://picsum.photos/seed/caesar/300/200',
          specialInstructions: 'Extra croutons please',
        },
        {
          id: 3,
          productName: 'Spicy Chicken Wings',
          category: 'Appetizers',
          price: 14.99,
          quantity: 3,
          customerName: 'Bob Johnson',
          customerEmail: 'bob.johnson@example.com',
          customerPhone: '+1234567892',
          addedAt: '2024-01-20 12:45 PM',
          image: 'https://picsum.photos/seed/wings/300/200',
          specialInstructions: 'Extra spicy sauce',
        },
        {
          id: 4,
          productName: 'Margherita Pizza',
          category: 'Main Course',
          price: 16.99,
          quantity: 1,
          customerName: 'Alice Brown',
          customerEmail: 'alice.brown@example.com',
          customerPhone: '+1234567893',
          addedAt: '2024-01-19 18:30 PM',
          image: 'https://picsum.photos/seed/pizza/300/200',
          specialInstructions: 'Well done',
        },
        {
          id: 5,
          productName: 'Pasta Carbonara',
          category: 'Main Course',
          price: 18.99,
          quantity: 2,
          customerName: 'Charlie Wilson',
          customerEmail: 'charlie.wilson@example.com',
          customerPhone: '+1234567894',
          addedAt: '2024-01-19 20:15 PM',
          image: 'https://picsum.photos/seed/pasta/300/200',
          specialInstructions: 'Extra parmesan cheese',
        },
      ];
      setCartItems(mockCartItems);
    } catch (error) {
      console.error('Error fetching cart items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleViewItem = (item) => {
    setSelectedItem(item);
    setViewDialogOpen(true);
  };

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCartItems(prev => 
        prev.map(item => 
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
      
      setSuccessMessage('Cart updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCartItems(prev => prev.filter(item => item.id !== itemId));
      
      setSuccessMessage('Item removed from cart!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear all items from the cart?')) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setCartItems([]);
        setSuccessMessage('Cart cleared successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        console.error('Error clearing cart:', error);
      }
    }
  };

  const filteredCartItems = cartItems.filter((item) =>
    item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Appetizers': '#FF9800',
      'Main Course': '#4CAF50',
      'Desserts': '#E91E63',
      'Beverages': '#2196F3',
      'Salads': '#8BC34A',
      'Soups': '#FF5722',
      'Grill': '#795548',
      'Seafood': '#00BCD4',
    };
    return colors[category] || '#757575';
  };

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
        Cart Products
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      {/* Cart Summary */}
      <Card sx={{ mb: 3, bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6" sx={{ color: 'white' }}>
                Total Items: {calculateTotalItems()}
              </Typography>
              <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold' }}>
                Total Amount: ${calculateTotal().toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                startIcon={<ShoppingCart />}
                sx={{ 
                  bgcolor: 'white', 
                  color: '#CC3333',
                  '&:hover': { bgcolor: '#f5f5f5' }
                }}
              >
                Checkout
              </Button>
              <Button
                variant="outlined"
                onClick={handleClearCart}
                sx={{ 
                  borderColor: 'white', 
                  color: 'white',
                  '&:hover': { borderColor: '#ddd', bgcolor: 'rgba(255,255,255,0.1)' }
                }}
              >
                Clear Cart
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Cart Items */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <TextField
              placeholder="Search cart items..."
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
            <Typography variant="h6" color="text.secondary">
              {filteredCartItems.length} items in cart
            </Typography>
          </Box>

          {filteredCartItems.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <ShoppingCart sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No items in cart
              </Typography>
            </Box>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Product</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Quantity</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Total</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Added At</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCartItems.map((item) => (
                    <TableRow
                      key={item.id}
                      sx={{
                        '&:hover': {
                          backgroundColor: 'rgba(204, 51, 51, 0.05)',
                        },
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box
                            component="img"
                            src={item.image}
                            alt={item.productName}
                            sx={{
                              width: 40,
                              height: 40,
                              objectFit: 'cover',
                              borderRadius: 1,
                              mr: 2,
                            }}
                          />
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {item.productName}
                            </Typography>
                            <Chip
                              label={item.category}
                              size="small"
                              sx={{
                                bgcolor: getCategoryColor(item.category),
                                color: 'white',
                                fontSize: '10px',
                              }}
                            />
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            {item.customerName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.customerEmail}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                          ${item.price.toFixed(2)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Remove />
                          </IconButton>
                          <Typography variant="body2" sx={{ minWidth: 30, textAlign: 'center' }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Add />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#CC3333' }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <AccessTime sx={{ fontSize: 14, mr: 1, color: '#666' }} />
                          <Typography variant="caption">
                            {item.addedAt}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Tooltip title="View Details">
                            <IconButton
                              size="small"
                              onClick={() => handleViewItem(item)}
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
                          <Tooltip title="Remove">
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveItem(item.id)}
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
          )}
        </CardContent>
      </Card>

      {/* View Item Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Cart Item Details</DialogTitle>
        <DialogContent>
          {selectedItem && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box
                    component="img"
                    src={selectedItem.image}
                    alt={selectedItem.productName}
                    sx={{
                      width: '100%',
                      height: 200,
                      objectFit: 'cover',
                      borderRadius: 2,
                      border: '2px solid #CC3333',
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>
                    {selectedItem.productName}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip
                      label={selectedItem.category}
                      sx={{
                        bgcolor: getCategoryColor(selectedItem.category),
                        color: 'white',
                      }}
                    />
                  </Box>
                  <Typography variant="body1" color="primary" sx={{ fontSize: 24, fontWeight: 'bold', mb: 2 }}>
                    ${selectedItem.price.toFixed(2)}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Quantity:</strong> {selectedItem.quantity}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Total:</strong> ${(selectedItem.price * selectedItem.quantity).toFixed(2)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    Customer Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Person sx={{ mr: 1, color: '#666' }} />
                      <Typography variant="body1">
                        <strong>Name:</strong> {selectedItem.customerName}
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      <strong>Email:</strong> {selectedItem.customerEmail}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Phone:</strong> {selectedItem.customerPhone}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>
                    Special Instructions
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: '#f9f9f9', borderRadius: 2 }}>
                    <Typography variant="body1">
                      {selectedItem.specialInstructions || 'No special instructions'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Added to cart:</strong> {selectedItem.addedAt}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
            Edit Item
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CartProducts;

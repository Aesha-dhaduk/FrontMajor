import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  CircularProgress,
  Alert,
  Button,
  Chip,
  Container,
  Snackbar,
} from '@mui/material';
import { Restaurant, AttachMoney, ShoppingCart } from '@mui/icons-material';
import { adminAPI } from '../services/api';

const UserProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cartMessage, setCartMessage] = useState('');
  const [cartError, setCartError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('🔍 Fetching products for user side...');
      const response = await adminAPI.getProducts();
      console.log('✅ User products API response:', response.data);
      
      if (response.data.success) {
        setProducts(response.data.data || []);
        console.log(`📦 Loaded ${response.data.data?.length || 0} products`);
      } else {
        setError('Failed to fetch products');
        setProducts([]);
      }
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      setError('Failed to load products. Please try again.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      setCartError('');
      setCartMessage('');

      if (!product || !product._id) {
        setCartError('Invalid product');
        return;
      }

      console.log('🛒 Adding to cart:', product.title || product.name, 'ID:', product._id);

      const response = await adminAPI.addToCart(product._id, 1);
      console.log('✅ Add to cart response:', response.data);

      if (response.data.success) {
        setCartMessage('Added to cart');
      } else {
        setCartError(response.data.message || 'Failed to add to cart');
      }
    } catch (err) {
      console.error('❌ Error adding to cart:', err);

      if (err.response?.status === 401) {
        setCartError('Please login to add items to cart.');
      } else {
        setCartError(err.response?.data?.message || 'Failed to add to cart');
      }
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#CC3333', textAlign: 'center' }}>
          Our Products
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3, mx: 'auto', maxWidth: 600 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {cartError && (
          <Alert severity="error" sx={{ mb: 2, mx: 'auto', maxWidth: 600 }} onClose={() => setCartError('')}>
            {cartError}
          </Alert>
        )}

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id || product.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image || 'https://picsum.photos/seed/product/300/200'}
                  alt={product.title || product.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                      {product.title || product.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {product.description}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                      <AttachMoney sx={{ fontSize: 16, mr: 0.5 }} />
                      {product.price ? product.price.toFixed(2) : '0.00'}
                    </Typography>
                    
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleAddToCart(product)}
                      sx={{
                        backgroundColor: '#CC3333',
                        '&:hover': { backgroundColor: '#b71c1c' },
                      }}
                      startIcon={<ShoppingCart />}
                    >
                      Add to Cart
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Snackbar
          open={!!cartMessage}
          autoHideDuration={3000}
          onClose={() => setCartMessage('')}
          message={cartMessage}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />

        {products.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Restaurant sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No products available
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Check back later for our delicious products!
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default UserProducts;

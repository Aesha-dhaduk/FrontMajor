import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  TextField,
  InputAdornment,
  Button,
  IconButton,
  Tooltip,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
  CircularProgress,
  Menu,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  Search,
  Edit,
  Delete,
  Visibility,
  MoreVert,
  Restaurant,
  AttachMoney,
  Add,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { adminAPI } from '../services/api';
import EditProduct from './EditProduct';

const ProductList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);

  // Fetch products on mount and when location changes (e.g., navigating from AddProduct)
  useEffect(() => {
    fetchProducts();
  }, [location.pathname, location.state]); // Refresh when route changes or state changes

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('Fetching products from API...');
      // Pass empty search to get all products, then filter client-side
      const response = await adminAPI.getProducts(1, 1000, '');
      console.log('Products API response:', response.data);
      
      if (response.data.success) {
        const allProducts = response.data.data || [];
        setProducts(allProducts);
      } else {
        setError('Failed to fetch products');
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Please try again.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setViewDialogOpen(true);
  };

  const handleMenuClick = (event, product) => {
    setMenuAnchor(event.currentTarget);
    setSelectedProduct(product);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleEdit = () => {
    console.log('Edit product:', selectedProduct);
    setEditingProduct(selectedProduct);
    setShowEditForm(true);
    handleMenuClose();
  };

  const handleCloseEditDialog = () => {
    setShowEditForm(false);
    setEditingProduct(null);
  };

  const handleProductUpdated = (updatedProduct) => {
    console.log('Product updated:', updatedProduct);
    fetchProducts(); // Refresh the list
    handleCloseEditDialog(); // Close dialog and stay on same page
  };

  const handleDelete = async () => {
    if (!selectedProduct) {
      handleMenuClose();
      return;
    }
    
    // Use a more user-friendly confirmation
    const confirmed = window.confirm(`Are you sure you want to delete "${selectedProduct.title || selectedProduct.name}"?`);
    
    if (confirmed) {
      try {
        setLoading(true);
        await adminAPI.deleteProduct(selectedProduct._id);
        setSuccess('Product deleted successfully!');
        fetchProducts(); // Refresh the list - stays on same page
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(''), 3000);
      } catch (error) {
        console.error('Error deleting product:', error);
        setError('Failed to delete product. Please try again.');
        setTimeout(() => setError(''), 5000);
      } finally {
        setLoading(false);
        handleMenuClose();
      }
    } else {
      handleMenuClose();
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const filteredProducts = products.filter((product) =>
    (product.title && product.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const paginatedProducts = filteredProducts.slice(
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

  // Don't show EditProduct as separate page - use dialog instead

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#CC3333' }}>
        Product List
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <TextField
              placeholder="Search products..."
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
            <Button 
              variant="contained" 
              sx={{ bgcolor: '#CC3333' }}
              startIcon={<Add />}
              onClick={() => navigate('/admin/add-product')}
            >
              Add New Product
            </Button>
          </Box>

          <Grid 
            container 
            spacing={2} 
            sx={{ 
              width: '100%', 
              margin: 0,
              '& .MuiGrid-item': {
                display: 'flex',
              }
            }}
          >
            {paginatedProducts.map((product) => (
              <Grid 
                item 
                xs={12} 
                sm={6} 
                md={3} 
                lg={3} 
                xl={3} 
                key={product._id || product.id}
              >
                <Card
                  sx={{
                    width: '100%',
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
                    height="180"
                    image={product.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                    alt={product.title || product.name}
                    sx={{ 
                      objectFit: 'cover',
                      width: '100%',
                      backgroundColor: '#f5f5f5'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error';
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography 
                        variant="h6" 
                        gutterBottom 
                        sx={{ 
                          fontWeight: 'bold',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {product.title || product.name}
                      </Typography>
                      
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        sx={{ 
                          mb: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {product.description}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                      <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                        <AttachMoney sx={{ fontSize: 16, mr: 0.5 }} />
                        {product.price ? product.price.toFixed(2) : '0.00'}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewProduct(product)}
                            sx={{ color: '#CC3333' }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuClick(e, product)}
                        >
                          <MoreVert />
                        </IconButton>
                        
                        <Menu
                          anchorEl={menuAnchor}
                          open={Boolean(menuAnchor)}
                          onClose={handleMenuClose}
                        >
                          <MenuItem onClick={handleEdit}>
                            <Edit sx={{ mr: 1 }} />
                            Edit
                          </MenuItem>
                          <MenuItem onClick={handleDelete} sx={{ color: 'error' }}>
                            <Delete sx={{ mr: 1 }} />
                            Delete
                          </MenuItem>
                        </Menu>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {filteredProducts.length === 0 && !loading && (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Restaurant sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {searchTerm ? 'No products match your search' : 'No products found'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {searchTerm ? 'Try a different search term' : 'Add your first product to get started'}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* View Product Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Product Details</DialogTitle>
        <DialogContent>
          {selectedProduct && (
            <Box sx={{ mt: 2 }}>
              <CardMedia
                component="img"
                height="200"
                image={selectedProduct.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                alt={selectedProduct.title || selectedProduct.name}
                sx={{ borderRadius: 2, mb: 3, objectFit: 'cover', width: '100%' }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error';
                }}
              />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                {selectedProduct.title || selectedProduct.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {selectedProduct.description}
              </Typography>
              <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
                <AttachMoney sx={{ fontSize: 20, mr: 1 }} />
                {selectedProduct.price ? selectedProduct.price.toFixed(2) : '0.00'}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog 
        open={showEditForm && !!editingProduct} 
        onClose={handleCloseEditDialog} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: { maxHeight: '90vh' }
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Edit Product
            </Typography>
            <IconButton onClick={handleCloseEditDialog} size="small">
              <Typography>✕</Typography>
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ overflowY: 'auto' }}>
          {editingProduct && (
            <EditProduct
              productId={editingProduct._id}
              onBack={handleCloseEditDialog}
              onProductUpdated={handleProductUpdated}
              isDialog={true}
            />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ProductList;

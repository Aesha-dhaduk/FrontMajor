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
} from '@mui/material';
import {
  Search,
  Edit,
  Delete,
  Visibility,
  MoreVert,
  Restaurant,
  AttachMoney,
} from '@mui/icons-material';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockProducts = [
        {
          id: 1,
          name: 'Grilled Salmon',
          category: 'Main Course',
          price: 24.99,
          description: 'Fresh Atlantic salmon grilled to perfection with herbs and lemon',
          image: 'https://picsum.photos/seed/salmon/300/200',
          ingredients: ['Salmon', 'Herbs', 'Lemon', 'Olive Oil'],
          allergens: ['Fish'],
          spicy: false,
          vegetarian: false,
          available: true,
          rating: 4.8,
          ordersCount: 156,
        },
        {
          id: 2,
          name: 'Caesar Salad',
          category: 'Salads',
          price: 12.99,
          description: 'Crisp romaine lettuce with parmesan cheese and croutons',
          image: 'https://picsum.photos/seed/caesar/300/200',
          ingredients: ['Romaine Lettuce', 'Parmesan', 'Croutons', 'Caesar Dressing'],
          allergens: ['Dairy', 'Gluten'],
          spicy: false,
          vegetarian: true,
          available: true,
          rating: 4.5,
          ordersCount: 89,
        },
        {
          id: 3,
          name: 'Spicy Chicken Wings',
          category: 'Appetizers',
          price: 14.99,
          description: 'Crispy chicken wings with our signature spicy sauce',
          image: 'https://picsum.photos/seed/wings/300/200',
          ingredients: ['Chicken', 'Spicy Sauce', 'Vegetables'],
          allergens: [],
          spicy: true,
          vegetarian: false,
          available: true,
          rating: 4.6,
          ordersCount: 178,
        },
        {
          id: 4,
          name: 'Margherita Pizza',
          category: 'Main Course',
          price: 16.99,
          description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
          image: 'https://picsum.photos/seed/pizza/300/200',
          ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Basil'],
          allergens: ['Gluten', 'Dairy'],
          spicy: false,
          vegetarian: true,
          available: false,
          rating: 4.4,
          ordersCount: 67,
        },
        {
          id: 5,
          name: 'Beef Steak',
          category: 'Main Course',
          price: 28.99,
          description: 'Premium beef steak grilled to your preference',
          image: 'https://picsum.photos/seed/steak/300/200',
          ingredients: ['Beef', 'Salt', 'Pepper', 'Herbs'],
          allergens: [],
          spicy: false,
          vegetarian: false,
          available: true,
          rating: 4.9,
          ordersCount: 234,
        },
        {
          id: 6,
          name: 'Pasta Carbonara',
          category: 'Main Course',
          price: 18.99,
          description: 'Classic Italian pasta with bacon, eggs, and parmesan',
          image: 'https://picsum.photos/seed/pasta/300/200',
          ingredients: ['Pasta', 'Bacon', 'Eggs', 'Parmesan', 'Black Pepper'],
          allergens: ['Dairy', 'Eggs', 'Gluten'],
          spicy: false,
          vegetarian: false,
          available: true,
          rating: 4.7,
          ordersCount: 203,
        },
      ];
      setProducts(mockProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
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
    handleMenuClose();
  };

  const handleDelete = () => {
    console.log('Delete product:', selectedProduct);
    handleMenuClose();
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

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
        Product List
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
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
            <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
              Add New Product
            </Button>
          </Box>

          <Grid container spacing={3}>
            {paginatedProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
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
                    height="180"
                    image={product.image}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        {product.name}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                        <Chip
                          label={product.category}
                          size="small"
                          sx={{
                            bgcolor: getCategoryColor(product.category),
                            color: 'white',
                            fontWeight: 'bold',
                          }}
                        />
                        {product.spicy && (
                          <Chip label="Spicy" size="small" color="error" />
                        )}
                        {product.vegetarian && (
                          <Chip label="Vegetarian" size="small" color="success" />
                        )}
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {product.description}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                        <AttachMoney sx={{ fontSize: 16, mr: 0.5 }} />
                        {product.price.toFixed(2)}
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

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination
              count={Math.ceil(filteredProducts.length / rowsPerPage)}
              page={page}
              onChange={handleChangePage}
              color="primary"
              sx={{ '& .MuiPaginationItem-root': { color: '#CC3333' } }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* View Product Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Product Details</DialogTitle>
        <DialogContent>
          {selectedProduct && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box
                    component="img"
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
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
                    {selectedProduct.name}
                  </Typography>
                  <Typography variant="body1" color="primary" sx={{ fontSize: 24, fontWeight: 'bold', mb: 2 }}>
                    ${selectedProduct.price.toFixed(2)}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip
                      label={selectedProduct.category}
                      sx={{
                        bgcolor: getCategoryColor(selectedProduct.category),
                        color: 'white',
                      }}
                    />
                    {selectedProduct.spicy && (
                      <Chip label="Spicy" color="error" />
                    )}
                    {selectedProduct.vegetarian && (
                      <Chip label="Vegetarian" color="success" />
                    )}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {selectedProduct.description}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>
                    Ingredients
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {selectedProduct.ingredients.map((ingredient, index) => (
                      <Chip key={index} label={ingredient} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Grid>
                {selectedProduct.allergens.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle1" gutterBottom>
                      Allergens
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedProduct.allergens.map((allergen, index) => (
                        <Chip key={index} label={allergen} size="small" color="warning" />
                      ))}
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          <Button variant="contained" sx={{ bgcolor: '#CC3333' }}>
            Edit Product
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductList;

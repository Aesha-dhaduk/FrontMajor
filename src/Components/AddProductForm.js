import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  AddPhotoAlternate,
  Save,
  Cancel,
  Restaurant,
} from '@mui/icons-material';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    image: null,
    ingredients: '',
    allergens: '',
    spicy: false,
    vegetarian: false,
    available: true,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const categories = [
    'Appetizers',
    'Main Course',
    'Desserts',
    'Beverages',
    'Salads',
    'Soups',
    'Grill',
    'Seafood',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }
    
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Valid price is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.image) {
      newErrors.image = 'Product image is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Product data:', formData);
      setSuccessMessage('Product added successfully!');
      setFormData({
        name: '',
        category: '',
        price: '',
        description: '',
        image: null,
        ingredients: '',
        allergens: '',
        spicy: false,
        vegetarian: false,
        available: true,
      });
      setPreviewImage(null);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error adding product:', error);
      setErrors({ submit: 'Failed to add product. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      category: '',
      price: '',
      description: '',
      image: null,
      ingredients: '',
      allergens: '',
      spicy: false,
      vegetarian: false,
      available: true,
    });
    setPreviewImage(null);
    setErrors({});
    setSuccessMessage('');
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#CC3333' }}>
        Add New Product
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Card sx={{ maxWidth: 800, mx: 'auto' }}>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Product Name */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Product Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={!!errors.name}
                  helperText={errors.name}
                  required
                  InputProps={{
                    startAdornment: <Restaurant sx={{ mr: 1, color: '#666' }} />,
                  }}
                />
              </Grid>

              {/* Category */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.category}>
                  <InputLabel>Category</InputLabel>
                  <Select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    label="Category"
                    required
                  >
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {errors.category && (
                  <Typography variant="caption" color="error" sx={{ mt: 1 }}>
                    {errors.category}
                  </Typography>
                )}
              </Grid>

              {/* Price */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Price ($)"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  error={!!errors.price}
                  helperText={errors.price}
                  required
                  inputProps={{ min: 0, step: 0.01 }}
                />
              </Grid>

              {/* Image Upload */}
              <Grid item xs={12} md={6}>
                <Box>
                  <input
                    accept="image/*"
                    id="image-upload"
                    type="file"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="image-upload">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternate />}
                      sx={{ mb: 2 }}
                    >
                      Upload Image
                    </Button>
                  </label>
                  {errors.image && (
                    <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
                      {errors.image}
                    </Typography>
                  )}
                </Box>

                {/* Image Preview */}
                {previewImage && (
                  <Box
                    component="img"
                    src={previewImage}
                    alt="Product preview"
                    sx={{
                      width: 100,
                      height: 100,
                      objectFit: 'cover',
                      borderRadius: 2,
                      border: '2px solid #CC3333',
                      mt: 2,
                    }}
                  />
                )}
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  error={!!errors.description}
                  helperText={errors.description}
                  required
                  multiline
                  rows={3}
                />
              </Grid>

              {/* Ingredients */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Ingredients"
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleChange}
                  placeholder="e.g., Tomato, Cheese, Basil"
                  helperText="Separate ingredients with commas"
                />
              </Grid>

              {/* Allergens */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Allergens"
                  name="allergens"
                  value={formData.allergens}
                  onChange={handleChange}
                  placeholder="e.g., Dairy, Nuts, Gluten"
                  helperText="Separate allergens with commas"
                />
              </Grid>

              {/* Dietary Options */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Dietary Options
                </Typography>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Chip
                    label="Spicy"
                    color={formData.spicy ? 'error' : 'default'}
                    onClick={() => setFormData(prev => ({ ...prev, spicy: !prev.spicy }))}
                    clickable
                    sx={{ cursor: 'pointer' }}
                  />
                  <Chip
                    label="Vegetarian"
                    color={formData.vegetarian ? 'success' : 'default'}
                    onClick={() => setFormData(prev => ({ ...prev, vegetarian: !prev.vegetarian }))}
                    clickable
                    sx={{ cursor: 'pointer' }}
                  />
                  <Chip
                    label="Available"
                    color={formData.available ? 'primary' : 'default'}
                    onClick={() => setFormData(prev => ({ ...prev, available: !prev.available }))}
                    clickable
                    sx={{ cursor: 'pointer' }}
                  />
                </Box>
              </Grid>

              {/* Action Buttons */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={handleReset}
                    disabled={loading}
                  >
                    Reset
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                    disabled={loading}
                    sx={{ bgcolor: '#CC3333', '&:hover': { bgcolor: '#aa2222' } }}
                  >
                    {loading ? 'Adding...' : 'Add Product'}
                  </Button>
                </Box>
              </Grid>
            </Grid>

            {errors.submit && (
              <Alert severity="error" sx={{ mt: 3 }}>
                {errors.submit}
              </Alert>
            )}
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddProduct;

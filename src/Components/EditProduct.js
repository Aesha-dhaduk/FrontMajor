import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  IconButton,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { adminAPI } from '../services/api';

const EditProduct = ({ productId, onBack, onProductUpdated, isDialog = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setFetchLoading(true);
      const response = await adminAPI.getProductById(productId);
      console.log('Fetched product for editing:', response.data);
      
      if (response.data.success) {
        const product = response.data.data;
        setFormData({
          title: product.title || '',
          description: product.description || '',
          price: product.price || '',
          image: null,
        });
        setImagePreview(product.image || '');
      } else {
        setError('Failed to fetch product details');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product details');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('=== UPDATING PRODUCT ===');
    console.log('Product ID:', productId);
    console.log('Form data:', formData);
    
    if (!formData.title || !formData.description || !formData.price) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      console.log('🚀 Starting product update...');
      
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      
      // Only append image if a new one is selected
      if (formData.image) {
        formDataToSend.append('image', formData.image);
        console.log('📎 New image selected:', formData.image.name);
      } else {
        console.log('📎 Keeping existing image');
      }

      console.log('📤 Sending update data to API...');
      console.log('FormData contents:');
      for (let [key, value] of formDataToSend.entries()) {
        console.log(`  ${key}:`, value);
      }

      const response = await adminAPI.updateProduct(productId, formDataToSend);
      console.log('✅ Update API Response:', response.data);
      
      setSuccess("Product updated successfully!");
      
      // Notify parent component
      if (onProductUpdated) {
        onProductUpdated(response.data.data);
      }
      
      // If in dialog, close immediately. Otherwise go back after 2 seconds
      if (isDialog) {
        // Dialog will be closed by parent component
      } else {
        setTimeout(() => {
          if (onBack) onBack();
        }, 2000);
      }
      
    } catch (err) {
      console.error('❌ Error updating product:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      
      const errorMessage = err.response?.data?.message || err.message || "Failed to update product";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Back Button - Only show if not in dialog */}
      {!isDialog && (
        <Box sx={{ mb: 3 }}>
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" component="span" sx={{ fontWeight: 'bold' }}>
            Edit Product
          </Typography>
        </Box>
      )}

      {/* Success Message */}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Edit Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: 600,
          mx: 'auto',
          p: 3,
          border: '1px solid #ddd',
          borderRadius: 2,
        }}
      >
        {/* Title */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Product Title *
          </Typography>
          <TextField
            fullWidth
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter product title"
            variant="outlined"
            required
          />
        </Box>

        {/* Description */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Description *
          </Typography>
          <TextField
            fullWidth
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            variant="outlined"
            multiline
            rows={4}
            required
          />
        </Box>

        {/* Price */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Price ($) *
          </Typography>
          <TextField
            fullWidth
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter price"
            variant="outlined"
            inputProps={{ min: 0, step: 0.01 }}
            required
          />
        </Box>

        {/* Image */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Product Image
          </Typography>
          
          {/* Current Image Preview */}
          {imagePreview && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Current Image:
              </Typography>
              <img
                src={imagePreview}
                alt="Product preview"
                style={{
                  width: '100%',
                  maxWidth: 300,
                  height: 200,
                  objectFit: 'cover',
                  border: '1px solid #ddd',
                  borderRadius: 4,
                }}
              />
            </Box>
          )}
          
          <TextField
            fullWidth
            type="file"
            onChange={handleImageChange}
            inputProps={{ accept: 'image/*' }}
            helperText="Leave empty to keep current image"
          />
        </Box>

        {/* Submit Button */}
        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              backgroundColor: '#CC3333',
              '&:hover': { backgroundColor: '#b71c1c' },
              flex: 1,
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Update Product'
            )}
          </Button>
          
          <Button
            variant="outlined"
            onClick={onBack}
            disabled={loading}
            sx={{ flex: 1 }}
          >
            Cancel
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default EditProduct;

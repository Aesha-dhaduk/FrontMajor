import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Card,
  CardContent,
  Grid,
  Avatar,
  IconButton,
  Chip,
  Divider,
  Alert,
  CircularProgress,
  Container,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import {
  CloudUpload,
  RestaurantMenu,
  AttachMoney,
  Description,
  Image,
  ArrowBack,
  Save,
  Preview,
} from '@mui/icons-material';
import axios from 'axios';

const AddProduct = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [productData, setProductData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    image: null,
    imagePreview: '',
    inStock: true,
    featured: false
  });

  const steps = ['Basic Info', 'Pricing', 'Image', 'Review'];

  const handleInputChange = (field) => (event) => {
    setProductData({
      ...productData,
      [field]: event.target.value
    });
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setProductData({
          ...productData,
          image: file,
          imagePreview: URL.createObjectURL(file)
        });
      } else {
        setError('Please upload an image file');
      }
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!productData.title || !productData.description || !productData.price) {
      setError('Please fill in all required fields');
      return;
    }

    if (!productData.image) {
      setError('Please upload a product image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('title', productData.title);
      formData.append('description', productData.description);
      formData.append('price', productData.price);
      formData.append('category', productData.category);
      formData.append('image', productData.image);
      formData.append('inStock', productData.inStock);
      formData.append('featured', productData.featured);

      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      const config = token ? { 
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        } 
      } : { headers: { 'Content-Type': 'multipart/form-data' } };

      const response = await axios.post('http://localhost:9090/product', formData, config);
      
      setSuccess('Product added successfully!');
      // Reset form
      setProductData({
        title: '',
        description: '',
        price: '',
        category: '',
        image: null,
        imagePreview: '',
        inStock: true,
        featured: false
      });
      setActiveStep(0);
      
    } catch (error) {
      console.error('Error adding product:', error);
      setError('Failed to add product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      handleSubmit();
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Product Title"
                  value={productData.title}
                  onChange={(e) => handleInputChange('title')}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <IconButton position="start">
                        <RestaurantMenu />
                      </IconButton>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  value={productData.description}
                  onChange={(e) => handleInputChange('description')}
                  required
                  multiline
                  rows={4}
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <IconButton position="start">
                        <Description />
                      </IconButton>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Category"
                  value={productData.category}
                  onChange={(e) => handleInputChange('category')}
                  variant="outlined"
                  placeholder="e.g., Appetizers, Main Course, Desserts"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stock Status"
                  select
                  value={productData.inStock ? 'In Stock' : 'Out of Stock'}
                  onChange={(e) => handleInputChange('inStock')}
                  variant="outlined"
                  SelectProps={{
                    native: true,
                  }}
                >
                  <option value={true}>In Stock</option>
                  <option value={false}>Out of Stock</option>
                </TextField>
              </Grid>
            </Grid>
          </Box>
        );
      case 1:
        return (
          <Box sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Price"
                  value={productData.price}
                  onChange={(e) => handleInputChange('price')}
                  required
                  type="number"
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <IconButton position="start">
                        <AttachMoney />
                      </IconButton>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Card variant="outlined">
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Pricing Preview
                    </Typography>
                    <Typography variant="h4" color="primary">
                      ${productData.price || '0.00'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {productData.inStock ? 'Available' : 'Out of Stock'}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ border: '2px dashed #ccc' }}>
                  <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <input
                      accept="image/*"
                      id="image-upload"
                      type="file"
                      hidden
                      onChange={handleImageUpload}
                    />
                    <label htmlFor="image-upload">
                      <IconButton
                        color="primary"
                        component="span"
                        sx={{
                          width: 80,
                          height: 80,
                          bgcolor: 'grey.100',
                          '&:hover': { bgcolor: 'grey.200' },
                          cursor: 'pointer'
                        }}
                      >
                        {productData.imagePreview ? (
                          <Avatar
                            src={productData.imagePreview}
                            sx={{ width: 80, height: 80 }}
                            variant="rounded"
                          />
                        ) : (
                          <CloudUpload sx={{ fontSize: 40 }} />
                        )}
                      </IconButton>
                    </label>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {productData.imagePreview ? 'Change Image' : 'Upload Product Image'}
                    </Typography>
                    {productData.imagePreview && (
                      <Chip
                        label="Image Selected"
                        color="success"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    )}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
      case 3:
        return (
          <Box sx={{ mt: 3 }}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Review Product Details
                </Typography>
                <Divider sx={{ mb: 3 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <strong>Title:</strong> {productData.title || 'Not specified'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <strong>Description:</strong> {productData.description || 'Not specified'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2">
                      <strong>Price:</strong> ${productData.price || '0.00'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2">
                      <strong>Category:</strong> {productData.category || 'Not specified'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <strong>Stock Status:</strong>{' '}
                      <Chip
                        label={productData.inStock ? 'In Stock' : 'Out of Stock'}
                        color={productData.inStock ? 'success' : 'error'}
                        size="small"
                      />
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <strong>Image:</strong>{' '}
                      {productData.imagePreview ? (
                        <Chip
                          label="Image Uploaded"
                          color="success"
                          size="small"
                          icon={<Preview />}
                        />
                      ) : (
                        <Chip
                          label="No Image"
                          color="warning"
                          size="small"
                        />
                      )}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <IconButton onClick={() => window.history.back()} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#CC3333' }}>
          Add New Product
        </Typography>
      </Box>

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

      <Paper elevation={3} sx={{ p: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ mt: 4 }}>
          {renderStepContent(activeStep)}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            sx={{ mr: 1 }}
          >
            Back
          </Button>
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={loading}
            sx={{
              backgroundColor: '#CC3333',
              '&:hover': { backgroundColor: '#b71c1c' },
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              activeStep === steps.length - 1 ? 'Add Product' : 'Next'
            )}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default AddProduct;

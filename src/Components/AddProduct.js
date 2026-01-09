import React, { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { adminAPI, testBackendConnection } from '../services/api';
import logo from "../Assets/images/logo.png";

const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    image: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("");

  // Test backend connection on component mount
  React.useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      setConnectionStatus("Testing connection...");
      const isConnected = await testBackendConnection();
      if (isConnected) {
        setConnectionStatus("Backend connected ✅");
      } else {
        setConnectionStatus("Backend not connected ❌");
      }
    } catch (error) {
      setConnectionStatus("Connection test failed ❌");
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
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('=== SUBMITTING PRODUCT ===');
    console.log('Form data:', formData);
    
    // First, test backend connection
    try {
      console.log('🔍 Testing backend connection...');
      const testResponse = await fetch('http://localhost:9090/test');
      if (testResponse.ok) {
        console.log('✅ Backend connection successful!');
      } else {
        console.log('❌ Backend connection failed!');
        setError('Backend connection failed. Please check if backend is running on port 9090.');
        return;
      }
    } catch (testError) {
      console.error('❌ Backend test error:', testError);
      setError('Cannot connect to backend. Please ensure backend is running on port 9090.');
      return;
    }
    
    if (!formData.title || !formData.description || !formData.price || !formData.image) {
      console.log('❌ Validation failed:', {
        title: !!formData.title,
        description: !!formData.description,
        price: !!formData.price,
        image: !!formData.image
      });
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      console.log('🚀 Starting product submission...');
      
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('image', formData.image);
      
      // Get user from sessionStorage
      const user = JSON.parse(sessionStorage.getItem('user') || '{}');
      console.log('User from sessionStorage:', user);
      
      if (user._id) {
        formDataToSend.append('userId', user._id);
        console.log('Added userId to form data:', user._id);
      } else {
        console.log('⚠️ No user ID found, proceeding without it');
      }

      console.log('📤 Sending data to API...');
      console.log('FormData contents:');
      for (let [key, value] of formDataToSend.entries()) {
        console.log(`  ${key}:`, value);
      }

      // Show the exact URL being called
      const baseURL = 'http://localhost:9090';
      const endpoint = '/products/add';
      const fullURL = baseURL + endpoint;
      console.log('🌐 Full URL being called:', fullURL);

      const response = await adminAPI.createProduct(formDataToSend);
      console.log('✅ API Response:', response.data);
      
      setSuccess("Product added successfully! Redirecting to product list...");
      
      // Reset form
      setFormData({
        title: "",
        description: "",
        price: "",
        image: null
      });
      
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
      
      // Navigate to product list after 1 second
      setTimeout(() => {
        navigate('/admin/products', { state: { refresh: true } });
      }, 1000);
      
    } catch (err) {
      console.error('❌ Error adding product:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      console.error('Error message:', err.message);
      console.error('Full error object:', err);
      
      // Show the exact error from backend
      if (err.response?.data?.message) {
        setError(`Backend Error: ${err.response.data.message}`);
      } else if (err.response?.status === 404) {
        setError(`404 Error: Endpoint not found. Check if backend is running on port 9090`);
      } else if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        setError(`Network Error: Cannot connect to backend. Please ensure backend is running on port 9090`);
      } else if (err.response?.status === 500) {
        setError(`Server Error: ${err.response?.data?.message || 'Internal server error occurred'}`);
      } else if (err.response?.status === 400) {
        setError(`Bad Request: ${err.response?.data?.message || 'Invalid data provided'}`);
      } else {
        const errorMessage = err.message || "Failed to add product";
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: 560,
          padding: 4,
          borderRadius: 2,
        }}
      >
        {/* Logo / Title */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 3,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="logo"
            sx={{
              height: 45,
              width: 130,
              objectFit: "contain",
            }}
          />
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        {/* Connection Status */}
        {connectionStatus && (
          <Alert 
            severity={connectionStatus.includes("✅") ? "success" : "error"} 
            sx={{ mb: 2 }}
            action={
              <Button size="small" onClick={testConnection}>
                Test Again
              </Button>
            }
          >
            {connectionStatus}
          </Alert>
        )}

        {/* Title */}
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          margin="normal"
        />

        {/* Description */}
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          multiline
          rows={3}
          margin="normal"
        />

        {/* Price */}
        <TextField
          fullWidth
          label="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          type="number"
          required
          margin="normal"
        />

        {/* Upload Image */}
        <Button
          fullWidth
          variant="outlined"
          component="label"
          sx={{
            mt: 2,
            py: 1.2,
            borderColor: "#000",
            color: "#000",
          }}
        >
          {formData.image ? formData.image.name : "UPLOAD IMAGE"}
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />
        </Button>

        {/* Add Product */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          sx={{
            mt: 3,
            py: 1.3,
            backgroundColor: "#d32f2f",
            "&:hover": {
              backgroundColor: "#b71c1c",
            },
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "ADD PRODUCT"}
        </Button>
      </Paper>
    </Box>
  );
};

export default AddProduct;

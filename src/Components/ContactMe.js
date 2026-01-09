import {
  Box,
  Container,
  TextField,
  Typography,
  Grid,
  Button,
  Snackbar,
  Alert,
  CircularProgress
} from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import logo from "../Assets/images/logo.png";

const ContactMe = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    comment: ""
  });

  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
    if (!form.contact.trim()) newErrors.contact = "Contact number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.comment.trim()) newErrors.comment = "Comment is required";
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});
    
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/contact/send`, {
        name: form.name,
        email: form.email,
        contact: form.contact,
        address: form.address,
        comment: form.comment
      });

      setSnackbar({
        open: true,
        message: 'Your message has been sent successfully! We will contact you soon.',
        severity: 'success'
      });

      // Reset form
      setForm({
        name: '',
        email: '',
        contact: '',
        address: '',
        comment: ''
      });

    } catch (error) {
      console.error('Contact form error:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || error.message || 'Failed to send message. Please try again.',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="md">
        {/* Heading */}
          <Typography
            align="center"
            variant="h5"
            sx={{ mb: 1, fontWeight: 600 ,fontSize:20,color:"#CC3333",fontFamily: "Lobster Two, cursive"}}
          >
            Contact Us
          </Typography>
      <Box sx={{display:"flex",justifyContent:"center",fontSize:30,fontWeight:600,mb:1}}>Please Get In Touch With Us</Box>
        <Box sx={{ border: "2px solid #E9E9E9", p: 4 }}>
          <form onSubmit={handleSubmit}>
            {/* Logo */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <img src={logo} alt="logo" />
            </Box>

            {/* Form */}
            <Grid container spacing={3}>

            {/* Row 1 */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Your Name *"
                name="name"
                value={form.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                sx={{width:380}}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Your Email *"
                name="email"
                value={form.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                sx={{width:380}}
              />
            </Grid>

            {/* Row 2 */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Contact Number *"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                error={!!errors.contact}
                helperText={errors.contact}
                sx={{width:380}}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Address *"
                name="address"
                value={form.address}
                onChange={handleChange}
                error={!!errors.address}
                helperText={errors.address}
                sx={{width:380}}
              />
            </Grid>

            {/* Comment (single full width) */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Comment *"
                multiline
                rows={4}
                name="comment"
                value={form.comment}
                onChange={handleChange}
                error={!!errors.comment}
                helperText={errors.comment}
                sx={{width:783}}
              />
            </Grid>

            {/* Button */}
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    px: 4,
                    py: 1.5,
                    backgroundColor: "#d32f2f",
                    "&:hover": {
                      backgroundColor: "#b71c1c",
                    },
                  }}
                >
                  {loading ? (
                    <>
                      <CircularProgress size={20} sx={{ mr: 1 }} />
                      SENDING...
                    </>
                  ) : (
                    "SEND MESSAGE"
                  )}
                </Button>
              </Box>
            </Grid>

            </Grid>
          </form>
        </Box>
      </Container>
      
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactMe;

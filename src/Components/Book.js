import { Box, Container, Typography , TextField, Snackbar, Alert } from "@mui/material";
import React, { useState } from "react";
import bookimg from "../Assets/images/bookimg1.png";
import bookback from "../Assets/images/bookback.png";
import barr1 from "../Assets/images/barr1.png"
import barr2 from "../Assets/images/barr2.png"
import logo from '../Assets/images/logo.png';
import Button from '@mui/material/Button';
import axios from 'axios';

const Book = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    date: '',
    time: '',
    peopleCount: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.contact.trim()) newErrors.contact = 'Phone number is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time.trim()) newErrors.time = 'Time is required';
    if (!formData.peopleCount || formData.peopleCount < 1) newErrors.peopleCount = 'Number of people is required';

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
    
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/reservation/book`, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        contact: formData.contact,
        date: formData.date,
        time: formData.time,
        peopleCount: parseInt(formData.peopleCount)
      });

      setSnackbar({
        open: true,
        message: 'Reservation booked successfully! We will contact you soon.',
        severity: 'success'
      });

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        contact: '',
        date: '',
        time: '',
        peopleCount: ''
      });

    } catch (error) {
      console.error('Reservation error:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || error.message || 'Failed to book reservation. Please try again.',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Box>
      <Container>
        <Box sx={{ backgroundImage: `url(${bookback})`, height: 550, backgroundSize: "cover", backgroundRepeat: "no-repeat", mt: 10 }}>
          <Box sx={{ pt: 5 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                height: 35
              }}
            >
              <img src={bookimg}></img>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: 38,
                fontFamily: "initial",
                mt: 1,
              }}
            >
              Make A Reservation
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                color: "#666666",
                mt: 1,
              }}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat
              aspernatur ipsa veritatis
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "center", color: "#666666" }}
            >
              consectetur minima quasi eius ipsa aspernatur adipisicing elit
              veritatis
            </Box>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-around", mt: 8 }}>
            <Box
              sx={{
                border: "5px dashed #E5D7C2",
                borderRadius: 50,
                width: 100,
                height: 100,
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
                fontFamily: "initial",
                fontSize: 38
              }}
            >
              01
            </Box>
            <Box sx={{ fontSize: 22, fontWeight: 600, fontFamily: "initial", mt: 14, ml: -22 }}>BOOKING</Box>
            <Box sx={{ mt: 10 }}><img src={barr1}></img></Box>
            <Box
              sx={{
                border: "5px dashed #E5D7C2",
                borderRadius: 50,
                width: 100,
                height: 100,
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
                fontFamily: "initial",
                fontSize: 38,
                mt: 10
              }}
            >
              02
            </Box>
            <Box sx={{ fontSize: 22, fontWeight: 600, fontFamily: "initial", mt: 24, ml: -23 }}>GIVE YOUR</Box>
            <Box sx={{ fontSize: 22, fontWeight: 600, fontFamily: "initial", mt: 28, ml: -23 }}>DETAILS</Box>
            <Box sx={{ mt: 4 }}><img src={barr2}></img></Box>
            <Box
              sx={{
                border: "5px dashed #E5D7C2",
                borderRadius: 50,
                width: 100,
                height: 100,
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
                fontFamily: "initial",
                fontSize: 38
              }}
            >
              03
            </Box>
            <Box sx={{ fontSize: 22, fontWeight: 600, fontFamily: "initial", mt: 14, ml: -25 }}>CONFIRMATION</Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
          <Box sx={{ height: 750, width: 750, border: "2px solid #E9E9E9" }}>
            <div className="logo">
              <img src={logo} style={{ marginLeft: 270, marginTop: 20, marginBottom: 50 }} />
            </div>
            <form onSubmit={handleSubmit}>
              <Box sx={{ display: "flex", justifyContent: "center", gap: 7 }}>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>First Name</Typography>
                  <TextField 
                    label="Enter Your First Name" 
                    variant="outlined" 
                    sx={{ width: 320 }}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>Last Name</Typography>
                  <TextField 
                    label="Enter Your Last Name" 
                    variant="outlined" 
                    sx={{ width: 320 }}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />
                </Box>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>Email</Typography>
                  <TextField 
                    label="Enter Your Email" 
                    variant="outlined" 
                    sx={{ width: 320 }}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>Contact</Typography>
                  <TextField 
                    label="Enter Your Phone Number" 
                    variant="outlined" 
                    sx={{ width: 320 }}
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    error={!!errors.contact}
                    helperText={errors.contact}
                  />
                </Box>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>Date</Typography>
                  <TextField 
                    type="date"
                    variant="filled" 
                    sx={{ width: 320 }}
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    error={!!errors.date}
                    helperText={errors.date}
                    InputLabelProps={{ shrink: true }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>Time</Typography>
                  <TextField 
                    label="HH:MM" 
                    variant="outlined" 
                    sx={{ width: 320 }}
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    error={!!errors.time}
                    helperText={errors.time}
                    inputProps={{ placeholder: "10:30" }}
                  />
                </Box>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
                <Box>
                  <Typography sx={{ fontSize: 19 }}>How Many People Are Coming ?</Typography>
                  <TextField 
                    type="number"
                    label="Number of People" 
                    variant="filled" 
                    sx={{ width: 693, mt: 2 }}
                    name="peopleCount"
                    value={formData.peopleCount}
                    onChange={handleChange}
                    error={!!errors.peopleCount}
                    helperText={errors.peopleCount}
                    inputProps={{ min: 1, max: 20 }}
                  />
                </Box>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Button 
                  variant="contained" 
                  sx={{ backgroundColor: "#CC3333", color: "#FFFFFF", height: 45, width: 190, ml: 3.2, mt: 5 }}
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Booking...' : 'Book A Table'}
                </Button>
              </Box>
            </form>
          </Box>
        </Box>
        <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
          <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Book;

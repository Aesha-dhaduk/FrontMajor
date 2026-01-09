import { Box, Container, TextField, Typography, Alert, CircularProgress } from "@mui/material";
import React, { useState } from "react";
import Button from "@mui/material/Button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../Assets/images/logo.png";

const Registration = () => {
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    address: "",
    city: "",
    postcode: "",
    country: "",
    regionstate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  function handleSubmit() {
    // Clear previous messages
    setError("");
    setSuccess("");
    
    // basic validation
    if (!user.firstname || !user.lastname || !user.email || !user.password) {
      setError("All required fields must be filled");
      return;
    }

    if (user.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!user.email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    // Prepare user data for backend
    const userData = {
      firstName: user.firstname,
      lastName: user.lastname,
      email: user.email,
      password: user.password,
      address: user.address,
      city: user.city,
      postCode: user.postcode,
      country: user.country,
      regionState: user.regionstate,
      isAdmin: false
    };

    // Call your backend API
    console.log('🔍 Attempting registration with data:', userData);
    console.log('🌐 Making API call to: http://localhost:9090/user/register');
    
    axios
      .post("http://localhost:9090/user/register", userData)
      .then((res) => {
        console.log('✅ Registration response:', res.data);
        console.log('📊 Response status:', res.status);
        setLoading(false);
        setSuccess("Registration successful! Redirecting to login...");
        
        // Store token if returned
        if (res.data.token) {
          console.log('🔑 Storing token in localStorage');
          localStorage.setItem("authToken", res.data.token);
        } else {
          console.log('⚠️ No token received in response');
        }
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          console.log('🔄 Redirecting to login page...');
          navigate("/login");
        }, 2000);
      })
      .catch((err) => {
        setLoading(false);
        console.error("❌ Registration error:", err);
        console.error("📊 Error details:", {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status,
          config: err.config
        });
        
        // Handle different error types
        if (err.response) {
          console.log('🔍 Server responded with error:', err.response.status);
          if (err.response.status === 400) {
            setError(err.response.data.message || "User already exists or invalid data");
          } else if (err.response.status === 500) {
            setError("Server error. Please try again later.");
          } else {
            setError("Registration failed. Please try again.");
          }
        } else if (err.request) {
          console.log('🔍 Network error - no response received');
          setError("Network error. Please check your connection and ensure backend is running on port 9090.");
        } else {
          console.log('🔍 Unexpected error occurred');
          setError("An unexpected error occurred. Check console for details.");
        }
      });
  }

  return (
    <Box>
      <Container>
        <Box>
          <Box
            sx={{
              height: 820,
              width: 750,
              border: "2px solid #E9E9E9",
              borderRadius: "10px",
              marginTop: "50px",
              marginBottom: "50px",
              padding: "20px",
            }}
          >
            {/* Error and Success Messages */}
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

            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
              <img src={logo} alt="Logo" style={{ height: "100px" }} />
            </Box>

            {/* First + Last name */}
            <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
              <Box>
                <Typography sx={{ fontSize: 19 }}>First Name*</Typography>
                <TextField
                  label="Enter Your First Name"
                  variant="outlined"
                  sx={{ width: 320 }}
                  name="firstname"
                  value={user.firstname}
                  onChange={handleChange}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Last Name*</Typography>
                <TextField
                  label="Enter Your Last Name"
                  variant="outlined"
                  sx={{ width: 320 }}
                  name="lastname"
                  value={user.lastname}
                  onChange={handleChange}
                />
              </Box>
            </Box>

            {/* Email + Password */}
            <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Email*</Typography>
                <TextField
                  label="Enter Your Email"
                  variant="outlined"
                  sx={{ width: 320 }}
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Password*</Typography>
                <TextField
                  type="password"
                  label="Enter Your password"
                  variant="outlined"
                  sx={{ width: 320 }}
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                />
              </Box>
            </Box>

            {/* Address */}
            <Box sx={{ mt: 5, ml: 3.3 }}>
              <Typography sx={{ fontSize: 19 }}>Address*</Typography>
              <TextField
                label="Address"
                variant="outlined"
                sx={{ width: 693 }}
                name="address"
                value={user.address}
                onChange={handleChange}
              />
            </Box>

            {/* City + Post Code */}
            <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
              <Box>
                <Typography sx={{ fontSize: 19 }}>City*</Typography>
                <TextField
                  label="City"
                  variant="filled"
                  sx={{ width: 320 }}
                  name="city"
                  value={user.city}
                  onChange={handleChange}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Post Code*</Typography>
                <TextField
                  label="Post Code"
                  variant="outlined"
                  sx={{ width: 320 }}
                  name="postcode"
                  value={user.postcode}
                  onChange={handleChange}
                />
              </Box>
            </Box>

            {/* Country + Region */}
            <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 5 }}>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Country*</Typography>
                <TextField
                  label="Country"
                  variant="filled"
                  sx={{ width: 320 }}
                  name="country"
                  value={user.country}
                  onChange={handleChange}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 19 }}>Region State*</Typography>
                <TextField
                  label="Region State"
                  variant="filled"
                  sx={{ width: 320 }}
                  name="regionstate"
                  value={user.regionstate}
                  onChange={handleChange}
                />
              </Box>
            </Box>

            {/* Signup button + login link */}
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#F53E32",
                  color: "#FFFFFF",
                  height: 45,
                  width: 130,
                  ml: 3.2,
                  mt: 5,
                }}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Signup"
                )}
              </Button>
              <Link to={"/login"} style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    mr: 3.2,
                    mt: 5,
                    fontSize: 18,
                    color: "#777777",
                    letterSpacing: 1,
                  }}
                >
                  Have an account ?
                </Typography>
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Registration;

import { Box, Container, TextField, Typography, Alert, CircularProgress } from "@mui/material";
import React, { useState } from "react";
import Button from '@mui/material/Button';
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import logo from '../Assets/images/logo.png';

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  function handleSubmit() {
    // Clear previous errors
    setError("");
    
    // Basic validation
    if (!user.email || !user.password) {
      setError("Email and password are required");
      return;
    }

    if (!user.email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    if (user.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    console.log('🔍 Attempting login with:', { email: user.email });
    console.log('🌐 Making API call to: http://localhost:9090/user/login');

    // Call your backend API
    axios
      .post("http://localhost:9090/user/login", {
        email: user.email,
        password: user.password
      })
      .then((res) => {
        console.log('✅ Login response:', res.data);
        console.log('📊 Response status:', res.status);
        setLoading(false);
        
        // Store token based on remember me
        if (rememberMe) {
          console.log('🔑 Storing token in localStorage (remember me)');
          localStorage.setItem("authToken", res.data.token);
        } else {
          console.log('🔑 Storing token in sessionStorage');
          sessionStorage.setItem("authToken", res.data.token);
        }
        
        // Store user data
        if (res.data.user) {
          console.log('👤 Storing user data:', res.data.user);
          if (rememberMe) {
            localStorage.setItem("user", JSON.stringify(res.data.user));
          } else {
            sessionStorage.setItem("user", JSON.stringify(res.data.user));
          }
        }
        
        console.log('🔄 Redirecting to home page...');
        navigate("/Home");
      })
      .catch((err) => {
        setLoading(false);
        console.error("❌ Login error:", err);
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
            setError("Invalid email or password");
          } else if (err.response.status === 404) {
            setError("User not found");
          } else if (err.response.status === 500) {
            setError("Server error. Please try again later.");
          } else {
            setError("Login failed. Please try again.");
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
          <Box sx={{height:500,width:550,border:"2px solid #E9E9E9",ml:38,mt:14}}>
            {/* Error Message */}
            {error && (
              <Alert severity="error" sx={{ mb: 2, mx: 2 }}>
                {error}
              </Alert>
            )}

            <div className="logo">
              <img src={logo} style={{marginLeft:200,marginTop:35}}/>
            </div>

            <Box sx={{mt:5,ml:4}}>
              <Typography sx={{fontSize:19,color:"#444444"}}>Email address*</Typography>
              <TextField 
                label="Enter Your Email" 
                variant="outlined" 
                sx={{width:482}} 
                name="email" 
                value={user.email} 
                onChange={handleChange}
              />
            </Box>

            <Box sx={{mt:5,ml:4}}>
              <Typography sx={{fontSize:19,color:"#444444"}}>Password*</Typography>
              <TextField 
                label="Password" 
                variant="outlined" 
                sx={{width:482}} 
                name="password" 
                value={user.password} 
                onChange={handleChange}
                type="password"
              />
            </Box>

            {/* Remember Me Checkbox */}
            <Box sx={{display:"flex",justifyContent:"flex-start",mt:2,ml:4}}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{ color: "#7A7A7A" }} 
                  />
                }
                label="Remember Me"
                sx={{ color: "#7A7A7A"}}
              />
            </Box>

            <Box sx={{display:"flex",justifyContent:"space-between",mt:2}}>
              <Button 
                variant="contained" 
                sx={{backgroundColor:"#CC3333",color:"#FFFFFF",height:50,width:110,ml:4,mt:2}} 
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Login"
                )}
              </Button>
              <Link to={'/register'} style={{textDecoration:"none"}}>
                <Typography sx={{mr:3.2,mt:4,fontSize:18,color:"#777777",letterSpacing:1}}>
                  Signup ?
                </Typography>
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Login
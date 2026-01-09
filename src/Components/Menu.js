import React from 'react';
import { Box, Typography } from '@mui/material';
import UserProducts from './UserProducts';

// Front-side Menu page: shows all products coming from backend `/products` API
const Menu = () => {
  return (
    <Box sx={{ py: 4 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 'bold', color: '#CC3333', mb: 3 }}
      >
        Our Menu
      </Typography>
      <UserProducts />
    </Box>
  );
};

export default Menu;
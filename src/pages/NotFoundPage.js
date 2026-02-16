import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', py: 6 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
        Page not found
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
        The page you are looking for does not exist.
      </Typography>
      <Button component={RouterLink} to="/products" variant="contained">
        Go to Products
      </Button>
    </Box>
  );
}

export default NotFoundPage;

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from '@mui/material';
import { logout } from '../features/auth/authSlice';

function AppLayout({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <AppBar position="static" color="primary" elevation={1}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            React Redux Task
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {token ? (
              <>
                <Button component={RouterLink} to="/products" color="inherit">
                  Products
                </Button>
                <Button component={RouterLink} to="/records" color="inherit">
                  Records
                </Button>
                <Typography variant="body2" sx={{ alignSelf: 'center', mx: 1 }}>
                  {user?.firstName ? `Hi, ${user.firstName}` : 'Logged in'}
                </Typography>
                <Button onClick={handleLogout} color="inherit">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button component={RouterLink} to="/login" color="inherit">
                  Login
                </Button>
                <Button component={RouterLink} to="/register" color="inherit">
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>{children}</Container>
    </Box>
  );
}

export default AppLayout;

// import React, { useState } from 'react';
// import {
//   Container,
//   Box,
//   Typography,
//   Paper,
//   Alert,
//   CircularProgress,
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import Input from '../atoms/Input';
// import Button from '../atoms/Button';

// const LoginPage = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const result = login(email, password);
      
//       if (result.success) {
//         navigate('/');
//       } else {
//         setError(result.message || 'Login failed');
//       }
//     } catch (err) {
//       setError('An error occurred during login');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container component="main" maxWidth="xs">
//       <Box
//         sx={{
//           marginTop: 8,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//         }}
//       >
//         <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
//           <Box sx={{ textAlign: 'center', mb: 3 }}>
//             <Typography component="h1" variant="h4" fontWeight="bold">
//               NOVAC Admin
//             </Typography>
//             <Typography variant="subtitle1" color="textSecondary">
//               Admin Panel Login
//             </Typography>
//           </Box>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           <Box component="form" onSubmit={handleSubmit}>
//             <Input
//               label="Email Address"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               fullWidth
//               margin="normal"
//               autoFocus
//             />
//             <Input
//               label="Password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               fullWidth
//               margin="normal"
//             />
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               disabled={loading}
//               sx={{ mt: 3, mb: 2 }}
//             >
//               {loading ? <CircularProgress size={24} /> : 'Sign In'}
//             </Button>
//             <Box sx={{ mt: 2 }}>
//               <Typography variant="body2" color="textSecondary" align="center">
//                 Demo Credentials:<br />
//                 Email: admin@novac.com<br />
//                 Password: admin123
//               </Typography>
//             </Box>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default LoginPage;


import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import { Phone as PhoneIcon, Lock as LockIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../atoms/Input';
import Button from '../atoms/Button';

const LoginPage = () => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // ✅ Mobile number validation
  const isValidMobile = (mobile) => {
    // Indian mobile number validation (10 digits starting with 6-9)
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(mobile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // ✅ Validate mobile number
    if (!mobile.trim()) {
      setError('Mobile number is required');
      return;
    }

    if (!isValidMobile(mobile)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);

    try {
      // ✅ Mobile number format: Add +91 prefix
      const formattedMobile = `+91${mobile}`;
      const result = await login(formattedMobile, password);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle mobile number input (only numbers, max 10 digits)
  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(value);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Paper 
          elevation={3} 
          sx={{ 
            p: { xs: 3, sm: 4 }, 
            width: '100%',
            borderRadius: 2,
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
              NOVAC Admin
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Admin Panel Login
            </Typography>
          </Box>

          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mb: 3,
                borderRadius: 1,
              }}
              onClose={() => setError('')}
            >
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Input
              label="Mobile Number"
              type="tel"
              value={mobile}
              onChange={handleMobileChange}
              required
              fullWidth
              margin="normal"
              autoFocus
              placeholder="Enter 10-digit mobile number"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon color="action" />
                  </InputAdornment>
                ),
                inputProps: {
                  maxLength: 10,
                  pattern: '[0-9]*',
                  inputMode: 'numeric',
                }
              }}
              helperText="Enter your registered mobile number"
            />
            
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              margin="normal"
              placeholder="Enter your password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading || !mobile || !password}
              sx={{ 
                mt: 3, 
                mb: 2,
                py: 1.5,
                fontSize: '1rem',
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Sign In'
              )}
            </Button>
            
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="textSecondary">
                <strong>Demo Credentials:</strong>
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Mobile: 9876543210
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Password: admin123
              </Typography>
              
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 2,
                  color: 'primary.main',
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                Forgot Password?
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginPage;
import React, { useState } from 'react';
import {
  Container, Box, Typography, Paper, Alert, CircularProgress
} from '@mui/material';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import { verifyOtp } from '../../services/adminApi';
import { useNavigate } from 'react-router-dom';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleVerify = async () => {
    setError('');
    if (otp.length !== 6) return setError('Enter valid 6-digit OTP');

    setLoading(true);
    try {
      const res = await verifyOtp({
        adminId: localStorage.getItem('adminId'),
        otp,
      });

      if (res.data?.success) {
        localStorage.setItem('adminToken', res.data.token);
        localStorage.setItem('refreshToken', res.data.refreshToken);
        navigate('/');
      } else {
        setError(res.data?.message || 'Invalid OTP');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box minHeight="100vh" display="flex" alignItems="center">
        <Paper sx={{ p: 4, width: '100%' }}>
          <Typography variant="h5" align="center">
            Verify OTP
          </Typography>

          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

          <Input
            label="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          />

          <Button fullWidth sx={{ mt: 3 }} onClick={handleVerify}>
            {loading ? <CircularProgress size={22} /> : 'Verify OTP'}
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default VerifyOtp;

import React from 'react';
import { Box, Typography } from '@mui/material';
import DashboardTemplate from '../templates/DashboardTemplate';

const TanageCalculatorPage = () => {
  return (
    <DashboardTemplate>
      <Typography variant="h4">Tanage Calculator</Typography>
      <Box sx={{ p: 2 }}>
        Tanage Calculator Page Content
      </Box>
    </DashboardTemplate>
  );
};

export default TanageCalculatorPage;
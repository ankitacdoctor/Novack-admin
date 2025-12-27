import React from 'react';
import { Box, Typography } from '@mui/material';
import DashboardTemplate from '../templates/DashboardTemplate';

const ComparisonPage = () => {
  return (
    <DashboardTemplate>
      <Typography variant="h4">Comparison</Typography>
      <Box sx={{ p: 2 }}>
        Comparison Page Content
      </Box>
    </DashboardTemplate>
  );
};

export default ComparisonPage;
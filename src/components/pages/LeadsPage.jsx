import React from 'react';
import { Box, Typography } from '@mui/material';
import DashboardTemplate from '../templates/DashboardTemplate';

const LeadsPage = () => {
  return (
    <DashboardTemplate>
      <Typography variant="h4">Leads Management</Typography>
      <Box sx={{ p: 2 }}>
        Leads Page Content
      </Box>
    </DashboardTemplate>
  );
};

export default LeadsPage;
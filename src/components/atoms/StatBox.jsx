import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const StatBox = ({ title, value, subtitle, trend, icon: Icon }) => {
  const isPositive = trend?.includes('+');

  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" fontWeight="bold">
              {value}
            </Typography>
            <Typography color="textSecondary" variant="subtitle2">
              {title}
            </Typography>
            <Box display="flex" alignItems="center" mt={1}>
              {trend && (
                <>
                  {isPositive ? (
                    <TrendingUp sx={{ color: 'success.main', fontSize: 16 }} />
                  ) : (
                    <TrendingDown sx={{ color: 'error.main', fontSize: 16 }} />
                  )}
                  <Typography
                    variant="caption"
                    color={isPositive ? 'success.main' : 'error.main'}
                    ml={0.5}
                  >
                    {trend}
                  </Typography>
                </>
              )}
              <Typography variant="caption" color="textSecondary" ml={1}>
                {subtitle}
              </Typography>
            </Box>
          </Box>
          {Icon && (
            <Box
              sx={{
                backgroundColor: 'primary.main',
                borderRadius: '50%',
                p: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon sx={{ color: 'white' }} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatBox;
import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  Checkbox,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';

const CouponPage = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  return (
    <DashboardTemplate>
      <Box sx={{ width: '100%', p: 3, backgroundColor: '#000000', minHeight: '100vh', color: '#ffffff' }}>
        {/* Header Section - Dark Theme */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 600,
              color: '#ffffff', // White
              fontSize: '24px'
            }}
          >
            Coupons
          </Typography>
          
          <Box display="flex" alignItems="center" gap={2}>
            {/* Search Box - Dark Theme */}
            <TextField
              placeholder="Search coupons..."
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#ffffff' }} />
                  </InputAdornment>
                ),
                sx: {
                  backgroundColor: '#333333',
                  borderRadius: '6px',
                  color: '#ffffff',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#666666',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#888888',
                  },
                  '& .MuiInputBase-input': {
                    color: '#ffffff',
                    '&::placeholder': {
                      color: '#aaaaaa',
                    }
                  }
                }
              }}
              sx={{ width: 250 }}
            />
            
            {/* Filter Button - Dark Theme */}
            <Button
              variant="outlined"
              startIcon={<FilterList sx={{ color: '#ffffff' }} />}
              sx={{
                borderColor: '#666666',
                color: '#ffffff',
                textTransform: 'none',
                borderRadius: '6px',
                fontWeight: 500,
                fontSize: '14px',
                '&:hover': {
                  borderColor: '#888888',
                  backgroundColor: '#333333',
                }
              }}
            >
              Filter
            </Button>
            
            {/* Add Coupon Button - Dark Theme */}
            <Button
              variant="contained"
              startIcon={<Add />}
              sx={{
                backgroundColor: '#ffffff', // White
                color: '#000000', // Black
                textTransform: 'none',
                borderRadius: '6px',
                px: 3,
                fontWeight: 500,
                fontSize: '14px',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#dddddd',
                  boxShadow: 'none',
                }
              }}
            >
              Add Coupon
            </Button>
          </Box>
        </Box>

        {/* Table Section - Dark Theme */}
        <Paper 
          elevation={0} 
          sx={{ 
            width: '100%', 
            overflow: 'hidden',
            border: '1px solid #333333',
            borderRadius: '8px',
            backgroundColor: '#1a1a1a',
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox" sx={{ 
                    bgcolor: '#2a2a2a',
                    borderBottom: '1px solid #333333',
                    py: 2,
                    px: 3
                  }}>
                    <Checkbox
                      disabled
                      sx={{ 
                        color: '#666666',
                        '&.Mui-checked': {
                          color: '#ffffff',
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Code
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Discount
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Expiry date
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Updated at
                  </TableCell>
                  <TableCell sx={{ 
                    bgcolor: '#2a2a2a',
                    fontWeight: 600,
                    color: '#ffffff', // White
                    fontSize: '14px',
                    py: 2,
                    px: 3,
                    borderBottom: '1px solid #333333'
                  }}>
                    Is active
                  </TableCell>
                </TableRow>
              </TableHead>
              
              <TableBody>
                {/* EMPTY STATE */}
                <TableRow>
                  <TableCell 
                    colSpan={7} 
                    align="center" 
                    sx={{ 
                      py: 12,
                      borderBottom: '1px solid #333333',
                      backgroundColor: '#1a1a1a'
                    }}
                  >
                    <Typography 
                      sx={{ 
                        color: '#ffffff', // White
                        fontSize: '16px',
                        fontWeight: 500,
                      }}
                    >
                      No Coupons Found
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          
          {/* Pagination - Dark Theme */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              p: 2.5,
              borderTop: '1px solid #333333',
              backgroundColor: '#2a2a2a'
            }}
          >
            <Box display="flex" alignItems="center">
              <Typography sx={{ 
                color: '#ffffff', // White
                fontSize: '14px', 
                mr: 1.5,
                fontWeight: 400
              }}>
                Rows per page: 
              </Typography>
              <Select
                value={rowsPerPage}
                onChange={handleChangeRowsPerPage}
                size="small"
                sx={{ 
                  '& .MuiOutlinedInput-notchedOutline': { 
                    borderColor: '#666666',
                    borderRadius: '4px'
                  },
                  '& .MuiSelect-select': { 
                    py: 0.75,
                    px: 1.5,
                    color: '#ffffff', // White
                    fontWeight: 400,
                    fontSize: '14px',
                    backgroundColor: '#333333'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#888888',
                  },
                  '& .MuiSvgIcon-root': {
                    color: '#ffffff',
                  },
                  width: '80px',
                  height: '36px',
                  backgroundColor: '#333333'
                }}
              >
                <MenuItem value={5} sx={{ color: '#ffffff', backgroundColor: '#333333', '&:hover': { backgroundColor: '#444444' } }}>5</MenuItem>
                <MenuItem value={10} sx={{ color: '#ffffff', backgroundColor: '#333333', '&:hover': { backgroundColor: '#444444' } }}>10</MenuItem>
                <MenuItem value={25} sx={{ color: '#ffffff', backgroundColor: '#333333', '&:hover': { backgroundColor: '#444444' } }}>25</MenuItem>
                <MenuItem value={50} sx={{ color: '#ffffff', backgroundColor: '#333333', '&:hover': { backgroundColor: '#444444' } }}>50</MenuItem>
              </Select>
            </Box>
            
            <Typography sx={{ 
              color: '#ffffff', // White
              fontSize: '14px', 
              fontWeight: 400
            }}>
              0–0 of 0
            </Typography>
          </Box>
        </Paper>
      </Box>
    </DashboardTemplate>
  );
};

export default CouponPage;
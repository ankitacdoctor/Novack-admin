// import React from 'react';
// import { Box, Typography } from '@mui/material';
// import DashboardTemplate from '../templates/DashboardTemplate';

// const ErrorCodePage = () => (
//   <DashboardTemplate>
//     <Typography variant="h4">Error Code Management</Typography>
//     <Box sx={{ p: 2 }}>Error Code Page Content</Box>
//   </DashboardTemplate>
// );

// export default ErrorCodePage;

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  InputAdornment,
  Tooltip,
  Tabs,
  Tab,
  Divider,
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Visibility,
  Close,
  ArrowBack,
  CheckCircle,
  Cancel,
  FilterList,
  Download,
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';

const ErrorCodePage = () => {
  const [brands, setBrands] = useState([]);
  const [errorCodes, setErrorCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [openAddErrorCode, setOpenAddErrorCode] = useState(false);
  const [openDisableBrand, setOpenDisableBrand] = useState(false);
  const [search, setSearch] = useState('');
  const [acTypeFilter, setAcTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('Split AC');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Mock brands data matching the image
  const mockBrands = [
    {
      id: 1,
      name: "Blue Star",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 1120,
      status: "Disable",
      avatarColor: "#4F46E5",
    },
    {
      id: 2,
      name: "Samsung",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 109,
      status: "Disable",
      avatarColor: "#10B981",
    },
    {
      id: 3,
      name: "Daikin",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 89,
      status: "Disable",
      avatarColor: "#F59E0B",
    },
    {
      id: 4,
      name: "Voltas",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 20,
      status: "Disable",
      avatarColor: "#8B5CF6",
    },
    {
      id: 5,
      name: "Panasonic",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 36,
      status: "Disable",
      avatarColor: "#EF4444",
    },
    {
      id: 6,
      name: "LG",
      updatedAt: "Sat, 11 Jan, 02:14 pm",
      createdAt: "Fri, 10 Jan, 06:24 pm",
      errorCodeCount: 134,
      status: "Disable",
      avatarColor: "#06B6D4",
    },
  ];

  // Mock error codes data for Blue Star brand
  const mockErrorCodes = [
    {
      id: 1,
      acType: "Split AC",
      category: "Non Invertor",
      model: "Ygi & Ycf Series",
      errorCode: "F1",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
    {
      id: 2,
      acType: "Split AC",
      category: "Non Invertor",
      model: "Yr & M",
      errorCode: "F2",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
    {
      id: 3,
      acType: "Split AC",
      category: "Non Invertor",
      model: "G Series",
      errorCode: "ER",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
    {
      id: 4,
      acType: "Split AC",
      category: "Non Invertor",
      model: "L Series",
      errorCode: "ED",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
    {
      id: 5,
      acType: "Split AC",
      category: "Non Invertor",
      model: "L Series",
      errorCode: "EN",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
    {
      id: 6,
      acType: "Split AC",
      category: "Non Invertor",
      model: "G Series",
      errorCode: "E2",
      description: "Lorem Ipsum",
      troubleshooting: "N/A",
      brand: "Blue Star",
    },
  ];

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      // Using mock data
      setBrands(mockBrands);
      setErrorCodes(mockErrorCodes);
    } catch (error) {
      console.error('Error loading brands:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    Active: { bg: '#D1FAE5', text: '#059669', icon: <CheckCircle fontSize="small" /> },
    Disable: { bg: '#FEE2E2', text: '#DC2626', icon: <Cancel fontSize="small" /> },
  };

  const acTypeColors = {
    "Split AC": { bg: '#E0F2FE', text: '#0369A1' },
    "Window AC": { bg: '#F0F9FF', text: '#0C4A6E' },
    "Cassette AC": { bg: '#FEF3C7', text: '#92400E' },
    "Concealed AC": { bg: '#F3E8FF', text: '#5B21B6' },
    "Vrv/vrf AC": { bg: '#D1FAE5', text: '#065F46' },
    "Ducted AC": { bg: '#DBEAFE', text: '#1E40AF' },
    "Tower AC": { bg: '#FCE7F3', text: '#9D174D' },
  };

  const filteredBrands = brands.filter(brand => {
    const matchesSearch =
      brand.name.toLowerCase().includes(search.toLowerCase()) ||
      brand.errorCodeCount.toString().includes(search);

    return matchesSearch;
  });

  const filteredErrorCodes = errorCodes.filter(code => {
    const matchesSearch =
      code.errorCode.toLowerCase().includes(search.toLowerCase()) ||
      code.model.toLowerCase().includes(search.toLowerCase()) ||
      code.description.toLowerCase().includes(search.toLowerCase());

    const matchesAcType = acTypeFilter === 'all' || code.acType === acTypeFilter;
    const matchesCategory = categoryFilter === 'all' || code.category === categoryFilter;
    const matchesTab = activeTab === code.acType;

    return matchesSearch && matchesAcType && matchesCategory && matchesTab;
  });

  const initials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const handleViewBrandErrorCodes = (brand) => {
    setSelectedBrand(brand);
  };

  const handleAddErrorCode = () => {
    setOpenAddErrorCode(true);
  };

  const handleDisableBrand = (brand) => {
    setSelectedBrand(brand);
    setOpenDisableBrand(true);
  };

  const handleDisableConfirm = () => {
    // Handle disable logic here
    setBrands(brands.map(brand =>
      brand.id === selectedBrand.id
        ? { ...brand, status: brand.status === 'Disable' ? 'Active' : 'Disable' }
        : brand
    ));
    setOpenDisableBrand(false);
    setSelectedBrand(null);
  };

  const acTypes = [
    "Split AC",
    "Window AC",
    "Cassette AC",
    "Concealed AC",
    "Vrv/vrf AC",
    "Ducted AC",
    "Tower AC"
  ];

  return (
    <DashboardTemplate>
      <Box sx={{
        px: 3,
        py: 2,
        bgcolor: '#0F172A', // Dark background
        minHeight: '100vh',
        color: 'white'
      }}>
        {!selectedBrand ? (
          <>
            {/* Brand List View */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                Errorcodes
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleAddErrorCode}
                  sx={{
                    bgcolor: '#D6242F',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 1,
                    height: 40,
                    px: 3,
                    '&:hover': {
                      bgcolor: '#B91C1C',
                    },
                  }}
                >
                  Add Errorcode
                </Button>
              </Box>
            </Box>

            {/* Brands Table */}
            <Paper
              elevation={0}
              sx={{
                bgcolor: '#1E293B', // Dark table background
                border: '1px solid #334155', // Dark border
                borderRadius: 1,
                overflow: 'hidden',
              }}
            >
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Brand Name
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Updatedt
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Createdt
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Number of Errorcode
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Status
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          Action
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredBrands.map((brand) => (
                      <TableRow
                        key={brand.id}
                        hover
                        sx={{
                          '&:hover': { bgcolor: '#334155' }, // Dark hover
                          borderBottom: '1px solid #334155', // Dark border
                          '&:last-child': { borderBottom: 'none' },
                          height: 70,
                        }}
                      >
                        <TableCell sx={{ py: 2, pl: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar
                              sx={{
                                bgcolor: brand.avatarColor,
                                width: 36,
                                height: 36,
                                fontSize: 14,
                                fontWeight: 600,
                              }}
                            >
                              {initials(brand.name)}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
                                {brand.name}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>

                        <TableCell sx={{ py: 2 }}>
                          <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                            {brand.updatedAt}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ py: 2 }}>
                          <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                            {brand.createdAt}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ py: 2 }}>
                          <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                            {brand.errorCodeCount.toLocaleString()}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ py: 2 }}>
                          <Chip
                            label={brand.status}
                            size="small"
                            sx={{
                              bgcolor: statusColors[brand.status].bg,
                              color: statusColors[brand.status].text,
                              fontWeight: 600,
                              fontSize: '0.75rem',
                              height: 24,
                              borderRadius: 1,
                            }}
                          />
                        </TableCell>

                        <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                            <Tooltip title="View Error Codes">
                              <IconButton
                                size="small"
                                onClick={() => handleViewBrandErrorCodes(brand)}
                                sx={{
                                  color: '#94A3B8',
                                  bgcolor: '#334155',
                                  '&:hover': {
                                    color: '#3B82F6',
                                    bgcolor: '#1E3A8A'
                                  },
                                  width: 32,
                                  height: 32,
                                }}
                              >
                                <Visibility fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Disable Brand">
                              <IconButton
                                size="small"
                                onClick={() => handleDisableBrand(brand)}
                                sx={{
                                  color: '#94A3B8',
                                  bgcolor: '#334155',
                                  '&:hover': {
                                    color: '#EF4444',
                                    bgcolor: '#7F1D1D'
                                  },
                                  width: 32,
                                  height: 32,
                                }}
                              >
                                <Cancel fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Pagination */}
              <Box sx={{
                p: 2,
                borderTop: '1px solid #334155',
                display: 'flex',
                justifyContent: 'center', // Centered
                alignItems: 'center',
                bgcolor: '#0F172A',
                gap: 2,
              }}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Button
                    size="small"
                    disabled={page === 0}
                    sx={{
                      color: '#CBD5E1',
                      minWidth: 32,
                      height: 32,
                      bgcolor: '#1E293B',
                      border: '1px solid #334155',
                      '&.Mui-disabled': {
                        color: '#475569',
                        bgcolor: '#0F172A'
                      },
                      '&:hover': {
                        bgcolor: '#334155'
                      }
                    }}
                  >
                    &lt;
                  </Button>

                  <Button
                    size="small"
                    sx={{
                      minWidth: 32,
                      height: 32,
                      color: '#FFFFFF',
                      bgcolor: '#D6242F',
                      '&:hover': {
                        bgcolor: '#B91C1C'
                      }
                    }}
                  >
                    1
                  </Button>

                  <Button
                    size="small"
                    sx={{
                      minWidth: 32,
                      height: 32,
                      color: '#CBD5E1',
                      bgcolor: '#1E293B',
                      border: '1px solid #334155',
                      '&:hover': {
                        bgcolor: '#334155'
                      }
                    }}
                  >
                    2
                  </Button>

                  <Button
                    size="small"
                    sx={{
                      minWidth: 32,
                      height: 32,
                      color: '#CBD5E1',
                      bgcolor: '#1E293B',
                      border: '1px solid #334155',
                      '&:hover': {
                        bgcolor: '#334155'
                      }
                    }}
                  >
                    3
                  </Button>

                  <Typography sx={{ color: '#CBD5E1', mx: 1 }}>
                    ...
                  </Typography>

                  <Button
                    size="small"
                    sx={{
                      minWidth: 32,
                      height: 32,
                      color: '#CBD5E1',
                      bgcolor: '#1E293B',
                      border: '1px solid #334155',
                      '&:hover': {
                        bgcolor: '#334155'
                      }
                    }}
                  >
                    60
                  </Button>

                  <Button
                    size="small"
                    disabled={page >= Math.ceil(filteredBrands.length / rowsPerPage) - 1}
                    sx={{
                      color: '#CBD5E1',
                      minWidth: 32,
                      height: 32,
                      bgcolor: '#1E293B',
                      border: '1px solid #334155',
                      '&.Mui-disabled': {
                        color: '#475569',
                        bgcolor: '#0F172A'
                      },
                      '&:hover': {
                        bgcolor: '#334155'
                      }
                    }}
                  >
                    &gt;
                  </Button>
                </Box>
              </Box>
            </Paper>
          </>
        ) : (
          <>
            {/* Brand Error Codes Detail View */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <IconButton
                  onClick={() => setSelectedBrand(null)}
                  sx={{ color: '#CBD5E1' }}
                >
                  <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                  {selectedBrand.name} Errorcode
                </Typography>
              </Box>

              {/* AC Type Tabs */}
              <Paper
                elevation={0}
                sx={{
                  bgcolor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: 1,
                  p: 1,
                  mb: 3,
                }}
              >
                <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto' }}>
                  {acTypes.map((type) => (
                    <Button
                      key={type}
                      onClick={() => setActiveTab(type)}
                      sx={{
                        px: 3,
                        py: 1,
                        textTransform: 'none',
                        fontWeight: activeTab === type ? 600 : 500,
                        color: activeTab === type ? '#D6242F' : '#64748B',
                        bgcolor: activeTab === type ? '#FEF2F2' : 'transparent',
                        borderRadius: 1,
                        whiteSpace: 'nowrap',
                        '&:hover': {
                          bgcolor: activeTab === type ? '#FEF2F2' : '#1E293B',
                        },
                      }}
                    >
                      {type}
                    </Button>
                  ))}
                </Box>
              </Paper>

              {/* Error Codes Table */}
              <Paper
                elevation={0}
                sx={{
                  bgcolor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: 1,
                  overflow: 'hidden',
                }}
              >
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Ac Type
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Category
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Modal
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Errorcode
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Description
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Troubleshooting
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Action
                          </Typography>
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {filteredErrorCodes.map((code) => (
                        <TableRow
                          key={code.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: '#334155' },
                            borderBottom: '1px solid #334155',
                            '&:last-child': { borderBottom: 'none' },
                            height: 70,
                          }}
                        >
                          <TableCell sx={{ py: 2, pl: 3 }}>
                            <Chip
                              label={code.acType}
                              size="small"
                              sx={{
                                bgcolor: acTypeColors[code.acType].bg,
                                color: acTypeColors[code.acType].text,
                                fontWeight: 600,
                                fontSize: '0.75rem',
                                height: 24,
                                borderRadius: 1,
                              }}
                            />
                          </TableCell>

                          <TableCell sx={{ py: 2 }}>
                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                              {code.category}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ py: 2 }}>
                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                              {code.model}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ py: 2 }}>
                            <Chip
                              label={code.errorCode}
                              size="small"
                              sx={{
                                bgcolor: '#FEF3C7',
                                color: '#92400E',
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                height: 28,
                                borderRadius: 1,
                              }}
                            />
                          </TableCell>

                          <TableCell sx={{ py: 2 }}>
                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                              {code.description}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ py: 2 }}>
                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                              {code.troubleshooting}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                              <Tooltip title="Edit">
                                <IconButton
                                  size="small"
                                  sx={{
                                    color: '#94A3B8',
                                    bgcolor: '#334155',
                                    '&:hover': {
                                      color: '#10B981',
                                      bgcolor: '#064E3B'
                                    },
                                    width: 32,
                                    height: 32,
                                  }}
                                >
                                  <Edit fontSize="small" />
                                </IconButton>
                              </Tooltip>

                              <Tooltip title="Delete">
                                <IconButton
                                  size="small"
                                  sx={{
                                    color: '#94A3B8',
                                    bgcolor: '#334155',
                                    '&:hover': {
                                      color: '#EF4444',
                                      bgcolor: '#7F1D1D'
                                    },
                                    width: 32,
                                    height: 32,
                                  }}
                                >
                                  <Delete fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>
          </>
        )}

        {/* Footer */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 3,
          pt: 2,
          borderTop: '1px solid #334155'
        }}>


          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>

          </Box>
        </Box>

        {/* Add Error Code Dialog */}
        <Dialog
          open={openAddErrorCode}
          onClose={() => setOpenAddErrorCode(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 2,
              bgcolor: '#1E293B',
              color: 'white'
            },
          }}
        >
          <DialogTitle sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #334155',
            pb: 2
          }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
              Add Errorcode
            </Typography>
            <IconButton onClick={() => setOpenAddErrorCode(false)} size="small" sx={{ color: '#CBD5E1' }}>
              <Close />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ color: '#94A3B8' }}>AC Type</InputLabel>
                  <Select
                    label="AC Type"
                    defaultValue="Split"
                    sx={{
                      color: 'white',
                      bgcolor: '#0F172A',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#334155',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#475569',
                      },
                      '& .MuiSvgIcon-root': {
                        color: '#94A3B8'
                      }
                    }}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          bgcolor: '#1E293B',
                          color: 'white'
                        }
                      }
                    }}
                  >
                    {acTypes.map((type) => (
                      <MenuItem key={type} value={type} sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ color: '#94A3B8' }}>Models</InputLabel>
                  <Select
                    label="Models"
                    defaultValue="YGT & YCF Series"
                    sx={{
                      color: 'white',
                      bgcolor: '#0F172A',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#334155',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#475569',
                      },
                      '& .MuiSvgIcon-root': {
                        color: '#94A3B8'
                      }
                    }}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          bgcolor: '#1E293B',
                          color: 'white'
                        }
                      }
                    }}
                  >
                    <MenuItem value="YGT & YCF Series" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      YGT & YCF Series
                    </MenuItem>
                    <MenuItem value="Yr & M" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      Yr & M
                    </MenuItem>
                    <MenuItem value="G Series" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      G Series
                    </MenuItem>
                    <MenuItem value="L Series" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      L Series
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Error Code"
                  placeholder="F2"
                  InputLabelProps={{ style: { color: '#94A3B8' } }}
                  InputProps={{
                    sx: {
                      color: 'white',
                      bgcolor: '#0F172A',
                      borderColor: '#334155',
                      '&:hover fieldset': {
                        borderColor: '#475569 !important',
                      },
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ color: '#94A3B8' }}>Inverter Type</InputLabel>
                  <Select
                    label="Inverter Type"
                    defaultValue=""
                    sx={{
                      color: 'white',
                      bgcolor: '#0F172A',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#334155',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#475569',
                      },
                      '& .MuiSvgIcon-root': {
                        color: '#94A3B8'
                      }
                    }}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          bgcolor: '#1E293B',
                          color: 'white'
                        }
                      }
                    }}
                  >
                    <MenuItem value="" sx={{ color: '#94A3B8' }}><em>Select</em></MenuItem>
                    <MenuItem value="Inverter" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      Inverter
                    </MenuItem>
                    <MenuItem value="Non Inverter" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>
                      Non Inverter
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Error Description"
                  placeholder="Write here..."
                  multiline
                  rows={3}
                  InputLabelProps={{ style: { color: '#94A3B8' } }}
                  InputProps={{
                    sx: {
                      color: 'white',
                      bgcolor: '#0F172A',
                      borderColor: '#334155',
                      '&:hover fieldset': {
                        borderColor: '#475569 !important',
                      },
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Troubleshooting (comma-separated)"
                  placeholder="Write here..."
                  multiline
                  rows={2}
                  InputLabelProps={{ style: { color: '#94A3B8' } }}
                  InputProps={{
                    sx: {
                      color: 'white',
                      bgcolor: '#0F172A',
                      borderColor: '#334155',
                      '&:hover fieldset': {
                        borderColor: '#475569 !important',
                      },
                    }
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: '1px solid #334155' }}>
            <Button
              onClick={() => setOpenAddErrorCode(false)}
              sx={{
                color: '#CBD5E1',
                border: '1px solid #334155',
                px: 4,
                '&:hover': {
                  bgcolor: '#334155'
                }
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => setOpenAddErrorCode(false)}
              sx={{
                bgcolor: '#D6242F',
                px: 4,
                '&:hover': {
                  bgcolor: '#B91C1C'
                }
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        {/* Disable Brand Confirmation Dialog */}
        <Dialog
          open={openDisableBrand}
          onClose={() => setOpenDisableBrand(false)}
          PaperProps={{
            sx: {
              borderRadius: 2,
              p: 2,
              bgcolor: '#1E293B',
              color: 'white',
              width: 400,
            },
          }}
        >
          <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
              Are you sure you want to disable this Brand?
            </Typography>
          </DialogTitle>

          <DialogContent sx={{ textAlign: 'center', py: 2 }}>
            {selectedBrand && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#0F172A', p: 2, borderRadius: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: selectedBrand.avatarColor,
                    width: 40,
                    height: 40,
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {initials(selectedBrand.name)}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'white' }}>
                    {selectedBrand.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                    {selectedBrand.errorCodeCount} error codes
                  </Typography>
                </Box>
              </Box>
            )}
          </DialogContent>

          <DialogActions sx={{ gap: 2, px: 3, pb: 2 }}>
            <Button
              onClick={() => setOpenDisableBrand(false)}
              sx={{
                flex: 1,
                color: '#CBD5E1',
                border: '1px solid #334155',
                '&:hover': {
                  bgcolor: '#334155'
                }
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleDisableConfirm}
              sx={{
                flex: 1,
                bgcolor: '#EF4444',
                '&:hover': {
                  bgcolor: '#DC2626'
                }
              }}
            >
              Disable
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </DashboardTemplate>
  );
};

export default ErrorCodePage;
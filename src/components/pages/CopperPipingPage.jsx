import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
} from '@mui/material';
import {
  Search,
  FilterList,
  MoreVert,
  Download,
  Visibility,
  Edit,
  Delete,
  Phone,
  Chat,
  CalendarToday,
  Attachment,
  Add,
  LocationOn,
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';

// Sample empty data - Image ke according no requests found
const copperPipingData = [];

const statusOptions = ['All', 'Pending', 'In Progress', 'Completed', 'Cancelled'];

const CopperPipingPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState('');
  const [openNewRequestDialog, setOpenNewRequestDialog] = useState(false);

  // Sample data for when we have requests
  const sampleRequests = [
    {
      id: 1,
      requestId: 'CP-001',
      place: 'Mumbai',
      brand: 'Havells',
      customerName: 'Rahul Sharma',
      customerPhone: '+91-9876543210',
      attachment: true,
      createdAt: '2024-01-15 10:30 AM',
      status: 'Pending',
      address: 'Andheri West, Mumbai',
      email: 'rahul.sharma@email.com',
      requirements: 'Copper piping for 2-ton AC installation',
    },
    {
      id: 2,
      requestId: 'CP-002',
      place: 'Delhi',
      brand: 'LG',
      customerName: 'Priya Patel',
      customerPhone: '+91-9876543211',
      attachment: false,
      createdAt: '2024-01-14 02:45 PM',
      status: 'In Progress',
      address: 'Dwarka, Delhi',
      email: 'priya.patel@email.com',
      requirements: 'Copper pipe replacement for existing AC',
    },
    {
      id: 3,
      requestId: 'CP-003',
      place: 'Bangalore',
      brand: 'Daikin',
      customerName: 'Amit Kumar',
      customerPhone: '+91-9876543212',
      attachment: true,
      createdAt: '2024-01-13 09:15 AM',
      status: 'Completed',
      address: 'Koramangala, Bangalore',
      email: 'amit.kumar@email.com',
      requirements: 'New copper piping installation for commercial space',
    },
  ];

  const [requests, setRequests] = useState(copperPipingData); // Start with empty data

  // Filtered requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.requestId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.place?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.brand?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'All' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleMenuOpen = (event, request) => {
    setAnchorEl(event.currentTarget);
    setSelectedRequest(request);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRequest(null);
  };

  const handleFilterOpen = (event) => {
    setFilterAnchor(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchor(null);
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    handleFilterClose();
  };

  const handleAction = (action) => {
    switch(action) {
      case 'view':
        setDialogContent(`Viewing details for ${selectedRequest.requestId}`);
        break;
      case 'edit':
        setDialogContent(`Edit request: ${selectedRequest.requestId}`);
        break;
      case 'call':
        setDialogContent(`Calling ${selectedRequest.customerPhone}...`);
        break;
      case 'message':
        setDialogContent(`Sending message to ${selectedRequest.customerPhone}...`);
        break;
      case 'schedule':
        setDialogContent(`Schedule installation for ${selectedRequest.requestId}`);
        break;
      case 'delete':
        setDialogContent(`Delete request ${selectedRequest.requestId}?`);
        break;
      case 'viewAttachment':
        setDialogContent(`Viewing attachment for ${selectedRequest.requestId}`);
        break;
      default:
        setDialogContent('Action initiated');
    }
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setDialogContent('');
  };

  const handleNewRequestDialogOpen = () => {
    setOpenNewRequestDialog(true);
  };

  const handleNewRequestDialogClose = () => {
    setOpenNewRequestDialog(false);
  };

  const handleAddSampleData = () => {
    setRequests(sampleRequests);
  };

  const handleClearData = () => {
    setRequests([]);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#F59E0B'; // Amber
      case 'In Progress': return '#3B82F6'; // Blue
      case 'Completed': return '#10B981'; // Green
      case 'Cancelled': return '#EF4444'; // Red
      default: return '#6B7280';
    }
  };

  const getStatusBgColor = (status) => {
    switch(status) {
      case 'Pending': return '#F59E0B20';
      case 'In Progress': return '#3B82F620';
      case 'Completed': return '#10B98120';
      case 'Cancelled': return '#EF444420';
      default: return '#6B728020';
    }
  };

  return (
    <DashboardTemplate>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: "#E5E7EB", fontWeight: 700, mb: 1 }}>
          Copper Piping
        </Typography>
        <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
          Manage copper piping installation and service requests
        </Typography>
      </Box>

      {/* Action Buttons */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          mb: 3,
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
          <TextField
            placeholder="Search by Request ID, Place, Brand, or Customer..."
            size="small"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              width: { xs: "100%", sm: 320 },
              background: "#1F2937",
              borderRadius: 1,
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#374151",
                },
                "&:hover fieldset": {
                  borderColor: "#4B5563",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#3B82F6",
                },
              },
              input: { 
                color: "#fff",
                py: 1,
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "#9CA3AF" }} />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="outlined"
            startIcon={<FilterList />}
            onClick={handleFilterOpen}
            sx={{
              borderColor: '#374151',
              color: '#9CA3AF',
              '&:hover': {
                borderColor: '#4B5563',
                backgroundColor: '#37415120',
              },
            }}
          >
            {statusFilter === 'All' ? 'Filter by Status' : `Status: ${statusFilter}`}
          </Button>

          <Menu
            anchorEl={filterAnchor}
            open={Boolean(filterAnchor)}
            onClose={handleFilterClose}
            PaperProps={{
              sx: {
                bgcolor: '#1F2937',
                color: '#E5E7EB',
                border: '1px solid #374151',
                mt: 1,
              }
            }}
          >
            {statusOptions.map((status) => (
              <MenuItem
                key={status}
                onClick={() => handleStatusFilter(status)}
                sx={{
                  color: status === statusFilter ? '#3B82F6' : '#E5E7EB',
                  fontWeight: status === statusFilter ? 600 : 400,
                }}
              >
                {status}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton
            sx={{
              bgcolor: '#1F2937',
              color: '#9CA3AF',
              border: '1px solid #374151',
              '&:hover': { bgcolor: '#374151' }
            }}
            title="Export"
          >
            <Download />
          </IconButton>
          
          {/* Demo Buttons for testing */}
          {requests.length === 0 ? (
            <Button
              variant="contained"
              onClick={handleAddSampleData}
              sx={{
                bgcolor: '#10B981',
                '&:hover': { bgcolor: '#059669' },
                textTransform: 'none',
              }}
            >
              Load Sample Data
            </Button>
          ) : (
            <Button
              variant="outlined"
              onClick={handleClearData}
              sx={{
                borderColor: '#EF4444',
                color: '#EF4444',
                '&:hover': {
                  borderColor: '#DC2626',
                  backgroundColor: '#EF444410',
                },
                textTransform: 'none',
              }}
            >
              Clear Data
            </Button>
          )}
          
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleNewRequestDialogOpen}
            sx={{
              bgcolor: '#3B82F6',
              '&:hover': { bgcolor: '#2563EB' },
              textTransform: 'none',
            }}
          >
            New Request
          </Button>
        </Box>
      </Box>

      {/* Table */}
      <Paper
        sx={{
          background: "#1F2937",
          borderRadius: 2,
          overflow: "hidden",
          border: '1px solid #374151',
          minHeight: 400,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#111827" }}>
                {[
                  "Request ID",
                  "Place",
                  "Brand",
                  "Customer Name",
                  "Customer Phone",
                  "Attachment",
                  "Created At",
                  "Status",
                  "Actions",
                ].map((head) => (
                  <TableCell
                    key={head}
                    sx={{
                      color: "#D1D5DB",
                      fontWeight: 600,
                      borderBottom: "1px solid #374151",
                      py: 2,
                      fontSize: 14,
                    }}
                  >
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredRequests.length === 0 ? (
                <TableRow>
                  <TableCell 
                    colSpan={9} 
                    align="center" 
                    sx={{ 
                      py: 10,
                    }}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: '50%',
                          bgcolor: '#374151',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        <Search sx={{ fontSize: 40, color: '#9CA3AF' }} />
                      </Box>
                      <Typography variant="h6" sx={{ color: "#E5E7EB", mb: 1 }}>
                        No Requests Found
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#9CA3AF", mb: 3 }}>
                        No copper piping requests available at the moment
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={handleNewRequestDialogOpen}
                        sx={{
                          borderColor: '#3B82F6',
                          color: '#3B82F6',
                          '&:hover': {
                            borderColor: '#2563EB',
                            backgroundColor: '#3B82F610',
                          },
                        }}
                      >
                        Create New Request
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                filteredRequests
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((request) => (
                    <TableRow
                      key={request.id}
                      sx={{
                        "&:hover": {
                          background: "#1F2937",
                        },
                        "&:last-child td": {
                          borderBottom: 0,
                        },
                      }}
                    >
                      <TableCell sx={{ color: "#E5E7EB", fontWeight: 600 }}>
                        {request.requestId}
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB" }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationOn fontSize="small" sx={{ color: '#9CA3AF' }} />
                          {request.place}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB", fontWeight: 500 }}>
                        {request.brand}
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB" }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar 
                            sx={{ 
                              width: 32, 
                              height: 32, 
                              bgcolor: '#3B82F6',
                              fontSize: 14,
                            }}
                          >
                            {request.customerName.charAt(0)}
                          </Avatar>
                          {request.customerName}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB" }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {request.customerPhone}
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMenuOpen(e, request);
                              handleAction('call');
                            }}
                            sx={{ color: '#10B981', p: 0.5 }}
                          >
                            <Phone fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {request.attachment ? (
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMenuOpen(e, request);
                              handleAction('viewAttachment');
                            }}
                            sx={{ color: '#3B82F6' }}
                            title="View Attachment"
                          >
                            <Attachment />
                          </IconButton>
                        ) : (
                          <Typography sx={{ color: "#9CA3AF", fontSize: 14 }}>
                            No attachment
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell sx={{ color: "#9CA3AF" }}>
                        {request.createdAt}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={request.status}
                          size="small"
                          sx={{
                            backgroundColor: getStatusBgColor(request.status),
                            color: getStatusColor(request.status),
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            border: `1px solid ${getStatusColor(request.status)}20`,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, request)}
                          sx={{ color: '#9CA3AF' }}
                        >
                          <MoreVert fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination - Exactly like image */}
        <TablePagination
          component="div"
          count={filteredRequests.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50]}
          labelRowsPerPage="Rows per page:"
          sx={{
            color: "#E5E7EB",
            borderTop: "1px solid #374151",
            "& .MuiTablePagination-selectIcon": {
              color: "#E5E7EB",
            },
            "& .MuiTablePagination-actions": {
              "& button": {
                color: "#E5E7EB",
                "&.Mui-disabled": {
                  color: "#6B7280",
                },
              },
            },
            "& .MuiTablePagination-select": {
              color: "#E5E7EB",
            },
            "& .MuiTablePagination-displayedRows": {
              color: "#E5E7EB",
            },
          }}
        />
      </Paper>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            bgcolor: '#1F2937',
            color: '#E5E7EB',
            border: '1px solid #374151',
            minWidth: 200,
          }
        }}
      >
        <MenuItem onClick={() => handleAction('view')}>
          <Visibility fontSize="small" sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={() => handleAction('edit')}>
          <Edit fontSize="small" sx={{ mr: 1 }} />
          Edit Request
        </MenuItem>
        <MenuItem onClick={() => handleAction('call')}>
          <Phone fontSize="small" sx={{ mr: 1 }} />
          Call Customer
        </MenuItem>
        <MenuItem onClick={() => handleAction('message')}>
          <Chat fontSize="small" sx={{ mr: 1 }} />
          Send Message
        </MenuItem>
        <MenuItem onClick={() => handleAction('schedule')}>
          <CalendarToday fontSize="small" sx={{ mr: 1 }} />
          Schedule Installation
        </MenuItem>
        {selectedRequest?.attachment && (
          <MenuItem onClick={() => handleAction('viewAttachment')}>
            <Attachment fontSize="small" sx={{ mr: 1 }} />
            View Attachment
          </MenuItem>
        )}
        <MenuItem 
          onClick={() => handleAction('delete')}
          sx={{ color: '#EF4444' }}
        >
          <Delete fontSize="small" sx={{ mr: 1 }} />
          Delete Request
        </MenuItem>
      </Menu>

      {/* Dialog for Actions */}
      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        PaperProps={{
          sx: {
            bgcolor: '#1F2937',
            color: '#E5E7EB',
            border: '1px solid #374151',
            minWidth: 400,
          }
        }}
      >
        <DialogTitle>Action</DialogTitle>
        <DialogContent>
          <Typography>{dialogContent}</Typography>
          {selectedRequest && dialogContent.includes('Delete') && (
            <Typography variant="body2" sx={{ color: '#9CA3AF', mt: 1 }}>
              This action cannot be undone.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleDialogClose}
            sx={{ color: '#9CA3AF' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDialogClose}
            variant="contained"
            sx={{
              bgcolor: dialogContent.includes('Delete') ? '#EF4444' : '#3B82F6',
              '&:hover': {
                bgcolor: dialogContent.includes('Delete') ? '#DC2626' : '#2563EB',
              }
            }}
          >
            {dialogContent.includes('Delete') ? 'Delete' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Request Dialog */}
      <Dialog
        open={openNewRequestDialog}
        onClose={handleNewRequestDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#1F2937',
            color: '#E5E7EB',
            border: '1px solid #374151',
          }
        }}
      >
        <DialogTitle>New Copper Piping Request</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Customer Name"
              fullWidth
              size="small"
              sx={{
                '& .MuiInputLabel-root': { color: '#9CA3AF' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#374151' },
                  '&:hover fieldset': { borderColor: '#4B5563' },
                },
                input: { color: '#E5E7EB' },
              }}
            />
            <TextField
              label="Customer Phone"
              fullWidth
              size="small"
              sx={{
                '& .MuiInputLabel-root': { color: '#9CA3AF' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#374151' },
                  '&:hover fieldset': { borderColor: '#4B5563' },
                },
                input: { color: '#E5E7EB' },
              }}
            />
            <TextField
              label="Place"
              fullWidth
              size="small"
              sx={{
                '& .MuiInputLabel-root': { color: '#9CA3AF' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#374151' },
                  '&:hover fieldset': { borderColor: '#4B5563' },
                },
                input: { color: '#E5E7EB' },
              }}
            />
            <TextField
              label="Brand"
              fullWidth
              size="small"
              sx={{
                '& .MuiInputLabel-root': { color: '#9CA3AF' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#374151' },
                  '&:hover fieldset': { borderColor: '#4B5563' },
                },
                input: { color: '#E5E7EB' },
              }}
            />
            <TextField
              label="Requirements"
              multiline
              rows={3}
              fullWidth
              sx={{
                '& .MuiInputLabel-root': { color: '#9CA3AF' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#374151' },
                  '&:hover fieldset': { borderColor: '#4B5563' },
                },
                textarea: { color: '#E5E7EB' },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleNewRequestDialogClose}
            sx={{ color: '#9CA3AF' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleNewRequestDialogClose}
            variant="contained"
            sx={{
              bgcolor: '#3B82F6',
              '&:hover': { bgcolor: '#2563EB' }
            }}
          >
            Create Request
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardTemplate>
  );
};

export default CopperPipingPage;
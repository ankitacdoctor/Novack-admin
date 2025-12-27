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
  Divider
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
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';

// Sample data from image
const amcLeadsData = [
  {
    id: 1,
    leadId: 'LEAD-1212-5',
    customerName: 'Aarish Ali',
    customerPhone: '+91-8817656730',
    comment: 'Ikk',
    updatedAt: 'Fri 12 Dec, 03:43 pm',
    createdAt: 'Fri 12 Dec, 03:43 pm',
    status: 'New',
  },
  {
    id: 2,
    leadId: 'LEAD-1112-4',
    customerName: 'Aarish Ali',
    customerPhone: '+91-8817656730',
    comment: 'Hssh',
    updatedAt: 'Thu 11 Dec, 11:03 am',
    createdAt: 'Thu 11 Dec, 11:03 am',
    status: 'Contacted',
  },
  {
    id: 3,
    leadId: 'LEAD-2803-3',
    customerName: 'N/A',
    customerPhone: '+91-8269023123',
    comment: 'I Have An Haier And Onda Spill Acs And It Requires Service.',
    updatedAt: 'Fri 28 Mar, 01:34 pm',
    createdAt: 'Fri 28 Mar, 01:34 pm',
    status: 'Pending',
  },
  {
    id: 4,
    leadId: 'LEAD-0302-2',
    customerName: 'Aditi Tiwari',
    customerPhone: '+91-9589605905',
    comment: 'Ok',
    updatedAt: 'Mon 03 Feb, 06:32 pm',
    createdAt: 'Mon 03 Feb, 06:32 pm',
    status: 'Converted',
  },
  {
    id: 5,
    leadId: 'LEAD-0302-1',
    customerName: 'N/A',
    customerPhone: '+91-9109567173',
    comment: 'Ok',
    updatedAt: 'Mon 03 Feb, 05:30 pm',
    createdAt: 'Mon 03 Feb, 05:30 pm',
    status: 'Lost',
  },
];

const AmcPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState('');

  // Filtered leads
  const filteredLeads = amcLeadsData.filter(lead => {
    const matchesSearch =
      lead.leadId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.customerPhone.includes(searchQuery);

    const matchesStatus =
      statusFilter === 'All' || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleMenuOpen = (event, lead) => {
    setAnchorEl(event.currentTarget);
    setSelectedLead(lead);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedLead(null);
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
    switch (action) {
      case 'view':
        setDialogContent(`Lead Details for ${selectedLead.leadId}`);
        break;
      case 'edit':
        setDialogContent(`Edit Lead: ${selectedLead.leadId}`);
        break;
      case 'call':
        setDialogContent(`Calling ${selectedLead.customerPhone}...`);
        break;
      case 'message':
        setDialogContent(`Sending message to ${selectedLead.customerPhone}...`);
        break;
      case 'schedule':
        setDialogContent(`Schedule follow-up for ${selectedLead.leadId}`);
        break;
      case 'delete':
        setDialogContent(`Delete lead ${selectedLead.leadId}?`);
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return '#3B82F6'; // Blue
      case 'Contacted': return '#8B5CF6'; // Purple
      case 'Pending': return '#F59E0B'; // Amber
      case 'Converted': return '#10B981'; // Green
      case 'Lost': return '#EF4444'; // Red
      default: return '#6B7280';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'New': return '#3B82F620';
      case 'Contacted': return '#8B5CF620';
      case 'Pending': return '#F59E0B20';
      case 'Converted': return '#10B98120';
      case 'Lost': return '#EF444420';
      default: return '#6B728020';
    }
  };

  const statusOptions = ['All', 'New', 'Contacted', 'Pending', 'Converted', 'Lost'];

  return (
    <DashboardTemplate>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: "#E5E7EB", fontWeight: 700, mb: 1 }}>
          AMC Leads
        </Typography>
        <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
          Manage Annual Maintenance Contract leads and track their progress
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Paper sx={{
          p: 2,
          flex: 1,
          minWidth: 180,
          bgcolor: '#111827',
          border: '1px solid #374151',
          borderRadius: 2,
        }}>
          <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 1 }}>Total Leads</Typography>
          <Typography variant="h4" sx={{ color: '#E5E7EB' }}>{amcLeadsData.length}</Typography>
        </Paper>
        <Paper sx={{
          p: 2,
          flex: 1,
          minWidth: 180,
          bgcolor: '#111827',
          border: '1px solid #374151',
          borderRadius: 2,
        }}>
          <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 1 }}>New Leads</Typography>
          <Typography variant="h4" sx={{ color: '#3B82F6' }}>{amcLeadsData.filter(l => l.status === 'New').length}</Typography>
        </Paper>
        <Paper sx={{
          p: 2,
          flex: 1,
          minWidth: 180,
          bgcolor: '#111827',
          border: '1px solid #374151',
          borderRadius: 2,
        }}>
          <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 1 }}>Converted</Typography>
          <Typography variant="h4" sx={{ color: '#10B981' }}>{amcLeadsData.filter(l => l.status === 'Converted').length}</Typography>
        </Paper>
        <Paper sx={{
          p: 2,
          flex: 1,
          minWidth: 180,
          bgcolor: '#111827',
          border: '1px solid #374151',
          borderRadius: 2,
        }}>
          <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 1 }}>Conversion Rate</Typography>
          <Typography variant="h4" sx={{ color: '#8B5CF6' }}>20%</Typography>
        </Paper>
      </Box>

      {/* Search and Filter Bar */}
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
            placeholder="Search by Lead ID, Name, or Phone..."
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
            title="Export Leads"
          >
            <Download />
          </IconButton>
          <Button
            variant="contained"
            sx={{
              bgcolor: '#3B82F6',
              '&:hover': { bgcolor: '#2563EB' },
              textTransform: 'none',
            }}
          >
            + Add New Lead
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
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#111827" }}>
                {[
                  "Lead ID",
                  "Customer Name",
                  "Customer No.",
                  "Comment",
                  "Updated At",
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
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    align="center"
                    sx={{
                      py: 10,
                      color: "#9CA3AF"
                    }}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        No Leads Found
                      </Typography>
                      <Typography variant="body2">
                        Try adjusting your search or filter
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((lead) => (
                    <TableRow
                      key={lead.id}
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
                        {lead.leadId}
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB", fontWeight: 500 }}>
                        {lead.customerName}
                      </TableCell>
                      <TableCell sx={{ color: "#E5E7EB" }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {lead.customerPhone}
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMenuOpen(e, lead);
                              handleAction('call');
                            }}
                            sx={{ color: '#10B981', p: 0.5 }}
                          >
                            <Phone fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: "#9CA3AF" }}>
                        <Typography
                          sx={{
                            maxWidth: 250,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                          title={lead.comment}
                        >
                          {lead.comment}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ color: "#9CA3AF" }}>
                        {lead.updatedAt}
                      </TableCell>
                      <TableCell sx={{ color: "#9CA3AF" }}>
                        {lead.createdAt}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={lead.status}
                          size="small"
                          sx={{
                            backgroundColor: getStatusBgColor(lead.status),
                            color: getStatusColor(lead.status),
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            border: `1px solid ${getStatusColor(lead.status)}20`,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <IconButton
                            size="small"
                            onClick={(e) => handleMenuOpen(e, lead)}
                            sx={{ color: '#9CA3AF' }}
                          >
                            <MoreVert fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMenuOpen(e, lead);
                              handleAction('view');
                            }}
                            sx={{ color: '#3B82F6' }}
                            title="View Details"
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={filteredLeads.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
          sx={{
            color: "#E5E7EB",
            borderTop: "1px solid #374151",
            "& .MuiTablePagination-selectIcon": {
              color: "#E5E7EB",
            },
            "& .MuiTablePagination-actions button": {
              color: "#E5E7EB",
              "&.Mui-disabled": {
                color: "#6B7280",
              },
            },
            "& .MuiTablePagination-select": {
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
          Edit Lead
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
          Schedule Follow-up
        </MenuItem>
        <Divider sx={{ borderColor: '#374151', my: 1 }} />
        <MenuItem
          onClick={() => handleAction('delete')}
          sx={{ color: '#EF4444' }}
        >
          <Delete fontSize="small" sx={{ mr: 1 }} />
          Delete Lead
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
        <DialogTitle>Action Required</DialogTitle>
        <DialogContent>
          <Typography>{dialogContent}</Typography>
          {selectedLead && dialogContent.includes('Delete') && (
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
    </DashboardTemplate>
  );
};

export default AmcPage;
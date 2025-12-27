// import React, { useState, useEffect } from 'react';
// import { Box, Button, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
// import { Add } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const ServicePage = () => {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadServices();
//   }, []);

//   const loadServices = async () => {
//     try {
//       const response = await api.getServices();
//       if (response.success) {
//         setServices(response.data);
//       }
//     } catch (error) {
//       console.error('Error loading services:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Typography variant="h4">Service Management</Typography>
//         <Button variant="contained" startIcon={<Add />}>
//           Add Service
//         </Button>
//       </Box>
      
//       <Grid container spacing={3}>
//         {services.map((service) => (
//           <Grid item xs={12} sm={6} md={4} key={service.id}>
//             <Card>
//               <CardMedia
//                 component="img"
//                 height="140"
//                 image={service.image || '/mock-images/service1.jpg'}
//                 alt={service.name}
//               />
//               <CardContent>
//                 <Typography gutterBottom variant="h6">
//                   {service.name}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {service.description}
//                 </Typography>
//                 <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
//                   ₹{service.price}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </DashboardTemplate>
//   );
// };

// export default ServicePage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Chip,
//   TextField,
//   InputAdornment,
//   MenuItem,
//   Select,
//   Checkbox,
// } from '@mui/material';
// import {
//   Add,
//   Search,
//   MoreVert,
//   FilterList,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const ServicePage = () => {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(false); // Changed from true to false
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState('');
//   const [selected, setSelected] = useState([]);

//   useEffect(() => {
//     loadServices();
//   }, []);

//   const loadServices = async () => {
//     setLoading(true);
//     try {
//       // Mock data - image ke anusar
//       const mockServices = [
//         {
//           id: 1,
//           icon: '⚙️',
//           service: 'Sterilization',
//           category: 'Annual Maintenance Contract',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:57 pm',
//           createdAt: 'Tue 24 Dec, 08:57 pm',
//         },
//         {
//           id: 2,
//           icon: '⚙️',
//           service: 'Repair',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:57 pm',
//           createdAt: 'Tue 24 Dec, 08:57 pm',
//         },
//         {
//           id: 3,
//           icon: '⚙️',
//           service: 'Installation',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:56 pm',
//           createdAt: 'Tue 24 Dec, 08:56 pm',
//         },
//         {
//           id: 4,
//           icon: '⚙️',
//           service: 'Compressor',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:56 pm',
//           createdAt: 'Tue 24 Dec, 08:56 pm',
//         },
//         {
//           id: 5,
//           icon: '⚙️',
//           service: 'Gas Charging',
//           category: 'Gas Charge',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:55 pm',
//           createdAt: 'Tue 24 Dec, 08:55 pm',
//         },
//         {
//           id: 6,
//           icon: '⚙️',
//           service: 'Commercial AC',
//           category: 'Commercial Air Conditioning',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:55 pm',
//           createdAt: 'Tue 24 Dec, 08:55 pm',
//         },
//         {
//           id: 7,
//           icon: '⚙️',
//           service: 'AMC',
//           category: 'Annual Maintenance Contract',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//         {
//           id: 8,
//           icon: '⚙️',
//           service: 'Copper Piping',
//           category: 'Copper Piping',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//         {
//           id: 9,
//           icon: '⚙️',
//           service: 'Other',
//           category: 'Other',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//       ];
      
//       // Try to get real data first
//       const response = await api.getServices();
//       if (response && response.success && Array.isArray(response.data)) {
//         setServices(response.data);
//       } else {
//         // Fallback to mock data
//         setServices(mockServices);
//       }
//     } catch (error) {
//       console.error('Error loading services:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSelectAllClick = (event) => {
//     if (event.target.checked) {
//       const newSelected = services.map((n) => n.id);
//       setSelected(newSelected);
//       return;
//     }
//     setSelected([]);
//   };

//   const handleClick = (event, id) => {
//     const selectedIndex = selected.indexOf(id);
//     let newSelected = [];

//     if (selectedIndex === -1) {
//       newSelected = newSelected.concat(selected, id);
//     } else if (selectedIndex === 0) {
//       newSelected = newSelected.concat(selected.slice(1));
//     } else if (selectedIndex === selected.length - 1) {
//       newSelected = newSelected.concat(selected.slice(0, -1));
//     } else if (selectedIndex > 0) {
//       newSelected = newSelected.concat(
//         selected.slice(0, selectedIndex),
//         selected.slice(selectedIndex + 1),
//       );
//     }

//     setSelected(newSelected);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   const isSelected = (id) => selected.indexOf(id) !== -1;

//   // ✅ FIXED: Safe filter function with null checks
//   const filteredServices = services.filter((service) => {
//     if (!service) return false;
    
//     const serviceName = service.service || '';
//     const categoryName = service.category || '';
//     const searchTerm = search.toLowerCase();
    
//     return (
//       serviceName.toLowerCase().includes(searchTerm) ||
//       categoryName.toLowerCase().includes(searchTerm)
//     );
//   });

//   const emptyRows =
//     rowsPerPage - Math.min(rowsPerPage, filteredServices.length - page * rowsPerPage);

//   // ✅ Loading state
//   if (loading) {
//     return (
//       <DashboardTemplate>
//         <Box sx={{ width: '100%', p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
//           <Typography>Loading services...</Typography>
//         </Box>
//       </DashboardTemplate>
//     );
//   }

//   return (
//     <DashboardTemplate>
//       <Box sx={{ width: '100%', p: 3 }}>
//         {/* Header Section */}
//         <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//           <Typography 
//             variant="h4" 
//             sx={{ 
//               fontWeight: 600,
//               color: '#2c3e50'
//             }}
//           >
//             Services
//           </Typography>
          
//           <Box display="flex" alignItems="center" gap={2}>
//             {/* Search Box */}
//             <TextField
//               placeholder="Search services..."
//               variant="outlined"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: '#7f8c8d' }} />
//                   </InputAdornment>
//                 ),
//                 sx: {
//                   backgroundColor: 'white',
//                   borderRadius: '8px',
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#e0e0e0',
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#3498db',
//                   },
//                 }
//               }}
//               sx={{ width: 250 }}
//             />
            
//             {/* Filter Button */}
//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{
//                 borderColor: '#e0e0e0',
//                 color: '#7f8c8d',
//                 textTransform: 'none',
//                 borderRadius: '8px',
//                 '&:hover': {
//                   borderColor: '#3498db',
//                   backgroundColor: '#f8f9fa',
//                 }
//               }}
//             >
//               Filter
//             </Button>
            
//             {/* Add Service Button */}
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               sx={{
//                 backgroundColor: '#3498db',
//                 textTransform: 'none',
//                 borderRadius: '8px',
//                 px: 3,
//                 '&:hover': {
//                   backgroundColor: '#2980b9',
//                 }
//               }}
//             >
//               Add Service
//             </Button>
//           </Box>
//         </Box>

//         {/* Table Section */}
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             width: '100%', 
//             overflow: 'hidden',
//             border: '1px solid #e0e0e0',
//             borderRadius: '12px',
//           }}
//         >
//           <TableContainer sx={{ maxHeight: 'calc(100vh - 250px)' }}>
//             <Table stickyHeader>
//               <TableHead>
//                 <TableRow>
//                   <TableCell padding="checkbox" sx={{ bgcolor: '#f8f9fa' }}>
//                     <Checkbox
//                       indeterminate={selected.length > 0 && selected.length < services.length}
//                       checked={services.length > 0 && selected.length === services.length}
//                       onChange={handleSelectAllClick}
//                       sx={{ color: '#7f8c8d' }}
//                     />
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     N/A
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     Service
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     Category
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     Status
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     Updated at
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     Created at
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f8f9fa',
//                     fontWeight: 600,
//                     color: '#2c3e50',
//                     fontSize: '14px',
//                     py: 2
//                   }}>
//                     N/A
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
              
//               <TableBody>
//                 {filteredServices.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                       <Typography color="textSecondary">
//                         {search ? 'No services found matching your search.' : 'No services available.'}
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   filteredServices
//                     .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                     .map((row) => {
//                       const isItemSelected = isSelected(row.id);
//                       return (
//                         <TableRow
//                           hover
//                           role="checkbox"
//                           aria-checked={isItemSelected}
//                           tabIndex={-1}
//                           key={row.id}
//                           selected={isItemSelected}
//                           sx={{
//                             '&:hover': {
//                               backgroundColor: '#f8f9fa',
//                             },
//                             '&.MuiTableRow-root.Mui-selected': {
//                               backgroundColor: '#e3f2fd',
//                             }
//                           }}
//                         >
//                           <TableCell padding="checkbox">
//                             <Checkbox
//                               checked={isItemSelected}
//                               onChange={(event) => handleClick(event, row.id)}
//                               sx={{ color: '#7f8c8d' }}
//                             />
//                           </TableCell>
                          
//                           {/* First N/A Column - Icon */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Box sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center', 
//                               justifyContent: 'center',
//                               width: 40,
//                               height: 40,
//                               borderRadius: '50%',
//                               backgroundColor: '#e8f4fc',
//                               color: '#3498db',
//                               fontSize: '20px',
//                             }}>
//                               {row.icon || '⚙️'}
//                             </Box>
//                           </TableCell>
                          
//                           {/* Service Name */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Typography 
//                               sx={{ 
//                                 fontWeight: 500,
//                                 color: '#2c3e50',
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.service || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Category */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#7f8c8d',
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.category || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Status */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Chip
//                               label={row.status || 'Active'}
//                               size="small"
//                               sx={{
//                                 backgroundColor: '#e8f6f3',
//                                 color: '#27ae60',
//                                 fontWeight: 500,
//                                 fontSize: '12px',
//                                 borderRadius: '12px',
//                                 px: 1,
//                                 '& .MuiChip-label': {
//                                   px: 1,
//                                 }
//                               }}
//                             />
//                           </TableCell>
                          
//                           {/* Updated At */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#7f8c8d',
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.updatedAt || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Created At */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#7f8c8d',
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.createdAt || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Last N/A Column - Actions */}
//                           <TableCell sx={{ py: 2 }}>
//                             <Box display="flex" alignItems="center" justifyContent="center">
//                               <IconButton 
//                                 size="small" 
//                                 sx={{ 
//                                   color: '#7f8c8d',
//                                   '&:hover': { color: '#3498db' }
//                                 }}
//                               >
//                                 <MoreVert />
//                               </IconButton>
//                             </Box>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })
//                 )}
                
//                 {emptyRows > 0 && filteredServices.length > 0 && (
//                   <TableRow style={{ height: 53 * emptyRows }}>
//                     <TableCell colSpan={8} />
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
          
//           {/* Pagination */}
//           <Box 
//             sx={{ 
//               display: 'flex', 
//               justifyContent: 'space-between', 
//               alignItems: 'center',
//               p: 2,
//               borderTop: '1px solid #e0e0e0',
//               backgroundColor: '#f8f9fa'
//             }}
//           >
//             <Typography sx={{ color: '#7f8c8d', fontSize: '14px' }}>
//               Rows per page: 
//               <Select
//                 value={rowsPerPage}
//                 onChange={handleChangeRowsPerPage}
//                 size="small"
//                 sx={{ 
//                   ml: 1,
//                   '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
//                   '& .MuiSelect-select': { 
//                     py: 0.5,
//                     color: '#2c3e50',
//                     fontWeight: 500
//                   }
//                 }}
//               >
//                 <MenuItem value={5}>5</MenuItem>
//                 <MenuItem value={10}>10</MenuItem>
//                 <MenuItem value={25}>25</MenuItem>
//                 <MenuItem value={50}>50</MenuItem>
//               </Select>
//             </Typography>
            
//             <Typography sx={{ color: '#7f8c8d', fontSize: '14px' }}>
//               {page * rowsPerPage + 1}–{Math.min((page + 1) * rowsPerPage, filteredServices.length)} of {filteredServices.length}
//             </Typography>
//           </Box>
//         </Paper>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default ServicePage;

// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Chip,
//   TextField,
//   InputAdornment,
//   MenuItem,
//   Select,
//   Checkbox,
// } from '@mui/material';
// import {
//   Add,
//   Search,
//   MoreVert,
//   FilterList,
//   Visibility,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const ServicePage = () => {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState('');
//   const [selected, setSelected] = useState([]);

//   useEffect(() => {
//     loadServices();
//   }, []);

//   const loadServices = async () => {
//     setLoading(true);
//     try {
//       // Mock data - exact image ke anusar
//       const mockServices = [
//         {
//           id: 1,
//           icon: '🔧',
//           service: 'Sterilization',
//           category: 'Annual Maintenance Contract',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:57 pm',
//           createdAt: 'Tue 24 Dec, 08:57 pm',
//         },
//         {
//           id: 2,
//           icon: '🔧',
//           service: 'Repair',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:57 pm',
//           createdAt: 'Tue 24 Dec, 08:57 pm',
//         },
//         {
//           id: 3,
//           icon: '🔧',
//           service: 'Installation',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:56 pm',
//           createdAt: 'Tue 24 Dec, 08:56 pm',
//         },
//         {
//           id: 4,
//           icon: '🔧',
//           service: 'Compressor',
//           category: 'Basic',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:56 pm',
//           createdAt: 'Tue 24 Dec, 08:56 pm',
//         },
//         {
//           id: 5,
//           icon: '🔧',
//           service: 'Gas Charging',
//           category: 'Gas Charge',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:55 pm',
//           createdAt: 'Tue 24 Dec, 08:55 pm',
//         },
//         {
//           id: 6,
//           icon: '🔧',
//           service: 'Commercial AC',
//           category: 'Commercial Air Conditioning',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:55 pm',
//           createdAt: 'Tue 24 Dec, 08:55 pm',
//         },
//         {
//           id: 7,
//           icon: '🔧',
//           service: 'AMC',
//           category: 'Annual Maintenance Contract',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//         {
//           id: 8,
//           icon: '🔧',
//           service: 'Copper Piping',
//           category: 'Copper Piping',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//         {
//           id: 9,
//           icon: '🔧',
//           service: 'Other',
//           category: 'Other',
//           status: 'Active',
//           updatedAt: 'Tue 24 Dec, 08:54 pm',
//           createdAt: 'Tue 24 Dec, 08:54 pm',
//         },
//       ];
      
//       // Try to get real data first
//       const response = await api.getServices();
//       if (response && response.success && Array.isArray(response.data)) {
//         setServices(response.data);
//       } else {
//         // Fallback to mock data
//         setServices(mockServices);
//       }
//     } catch (error) {
//       console.error('Error loading services:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSelectAllClick = (event) => {
//     if (event.target.checked) {
//       const newSelected = services.map((n) => n.id);
//       setSelected(newSelected);
//       return;
//     }
//     setSelected([]);
//   };

//   const handleClick = (event, id) => {
//     const selectedIndex = selected.indexOf(id);
//     let newSelected = [];

//     if (selectedIndex === -1) {
//       newSelected = newSelected.concat(selected, id);
//     } else if (selectedIndex === 0) {
//       newSelected = newSelected.concat(selected.slice(1));
//     } else if (selectedIndex === selected.length - 1) {
//       newSelected = newSelected.concat(selected.slice(0, -1));
//     } else if (selectedIndex > 0) {
//       newSelected = newSelected.concat(
//         selected.slice(0, selectedIndex),
//         selected.slice(selectedIndex + 1),
//       );
//     }

//     setSelected(newSelected);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   const isSelected = (id) => selected.indexOf(id) !== -1;

//   // Safe filter function with null checks
//   const filteredServices = services.filter((service) => {
//     if (!service) return false;
    
//     const serviceName = service.service || '';
//     const categoryName = service.category || '';
//     const searchTerm = search.toLowerCase();
    
//     return (
//       serviceName.toLowerCase().includes(searchTerm) ||
//       categoryName.toLowerCase().includes(searchTerm)
//     );
//   });

//   const emptyRows =
//     rowsPerPage - Math.min(rowsPerPage, filteredServices.length - page * rowsPerPage);

//   if (loading) {
//     return (
//       <DashboardTemplate>
//         <Box sx={{ width: '100%', p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
//           <Typography>Loading services...</Typography>
//         </Box>
//       </DashboardTemplate>
//     );
//   }

//   return (
//     <DashboardTemplate>
//       <Box sx={{ width: '100%', p: 3 }}>
//         {/* Header Section - Image ke exact color theme */}
//         <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//           <Typography 
//             variant="h5" 
//             sx={{ 
//               fontWeight: 700,
//               color: '#1a237e', // Dark blue like image
//               fontSize: '24px'
//             }}
//           >
//             Services
//           </Typography>
          
//           <Box display="flex" alignItems="center" gap={2}>
//             {/* Search Box - Image ke anusar */}
//             <TextField
//               placeholder="Search services..."
//               variant="outlined"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: '#5c6bc0' }} />
//                   </InputAdornment>
//                 ),
//                 sx: {
//                   backgroundColor: 'white',
//                   borderRadius: '6px',
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#c5cae9',
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#5c6bc0',
//                   },
//                 }
//               }}
//               sx={{ width: 250 }}
//             />
            
//             {/* Filter Button - Light blue color */}
//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{
//                 borderColor: '#e3f2fd',
//                 backgroundColor: '#e3f2fd',
//                 color: '#1565c0',
//                 textTransform: 'none',
//                 borderRadius: '6px',
//                 fontWeight: 500,
//                 '&:hover': {
//                   borderColor: '#bbdefb',
//                   backgroundColor: '#bbdefb',
//                 }
//               }}
//             >
//               Filter
//             </Button>
            
//             {/* Add Service Button - Image ke exact blue color */}
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               sx={{
//                 backgroundColor: '#1a73e8', // Exact blue from image
//                 textTransform: 'none',
//                 borderRadius: '6px',
//                 px: 3,
//                 fontWeight: 500,
//                 boxShadow: '0 2px 4px rgba(26, 115, 232, 0.3)',
//                 '&:hover': {
//                   backgroundColor: '#0d62d9',
//                   boxShadow: '0 4px 8px rgba(26, 115, 232, 0.4)',
//                 }
//               }}
//             >
//               Add Service
//             </Button>
//           </Box>
//         </Box>

//         {/* Table Section - Exact image styling */}
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             width: '100%', 
//             overflow: 'hidden',
//             border: '1px solid #e0e0e0',
//             borderRadius: '8px',
//             boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell padding="checkbox" sx={{ 
//                     bgcolor: '#f5f7ff', // Light blue header like image
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     <Checkbox
//                       indeterminate={selected.length > 0 && selected.length < services.length}
//                       checked={services.length > 0 && selected.length === services.length}
//                       onChange={handleSelectAllClick}
//                       sx={{ 
//                         color: '#5c6bc0',
//                         '&.Mui-checked': {
//                           color: '#1a73e8',
//                         }
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e', // Dark blue
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     N/A
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     Service
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     Category
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     Status
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     Updated at
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     Created at
//                   </TableCell>
//                   <TableCell sx={{ 
//                     bgcolor: '#f5f7ff',
//                     fontWeight: 600,
//                     color: '#1a237e',
//                     fontSize: '14px',
//                     py: 2,
//                     borderBottom: '2px solid #e0e0e0'
//                   }}>
//                     N/A
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
              
//               <TableBody>
//                 {filteredServices.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                       <Typography color="textSecondary">
//                         {search ? 'No services found matching your search.' : 'No services available.'}
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   filteredServices
//                     .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                     .map((row) => {
//                       const isItemSelected = isSelected(row.id);
//                       return (
//                         <TableRow
//                           hover
//                           key={row.id}
//                           selected={isItemSelected}
//                           sx={{
//                             '&:hover': {
//                               backgroundColor: '#f8f9ff', // Very light blue on hover
//                             },
//                             '&.MuiTableRow-root.Mui-selected': {
//                               backgroundColor: '#e8f0fe', // Light blue for selected
//                             }
//                           }}
//                         >
//                           <TableCell padding="checkbox" sx={{ borderBottom: '1px solid #f0f0f0' }}>
//                             <Checkbox
//                               checked={isItemSelected}
//                               onChange={(event) => handleClick(event, row.id)}
//                               sx={{ 
//                                 color: '#5c6bc0',
//                                 '&.Mui-checked': {
//                                   color: '#1a73e8',
//                                 }
//                               }}
//                             />
//                           </TableCell>
                          
//                           {/* First N/A Column - Icon with exact styling from image */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Box sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center', 
//                               justifyContent: 'center',
//                               width: 36,
//                               height: 36,
//                               borderRadius: '6px',
//                               backgroundColor: '#e8f0fe', // Light blue background
//                               color: '#1a73e8', // Blue icon color
//                               fontSize: '18px',
//                               fontWeight: 'bold'
//                             }}>
//                               {row.icon || '🔧'}
//                             </Box>
//                           </TableCell>
                          
//                           {/* Service Name */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Typography 
//                               sx={{ 
//                                 fontWeight: 500,
//                                 color: '#1a237e', // Dark blue text
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.service || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Category */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#5c6bc0', // Medium blue
//                                 fontSize: '14px'
//                               }}
//                             >
//                               {row.category || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Status - Exact green from image */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Chip
//                               label={row.status || 'Active'}
//                               size="small"
//                               sx={{
//                                 backgroundColor: '#e6f4ea', // Light green background
//                                 color: '#137333', // Dark green text
//                                 fontWeight: 600,
//                                 fontSize: '12px',
//                                 borderRadius: '12px',
//                                 height: '24px',
//                                 '& .MuiChip-label': {
//                                   px: 1.5,
//                                   py: 0.25,
//                                 }
//                               }}
//                             />
//                           </TableCell>
                          
//                           {/* Updated At */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#5f6368', // Gray text
//                                 fontSize: '13px',
//                                 fontFamily: "'Roboto Mono', monospace"
//                               }}
//                             >
//                               {row.updatedAt || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Created At */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Typography 
//                               sx={{ 
//                                 color: '#5f6368',
//                                 fontSize: '13px',
//                                 fontFamily: "'Roboto Mono', monospace"
//                               }}
//                             >
//                               {row.createdAt || 'N/A'}
//                             </Typography>
//                           </TableCell>
                          
//                           {/* Last N/A Column - Eye Icon (replaced radio button) */}
//                           <TableCell sx={{ py: 2, borderBottom: '1px solid #f0f0f0' }}>
//                             <Box display="flex" alignItems="center" justifyContent="center">
//                               <IconButton 
//                                 size="small" 
//                                 sx={{ 
//                                   color: '#5c6bc0',
//                                   backgroundColor: '#e8f0fe',
//                                   '&:hover': { 
//                                     color: '#1a73e8',
//                                     backgroundColor: '#d2e3fc'
//                                   }
//                                 }}
//                               >
//                                 <Visibility fontSize="small" />
//                               </IconButton>
//                             </Box>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })
//                 )}
                
//                 {emptyRows > 0 && filteredServices.length > 0 && (
//                   <TableRow style={{ height: 53 * emptyRows }}>
//                     <TableCell colSpan={8} />
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
          
//           {/* Pagination - Exact image styling */}
//           <Box 
//             sx={{ 
//               display: 'flex', 
//               justifyContent: 'space-between', 
//               alignItems: 'center',
//               p: 2,
//               borderTop: '1px solid #e0e0e0',
//               backgroundColor: '#f8f9ff' // Light blue background
//             }}
//           >
//             <Box display="flex" alignItems="center">
//               <Typography sx={{ color: '#5f6368', fontSize: '14px', mr: 1 }}>
//                 Rows per page: 
//               </Typography>
//               <Select
//                 value={rowsPerPage}
//                 onChange={handleChangeRowsPerPage}
//                 size="small"
//                 sx={{ 
//                   '& .MuiOutlinedInput-notchedOutline': { 
//                     borderColor: '#c5cae9',
//                     borderRadius: '4px'
//                   },
//                   '& .MuiSelect-select': { 
//                     py: 0.5,
//                     px: 1,
//                     color: '#1a237e',
//                     fontWeight: 500,
//                     fontSize: '14px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: '#5c6bc0',
//                   },
//                   width: '80px'
//                 }}
//               >
//                 <MenuItem value={5}>5</MenuItem>
//                 <MenuItem value={10}>10</MenuItem>
//                 <MenuItem value={25}>25</MenuItem>
//                 <MenuItem value={50}>50</MenuItem>
//               </Select>
//             </Box>
            
//             <Typography sx={{ color: '#5f6368', fontSize: '14px', fontWeight: 500 }}>
//               {page * rowsPerPage + 1}–{Math.min((page + 1) * rowsPerPage, filteredServices.length)} of {filteredServices.length}
//             </Typography>
//           </Box>
//         </Paper>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default ServicePage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   IconButton,
//   Table,
//   TableHead,
//   TableBody,
//   TableCell,
//   TableRow,
//   TableContainer,
//   Paper,
//   TextField,
//   InputAdornment,
//   Button,
//   Avatar,
//   Pagination,
// } from "@mui/material";

// import DashboardTemplate from "../templates/DashboardTemplate";
// import SearchIcon from "@mui/icons-material/Search";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AddIcon from "@mui/icons-material/Add";

// const tableHeaderStyle = {
//   color: "#fff",
//   fontWeight: "bold",
//   fontSize: "15px",
// };

// const ServicePage = () => {
//   const [search, setSearch] = useState("");

//   const rows = [
//     {
//       icon: "/icons/sterilization.png",
//       name: "Sterilization",
//       category: "Annual Maintenance Contract",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:57 pm",
//       createdAt: "Tue 24 Dec, 08:57 pm",
//     },
//     {
//       icon: "/icons/repair.png",
//       name: "Repair",
//       category: "Basic",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:57 pm",
//       createdAt: "Tue 24 Dec, 08:57 pm",
//     },
//     {
//       icon: "/icons/install.png",
//       name: "Installation",
//       category: "Basic",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:56 pm",
//       createdAt: "Tue 24 Dec, 08:56 pm",
//     },
//     {
//       icon: "/icons/compressor.png",
//       name: "Compressor",
//       category: "Basic",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:56 pm",
//       createdAt: "Tue 24 Dec, 08:56 pm",
//     },
//     {
//       icon: "/icons/gas.png",
//       name: "Gas Charging",
//       category: "Gas Charge",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:55 pm",
//       createdAt: "Tue 24 Dec, 08:55 pm",
//     },
//     {
//       icon: "/icons/commercial.png",
//       name: "Commercial AC",
//       category: "Commercial Air Conditioning",
//       status: "Active",
//       updatedAt: "Tue 24 Dec, 08:55 pm",
//       createdAt: "Tue 24 Dec, 08:55 pm",
//     },
//   ];

//   const filteredData = rows.filter((i) =>
//     i.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
//         <Typography variant="h4" sx={{ fontWeight: "bold" }}>
//           Services
//         </Typography>

//         {/* Search + Add Button */}
//         <Box sx={{ display: "flex", gap: 2 }}>
//           <TextField
//             variant="outlined"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             InputProps={{
//               sx: {
//                 color: "#fff",
//                 background: "#111",
//                 width: "260px",
//                 borderRadius: "8px",
//               },
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon sx={{ color: "#999" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="contained"
//             sx={{
//               backgroundColor: "#D62D20",
//               color: "#fff",
//               fontWeight: "bold",
//               borderRadius: "10px",
//               px: 3,
//               "&:hover": { backgroundColor: "#ff4b3a" },
//             }}
//             startIcon={<AddIcon />}
//           >
//             Add
//           </Button>
//         </Box>
//       </Box>

//       {/* TABLE */}
//       <TableContainer
//         component={Paper}
//         sx={{
//           background: "#0D0D0D",
//           borderRadius: "12px",
//           overflow: "hidden",
//         }}
//       >
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell sx={tableHeaderStyle}>N/A</TableCell>
//               <TableCell sx={tableHeaderStyle}>Service</TableCell>
//               <TableCell sx={tableHeaderStyle}>Category</TableCell>
//               <TableCell sx={tableHeaderStyle}>Status</TableCell>
//               <TableCell sx={tableHeaderStyle}>Updatedat</TableCell>
//               <TableCell sx={tableHeaderStyle}>Createdat</TableCell>
//               <TableCell sx={tableHeaderStyle}>N/A</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredData.length === 0 ? (
//               <TableRow>
//                 <TableCell
//                   colSpan={7}
//                   sx={{
//                     color: "#aaa",
//                     textAlign: "center",
//                     py: 5,
//                     fontSize: "16px",
//                   }}
//                 >
//                   No Data Found
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredData.map((row, index) => (
//                 <TableRow
//                   key={index}
//                   sx={{
//                     background: "#151515",
//                     "&:hover": { background: "#1c1c1c" },
//                   }}
//                 >
//                   <TableCell>
//                     <Avatar src={row.icon} sx={{ width: 38, height: 38 }} />
//                   </TableCell>

//                   <TableCell sx={{ color: "#fff", fontSize: "15px" }}>
//                     {row.name}
//                   </TableCell>

//                   <TableCell sx={{ color: "#ababab" }}>
//                     {row.category}
//                   </TableCell>

//                   <TableCell sx={{ color: "#4CAF50" }}>{row.status}</TableCell>

//                   <TableCell sx={{ color: "#999" }}>{row.updatedAt}</TableCell>

//                   <TableCell sx={{ color: "#999" }}>{row.createdAt}</TableCell>

//                   <TableCell>
//                     <IconButton>
//                       <VisibilityIcon sx={{ color: "#fff" }} />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Pagination */}
//       <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
//         <Pagination
//           count={3}
//           variant="outlined"
//           shape="rounded"
//           sx={{
//             "& .MuiPaginationItem-root": {
//               color: "#fff",
//               borderColor: "#444",
//             },
//           }}
//         />
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default ServicePage;

import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TableContainer,
  Paper,
  TextField,
  InputAdornment,
  Button,
  Avatar,
  Pagination,
} from "@mui/material";

import DashboardTemplate from "../templates/DashboardTemplate";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddIcon from "@mui/icons-material/Add";

const headerStyle = {
  color: "#fff",
  fontWeight: "bold",
  fontSize: "15px",
  background: "#111",
};

const rowStyle = {
  background: "#151515",
  "&:hover": { background: "#1C1C1C" },
};

const ServicePage = () => {
  const [search, setSearch] = useState("");

  const rows = [
    {
      icon: "/icons/sterilization.png",
      name: "Sterilization",
      category: "Annual Maintenance Contract",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:57 pm",
      createdAt: "Tue 24 Dec, 08:57 pm",
    },
    {
      icon: "/icons/repair.png",
      name: "Repair",
      category: "Basic",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:57 pm",
      createdAt: "Tue 24 Dec, 08:57 pm",
    },
    {
      icon: "/icons/install.png",
      name: "Installation",
      category: "Basic",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:56 pm",
      createdAt: "Tue 24 Dec, 08:56 pm",
    },
    {
      icon: "/icons/compressor.png",
      name: "Compressor",
      category: "Basic",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:56 pm",
      createdAt: "Tue 24 Dec, 08:56 pm",
    },
    {
      icon: "/icons/gas.png",
      name: "Gas Charging",
      category: "Gas Charge",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:55 pm",
      createdAt: "Tue 24 Dec, 08:55 pm",
    },
    {
      icon: "/icons/commercial.png",
      name: "Commercial AC",
      category: "Commercial Air Conditioning",
      status: "Active",
      updatedAt: "Tue 24 Dec, 08:55 pm",
      createdAt: "Tue 24 Dec, 08:55 pm",
    },
  ];

  const filtered = rows.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardTemplate>
      {/* Top Header Row */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Services
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            placeholder="Search..."
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              sx: {
                background: "#111",
                color: "#fff",
                width: "260px",
                borderRadius: "8px",
              },
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#888" }} />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              background: "#D62D20",
              color: "#fff",
              fontWeight: "bold",
              px: 3,
              borderRadius: "10px",
              "&:hover": { background: "#ff4b3a" },
            }}
          >
            Add
          </Button>
        </Box>
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          background: "#0D0D0D",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={headerStyle}>N/A</TableCell>
              <TableCell sx={headerStyle}>Service</TableCell>
              <TableCell sx={headerStyle}>Category</TableCell>
              <TableCell sx={headerStyle}>Status</TableCell>
              <TableCell sx={headerStyle}>Updatedat</TableCell>
              <TableCell sx={headerStyle}>Createdat</TableCell>
              <TableCell sx={{ ...headerStyle, textAlign: "right" }}>
                N/A
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  sx={{ textAlign: "center", color: "#888", py: 5 }}
                >
                  No Data Found
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((row, index) => (
                <TableRow key={index} sx={rowStyle}>
                  {/* Icon Column */}
                  <TableCell>
                    <Avatar src={row.icon} sx={{ width: 38, height: 38 }} />
                  </TableCell>

                  <TableCell sx={{ color: "#fff" }}>{row.name}</TableCell>
                  <TableCell sx={{ color: "#aaa" }}>{row.category}</TableCell>
                  <TableCell sx={{ color: "#4CAF50" }}>{row.status}</TableCell>
                  <TableCell sx={{ color: "#999" }}>{row.updatedAt}</TableCell>
                  <TableCell sx={{ color: "#999" }}>{row.createdAt}</TableCell>

                  {/* RIGHT SIDE ICON — FIXED LIKE SCREENSHOT */}
                  <TableCell align="right">
                    <IconButton>
                      <VisibilityIcon
                        sx={{
                          color: "#fff",
                          fontSize: "22px",
                        }}
                      />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Pagination
          count={3}
          shape="rounded"
          sx={{
            "& .MuiPaginationItem-root": {
              color: "#fff",
              borderColor: "#444",
            },
          }}
        />
      </Box>
    </DashboardTemplate>
  );
};

export default ServicePage;

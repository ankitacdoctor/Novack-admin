// import React, { useState, useEffect } from 'react';
// import { Box, Button, Typography } from '@mui/material';
// import { Add } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const TechnicianPage = () => {
//   const [technicians, setTechnicians] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadTechnicians();
//   }, []);

//   const loadTechnicians = async () => {
//     try {
//       const response = await api.getTechnicians();
//       if (response.success) {
//         setTechnicians(response.data);
//       }
//     } catch (error) {
//       console.error('Error loading technicians:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Typography variant="h4">Technician Management</Typography>
//         <Button variant="contained" startIcon={<Add />}>
//           Add Technician
//         </Button>
//       </Box>
      
//       <Box sx={{ p: 2, backgroundColor: 'background.paper', borderRadius: 1 }}>
//         <Typography variant="h6" gutterBottom>
//           Total Technicians: {technicians.length}
//         </Typography>
//         <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
//           {technicians.map((tech) => (
//             <Box key={tech.id} sx={{ p: 2, borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
//               <Box>
//                 <Typography variant="subtitle1">{tech.name}</Typography>
//                 <Typography variant="body2" color="textSecondary">{tech.specialization}</Typography>
//                 <Typography variant="body2" color="textSecondary">Experience: {tech.experience} years</Typography>
//               </Box>
//               <Box>
//                 <Typography variant="body2" color={tech.status === 'active' ? 'success.main' : 'error.main'}>
//                   {tech.status.toUpperCase()}
//                 </Typography>
//                 <Typography variant="body2" color="textSecondary">Rating: {tech.rating} ⭐</Typography>
//               </Box>
//             </Box>
//           ))}
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default TechnicianPage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Avatar,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Grid,
//   InputAdornment,
//   Tooltip,
//   Switch,
//   FormControlLabel,
//   Divider,
//   CircularProgress,
// } from '@mui/material';
// import {
//   Search,
//   Download,
//   FilterList,
//   Add,
//   MoreVert,
//   Edit,
//   Delete,
//   Phone,
//   Email,
//   LocationOn,
//   Star,
//   CheckCircle,
//   Cancel,
//   Visibility,
//   Close,
//   PersonAdd,
//   Business,
//   Badge,
//   Work,
//   School,
//   StarBorder,
//   TrendingUp,
//   TrendingDown,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const TechnicianPage = () => {
//   const [technicians, setTechnicians] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterType, setFilterType] = useState('all');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openAddTech, setOpenAddTech] = useState(false);
//   const [openViewTech, setOpenViewTech] = useState(false);
//   const [openEditTech, setOpenEditTech] = useState(false);
//   const [openDeleteTech, setOpenDeleteTech] = useState(false);
//   const [selectedTech, setSelectedTech] = useState(null);
//   const [activeTab, setActiveTab] = useState('all');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // Mock data matching Figma design
//   const mockTechnicians = [
//     {
//       id: 1,
//       name: "John Smith",
//       email: "john.smith@acdoctor.com",
//       phone: "+1 (555) 123-4567",
//       avatarColor: "#4F46E5",
//       specialization: "AC Repair & Maintenance",
//       experience: "8 years",
//       status: "active",
//       rating: 4.8,
//       jobsCompleted: 245,
//       location: "New York, NY",
//       skills: ["AC Repair", "Maintenance", "Installation"],
//       certifications: ["HVAC Certified", "EPA 608"],
//       availability: "Available",
//       performance: "Excellent",
//       lastActive: "2 hours ago",
//     },
//     {
//       id: 2,
//       name: "Michael Chen",
//       email: "michael.chen@acdoctor.com",
//       phone: "+1 (555) 987-6543",
//       avatarColor: "#10B981",
//       specialization: "Commercial HVAC",
//       experience: "12 years",
//       status: "active",
//       rating: 4.9,
//       jobsCompleted: 421,
//       location: "Los Angeles, CA",
//       skills: ["Commercial HVAC", "System Design", "Energy Audit"],
//       certifications: ["NATE Certified", "LEED AP"],
//       availability: "On Leave",
//       performance: "Outstanding",
//       lastActive: "1 day ago",
//     },
//     {
//       id: 3,
//       name: "Robert Johnson",
//       email: "robert.j@acdoctor.com",
//       phone: "+1 (555) 456-7890",
//       avatarColor: "#F59E0B",
//       specialization: "Refrigeration Systems",
//       experience: "6 years",
//       status: "inactive",
//       rating: 4.5,
//       jobsCompleted: 178,
//       location: "Chicago, IL",
//       skills: ["Refrigeration", "Troubleshooting", "Compressors"],
//       certifications: ["EPA 608 Universal"],
//       availability: "Not Available",
//       performance: "Good",
//       lastActive: "3 days ago",
//     },
//     {
//       id: 4,
//       name: "Sarah Williams",
//       email: "sarah.w@acdoctor.com",
//       phone: "+1 (555) 789-0123",
//       avatarColor: "#8B5CF6",
//       specialization: "Residential AC",
//       experience: "5 years",
//       status: "active",
//       rating: 4.7,
//       jobsCompleted: 192,
//       location: "Houston, TX",
//       skills: ["Residential AC", "Duct Work", "Thermostats"],
//       certifications: ["HVAC Excellence"],
//       availability: "Available",
//       performance: "Very Good",
//       lastActive: "4 hours ago",
//     },
//     {
//       id: 5,
//       name: "David Miller",
//       email: "david.m@acdoctor.com",
//       phone: "+1 (555) 234-5678",
//       avatarColor: "#EF4444",
//       specialization: "Industrial Cooling",
//       experience: "15 years",
//       status: "active",
//       rating: 4.9,
//       jobsCompleted: 567,
//       location: "Miami, FL",
//       skills: ["Industrial Systems", "Chillers", "PLC Control"],
//       certifications: ["Professional Engineer", "CM"],
//       availability: "Available",
//       performance: "Excellent",
//       lastActive: "1 hour ago",
//     },
//     {
//       id: 6,
//       name: "Lisa Anderson",
//       email: "lisa.a@acdoctor.com",
//       phone: "+1 (555) 876-5432",
//       avatarColor: "#EC4899",
//       specialization: "Energy Efficiency",
//       experience: "7 years",
//       status: "inactive",
//       rating: 4.6,
//       jobsCompleted: 156,
//       location: "Seattle, WA",
//       skills: ["Energy Audit", "Retrofit", "Smart Systems"],
//       certifications: ["BEMP", "CEM"],
//       availability: "On Vacation",
//       performance: "Good",
//       lastActive: "1 week ago",
//     },
//     {
//       id: 7,
//       name: "James Wilson",
//       email: "james.w@acdoctor.com",
//       phone: "+1 (555) 345-6789",
//       avatarColor: "#06B6D4",
//       specialization: "AC Installation",
//       experience: "4 years",
//       status: "active",
//       rating: 4.4,
//       jobsCompleted: 98,
//       location: "Phoenix, AZ",
//       skills: ["New Installations", "System Upgrade", "Commissioning"],
//       certifications: ["HVAC Installer"],
//       availability: "Available",
//       performance: "Satisfactory",
//       lastActive: "30 minutes ago",
//     },
//     {
//       id: 8,
//       name: "Maria Garcia",
//       email: "maria.g@acdoctor.com",
//       phone: "+1 (555) 654-3210",
//       avatarColor: "#84CC16",
//       specialization: "AC Service & Repair",
//       experience: "9 years",
//       status: "active",
//       rating: 4.8,
//       jobsCompleted: 312,
//       location: "San Diego, CA",
//       skills: ["AC Service", "Emergency Repair", "Parts Replacement"],
//       certifications: ["HVAC Master", "EPA 608"],
//       availability: "Available",
//       performance: "Excellent",
//       lastActive: "2 hours ago",
//     },
//   ];

//   useEffect(() => {
//     loadTechnicians();
//   }, []);

//   const loadTechnicians = async () => {
//     try {
//       // Uncomment when API is ready
//       // const response = await api.getTechnicians();
//       // if (response.success) {
//       //   setTechnicians(response.data);
//       // }
      
//       // Using mock data for now
//       setTechnicians(mockTechnicians);
//     } catch (error) {
//       console.error('Error loading technicians:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     active: { bg: '#D1FAE5', text: '#059669', icon: <CheckCircle fontSize="small" /> },
//     inactive: { bg: '#FEE2E2', text: '#DC2626', icon: <Cancel fontSize="small" /> },
//   };

//   const availabilityColors = {
//     Available: { bg: '#D1FAE5', text: '#059669' },
//     'On Leave': { bg: '#FEF3C7', text: '#D97706' },
//     'Not Available': { bg: '#FEE2E2', text: '#DC2626' },
//     'On Vacation': { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const performanceColors = {
//     Outstanding: { bg: '#4F46E5', text: '#FFFFFF' },
//     Excellent: { bg: '#7C3AED', text: '#FFFFFF' },
//     'Very Good': { bg: '#8B5CF6', text: '#FFFFFF' },
//     Good: { bg: '#10B981', text: '#FFFFFF' },
//     Satisfactory: { bg: '#F59E0B', text: '#FFFFFF' },
//   };

//   const filteredTechnicians = technicians.filter(tech => {
//     const matchesSearch = 
//       tech.name.toLowerCase().includes(search.toLowerCase()) ||
//       tech.email.toLowerCase().includes(search.toLowerCase()) ||
//       tech.phone.includes(search) ||
//       tech.specialization.toLowerCase().includes(search.toLowerCase());
    
//     const matchesType = filterType === 'all' || tech.specialization.includes(filterType);
//     const matchesStatus = filterStatus === 'all' || tech.status === filterStatus;
//     const matchesTab = 
//       activeTab === 'all' ? true :
//       activeTab === 'active' ? tech.status === 'active' :
//       activeTab === 'inactive' ? tech.status === 'inactive' :
//       activeTab === 'top' ? tech.rating >= 4.5 : true;
    
//     return matchesSearch && matchesType && matchesStatus && matchesTab;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenViewTech(true);
//   };

//   const handleEditTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenEditTech(true);
//   };

//   const handleDeleteTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenDeleteTech(true);
//   };

//   const handleDeleteConfirm = () => {
//     // Handle delete logic here
//     setTechnicians(techs => techs.filter(t => t.id !== selectedTech.id));
//     setOpenDeleteTech(false);
//     setSelectedTech(null);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ px: 3, py: 2 }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Box>
//             <Typography variant="h4" sx={{ fontWeight: 700, color: '#1E293B' }}>
//               Technician
//             </Typography>
//             <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
//               Manage all technicians and their details
//             </Typography>
//           </Box>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <TextField
//               placeholder="Search technicians..."
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               sx={{
//                 width: 280,
//                 '& .MuiOutlinedInput-root': {
//                   bgcolor: 'white',
//                   borderRadius: 2,
//                 },
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: '#64748B' }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               variant="outlined"
//               startIcon={<Download />}
//               sx={{
//                 color: '#475569',
//                 borderColor: '#E2E8F0',
//                 textTransform: 'none',
//                 fontWeight: 500,
//                 borderRadius: 2,
//               }}
//             >
//               Export
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{
//                 color: '#475569',
//                 borderColor: '#E2E8F0',
//                 textTransform: 'none',
//                 fontWeight: 500,
//                 borderRadius: 2,
//               }}
//             >
//               Filter
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={<PersonAdd />}
//               onClick={() => setOpenAddTech(true)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 textTransform: 'none',
//                 fontWeight: 600,
//                 borderRadius: 2,
//                 px: 3,
//                 '&:hover': {
//                   bgcolor: '#B91C1C',
//                 },
//               }}
//             >
//               Add Technician
//             </Button>
//           </Box>
//         </Box>

//         {/* Filter Bar */}
//         <Paper
//           elevation={0}
//           sx={{
//             p: 2,
//             mb: 3,
//             bgcolor: 'white',
//             border: '1px solid #E2E8F0',
//             borderRadius: 2,
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//           }}
//         >
//           <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
//             <Box sx={{ display: 'flex', gap: 1 }}>
//               {['all', 'active', 'inactive', 'top'].map((tab) => (
//                 <Button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   sx={{
//                     px: 3,
//                     py: 1,
//                     textTransform: 'none',
//                     fontWeight: activeTab === tab ? 600 : 500,
//                     color: activeTab === tab ? '#D6242F' : '#64748B',
//                     bgcolor: activeTab === tab ? '#FEF2F2' : 'transparent',
//                     borderRadius: 1.5,
//                     '&:hover': {
//                       bgcolor: activeTab === tab ? '#FEF2F2' : '#F8FAFC',
//                     },
//                   }}
//                 >
//                   {tab === 'all' ? 'All Technicians' : 
//                    tab === 'active' ? 'Active' : 
//                    tab === 'inactive' ? 'Inactive' : 'Top Rated'}
//                 </Button>
//               ))}
//             </Box>

//             <FormControl size="small" sx={{ minWidth: 180 }}>
//               <Select
//                 value={filterType}
//                 onChange={(e) => setFilterType(e.target.value)}
//                 sx={{
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   borderRadius: 2,
//                 }}
//                 displayEmpty
//               >
//                 <MenuItem value="all">All Specializations</MenuItem>
//                 <MenuItem value="AC Repair">AC Repair</MenuItem>
//                 <MenuItem value="HVAC">HVAC</MenuItem>
//                 <MenuItem value="Installation">Installation</MenuItem>
//                 <MenuItem value="Maintenance">Maintenance</MenuItem>
//                 <MenuItem value="Refrigeration">Refrigeration</MenuItem>
//               </Select>
//             </FormControl>

//             <FormControl size="small" sx={{ minWidth: 120 }}>
//               <Select
//                 value={filterStatus}
//                 onChange={(e) => setFilterStatus(e.target.value)}
//                 sx={{
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   borderRadius: 2,
//                 }}
//                 displayEmpty
//               >
//                 <MenuItem value="all">All Status</MenuItem>
//                 <MenuItem value="active">Active</MenuItem>
//                 <MenuItem value="inactive">Inactive</MenuItem>
//               </Select>
//             </FormControl>
//           </Box>

//           <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 500 }}>
//             {filteredTechnicians.length} Technicians
//           </Typography>
//         </Paper>

//         {/* Technician Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: 'white',
//             border: '1px solid #E2E8F0',
//             borderRadius: 2,
//             overflow: 'hidden',
//           }}
//         >
//           <Box sx={{ p: 3, borderBottom: '1px solid #E2E8F0' }}>
//             <Typography variant="h6" sx={{ fontWeight: 600, color: '#1E293B' }}>
//               Technician List
//             </Typography>
//           </Box>

//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#F8FAFC' }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2, pl: 3 }}>
//                     Name
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Contact
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Specialization
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Experience
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Status
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Rating
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     Availability
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2, pr: 3, textAlign: 'right' }}>
//                     Action
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredTechnicians.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((tech) => (
//                   <TableRow 
//                     key={tech.id}
//                     hover
//                     sx={{ 
//                       '&:hover': { bgcolor: '#F8FAFC' },
//                       borderBottom: '1px solid #F1F5F9',
//                       '&:last-child': { borderBottom: 'none' }
//                     }}
//                   >
//                     <TableCell sx={{ py: 2.5, pl: 3 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: tech.avatarColor,
//                             width: 40,
//                             height: 40,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(tech.name)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1E293B' }}>
//                             {tech.name}
//                           </Typography>
//                           <Typography variant="body2" sx={{ color: '#64748B', display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                             <Email sx={{ fontSize: 14 }} />
//                             {tech.email}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Typography variant="body2" sx={{ color: '#475569', display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                         <Phone sx={{ fontSize: 16 }} />
//                         {tech.phone}
//                       </Typography>
//                       <Typography variant="body2" sx={{ color: '#64748B', fontSize: 12, mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                         <LocationOn sx={{ fontSize: 12 }} />
//                         {tech.location}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Chip
//                         label={tech.specialization}
//                         size="small"
//                         icon={<Work sx={{ fontSize: 14 }} />}
//                         sx={{
//                           bgcolor: '#EFF6FF',
//                           color: '#1D4ED8',
//                           fontWeight: 500,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
//                         {tech.experience}
//                       </Typography>
//                       <Typography variant="caption" sx={{ color: '#94A3B8' }}>
//                         {tech.jobsCompleted} jobs
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Chip
//                         label={tech.status.charAt(0).toUpperCase() + tech.status.slice(1)}
//                         size="small"
//                         icon={statusColors[tech.status].icon}
//                         sx={{
//                           bgcolor: statusColors[tech.status].bg,
//                           color: statusColors[tech.status].text,
//                           fontWeight: 600,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <Star sx={{ color: '#F59E0B', fontSize: 18 }} />
//                         <Typography variant="body2" sx={{ color: '#475569', fontWeight: 600 }}>
//                           {tech.rating}
//                         </Typography>
//                         <Typography variant="caption" sx={{ color: '#94A3B8' }}>
//                           /5.0
//                         </Typography>
//                       </Box>
//                       <Typography variant="caption" sx={{ 
//                         color: tech.performance === 'Excellent' || tech.performance === 'Outstanding' ? '#10B981' : '#F59E0B',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 0.5
//                       }}>
//                         {tech.performance === 'Excellent' || tech.performance === 'Outstanding' ? 
//                           <TrendingUp sx={{ fontSize: 12 }} /> : 
//                           <TrendingDown sx={{ fontSize: 12 }} />
//                         }
//                         {tech.performance}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5 }}>
//                       <Chip
//                         label={tech.availability}
//                         size="small"
//                         sx={{
//                           bgcolor: availabilityColors[tech.availability].bg,
//                           color: availabilityColors[tech.availability].text,
//                           fontWeight: 500,
//                           borderRadius: 1,
//                           fontSize: '0.75rem',
//                         }}
//                       />
//                       <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mt: 0.5 }}>
//                         Last active: {tech.lastActive}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2.5, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View Details">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewTech(tech)}
//                             sx={{
//                               color: '#64748B',
//                               '&:hover': { 
//                                 color: '#3B82F6',
//                                 bgcolor: '#EFF6FF'
//                               },
//                             }}
//                           >
//                             <Visibility fontSize="small" />
//                           </IconButton>
//                         </Tooltip>

//                         <Tooltip title="Edit">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleEditTech(tech)}
//                             sx={{
//                               color: '#64748B',
//                               '&:hover': { 
//                                 color: '#10B981',
//                                 bgcolor: '#ECFDF5'
//                               },
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                         </Tooltip>

//                         <Tooltip title="Delete">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleDeleteTech(tech)}
//                             sx={{
//                               color: '#64748B',
//                               '&:hover': { 
//                                 color: '#EF4444',
//                                 bgcolor: '#FEF2F2'
//                               },
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Tooltip>

//                         <Tooltip title="More options">
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: '#64748B',
//                               '&:hover': { 
//                                 color: '#8B5CF6',
//                                 bgcolor: '#F5F3FF'
//                               },
//                             }}
//                           >
//                             <MoreVert fontSize="small" />
//                           </IconButton>
//                         </Tooltip>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {/* Pagination */}
//           <Box sx={{ 
//             p: 2, 
//             borderTop: '1px solid #E2E8F0',
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>
//             <Typography variant="body2" sx={{ color: '#64748B' }}>
//               Showing {Math.min(page * rowsPerPage + 1, filteredTechnicians.length)}-
//               {Math.min((page + 1) * rowsPerPage, filteredTechnicians.length)} of {filteredTechnicians.length}
//             </Typography>
            
//             <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//               <Button
//                 size="small"
//                 onClick={() => setPage(Math.max(0, page - 1))}
//                 disabled={page === 0}
//                 sx={{ 
//                   color: '#64748B',
//                   '&.Mui-disabled': { color: '#CBD5E1' }
//                 }}
//               >
//                 Previous
//               </Button>
              
//               {[...Array(Math.ceil(filteredTechnicians.length / rowsPerPage))].map((_, i) => (
//                 <Button
//                   key={i}
//                   size="small"
//                   onClick={() => setPage(i)}
//                   sx={{
//                     minWidth: 32,
//                     height: 32,
//                     color: page === i ? '#FFFFFF' : '#64748B',
//                     bgcolor: page === i ? '#D6242F' : 'transparent',
//                     '&:hover': {
//                       bgcolor: page === i ? '#B91C1C' : '#F1F5F9'
//                     }
//                   }}
//                 >
//                   {i + 1}
//                 </Button>
//               ))}
              
//               <Button
//                 size="small"
//                 onClick={() => setPage(Math.min(Math.ceil(filteredTechnicians.length / rowsPerPage) - 1, page + 1))}
//                 disabled={page >= Math.ceil(filteredTechnicians.length / rowsPerPage) - 1}
//                 sx={{ 
//                   color: '#64748B',
//                   '&.Mui-disabled': { color: '#CBD5E1' }
//                 }}
//               >
//                 Next
//               </Button>
//             </Box>
//           </Box>
//         </Paper>

//         {/* Add Technician Dialog */}
//         <Dialog
//           open={openAddTech}
//           onClose={() => setOpenAddTech(false)}
//           maxWidth="sm"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #E2E8F0',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Add New Technician
//             </Typography>
//             <IconButton onClick={() => setOpenAddTech(false)} size="small">
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           <DialogContent sx={{ pt: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   placeholder="Enter technician name"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Email Address"
//                   placeholder="Enter email address"
//                   type="email"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Phone Number"
//                   placeholder="Enter phone number"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <InputLabel>Specialization</InputLabel>
//                   <Select label="Specialization">
//                     <MenuItem value="AC Repair">AC Repair</MenuItem>
//                     <MenuItem value="HVAC">HVAC</MenuItem>
//                     <MenuItem value="Installation">Installation</MenuItem>
//                     <MenuItem value="Maintenance">Maintenance</MenuItem>
//                     <MenuItem value="Refrigeration">Refrigeration</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Experience"
//                   placeholder="e.g., 5 years"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Location"
//                   placeholder="Enter city, state"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Certifications"
//                   placeholder="Enter certifications (comma separated)"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControlLabel
//                   control={<Switch defaultChecked />}
//                   label="Active Status"
//                 />
//               </Grid>
//             </Grid>
//           </DialogContent>
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #E2E8F0' }}>
//             <Button
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 color: '#64748B',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Add Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* View Technician Dialog */}
//         <Dialog
//           open={openViewTech}
//           onClose={() => setOpenViewTech(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #E2E8F0',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Technician Details
//             </Typography>
//             <IconButton onClick={() => setOpenViewTech(false)} size="small">
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           {selectedTech && (
//             <DialogContent sx={{ pt: 3 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 80,
//                     height: 80,
//                     fontSize: 32,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Typography variant="body1" sx={{ color: '#64748B', mb: 1 }}>
//                     {selectedTech.specialization}
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 2 }}>
//                     <Chip
//                       label={selectedTech.status.toUpperCase()}
//                       size="small"
//                       sx={{
//                         bgcolor: statusColors[selectedTech.status].bg,
//                         color: statusColors[selectedTech.status].text,
//                         fontWeight: 600,
//                       }}
//                     />
//                     <Chip
//                       label={selectedTech.availability}
//                       size="small"
//                       sx={{
//                         bgcolor: availabilityColors[selectedTech.availability].bg,
//                         color: availabilityColors[selectedTech.availability].text,
//                         fontWeight: 500,
//                       }}
//                     />
//                   </Box>
//                 </Box>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
//                       Contact Information
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                         <Email sx={{ color: '#64748B' }} />
//                         <Typography variant="body2">{selectedTech.email}</Typography>
//                       </Box>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                         <Phone sx={{ color: '#64748B' }} />
//                         <Typography variant="body2">{selectedTech.phone}</Typography>
//                       </Box>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                         <LocationOn sx={{ color: '#64748B' }} />
//                         <Typography variant="body2">{selectedTech.location}</Typography>
//                       </Box>
//                     </Box>
//                   </Paper>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
//                       Performance Stats
//                     </Typography>
//                     <Grid container spacing={2}>
//                       <Grid item xs={6}>
//                         <Box sx={{ textAlign: 'center' }}>
//                           <Typography variant="h4" sx={{ fontWeight: 700, color: '#1E293B' }}>
//                             {selectedTech.rating}
//                           </Typography>
//                           <Typography variant="body2" sx={{ color: '#64748B' }}>
//                             Rating
//                           </Typography>
//                           <Box sx={{ display: 'flex', justifyContent: 'center', mt: 0.5 }}>
//                             {[1, 2, 3, 4, 5].map((star) => (
//                               <Star 
//                                 key={star}
//                                 sx={{ 
//                                   fontSize: 16,
//                                   color: star <= Math.round(selectedTech.rating) ? '#F59E0B' : '#E2E8F0'
//                                 }}
//                               />
//                             ))}
//                           </Box>
//                         </Box>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Box sx={{ textAlign: 'center' }}>
//                           <Typography variant="h4" sx={{ fontWeight: 700, color: '#1E293B' }}>
//                             {selectedTech.jobsCompleted}
//                           </Typography>
//                           <Typography variant="body2" sx={{ color: '#64748B' }}>
//                             Jobs Completed
//                           </Typography>
//                         </Box>
//                       </Grid>
//                     </Grid>
//                   </Paper>
//                 </Grid>

//                 <Grid item xs={12}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
//                       Skills & Certifications
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
//                       {selectedTech.skills.map((skill, index) => (
//                         <Chip
//                           key={index}
//                           label={skill}
//                           size="small"
//                           sx={{
//                             bgcolor: '#F1F5F9',
//                             color: '#475569',
//                           }}
//                         />
//                       ))}
//                     </Box>
//                     <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                       {selectedTech.certifications.map((cert, index) => (
//                         <Chip
//                           key={index}
//                           label={cert}
//                           size="small"
//                           icon={<Badge sx={{ fontSize: 14 }} />}
//                           sx={{
//                             bgcolor: '#EFF6FF',
//                             color: '#1D4ED8',
//                           }}
//                         />
//                       ))}
//                     </Box>
//                   </Paper>
//                 </Grid>
//               </Grid>
//             </DialogContent>
//           )}
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #E2E8F0' }}>
//             <Button
//               onClick={() => setOpenViewTech(false)}
//               sx={{
//                 color: '#64748B',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Close
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 setOpenViewTech(false);
//                 handleEditTech(selectedTech);
//               }}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Edit Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* Delete Confirmation Dialog */}
//         <Dialog
//           open={openDeleteTech}
//           onClose={() => setOpenDeleteTech(false)}
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               p: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Delete Technician?
//             </Typography>
//           </DialogTitle>
          
//           <DialogContent sx={{ textAlign: 'center', py: 2 }}>
//             <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
//               Are you sure you want to delete this technician? This action cannot be undone.
//             </Typography>
//             {selectedTech && (
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#F8FAFC', p: 2, borderRadius: 1 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 40,
//                     height: 40,
//                     fontSize: 14,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: '#64748B' }}>
//                     {selectedTech.specialization}
//                   </Typography>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
          
//           <DialogActions sx={{ gap: 1, px: 3, pb: 2 }}>
//             <Button
//               onClick={() => setOpenDeleteTech(false)}
//               sx={{
//                 flex: 1,
//                 color: '#64748B',
//                 border: '1px solid #E2E8F0',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleDeleteConfirm}
//               sx={{
//                 flex: 1,
//                 bgcolor: '#EF4444',
//                 '&:hover': {
//                   bgcolor: '#DC2626'
//                 }
//               }}
//             >
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default TechnicianPage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Avatar,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Grid,
//   InputAdornment,
//   Tooltip,
//   Switch,
//   FormControlLabel,
//   Divider,
//   CircularProgress,
//   Checkbox,
//   Radio,
//   RadioGroup,
//   FormControlLabel as MuiFormControlLabel,
// } from '@mui/material';
// import {
//   Search,
//   Download,
//   FilterList,
//   Add,
//   MoreVert,
//   Edit,
//   Delete,
//   Phone,
//   Email,
//   LocationOn,
//   Star,
//   CheckCircle,
//   Cancel,
//   Visibility,
//   Close,
//   PersonAdd,
//   Business,
//   Badge,
//   Work,
//   School,
//   StarBorder,
//   TrendingUp,
//   TrendingDown,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const TechnicianPage = () => {
//   const [technicians, setTechnicians] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterType, setFilterType] = useState('all');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openAddTech, setOpenAddTech] = useState(false);
//   const [openViewTech, setOpenViewTech] = useState(false);
//   const [openEditTech, setOpenEditTech] = useState(false);
//   const [openDeleteTech, setOpenDeleteTech] = useState(false);
//   const [selectedTech, setSelectedTech] = useState(null);
//   const [activeTab, setActiveTab] = useState('all');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [selectedTechnicians, setSelectedTechnicians] = useState([]);

//   // Mock data matching the image design
//   const mockTechnicians = [
//     {
//       id: 1,
//       name: "Jane Cooper",
//       contactNumber: "(229) 555-0109",
//       dob: "23 Jan 1999",
//       type: "ACD",
//       experience: "10 years",
//       position: "Manager",
//       status: "Disable",
//       avatarColor: "#4F46E5",
//     },
//     {
//       id: 2,
//       name: "Arlene McCoy",
//       contactNumber: "(907) 555-0101",
//       dob: "04 Jan 1981",
//       type: "FC",
//       experience: "1 year",
//       position: "Helper",
//       status: "Disable",
//       avatarColor: "#10B981",
//     },
//     {
//       id: 3,
//       name: "Bessie Cooper",
//       contactNumber: "(907) 555-0101",
//       dob: "10 Jan 1997",
//       type: "FC",
//       experience: "9 years",
//       position: "Senior",
//       status: "Disable",
//       avatarColor: "#F59E0B",
//     },
//     {
//       id: 4,
//       name: "Esther Howard",
//       contactNumber: "(209) 555-0104",
//       dob: "25 Jan 1989",
//       type: "FC",
//       experience: "2 years",
//       position: "Helper",
//       status: "Disable",
//       avatarColor: "#8B5CF6",
//     },
//     {
//       id: 5,
//       name: "Dianne Russell",
//       contactNumber: "(209) 555-0104",
//       dob: "01 Feb 1983",
//       type: "ACD",
//       experience: "8 years",
//       position: "Senior",
//       status: "Disable",
//       avatarColor: "#EF4444",
//     },
//     {
//       id: 6,
//       name: "Jerome Bell",
//       contactNumber: "(505) 555-0125",
//       dob: "15 Feb 1988",
//       type: "ACD",
//       experience: "5 years",
//       position: "Junior",
//       status: "Disable",
//       avatarColor: "#06B6D4",
//     },
//   ];

//   useEffect(() => {
//     loadTechnicians();
//   }, []);

//   const loadTechnicians = async () => {
//     try {
//       // Uncomment when API is ready
//       // const response = await api.getTechnicians();
//       // if (response.success) {
//       //   setTechnicians(response.data);
//       // }
      
//       // Using mock data matching the image
//       setTechnicians(mockTechnicians);
//     } catch (error) {
//       console.error('Error loading technicians:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Active: { bg: '#D1FAE5', text: '#059669', icon: <CheckCircle fontSize="small" /> },
//     Disable: { bg: '#FEE2E2', text: '#DC2626', icon: <Cancel fontSize="small" /> },
//   };

//   const typeColors = {
//     ACD: { bg: '#E0F2FE', text: '#0369A1' },
//     FC: { bg: '#F0F9FF', text: '#0C4A6E' },
//   };

//   const positionColors = {
//     Manager: { bg: '#FEF3C7', text: '#92400E' },
//     Senior: { bg: '#D1FAE5', text: '#065F46' },
//     Junior: { bg: '#DBEAFE', text: '#1E40AF' },
//     Helper: { bg: '#F3E8FF', text: '#5B21B6' },
//   };

//   const filteredTechnicians = technicians.filter(tech => {
//     const matchesSearch = 
//       tech.name.toLowerCase().includes(search.toLowerCase()) ||
//       tech.contactNumber.includes(search) ||
//       tech.position.toLowerCase().includes(search.toLowerCase());
    
//     const matchesType = filterType === 'all' || tech.type === filterType;
//     const matchesStatus = filterStatus === 'all' || tech.status === filterStatus;
//     const matchesTab = 
//       activeTab === 'all' ? true :
//       activeTab === 'active' ? tech.status === 'Active' :
//       activeTab === 'inactive' ? tech.status === 'Disable' :
//       activeTab === 'top' ? tech.rating >= 4.5 : true;
    
//     return matchesSearch && matchesType && matchesStatus && matchesTab;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleSelectAll = (event) => {
//     if (event.target.checked) {
//       setSelectedTechnicians(filteredTechnicians.map(tech => tech.id));
//     } else {
//       setSelectedTechnicians([]);
//     }
//   };

//   const handleSelectTechnician = (id) => {
//     if (selectedTechnicians.includes(id)) {
//       setSelectedTechnicians(selectedTechnicians.filter(techId => techId !== id));
//     } else {
//       setSelectedTechnicians([...selectedTechnicians, id]);
//     }
//   };

//   const handleViewTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenViewTech(true);
//   };

//   const handleEditTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenEditTech(true);
//   };

//   const handleDeleteTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenDeleteTech(true);
//   };

//   const handleDeleteConfirm = () => {
//     // Handle delete logic here
//     setTechnicians(techs => techs.filter(t => t.id !== selectedTech.id));
//     setOpenDeleteTech(false);
//     setSelectedTech(null);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ px: 3, py: 2 }}>
//         {/* Header - Exact match to image */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Technicians
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="outlined"
//               startIcon={<Download />}
//               sx={{
//                 color: '#475569',
//                 borderColor: '#E2E8F0',
//                 textTransform: 'none',
//                 fontWeight: 500,
//                 borderRadius: 1,
//                 height: 40,
//               }}
//             >
//               Export
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{
//                 color: '#475569',
//                 borderColor: '#E2E8F0',
//                 textTransform: 'none',
//                 fontWeight: 500,
//                 borderRadius: 1,
//                 height: 40,
//               }}
//             >
//               Filter
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={() => setOpenAddTech(true)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 textTransform: 'none',
//                 fontWeight: 600,
//                 borderRadius: 1,
//                 height: 40,
//                 px: 3,
//                 '&:hover': {
//                   bgcolor: '#B91C1C',
//                 },
//               }}
//             >
//               Request
//             </Button>
//           </Box>
//         </Box>

//         {/* Technician Table - Exact match to image design */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: 'white',
//             border: '1px solid #E2E8F0',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#F8FAFC', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2, pl: 3, width: 50 }}>
//                     <Checkbox
//                       checked={selectedTechnicians.length === filteredTechnicians.length}
//                       indeterminate={selectedTechnicians.length > 0 && selectedTechnicians.length < filteredTechnicians.length}
//                       onChange={handleSelectAll}
//                       sx={{
//                         color: '#94A3B8',
//                         '&.Mui-checked': {
//                           color: '#D6242F',
//                         },
//                       }}
//                     />
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Contact Number
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       DOB
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Type
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Experience
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Position
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredTechnicians.map((tech) => (
//                   <TableRow 
//                     key={tech.id}
//                     hover
//                     sx={{ 
//                       '&:hover': { bgcolor: '#F8FAFC' },
//                       borderBottom: '1px solid #F1F5F9',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Checkbox
//                         checked={selectedTechnicians.includes(tech.id)}
//                         onChange={() => handleSelectTechnician(tech.id)}
//                         sx={{
//                           color: '#94A3B8',
//                           '&.Mui-checked': {
//                             color: '#D6242F',
//                           },
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: tech.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(tech.name)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1E293B' }}>
//                             {tech.name}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
//                         {tech.contactNumber}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
//                         {tech.dob}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.type}
//                         size="small"
//                         sx={{
//                           bgcolor: typeColors[tech.type].bg,
//                           color: typeColors[tech.type].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#475569', fontWeight: 500 }}>
//                         {tech.experience}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.position}
//                         size="small"
//                         sx={{
//                           bgcolor: positionColors[tech.position].bg,
//                           color: positionColors[tech.position].text,
//                           fontWeight: 500,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[tech.status].bg,
//                           color: statusColors[tech.status].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="Edit">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleEditTech(tech)}
//                             sx={{
//                               color: '#64748B',
//                               bgcolor: '#F1F5F9',
//                               '&:hover': { 
//                                 color: '#10B981',
//                                 bgcolor: '#ECFDF5'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                         </Tooltip>

//                         <Tooltip title="Delete">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleDeleteTech(tech)}
//                             sx={{
//                               color: '#64748B',
//                               bgcolor: '#F1F5F9',
//                               '&:hover': { 
//                                 color: '#EF4444',
//                                 bgcolor: '#FEF2F2'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Tooltip>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {/* Pagination - Exact match to image */}
//           <Box sx={{ 
//             p: 2, 
//             borderTop: '1px solid #E2E8F0',
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             bgcolor: '#F8FAFC',
//           }}>
           
            
//             <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//               <Button
//                 size="small"
//                 disabled={page === 0}
//                 sx={{ 
//                   color: '#64748B',
//                   minWidth: 32,
//                   height: 32,
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   '&.Mui-disabled': { 
//                     color: '#CBD5E1',
//                     bgcolor: '#F8FAFC'
//                   },
//                   '&:hover': {
//                     bgcolor: '#F1F5F9'
//                   }
//                 }}
//               >
//                 &lt;
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#FFFFFF',
//                   bgcolor: '#D6242F',
//                   '&:hover': {
//                     bgcolor: '#B91C1C'
//                   }
//                 }}
//               >
//                 1
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#64748B',
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   '&:hover': {
//                     bgcolor: '#F1F5F9'
//                   }
//                 }}
//               >
//                 2
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#64748B',
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   '&:hover': {
//                     bgcolor: '#F1F5F9'
//                   }
//                 }}
//               >
//                 3
//               </Button>
              
//               <Typography sx={{ color: '#64748B', mx: 1 }}>
//                 ...
//               </Typography>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#64748B',
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   '&:hover': {
//                     bgcolor: '#F1F5F9'
//                   }
//                 }}
//               >
//                 60
//               </Button>
              
//               <Button
//                 size="small"
//                 disabled={page >= Math.ceil(filteredTechnicians.length / rowsPerPage) - 1}
//                 sx={{ 
//                   color: '#64748B',
//                   minWidth: 32,
//                   height: 32,
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   '&.Mui-disabled': { 
//                     color: '#CBD5E1',
//                     bgcolor: '#F8FAFC'
//                   },
//                   '&:hover': {
//                     bgcolor: '#F1F5F9'
//                   }
//                 }}
//               >
//                 &gt;
//               </Button>
//             </Box>

//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               <Select
//                 size="small"
//                 value={rowsPerPage}
//                 onChange={(e) => setRowsPerPage(e.target.value)}
//                 sx={{
//                   width: 70,
//                   bgcolor: 'white',
//                   border: '1px solid #E2E8F0',
//                   borderRadius: 1,
//                   '& .MuiSelect-select': {
//                     py: 0.5,
//                     fontSize: '0.875rem',
//                   },
//                 }}
//               >
//                 <MenuItem value={5}>5</MenuItem>
//                 <MenuItem value={10}>10</MenuItem>
//                 <MenuItem value={25}>25</MenuItem>
//                 <MenuItem value={50}>50</MenuItem>
//               </Select>
//             </Box>
//           </Box>
//         </Paper>

//         {/* Footer - Exact match to image */}
//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           mt: 3,
//           pt: 2,
//           borderTop: '1px solid #E2E8F0'
//         }}>
         
          
//           <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>  
//           </Box>
//         </Box>

//         {/* Add Technician Dialog */}
//         <Dialog
//           open={openAddTech}
//           onClose={() => setOpenAddTech(false)}
//           maxWidth="sm"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #E2E8F0',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Add New Technician
//             </Typography>
//             <IconButton onClick={() => setOpenAddTech(false)} size="small">
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           <DialogContent sx={{ pt: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   placeholder="Enter technician name"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   placeholder="Enter contact number"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Date of Birth"
//                   type="date"
//                   InputLabelProps={{ shrink: true }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <InputLabel>Type</InputLabel>
//                   <Select label="Type">
//                     <MenuItem value="ACD">ACD</MenuItem>
//                     <MenuItem value="FC">FC</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Experience"
//                   placeholder="e.g., 5 years"
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <InputLabel>Position</InputLabel>
//                   <Select label="Position">
//                     <MenuItem value="Manager">Manager</MenuItem>
//                     <MenuItem value="Senior">Senior</MenuItem>
//                     <MenuItem value="Junior">Junior</MenuItem>
//                     <MenuItem value="Helper">Helper</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl component="fieldset">
//                   <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
//                     Status
//                   </Typography>
//                   <RadioGroup row defaultValue="Disable">
//                     <MuiFormControlLabel value="Active" control={<Radio size="small" />} label="Active" />
//                     <MuiFormControlLabel value="Disable" control={<Radio size="small" />} label="Disable" />
//                   </RadioGroup>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #E2E8F0' }}>
//             <Button
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 color: '#64748B',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Add Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* View Technician Dialog */}
//         <Dialog
//           open={openViewTech}
//           onClose={() => setOpenViewTech(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #E2E8F0',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Technician Details
//             </Typography>
//             <IconButton onClick={() => setOpenViewTech(false)} size="small">
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           {selectedTech && (
//             <DialogContent sx={{ pt: 3 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 80,
//                     height: 80,
//                     fontSize: 32,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
//                     <Chip
//                       label={selectedTech.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColors[selectedTech.type].bg,
//                         color: typeColors[selectedTech.type].text,
//                         fontWeight: 600,
//                       }}
//                     />
//                     <Chip
//                       label={selectedTech.position}
//                       size="small"
//                       sx={{
//                         bgcolor: positionColors[selectedTech.position].bg,
//                         color: positionColors[selectedTech.position].text,
//                         fontWeight: 500,
//                       }}
//                     />
//                   </Box>
//                 </Box>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
//                       Contact Information
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.5 }}>
//                           Contact Number
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                           {selectedTech.contactNumber}
//                         </Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.5 }}>
//                           Date of Birth
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                           {selectedTech.dob}
//                         </Typography>
//                       </Box>
//                     </Box>
//                   </Paper>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#475569' }}>
//                       Professional Details
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.5 }}>
//                           Experience
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                           {selectedTech.experience}
//                         </Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.5 }}>
//                           Status
//                         </Typography>
//                         <Chip
//                           label={selectedTech.status}
//                           size="small"
//                           sx={{
//                             bgcolor: statusColors[selectedTech.status].bg,
//                             color: statusColors[selectedTech.status].text,
//                             fontWeight: 600,
//                           }}
//                         />
//                       </Box>
//                     </Box>
//                   </Paper>
//                 </Grid>
//               </Grid>
//             </DialogContent>
//           )}
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #E2E8F0' }}>
//             <Button
//               onClick={() => setOpenViewTech(false)}
//               sx={{
//                 color: '#64748B',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Close
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 setOpenViewTech(false);
//                 handleEditTech(selectedTech);
//               }}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Edit Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* Delete Confirmation Dialog */}
//         <Dialog
//           open={openDeleteTech}
//           onClose={() => setOpenDeleteTech(false)}
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               p: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               Delete Technician?
//             </Typography>
//           </DialogTitle>
          
//           <DialogContent sx={{ textAlign: 'center', py: 2 }}>
//             <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
//               Are you sure you want to delete this technician? This action cannot be undone.
//             </Typography>
//             {selectedTech && (
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#F8FAFC', p: 2, borderRadius: 1 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 40,
//                     height: 40,
//                     fontSize: 14,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: '#64748B' }}>
//                     {selectedTech.position} • {selectedTech.type}
//                   </Typography>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
          
//           <DialogActions sx={{ gap: 1, px: 3, pb: 2 }}>
//             <Button
//               onClick={() => setOpenDeleteTech(false)}
//               sx={{
//                 flex: 1,
//                 color: '#64748B',
//                 border: '1px solid #E2E8F0',
//                 '&:hover': {
//                   bgcolor: '#F8FAFC'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleDeleteConfirm}
//               sx={{
//                 flex: 1,
//                 bgcolor: '#EF4444',
//                 '&:hover': {
//                   bgcolor: '#DC2626'
//                 }
//               }}
//             >
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default TechnicianPage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Avatar,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Grid,
//   InputAdornment,
//   Tooltip,
//   Switch,
//   FormControlLabel,
//   Divider,
//   CircularProgress,
//   Checkbox,
//   Radio,
//   RadioGroup,
//   FormControlLabel as MuiFormControlLabel,
// } from '@mui/material';
// import {
//   Search,
//   Download,
//   FilterList,
//   Add,
//   MoreVert,
//   Edit,
//   Delete,
//   Phone,
//   Email,
//   LocationOn,
//   Star,
//   CheckCircle,
//   Cancel,
//   Visibility,
//   Close,
//   PersonAdd,
//   Business,
//   Badge,
//   Work,
//   School,
//   StarBorder,
//   TrendingUp,
//   TrendingDown,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const TechnicianPage = () => {
//   const [technicians, setTechnicians] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterType, setFilterType] = useState('all');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openAddTech, setOpenAddTech] = useState(false);
//   const [openViewTech, setOpenViewTech] = useState(false);
//   const [openEditTech, setOpenEditTech] = useState(false);
//   const [openDeleteTech, setOpenDeleteTech] = useState(false);
//   const [selectedTech, setSelectedTech] = useState(null);
//   const [activeTab, setActiveTab] = useState('all');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // Mock data matching the image design
//   const mockTechnicians = [
//     {
//       id: 1,
//       name: "Jane Cooper",
//       contactNumber: "(229) 555-0109",
//       dob: "23 Jan 1999",
//       type: "ACD",
//       experience: "10 years",
//       position: "Manager",
//       status: "Disable",
//       avatarColor: "#4F46E5",
//     },
//     {
//       id: 2,
//       name: "Arlene McCoy",
//       contactNumber: "(907) 555-0101",
//       dob: "04 Jan 1981",
//       type: "FC",
//       experience: "1 year",
//       position: "Helper",
//       status: "Disable",
//       avatarColor: "#10B981",
//     },
//     {
//       id: 3,
//       name: "Bessie Cooper",
//       contactNumber: "(907) 555-0101",
//       dob: "10 Jan 1997",
//       type: "FC",
//       experience: "9 years",
//       position: "Senior",
//       status: "Disable",
//       avatarColor: "#F59E0B",
//     },
//     {
//       id: 4,
//       name: "Esther Howard",
//       contactNumber: "(209) 555-0104",
//       dob: "25 Jan 1989",
//       type: "FC",
//       experience: "2 years",
//       position: "Helper",
//       status: "Disable",
//       avatarColor: "#8B5CF6",
//     },
//     {
//       id: 5,
//       name: "Dianne Russell",
//       contactNumber: "(209) 555-0104",
//       dob: "01 Feb 1983",
//       type: "ACD",
//       experience: "8 years",
//       position: "Senior",
//       status: "Disable",
//       avatarColor: "#EF4444",
//     },
//     {
//       id: 6,
//       name: "Jerome Bell",
//       contactNumber: "(505) 555-0125",
//       dob: "15 Feb 1988",
//       type: "ACD",
//       experience: "5 years",
//       position: "Junior",
//       status: "Disable",
//       avatarColor: "#06B6D4",
//     },
//   ];

//   useEffect(() => {
//     loadTechnicians();
//   }, []);

//   const loadTechnicians = async () => {
//     try {
//       // Uncomment when API is ready
//       // const response = await api.getTechnicians();
//       // if (response.success) {
//       //   setTechnicians(response.data);
//       // }
      
//       // Using mock data matching the image
//       setTechnicians(mockTechnicians);
//     } catch (error) {
//       console.error('Error loading technicians:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Dark theme color definitions
//   const statusColors = {
//     Active: { bg: '#064E3B', text: '#10B981', icon: <CheckCircle fontSize="small" /> },
//     Disable: { bg: '#7F1D1D', text: '#FCA5A5', icon: <Cancel fontSize="small" /> },
//   };

//   const typeColors = {
//     ACD: { bg: '#0C4A6E', text: '#7DD3FC' },
//     FC: { bg: '#164E63', text: '#67E8F9' },
//   };

//   const positionColors = {
//     Manager: { bg: '#78350F', text: '#FBBF24' },
//     Senior: { bg: '#065F46', text: '#34D399' },
//     Junior: { bg: '#1E3A8A', text: '#93C5FD' },
//     Helper: { bg: '#5B21B6', text: '#C4B5FD' },
//   };

//   const filteredTechnicians = technicians.filter(tech => {
//     const matchesSearch = 
//       tech.name.toLowerCase().includes(search.toLowerCase()) ||
//       tech.contactNumber.includes(search) ||
//       tech.position.toLowerCase().includes(search.toLowerCase());
    
//     const matchesType = filterType === 'all' || tech.type === filterType;
//     const matchesStatus = filterStatus === 'all' || tech.status === filterStatus;
//     const matchesTab = 
//       activeTab === 'all' ? true :
//       activeTab === 'active' ? tech.status === 'Active' :
//       activeTab === 'inactive' ? tech.status === 'Disable' :
//       activeTab === 'top' ? tech.rating >= 4.5 : true;
    
//     return matchesSearch && matchesType && matchesStatus && matchesTab;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenViewTech(true);
//   };

//   const handleEditTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenEditTech(true);
//   };

//   const handleDeleteTech = (tech) => {
//     setSelectedTech(tech);
//     setOpenDeleteTech(true);
//   };

//   const handleDeleteConfirm = () => {
//     // Handle delete logic here
//     setTechnicians(techs => techs.filter(t => t.id !== selectedTech.id));
//     setOpenDeleteTech(false);
//     setSelectedTech(null);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ 
//         px: 3, 
//         py: 2,
//         bgcolor: '#0F172A', // Dark background
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header - Dark theme */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Technicians
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={() => setOpenAddTech(true)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 textTransform: 'none',
//                 fontWeight: 600,
//                 borderRadius: 1,
//                 height: 40,
//                 px: 3,
//                 '&:hover': {
//                   bgcolor: '#B91C1C',
//                 },
//               }}
//             >
//               Add Technicians
//             </Button>
//           </Box>
//         </Box>

//         {/* Technician Table - Dark theme */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B', // Dark table background
//             border: '1px solid #334155', // Dark border
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}> {/* Dark header */}
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Contact Number
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       DOB
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Type
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Experience
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Position
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       View
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredTechnicians.map((tech) => (
//                   <TableRow 
//                     key={tech.id}
//                     hover
//                     sx={{ 
//                       '&:hover': { bgcolor: '#334155' }, // Dark hover
//                       borderBottom: '1px solid #334155', // Dark border
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: tech.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(tech.name)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {tech.name}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {tech.contactNumber}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {tech.dob}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.type}
//                         size="small"
//                         sx={{
//                           bgcolor: typeColors[tech.type].bg,
//                           color: typeColors[tech.type].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {tech.experience}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.position}
//                         size="small"
//                         sx={{
//                           bgcolor: positionColors[tech.position].bg,
//                           color: positionColors[tech.position].text,
//                           fontWeight: 500,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={tech.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[tech.status].bg,
//                           color: statusColors[tech.status].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         {/* <Tooltip title="Edit">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleEditTech(tech)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': { 
//                                 color: '#10B981',
//                                 bgcolor: '#064E3B'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                         </Tooltip> */}

//                         <Tooltip title="Eye">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleDeleteTech(tech)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': { 
//                                 color: '#FCA5A5',
//                                 bgcolor: '#7F1D1D'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Tooltip>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {/* Pagination - Centered and dark theme */}
//           <Box sx={{ 
//             p: 2, 
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center', // Centered
//             alignItems: 'center',
//             bgcolor: '#0F172A',
//             gap: 2,
//           }}>
//             <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//               <Button
//                 size="small"
//                 disabled={page === 0}
//                 sx={{ 
//                   color: '#CBD5E1',
//                   minWidth: 32,
//                   height: 32,
//                   bgcolor: '#1E293B',
//                   border: '1px solid #334155',
//                   '&.Mui-disabled': { 
//                     color: '#475569',
//                     bgcolor: '#0F172A'
//                   },
//                   '&:hover': {
//                     bgcolor: '#334155'
//                   }
//                 }}
//               >
//                 &lt;
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#FFFFFF',
//                   bgcolor: '#D6242F',
//                   '&:hover': {
//                     bgcolor: '#B91C1C'
//                   }
//                 }}
//               >
//                 1
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#CBD5E1',
//                   bgcolor: '#1E293B',
//                   border: '1px solid #334155',
//                   '&:hover': {
//                     bgcolor: '#334155'
//                   }
//                 }}
//               >
//                 2
//               </Button>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#CBD5E1',
//                   bgcolor: '#1E293B',
//                   border: '1px solid #334155',
//                   '&:hover': {
//                     bgcolor: '#334155'
//                   }
//                 }}
//               >
//                 3
//               </Button>
              
//               <Typography sx={{ color: '#CBD5E1', mx: 1 }}>
//                 ...
//               </Typography>
              
//               <Button
//                 size="small"
//                 sx={{
//                   minWidth: 32,
//                   height: 32,
//                   color: '#CBD5E1',
//                   bgcolor: '#1E293B',
//                   border: '1px solid #334155',
//                   '&:hover': {
//                     bgcolor: '#334155'
//                   }
//                 }}
//               >
//                 60
//               </Button>
              
//               <Button
//                 size="small"
//                 disabled={page >= Math.ceil(filteredTechnicians.length / rowsPerPage) - 1}
//                 sx={{ 
//                   color: '#CBD5E1',
//                   minWidth: 32,
//                   height: 32,
//                   bgcolor: '#1E293B',
//                   border: '1px solid #334155',
//                   '&.Mui-disabled': { 
//                     color: '#475569',
//                     bgcolor: '#0F172A'
//                   },
//                   '&:hover': {
//                     bgcolor: '#334155'
//                   }
//                 }}
//               >
//                 &gt;
//               </Button>
//             </Box>

//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              
//             </Box>
//           </Box>
//         </Paper>

//         {/* Add Technician Dialog - Dark theme */}
//         <Dialog
//           open={openAddTech}
//           onClose={() => setOpenAddTech(false)}
//           maxWidth="sm"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white'
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #334155',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
//               Add New Technician
//             </Typography>
//             <IconButton onClick={() => setOpenAddTech(false)} size="small" sx={{ color: '#CBD5E1' }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           <DialogContent sx={{ pt: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   placeholder="Enter technician name"
//                   InputLabelProps={{ style: { color: '#94A3B8' } }}
//                   InputProps={{
//                     sx: {
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       borderColor: '#334155',
//                       '&:hover fieldset': {
//                         borderColor: '#475569 !important',
//                       },
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   placeholder="Enter contact number"
//                   InputLabelProps={{ style: { color: '#94A3B8' } }}
//                   InputProps={{
//                     sx: {
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       borderColor: '#334155',
//                       '&:hover fieldset': {
//                         borderColor: '#475569 !important',
//                       },
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Date of Birth"
//                   type="date"
//                   InputLabelProps={{ 
//                     shrink: true,
//                     style: { color: '#94A3B8' }
//                   }}
//                   InputProps={{
//                     sx: {
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       borderColor: '#334155',
//                       '&:hover fieldset': {
//                         borderColor: '#475569 !important',
//                       },
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <InputLabel sx={{ color: '#94A3B8' }}>Type</InputLabel>
//                   <Select 
//                     label="Type"
//                     sx={{
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155',
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569',
//                       },
//                       '& .MuiSvgIcon-root': {
//                         color: '#94A3B8'
//                       }
//                     }}
//                     MenuProps={{
//                       PaperProps: {
//                         sx: {
//                           bgcolor: '#1E293B',
//                           color: 'white'
//                         }
//                       }
//                     }}
//                   >
//                     <MenuItem value="ACD" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>ACD</MenuItem>
//                     <MenuItem value="FC" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>FC</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Experience"
//                   placeholder="e.g., 5 years"
//                   InputLabelProps={{ style: { color: '#94A3B8' } }}
//                   InputProps={{
//                     sx: {
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       borderColor: '#334155',
//                       '&:hover fieldset': {
//                         borderColor: '#475569 !important',
//                       },
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <InputLabel sx={{ color: '#94A3B8' }}>Position</InputLabel>
//                   <Select 
//                     label="Position"
//                     sx={{
//                       color: 'white',
//                       bgcolor: '#0F172A',
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155',
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569',
//                       },
//                       '& .MuiSvgIcon-root': {
//                         color: '#94A3B8'
//                       }
//                     }}
//                     MenuProps={{
//                       PaperProps: {
//                         sx: {
//                           bgcolor: '#1E293B',
//                           color: 'white'
//                         }
//                       }
//                     }}
//                   >
//                     <MenuItem value="Manager" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Manager</MenuItem>
//                     <MenuItem value="Senior" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Senior</MenuItem>
//                     <MenuItem value="Junior" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Junior</MenuItem>
//                     <MenuItem value="Helper" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Helper</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl component="fieldset">
//                   <Typography variant="body2" sx={{ mb: 1, color: '#94A3B8' }}>
//                     Status
//                   </Typography>
//                   <RadioGroup row defaultValue="Disable">
//                     <MuiFormControlLabel 
//                       value="Active" 
//                       control={<Radio size="small" sx={{ color: '#94A3B8', '&.Mui-checked': { color: '#10B981' } }} />} 
//                       label="Active" 
//                       sx={{ color: '#CBD5E1' }}
//                     />
//                     <MuiFormControlLabel 
//                       value="Disable" 
//                       control={<Radio size="small" sx={{ color: '#94A3B8', '&.Mui-checked': { color: '#FCA5A5' } }} />} 
//                       label="Disable" 
//                       sx={{ color: '#CBD5E1' }}
//                     />
//                   </RadioGroup>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #334155' }}>
//             <Button
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 color: '#CBD5E1',
//                 '&:hover': {
//                   bgcolor: '#334155'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => setOpenAddTech(false)}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Add Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* View Technician Dialog - Dark theme */}
//         <Dialog
//           open={openViewTech}
//           onClose={() => setOpenViewTech(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white'
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             borderBottom: '1px solid #334155',
//             pb: 2
//           }}>
//             <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
//               Technician Details
//             </Typography>
//             <IconButton onClick={() => setOpenViewTech(false)} size="small" sx={{ color: '#CBD5E1' }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
          
//           {selectedTech && (
//             <DialogContent sx={{ pt: 3 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 80,
//                     height: 80,
//                     fontSize: 32,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, color: 'white' }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
//                     <Chip
//                       label={selectedTech.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColors[selectedTech.type].bg,
//                         color: typeColors[selectedTech.type].text,
//                         fontWeight: 600,
//                       }}
//                     />
//                     <Chip
//                       label={selectedTech.position}
//                       size="small"
//                       sx={{
//                         bgcolor: positionColors[selectedTech.position].bg,
//                         color: positionColors[selectedTech.position].text,
//                         fontWeight: 500,
//                       }}
//                     />
//                   </Box>
//                 </Box>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
//                       Contact Information
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                           Contact Number
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
//                           {selectedTech.contactNumber}
//                         </Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                           Date of Birth
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
//                           {selectedTech.dob}
//                         </Typography>
//                       </Box>
//                     </Box>
//                   </Paper>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
//                       Professional Details
//                     </Typography>
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                           Experience
//                         </Typography>
//                         <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
//                           {selectedTech.experience}
//                         </Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                           Status
//                         </Typography>
//                         <Chip
//                           label={selectedTech.status}
//                           size="small"
//                           sx={{
//                             bgcolor: statusColors[selectedTech.status].bg,
//                             color: statusColors[selectedTech.status].text,
//                             fontWeight: 600,
//                           }}
//                         />
//                       </Box>
//                     </Box>
//                   </Paper>
//                 </Grid>
//               </Grid>
//             </DialogContent>
//           )}
          
//           <DialogActions sx={{ p: 3, borderTop: '1px solid #334155' }}>
//             <Button
//               onClick={() => setOpenViewTech(false)}
//               sx={{
//                 color: '#CBD5E1',
//                 '&:hover': {
//                   bgcolor: '#334155'
//                 }
//               }}
//             >
//               Close
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 setOpenViewTech(false);
//                 handleEditTech(selectedTech);
//               }}
//               sx={{
//                 bgcolor: '#D6242F',
//                 '&:hover': {
//                   bgcolor: '#B91C1C'
//                 }
//               }}
//             >
//               Edit Technician
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* Delete Confirmation Dialog - Dark theme */}
//         <Dialog
//           open={openDeleteTech}
//           onClose={() => setOpenDeleteTech(false)}
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               p: 2,
//               bgcolor: '#1E293B',
//               color: 'white'
//             },
//           }}
//         >
//           <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
//             <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
//               Delete Technician?
//             </Typography>
//           </DialogTitle>
          
//           <DialogContent sx={{ textAlign: 'center', py: 2 }}>
//             <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2 }}>
//               Are you sure you want to delete this technician? This action cannot be undone.
//             </Typography>
//             {selectedTech && (
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#0F172A', p: 2, borderRadius: 1 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedTech.avatarColor,
//                     width: 40,
//                     height: 40,
//                     fontSize: 14,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'white' }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: '#94A3B8' }}>
//                     {selectedTech.position} • {selectedTech.type}
//                   </Typography>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
          
//           <DialogActions sx={{ gap: 1, px: 3, pb: 2 }}>
//             <Button
//               onClick={() => setOpenDeleteTech(false)}
//               sx={{
//                 flex: 1,
//                 color: '#CBD5E1',
//                 border: '1px solid #334155',
//                 '&:hover': {
//                   bgcolor: '#334155'
//                 }
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleDeleteConfirm}
//               sx={{
//                 flex: 1,
//                 bgcolor: '#EF4444',
//                 '&:hover': {
//                   bgcolor: '#DC2626'
//                 }
//               }}
//             >
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default TechnicianPage;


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
  Switch,
  FormControlLabel,
  Divider,
  CircularProgress,
  Checkbox,
  Radio,
  RadioGroup,
  FormControlLabel as MuiFormControlLabel,
} from '@mui/material';
import {
  Search,
  Download,
  FilterList,
  Add,
  MoreVert,
  Edit,
  Delete,
  Phone,
  Email,
  LocationOn,
  Star,
  CheckCircle,
  Cancel,
  Visibility,
  Close,
  PersonAdd,
  Business,
  Badge,
  Work,
  School,
  StarBorder,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';
import { api } from '../../services/api';

const TechnicianPage = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [openAddTech, setOpenAddTech] = useState(false);
  const [openViewTech, setOpenViewTech] = useState(false);
  const [openEditTech, setOpenEditTech] = useState(false);
  const [openDeleteTech, setOpenDeleteTech] = useState(false);
  const [selectedTech, setSelectedTech] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Mock data matching the image design
  const mockTechnicians = [
    {
      id: 1,
      name: "Jane Cooper",
      contactNumber: "(229) 555-0109",
      dob: "23 Jan 1999",
      type: "ACD",
      experience: "10 years",
      position: "Manager",
      status: "Disable",
      avatarColor: "#4F46E5",
    },
    {
      id: 2,
      name: "Arlene McCoy",
      contactNumber: "(907) 555-0101",
      dob: "04 Jan 1981",
      type: "FC",
      experience: "1 year",
      position: "Helper",
      status: "Disable",
      avatarColor: "#10B981",
    },
    {
      id: 3,
      name: "Bessie Cooper",
      contactNumber: "(907) 555-0101",
      dob: "10 Jan 1997",
      type: "FC",
      experience: "9 years",
      position: "Senior",
      status: "Disable",
      avatarColor: "#F59E0B",
    },
    {
      id: 4,
      name: "Esther Howard",
      contactNumber: "(209) 555-0104",
      dob: "25 Jan 1989",
      type: "FC",
      experience: "2 years",
      position: "Helper",
      status: "Disable",
      avatarColor: "#8B5CF6",
    },
    {
      id: 5,
      name: "Dianne Russell",
      contactNumber: "(209) 555-0104",
      dob: "01 Feb 1983",
      type: "ACD",
      experience: "8 years",
      position: "Senior",
      status: "Disable",
      avatarColor: "#EF4444",
    },
    {
      id: 6,
      name: "Jerome Bell",
      contactNumber: "(505) 555-0125",
      dob: "15 Feb 1988",
      type: "ACD",
      experience: "5 years",
      position: "Junior",
      status: "Disable",
      avatarColor: "#06B6D4",
    },
  ];

  useEffect(() => {
    loadTechnicians();
  }, []);

  const loadTechnicians = async () => {
    try {
      // Uncomment when API is ready
      // const response = await api.getTechnicians();
      // if (response.success) {
      //   setTechnicians(response.data);
      // }
      
      // Using mock data matching the image
      setTechnicians(mockTechnicians);
    } catch (error) {
      console.error('Error loading technicians:', error);
    } finally {
      setLoading(false);
    }
  };

  // Dark theme color definitions
  const statusColors = {
    Active: { bg: '#064E3B', text: '#10B981', icon: <CheckCircle fontSize="small" /> },
    Disable: { bg: '#7F1D1D', text: '#FCA5A5', icon: <Cancel fontSize="small" /> },
  };

  const typeColors = {
    ACD: { bg: '#0C4A6E', text: '#7DD3FC' },
    FC: { bg: '#164E63', text: '#67E8F9' },
  };

  const positionColors = {
    Manager: { bg: '#78350F', text: '#FBBF24' },
    Senior: { bg: '#065F46', text: '#34D399' },
    Junior: { bg: '#1E3A8A', text: '#93C5FD' },
    Helper: { bg: '#5B21B6', text: '#C4B5FD' },
  };

  const filteredTechnicians = technicians.filter(tech => {
    const matchesSearch = 
      tech.name.toLowerCase().includes(search.toLowerCase()) ||
      tech.contactNumber.includes(search) ||
      tech.position.toLowerCase().includes(search.toLowerCase());
    
    const matchesType = filterType === 'all' || tech.type === filterType;
    const matchesStatus = filterStatus === 'all' || tech.status === filterStatus;
    const matchesTab = 
      activeTab === 'all' ? true :
      activeTab === 'active' ? tech.status === 'Active' :
      activeTab === 'inactive' ? tech.status === 'Disable' :
      activeTab === 'top' ? tech.rating >= 4.5 : true;
    
    return matchesSearch && matchesType && matchesStatus && matchesTab;
  });

  const initials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const handleViewTech = (tech) => {
    setSelectedTech(tech);
    setOpenViewTech(true);
  };

  const handleEditTech = (tech) => {
    setSelectedTech(tech);
    setOpenEditTech(true);
  };

  const handleDeleteTech = (tech) => {
    setSelectedTech(tech);
    setOpenDeleteTech(true);
  };

  const handleDeleteConfirm = () => {
    // Handle delete logic here
    setTechnicians(techs => techs.filter(t => t.id !== selectedTech.id));
    setOpenDeleteTech(false);
    setSelectedTech(null);
  };

  return (
    <DashboardTemplate>
      <Box sx={{ 
        px: 3, 
        py: 2,
        bgcolor: '#0F172A', // Dark background
        minHeight: '100vh',
        color: 'white'
      }}>
        {/* Header - Dark theme */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
            Technicians
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setOpenAddTech(true)}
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
              Add Technicians
            </Button>
          </Box>
        </Box>

        {/* Technician Table - Dark theme */}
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
                <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}> {/* Dark header */}
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Name
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Contact Number
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      DOB
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Type
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Experience
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Position
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Status
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      View
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredTechnicians.map((tech) => (
                  <TableRow 
                    key={tech.id}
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
                            bgcolor: tech.avatarColor,
                            width: 36,
                            height: 36,
                            fontSize: 14,
                            fontWeight: 600,
                          }}
                        >
                          {initials(tech.name)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
                            {tech.name}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                        {tech.contactNumber}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                        {tech.dob}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={tech.type}
                        size="small"
                        sx={{
                          bgcolor: typeColors[tech.type].bg,
                          color: typeColors[tech.type].text,
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          height: 24,
                          borderRadius: 1,
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                        {tech.experience}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={tech.position}
                        size="small"
                        sx={{
                          bgcolor: positionColors[tech.position].bg,
                          color: positionColors[tech.position].text,
                          fontWeight: 500,
                          fontSize: '0.75rem',
                          height: 24,
                          borderRadius: 1,
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={tech.status}
                        size="small"
                        sx={{
                          bgcolor: statusColors[tech.status].bg,
                          color: statusColors[tech.status].text,
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          height: 24,
                          borderRadius: 1,
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                        <Tooltip title="View">
                          <IconButton
                            size="small"
                            onClick={() => handleViewTech(tech)}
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
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination - Centered and dark theme */}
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
                disabled={page >= Math.ceil(filteredTechnicians.length / rowsPerPage) - 1}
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

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              
            </Box>
          </Box>
        </Paper>

        {/* Add Technician Dialog - Dark theme */}
        <Dialog
          open={openAddTech}
          onClose={() => setOpenAddTech(false)}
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
              Add New Technician
            </Typography>
            <IconButton onClick={() => setOpenAddTech(false)} size="small" sx={{ color: '#CBD5E1' }}>
              <Close />
            </IconButton>
          </DialogTitle>
          
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="Enter technician name"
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
                  label="Contact Number"
                  placeholder="Enter contact number"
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
                  label="Date of Birth"
                  type="date"
                  InputLabelProps={{ 
                    shrink: true,
                    style: { color: '#94A3B8' }
                  }}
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
                <FormControl fullWidth>
                  <InputLabel sx={{ color: '#94A3B8' }}>Type</InputLabel>
                  <Select 
                    label="Type"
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
                    <MenuItem value="ACD" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>ACD</MenuItem>
                    <MenuItem value="FC" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>FC</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Experience"
                  placeholder="e.g., 5 years"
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
                <FormControl fullWidth>
                  <InputLabel sx={{ color: '#94A3B8' }}>Position</InputLabel>
                  <Select 
                    label="Position"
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
                    <MenuItem value="Manager" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Manager</MenuItem>
                    <MenuItem value="Senior" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Senior</MenuItem>
                    <MenuItem value="Junior" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Junior</MenuItem>
                    <MenuItem value="Helper" sx={{ color: 'white', '&:hover': { bgcolor: '#334155' } }}>Helper</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl component="fieldset">
                  <Typography variant="body2" sx={{ mb: 1, color: '#94A3B8' }}>
                    Status
                  </Typography>
                  <RadioGroup row defaultValue="Disable">
                    <MuiFormControlLabel 
                      value="Active" 
                      control={<Radio size="small" sx={{ color: '#94A3B8', '&.Mui-checked': { color: '#10B981' } }} />} 
                      label="Active" 
                      sx={{ color: '#CBD5E1' }}
                    />
                    <MuiFormControlLabel 
                      value="Disable" 
                      control={<Radio size="small" sx={{ color: '#94A3B8', '&.Mui-checked': { color: '#FCA5A5' } }} />} 
                      label="Disable" 
                      sx={{ color: '#CBD5E1' }}
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          
          <DialogActions sx={{ p: 3, borderTop: '1px solid #334155' }}>
            <Button
              onClick={() => setOpenAddTech(false)}
              sx={{
                color: '#CBD5E1',
                '&:hover': {
                  bgcolor: '#334155'
                }
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => setOpenAddTech(false)}
              sx={{
                bgcolor: '#D6242F',
                '&:hover': {
                  bgcolor: '#B91C1C'
                }
              }}
            >
              Add Technician
            </Button>
          </DialogActions>
        </Dialog>

        {/* View Technician Dialog - Dark theme */}
        <Dialog
          open={openViewTech}
          onClose={() => setOpenViewTech(false)}
          maxWidth="md"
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
              Technician Details
            </Typography>
            <IconButton onClick={() => setOpenViewTech(false)} size="small" sx={{ color: '#CBD5E1' }}>
              <Close />
            </IconButton>
          </DialogTitle>
          
          {selectedTech && (
            <DialogContent sx={{ pt: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
                <Avatar
                  sx={{
                    bgcolor: selectedTech.avatarColor,
                    width: 80,
                    height: 80,
                    fontSize: 32,
                    fontWeight: 600,
                  }}
                >
                  {initials(selectedTech.name)}
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, color: 'white' }}>
                    {selectedTech.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                    <Chip
                      label={selectedTech.type}
                      size="small"
                      sx={{
                        bgcolor: typeColors[selectedTech.type].bg,
                        color: typeColors[selectedTech.type].text,
                        fontWeight: 600,
                      }}
                    />
                    <Chip
                      label={selectedTech.position}
                      size="small"
                      sx={{
                        bgcolor: positionColors[selectedTech.position].bg,
                        color: positionColors[selectedTech.position].text,
                        fontWeight: 500,
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
                      Contact Information
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
                          Contact Number
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                          {selectedTech.contactNumber}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
                          Date of Birth
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                          {selectedTech.dob}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2.5, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
                      Professional Details
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
                          Experience
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                          {selectedTech.experience}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
                          Status
                        </Typography>
                        <Chip
                          label={selectedTech.status}
                          size="small"
                          sx={{
                            bgcolor: statusColors[selectedTech.status].bg,
                            color: statusColors[selectedTech.status].text,
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
          )}
          
          <DialogActions sx={{ p: 3, borderTop: '1px solid #334155' }}>
            <Button
              onClick={() => setOpenViewTech(false)}
              sx={{
                color: '#CBD5E1',
                '&:hover': {
                  bgcolor: '#334155'
                }
              }}
            >
              Close
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                setOpenViewTech(false);
                handleEditTech(selectedTech);
              }}
              sx={{
                bgcolor: '#D6242F',
                '&:hover': {
                  bgcolor: '#B91C1C'
                }
              }}
            >
              Edit Technician
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog - Dark theme */}
        <Dialog
          open={openDeleteTech}
          onClose={() => setOpenDeleteTech(false)}
          PaperProps={{
            sx: {
              borderRadius: 2,
              p: 2,
              bgcolor: '#1E293B',
              color: 'white'
            },
          }}
        >
          <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
              Delete Technician?
            </Typography>
          </DialogTitle>
          
          <DialogContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2 }}>
              Are you sure you want to delete this technician? This action cannot be undone.
            </Typography>
            {selectedTech && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#0F172A', p: 2, borderRadius: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: selectedTech.avatarColor,
                    width: 40,
                    height: 40,
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {initials(selectedTech.name)}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'white' }}>
                    {selectedTech.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                    {selectedTech.position} • {selectedTech.type}
                  </Typography>
                </Box>
              </Box>
            )}
          </DialogContent>
          
          <DialogActions sx={{ gap: 1, px: 3, pb: 2 }}>
            <Button
              onClick={() => setOpenDeleteTech(false)}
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
              onClick={handleDeleteConfirm}
              sx={{
                flex: 1,
                bgcolor: '#EF4444',
                '&:hover': {
                  bgcolor: '#DC2626'
                }
              }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </DashboardTemplate>
  );
};

export default TechnicianPage;
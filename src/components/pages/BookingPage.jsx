// import React, { useState, useEffect } from 'react';
// import { Box, Typography } from '@mui/material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadBookings();
//   }, []);

//   const loadBookings = async () => {
//     try {
//       const response = await api.getBookings();
//       if (response.success) {
//         setBookings(response.data);
//       }
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Typography variant="h4" gutterBottom>
//         Booking Management
//       </Typography>

//       <Box sx={{ p: 2, backgroundColor: 'background.paper', borderRadius: 1 }}>
//         <Typography variant="h6" gutterBottom>
//           Total Bookings: {bookings.length}
//         </Typography>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;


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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//     },
//   ];

//   // Mock data for booking details matching the image
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "(319) 555-0115",
//     customerType: "HNI",
//     bookingDate: "12 November 2024",
//     bookingSlot: "First Half",
//     serviceAddress: "Office",
//     address: "2972 Westheimer Rd, Santa Ana, Illinois 85486",

//     // Service Details
//     serviceDetails: {
//       report: ["Window AC - 2", "Split AC - 5", "Cassette AC - 3"],
//       sterilization: ["Vrv/Vrf AC - 1", "Ducted AC - 3"],
//       gasCharging: ["Tower AC - 4", "Cassette AC - 3"],
//     },

//     // Invoice
//     invoice: {
//       billTo: "Mr. Rajesh Kumar",
//       phone: "+9198767 76834",
//       invoiceId: "#ACDOCK0098",
//       date: "12-Nov-2024",
//       items: [
//         { description: "Water Leakage Repair", quantity: "01", unitPrice: "3000.00", total: "3000.00" },
//         { description: "Gas Topup", quantity: "01", unitPrice: "9000.00", total: "9000.00" },
//         { description: "PCB Fault Repair", quantity: "01", unitPrice: "4000.00", total: "4000.00" },
//       ],
//       total: "16000.00",
//     },

//     // Booking Details
//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",

//     // Parts
//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Out Stand", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Gas Top UP", value: "12345" },
//       { name: "Jiri", value: "12345" },
//       { name: "Drain Pipe Soft", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Corecutting", value: "12345" },
//       { name: "Drain Pipe Hard", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     // Part Workshop
//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     // Remark
//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   useEffect(() => {
//     loadBookings();
//   }, []);

//   const loadBookings = async () => {
//     try {
//       // Uncomment when API is ready
//       // const response = await api.getBookings();
//       // if (response.success) {
//       //   setBookings(response.data);
//       // }

//       // Using mock data matching the image
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch = 
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking(mockBookingDetail); // Using mock detail data
//     setOpenViewBooking(true);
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
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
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

//         {/* Booking Table - Dark theme */}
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
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow 
//                     key={booking.id}
//                     hover
//                     sx={{ 
//                       '&:hover': { bgcolor: '#334155' }, // Dark hover
//                       borderBottom: '1px solid #334155', // Dark border
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status].bg,
//                           color: statusColors[booking.status].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': { 
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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

//             {/* <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               <Select
//                 size="small"
//                 value={rowsPerPage}
//                 onChange={(e) => setRowsPerPage(e.target.value)}
//                 sx={{
//                   width: 70,
//                   bgcolor: '#1E293B',
//                   color: '#CBD5E1',
//                   border: '1px solid #334155',
//                   borderRadius: 1,
//                   '& .MuiSelect-select': {
//                     py: 0.5,
//                     fontSize: '0.875rem',
//                   },
//                   '& .MuiSvgIcon-root': {
//                     color: '#CBD5E1'
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       bgcolor: '#1E293B',
//                       color: '#CBD5E1'
//                     }
//                   }
//                 }}
//               >
//                 <MenuItem value={5} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>5</MenuItem>
//                 <MenuItem value={10} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>10</MenuItem>
//                 <MenuItem value={25} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>25</MenuItem>
//                 <MenuItem value={50} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>50</MenuItem>
//               </Select>
//             </Box> */}
//           </Box>
//         </Paper>

//         {/* Footer */}
//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           mt: 3,
//           pt: 2,
//           borderTop: '1px solid #334155'
//         }}>


//           <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}> 
//           </Box>
//         </Box>

//         {/* View Booking Details Dialog - Exactly matching the image */}
//         <Dialog
//           open={openViewBooking}
//           onClose={() => setOpenViewBooking(false)}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white',
//               maxWidth: '1200px',
//             },
//           }}
//         >
//           <DialogContent sx={{ p: 0 }}>
//             {selectedBooking && (
//               <Box>
//                 {/* Header with Back button and Status */}
//                 <Box sx={{ 
//                   p: 3, 
//                   borderBottom: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <IconButton 
//                       onClick={() => setOpenViewBooking(false)}
//                       sx={{ color: '#CBD5E1' }}
//                     >
//                       <ArrowBack />
//                     </IconButton>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                       Booking Detail
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={`Status : ${selectedBooking.status}`}
//                     sx={{
//                       bgcolor: statusColors[selectedBooking.status].bg,
//                       color: statusColors[selectedBooking.status].text,
//                       fontWeight: 600,
//                       fontSize: '0.875rem',
//                       px: 2,
//                       py: 1,
//                     }}
//                   />
//                 </Box>

//                 {/* Main Content */}
//                 <Box sx={{ p: 3 }}>
//                   {/* Customer Info Section */}
//                   <Grid container spacing={3}>
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Customer Information
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Full Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.fullName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Contact Number
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.contactNumber}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Customer Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.customerType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Date
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingDate}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Slot
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSlot}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Service Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.serviceAddress}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.address}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Service Detail Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Service Detail
//                         </Typography>

//                         <Grid container spacing={3}>
//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#10B981' }}>
//                                 Report
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.report.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#3B82F6' }}>
//                                 Sterilization
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.sterilization.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#8B5CF6' }}>
//                                 Gas Charging
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.gasCharging.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Invoice Section */}
//                     <Grid item xs={12} md={6}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A', height: '100%' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Invoice
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#94A3B8' }}>
//                                 Bill To:
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white', mb: 1 }}>
//                                 {selectedBooking.invoice.billTo}
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
//                                 Phone: {selectedBooking.invoice.phone}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box sx={{ textAlign: 'right' }}>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#94A3B8' }}>
//                                 Invoice Details
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1', mb: 0.5 }}>
//                                 Invoice ID: {selectedBooking.invoice.invoiceId}
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
//                                 Date: {selectedBooking.invoice.date}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12}>
//                             <Box sx={{ mt: 2 }}>
//                               <TableContainer>
//                                 <Table size="small">
//                                   <TableHead>
//                                     <TableRow sx={{ bgcolor: '#1E293B' }}>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Description
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Quantity
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Unit Price
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155', textAlign: 'right' }}>
//                                         Total
//                                       </TableCell>
//                                     </TableRow>
//                                   </TableHead>
//                                   <TableBody>
//                                     {selectedBooking.invoice.items.map((item, index) => (
//                                       <TableRow key={index}>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.description}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.quantity}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.unitPrice}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155', textAlign: 'right' }}>
//                                           {item.total}
//                                         </TableCell>
//                                       </TableRow>
//                                     ))}
//                                   </TableBody>
//                                 </Table>
//                               </TableContainer>

//                               <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #334155', textAlign: 'right' }}>
//                                 <Typography variant="h6" sx={{ fontWeight: 700, color: '#10B981' }}>
//                                   Total: {selectedBooking.invoice.total}
//                                 </Typography>
//                               </Box>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Booking Details Section */}
//                     <Grid item xs={12} md={6}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A', height: '100%' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Booking Details
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Service
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingService}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Brand
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.brand}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Sub-Service
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSubService}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 AC Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.acType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Inverter
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.inverter}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Star Rating
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.starRating}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Tr
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.tr}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Number of AC's
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.numberOfACs}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Parts Grid Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Grid container spacing={2}>
//                           {selectedBooking.parts.map((part, index) => (
//                             <Grid item xs={6} sm={4} md={2} key={index}>
//                               <Box sx={{ textAlign: 'center' }}>
//                                 <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                   {part.name}
//                                 </Typography>
//                                 <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                   {part.value}
//                                 </Typography>
//                               </Box>
//                             </Grid>
//                           ))}
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Part Workshop Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Part Taken to Workshop
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.partTakenToWorkshop}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Part Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.partName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Amount Paid
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.amountPaid}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Payment Mode
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.paymentMode}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Remark Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
//                           Remark
//                         </Typography>
//                         <Typography variant="body2" sx={{ color: '#CBD5E1', lineHeight: 1.6 }}>
//                           {selectedBooking.remark}
//                         </Typography>
//                       </Paper>
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {/* Action Buttons */}
//                 <Box sx={{ 
//                   p: 3, 
//                   borderTop: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'flex-end',
//                   gap: 2
//                 }}>
//                   <Button
//                     variant="outlined"
//                     startIcon={<Print />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Print
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<Share />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Share
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<FileDownload />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Download
//                   </Button>

//                   <Button
//                     variant="contained"
//                     sx={{
//                       bgcolor: '#D6242F',
//                       '&:hover': {
//                         bgcolor: '#B91C1C'
//                       }
//                     }}
//                   >
//                     Close
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
//         </Dialog>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;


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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';
// import { useNavigate, useLocation } from 'react-router-dom';
// import CreateBookingDialog from '../CreateBookingDialog'; // New component

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [openCreateBooking, setOpenCreateBooking] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//     },
//   ];

//   // Mock data for booking details matching the image
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "(319) 555-0115",
//     customerType: "HNI",
//     bookingDate: "12 November 2024",
//     bookingSlot: "First Half",
//     serviceAddress: "Office",
//     address: "2972 Westheimer Rd, Santa Ana, Illinois 85486",

//     // Service Details
//     serviceDetails: {
//       report: ["Window AC - 2", "Split AC - 5", "Cassette AC - 3"],
//       sterilization: ["Vrv/Vrf AC - 1", "Ducted AC - 3"],
//       gasCharging: ["Tower AC - 4", "Cassette AC - 3"],
//     },

//     // Invoice
//     invoice: {
//       billTo: "Mr. Rajesh Kumar",
//       phone: "+9198767 76834",
//       invoiceId: "#ACDOCK0098",
//       date: "12-Nov-2024",
//       items: [
//         { description: "Water Leakage Repair", quantity: "01", unitPrice: "3000.00", total: "3000.00" },
//         { description: "Gas Topup", quantity: "01", unitPrice: "9000.00", total: "9000.00" },
//         { description: "PCB Fault Repair", quantity: "01", unitPrice: "4000.00", total: "4000.00" },
//       ],
//       total: "16000.00",
//     },

//     // Booking Details
//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",

//     // Parts
//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Out Stand", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Gas Top UP", value: "12345" },
//       { name: "Jiri", value: "12345" },
//       { name: "Drain Pipe Soft", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Corecutting", value: "12345" },
//       { name: "Drain Pipe Hard", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     // Part Workshop
//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     // Remark
//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage with create flag
//     const searchParams = new URLSearchParams(location.search);
//     if (searchParams.get('create') === 'true') {
//       setOpenCreateBooking(true);
//       // Clean the URL
//       navigate('/bookings', { replace: true });
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       // Uncomment when API is ready
//       // const response = await api.getBookings();
//       // if (response.success) {
//       //   setBookings(response.data);
//       // }

//       // Using mock data matching the image
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch = 
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking(mockBookingDetail); // Using mock detail data
//     setOpenViewBooking(true);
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
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={() => setOpenCreateBooking(true)}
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

//         {/* Booking Table - Dark theme */}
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
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow 
//                     key={booking.id}
//                     hover
//                     sx={{ 
//                       '&:hover': { bgcolor: '#334155' }, // Dark hover
//                       borderBottom: '1px solid #334155', // Dark border
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status].bg,
//                           color: statusColors[booking.status].text,
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': { 
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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

//             {/* <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               <Select
//                 size="small"
//                 value={rowsPerPage}
//                 onChange={(e) => setRowsPerPage(e.target.value)}
//                 sx={{
//                   width: 70,
//                   bgcolor: '#1E293B',
//                   color: '#CBD5E1',
//                   border: '1px solid #334155',
//                   borderRadius: 1,
//                   '& .MuiSelect-select': {
//                     py: 0.5,
//                     fontSize: '0.875rem',
//                   },
//                   '& .MuiSvgIcon-root': {
//                     color: '#CBD5E1'
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       bgcolor: '#1E293B',
//                       color: '#CBD5E1'
//                     }
//                   }
//                 }}
//               >
//                 <MenuItem value={5} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>5</MenuItem>
//                 <MenuItem value={10} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>10</MenuItem>
//                 <MenuItem value={25} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>25</MenuItem>
//                 <MenuItem value={50} sx={{ color: '#CBD5E1', '&:hover': { bgcolor: '#334155' } }}>50</MenuItem>
//               </Select>
//             </Box> */}
//           </Box>
//         </Paper>

//         {/* Footer */}
//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           mt: 3,
//           pt: 2,
//           borderTop: '1px solid #334155'
//         }}>
//           <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}> 
//           </Box>
//         </Box>

//         {/* View Booking Details Dialog - Exactly matching the image */}
//         <Dialog
//           open={openViewBooking}
//           onClose={() => setOpenViewBooking(false)}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white',
//               maxWidth: '1200px',
//             },
//           }}
//         >
//           <DialogContent sx={{ p: 0 }}>
//             {selectedBooking && (
//               <Box>
//                 {/* Header with Back button and Status */}
//                 <Box sx={{ 
//                   p: 3, 
//                   borderBottom: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <IconButton 
//                       onClick={() => setOpenViewBooking(false)}
//                       sx={{ color: '#CBD5E1' }}
//                     >
//                       <ArrowBack />
//                     </IconButton>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                       Booking Detail
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={`Status : ${selectedBooking.status}`}
//                     sx={{
//                       bgcolor: statusColors[selectedBooking.status].bg,
//                       color: statusColors[selectedBooking.status].text,
//                       fontWeight: 600,
//                       fontSize: '0.875rem',
//                       px: 2,
//                       py: 1,
//                     }}
//                   />
//                 </Box>

//                 {/* Main Content */}
//                 <Box sx={{ p: 3 }}>
//                   {/* Customer Info Section */}
//                   <Grid container spacing={3}>
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Customer Information
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Full Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.fullName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Contact Number
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.contactNumber}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Customer Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.customerType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Date
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingDate}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Slot
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSlot}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Service Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.serviceAddress}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.address}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Service Detail Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Service Detail
//                         </Typography>

//                         <Grid container spacing={3}>
//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#10B981' }}>
//                                 Report
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.report.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#3B82F6' }}>
//                                 Sterilization
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.sterilization.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={4}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#8B5CF6' }}>
//                                 Gas Charging
//                               </Typography>
//                               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 {selectedBooking.serviceDetails.gasCharging.map((item, index) => (
//                                   <Typography key={index} variant="body2" sx={{ color: '#CBD5E1' }}>
//                                     {item}
//                                   </Typography>
//                                 ))}
//                               </Box>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Invoice Section */}
//                     <Grid item xs={12} md={6}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A', height: '100%' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Invoice
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#94A3B8' }}>
//                                 Bill To:
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white', mb: 1 }}>
//                                 {selectedBooking.invoice.billTo}
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
//                                 Phone: {selectedBooking.invoice.phone}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box sx={{ textAlign: 'right' }}>
//                               <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#94A3B8' }}>
//                                 Invoice Details
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1', mb: 0.5 }}>
//                                 Invoice ID: {selectedBooking.invoice.invoiceId}
//                               </Typography>
//                               <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
//                                 Date: {selectedBooking.invoice.date}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12}>
//                             <Box sx={{ mt: 2 }}>
//                               <TableContainer>
//                                 <Table size="small">
//                                   <TableHead>
//                                     <TableRow sx={{ bgcolor: '#1E293B' }}>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Description
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Quantity
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155' }}>
//                                         Unit Price
//                                       </TableCell>
//                                       <TableCell sx={{ color: '#CBD5E1', fontWeight: 600, borderColor: '#334155', textAlign: 'right' }}>
//                                         Total
//                                       </TableCell>
//                                     </TableRow>
//                                   </TableHead>
//                                   <TableBody>
//                                     {selectedBooking.invoice.items.map((item, index) => (
//                                       <TableRow key={index}>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.description}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.quantity}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155' }}>
//                                           {item.unitPrice}
//                                         </TableCell>
//                                         <TableCell sx={{ color: '#CBD5E1', borderColor: '#334155', textAlign: 'right' }}>
//                                           {item.total}
//                                         </TableCell>
//                                       </TableRow>
//                                     ))}
//                                   </TableBody>
//                                 </Table>
//                               </TableContainer>

//                               <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #334155', textAlign: 'right' }}>
//                                 <Typography variant="h6" sx={{ fontWeight: 700, color: '#10B981' }}>
//                                   Total: {selectedBooking.invoice.total}
//                                 </Typography>
//                               </Box>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Booking Details Section */}
//                     <Grid item xs={12} md={6}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A', height: '100%' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Booking Details
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Service
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingService}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Brand
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.brand}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Sub-Service
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSubService}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 AC Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.acType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Inverter
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.inverter}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Star Rating
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.starRating}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Tr
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.tr}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Number of AC's
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.numberOfACs}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Parts Grid Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Grid container spacing={2}>
//                           {selectedBooking.parts.map((part, index) => (
//                             <Grid item xs={6} sm={4} md={2} key={index}>
//                               <Box sx={{ textAlign: 'center' }}>
//                                 <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                   {part.name}
//                                 </Typography>
//                                 <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                   {part.value}
//                                 </Typography>
//                               </Box>
//                             </Grid>
//                           ))}
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Part Workshop Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Part Taken to Workshop
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.partTakenToWorkshop}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Part Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.partName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Amount Paid
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.amountPaid}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Payment Mode
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.paymentMode}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Remark Section */}
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#CBD5E1' }}>
//                           Remark
//                         </Typography>
//                         <Typography variant="body2" sx={{ color: '#CBD5E1', lineHeight: 1.6 }}>
//                           {selectedBooking.remark}
//                         </Typography>
//                       </Paper>
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {/* Action Buttons */}
//                 <Box sx={{ 
//                   p: 3, 
//                   borderTop: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'flex-end',
//                   gap: 2
//                 }}>
//                   <Button
//                     variant="outlined"
//                     startIcon={<Print />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Print
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<Share />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Share
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<FileDownload />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Download
//                   </Button>

//                   <Button
//                     variant="contained"
//                     sx={{
//                       bgcolor: '#D6242F',
//                       '&:hover': {
//                         bgcolor: '#B91C1C'
//                       }
//                     }}
//                   >
//                     Close
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* Create Booking Dialog */}
//         <CreateBookingDialog 
//           open={openCreateBooking}
//           onClose={() => setOpenCreateBooking(false)}
//         />
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;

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
//   Divider,
//   CircularProgress,
//   Stepper,
//   Step,
//   StepLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Checkbox,
//   Tabs,  // ADD THIS
//   Tab,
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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
//   CalendarToday,
//   Schedule,
//   Person,
//   AccountCircle,
//   LocalOffer,
//   Comment,
//   Business,
//   Home,
//   Apartment,
//   Check,
//   ExpandMore,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [openCreateBooking, setOpenCreateBooking] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "(319) 555-0115",
//     customerType: "HNI",
//     bookingDate: "12 November 2024",
//     bookingSlot: "First Half",
//     serviceAddress: "Office",
//     address: "2972 Westheimer Rd, Santa Ana, Illinois 85486",

//     serviceDetails: {
//       report: ["Window AC - 2", "Split AC - 5", "Cassette AC - 3"],
//       sterilization: ["Vrv/Vrf AC - 1", "Ducted AC - 3"],
//       gasCharging: ["Tower AC - 4", "Cassette AC - 3"],
//     },

//     invoice: {
//       billTo: "Mr. Rajesh Kumar",
//       phone: "+9198767 76834",
//       invoiceId: "#ACDOCK0098",
//       date: "12-Nov-2024",
//       items: [
//         { description: "Water Leakage Repair", quantity: "01", unitPrice: "3000.00", total: "3000.00" },
//         { description: "Gas Topup", quantity: "01", unitPrice: "9000.00", total: "9000.00" },
//         { description: "PCB Fault Repair", quantity: "01", unitPrice: "4000.00", total: "4000.00" },
//       ],
//       total: "16000.00",
//     },

//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",

//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Out Stand", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Gas Top UP", value: "12345" },
//       { name: "Jiri", value: "12345" },
//       { name: "Drain Pipe Soft", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Corecutting", value: "12345" },
//       { name: "Drain Pipe Hard", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state) {
//       const { enquiryData, action, createNew, fromEnquiryPage } = location.state;

//       if (fromEnquiryPage) {
//         if (createNew) {
//           // Open create booking dialog
//           setOpenCreateBooking(true);
//         } else if (enquiryData && action) {
//           // Set enquiry data and open appropriate modal
//           setEnquiryData(enquiryData);
//           setActionType(action);

//           // Open view booking dialog
//           setTimeout(() => {
//             setOpenViewBooking(true);
//           }, 100);
//         }
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//   };

//   const handleCreateBooking = () => {
//     setOpenCreateBooking(true);
//   };

//   const handleCloseCreateBooking = () => {
//     setOpenCreateBooking(false);
//     // Clear location state
//     navigate('/bookings', { replace: true });
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//     // Clear location state
//     navigate('/bookings', { replace: true });
//   };

//   // Create Booking Dialog States
//   const [activeStep, setActiveStep] = useState(0);
//   const [userType, setUserType] = useState("existing");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [newUserData, setNewUserData] = useState({
//     fullName: "",
//     phone: "",
//     email: "",
//     userType: "Regular"
//   });
//   const [acCounts, setAcCounts] = useState([
//     { id: 1, name: "SPLIT AC", count: 0 },
//     { id: 2, name: "VRV/VRF AC", count: 0 },
//     { id: 3, name: "WINDOW AC", count: 0 },
//     { id: 4, name: "DUCTED AC", count: 0 },
//     { id: 5, name: "CASSETTE AC", count: 0 },
//     { id: 6, name: "TOWER AC", count: 0 },
//     { id: 7, name: "CONCEALED AC", count: 0 },
//   ]);
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [bookingDetails, setBookingDetails] = useState({
//     date: "12 November 2024",
//     slot: "First Half",
//     comments: "",
//     coupon: ""
//   });
//   const [expandedServiceCategory, setExpandedServiceCategory] = useState(null);

//   const serviceCategories = [
//     {
//       id: 1,
//       name: "All Services",
//       services: [
//         { id: 1, name: "AC Repair", price: 500, selected: false },
//         { id: 2, name: "AC Installation", price: 1500, selected: false },
//         { id: 3, name: "Gas Charging", price: 800, selected: false },
//         { id: 4, name: "Sterilization", price: 300, selected: false },
//         { id: 5, name: "Compressor Repair", price: 2000, selected: false },
//       ]
//     },
//   ];

//   const usersList = [
//     { id: 1, name: "Jessica Alba", phone: "+91 98765 43210", email: "jessica@example.com", type: "Regular" },
//     { id: 2, name: "Robert Fox", phone: "+91 98765 43211", email: "robert@example.com", type: "HNI" },
//     { id: 3, name: "Arlene McCoy", phone: "+91 98765 43212", email: "arlene@example.com", type: "VIP" },
//     { id: 4, name: "Jane Cooper", phone: "+91 98765 43213", email: "jane@example.com", type: "Regular" },
//   ];

//   const addressList = [
//     {
//       id: 1,
//       type: "Home",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       type: "Office",
//       address: "202, MG Road, Mumbai\nLandmark: Near Station\nMaharashtra - 400001"
//     },
//     {
//       id: 3,
//       type: "Other",
//       address: "303, Connaught Place, Delhi\nLandmark: Central Park\nDelhi - 110001"
//     },
//   ];

//   const steps = ["User", "AC Details", "Services", "Payment", "Booking"];

//   // Initialize with enquiry data if available
//   useEffect(() => {
//     if (enquiryData && openCreateBooking) {
//       // Pre-fill form with enquiry data
//       setNewUserData({
//         fullName: enquiryData.userName || "",
//         phone: enquiryData.userContact || "",
//         email: enquiryData.email || "",
//         userType: enquiryData.customerType || "Regular"
//       });

//       // If action is edit, set to edit mode
//       if (actionType === 'edit') {
//         // You can pre-fill more fields here based on enquiryData
//       }
//     }
//   }, [enquiryData, openCreateBooking, actionType]);

//   const renderCreateBookingDialog = () => {
//     const textPrimary = "#fff";
//     const textSecondary = "#94A3B8";

//     const renderStepContent = () => {
//       switch (activeStep) {
//         case 0: // User Selection
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 User Selection
//               </Typography>

//               <Box sx={{ mb: 4 }}>
//                 <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//                   <Tabs
//                     value={userType}
//                     onChange={(e, newValue) => setUserType(newValue)}
//                     sx={{
//                       '& .MuiTab-root': {
//                         color: textSecondary,
//                         textTransform: 'none',
//                         fontSize: 14,
//                         minHeight: 48,
//                         '&.Mui-selected': {
//                           color: '#C084FC',
//                         }
//                       },
//                       '& .MuiTabs-indicator': {
//                         backgroundColor: '#C084FC',
//                       }
//                     }}
//                   >
//                     <Tab label="Existing User" value="existing" />
//                     <Tab label="New User" value="new" />
//                   </Tabs>
//                 </Box>

//                 {userType === "existing" ? (
//                   <Box sx={{ mt: 3 }}>
//                     <TextField
//                       fullWidth
//                       placeholder="Search user..."
//                       sx={{
//                         mb: 3,
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#0F172A",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Search sx={{ color: textSecondary }} />
//                           </InputAdornment>
//                         ),
//                         sx: { height: "40px" }
//                       }}
//                     />

//                     <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
//                       {usersList.map((user) => (
//                         <Box
//                           key={user.id}
//                           onClick={() => setSelectedUser(user)}
//                           sx={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'space-between',
//                             p: 2,
//                             mb: 1,
//                             background: selectedUser?.id === user.id ? 'rgba(100, 26, 137, 0.2)' : 'transparent',
//                             border: selectedUser?.id === user.id ? '1px solid #641A89' : '1px solid #334155',
//                             borderRadius: '8px',
//                             cursor: 'pointer',
//                             '&:hover': {
//                               background: 'rgba(100, 26, 137, 0.1)'
//                             }
//                           }}
//                         >
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ width: 40, height: 40, bgcolor: '#641A89' }}>
//                               <Person />
//                             </Avatar>
//                             <Box>
//                               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                 {user.name}
//                               </Typography>
//                               <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 {user.phone} • {user.type}
//                               </Typography>
//                             </Box>
//                           </Box>
//                           {selectedUser?.id === user.id && (
//                             <Check sx={{ color: '#22C55E' }} />
//                           )}
//                         </Box>
//                       ))}
//                     </Box>
//                   </Box>
//                 ) : (
//                   <Box sx={{ mt: 3 }}>
//                     <Grid container spacing={2}>
//                       <Grid item xs={12}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Full Name
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="fullName"
//                           value={newUserData.fullName}
//                           onChange={(e) => setNewUserData({ ...newUserData, fullName: e.target.value })}
//                           placeholder="Enter full name"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <AccountCircle sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12} sm={6}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Phone Number
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="phone"
//                           value={newUserData.phone}
//                           onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
//                           placeholder="Enter phone number"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <Phone sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12} sm={6}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Email Address
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="email"
//                           value={newUserData.email}
//                           onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
//                           placeholder="Enter email address"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <Email sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           User Type
//                         </Typography>
//                         <FormControl fullWidth>
//                           <Select
//                             name="userType"
//                             value={newUserData.userType}
//                             onChange={(e) => setNewUserData({ ...newUserData, userType: e.target.value })}
//                             sx={{
//                               height: "40px",
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& .MuiOutlinedInput-notchedOutline': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover .MuiOutlinedInput-notchedOutline': {
//                                 borderColor: '#475569'
//                               },
//                             }}
//                           >
//                             <MenuItem value="Regular">Regular</MenuItem>
//                             <MenuItem value="HNI">HNI</MenuItem>
//                             <MenuItem value="VIP">VIP</MenuItem>
//                             <MenuItem value="SME">SME</MenuItem>
//                           </Select>
//                         </FormControl>
//                       </Grid>
//                     </Grid>
//                   </Box>
//                 )}
//               </Box>
//             </Box>
//           );

//         case 1: // AC Details
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 AC Details
//               </Typography>

//               <Grid container spacing={2}>
//                 {acCounts.map((ac) => (
//                   <Grid item xs={12} sm={6} key={ac.id}>
//                     <Box sx={{
//                       background: "#0F172A",
//                       border: "1px solid #334155",
//                       borderRadius: "8px",
//                       p: 2
//                     }}>
//                       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                         <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                           {ac.name}
//                         </Typography>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                           <IconButton
//                             size="small"
//                             onClick={() => setAcCounts(prev => prev.map(a => a.id === ac.id ? { ...a, count: Math.max(0, a.count - 1) } : a))}
//                             sx={{
//                               color: textSecondary,
//                               background: 'rgba(148, 163, 184, 0.1)',
//                               width: 24,
//                               height: 24
//                             }}
//                           >
//                             <Typography sx={{ fontSize: 14 }}>-</Typography>
//                           </IconButton>
//                           <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
//                             {ac.count}
//                           </Typography>
//                           <IconButton
//                             size="small"
//                             onClick={() => setAcCounts(prev => prev.map(a => a.id === ac.id ? { ...a, count: a.count + 1 } : a))}
//                             sx={{
//                               color: textSecondary,
//                               background: 'rgba(148, 163, 184, 0.1)',
//                               width: 24,
//                               height: 24
//                             }}
//                           >
//                             <Typography sx={{ fontSize: 14 }}>+</Typography>
//                           </IconButton>
//                         </Box>
//                       </Box>
//                       <Button
//                         fullWidth
//                         size="small"
//                         startIcon={<ExpandMore />}
//                         sx={{
//                           color: '#C084FC',
//                           border: '1px dashed #C084FC',
//                           borderRadius: '4px',
//                           textTransform: 'none',
//                           fontSize: 12
//                         }}
//                       >
//                         Manage
//                       </Button>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                   Total ACs: {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                 </Typography>
//               </Box>
//             </Box>
//           );

//         case 2: // Services
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 Services
//               </Typography>

//               <Box sx={{ mb: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                   Select Service Category
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                   {serviceCategories.map((category) => (
//                     <Chip
//                       key={category.id}
//                       label={category.name}
//                       onClick={() => setExpandedServiceCategory(category.id)}
//                       sx={{
//                         background: expandedServiceCategory === category.id ? '#641A89' : 'rgba(100, 26, 137, 0.1)',
//                         color: expandedServiceCategory === category.id ? textPrimary : '#C084FC',
//                         border: '1px solid rgba(100, 26, 137, 0.5)',
//                         borderRadius: '4px',
//                         '&:hover': {
//                           background: '#641A89'
//                         }
//                       }}
//                     />
//                   ))}
//                 </Box>
//               </Box>

//               {expandedServiceCategory && (
//                 <Box sx={{
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 2,
//                   mb: 3
//                 }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {serviceCategories.find(c => c.id === expandedServiceCategory)?.name}
//                     </Typography>
//                     <IconButton
//                       size="small"
//                       onClick={() => setExpandedServiceCategory(null)}
//                       sx={{ color: textSecondary }}
//                     >
//                       <Close fontSize="small" />
//                     </IconButton>
//                   </Box>

//                   <Grid container spacing={2}>
//                     {serviceCategories
//                       .find(c => c.id === expandedServiceCategory)
//                       ?.services.map((service) => (
//                         <Grid item xs={12} sm={6} key={service.id}>
//                           <Box
//                             onClick={() => {
//                               if (selectedServices.some(s => s.id === service.id)) {
//                                 setSelectedServices(prev => prev.filter(s => s.id !== service.id));
//                               } else {
//                                 setSelectedServices(prev => [...prev, service]);
//                               }
//                             }}
//                             sx={{
//                               display: 'flex',
//                               justifyContent: 'space-between',
//                               alignItems: 'center',
//                               p: 2,
//                               background: selectedServices.some(s => s.id === service.id)
//                                 ? 'rgba(100, 26, 137, 0.2)'
//                                 : 'transparent',
//                               border: selectedServices.some(s => s.id === service.id)
//                                 ? '1px solid #641A89'
//                                 : '1px solid #334155',
//                               borderRadius: '6px',
//                               cursor: 'pointer',
//                               '&:hover': {
//                                 background: 'rgba(100, 26, 137, 0.1)'
//                               }
//                             }}
//                           >
//                             <Box>
//                               <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                                 {service.name}
//                               </Typography>
//                               <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 ₹{service.price}
//                               </Typography>
//                             </Box>
//                             {selectedServices.some(s => s.id === service.id) && (
//                               <Check sx={{ color: '#22C55E' }} />
//                             )}
//                           </Box>
//                         </Grid>
//                       ))}
//                   </Grid>
//                 </Box>
//               )}

//               {selectedServices.length > 0 && (
//                 <Box sx={{
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 2
//                 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 2 }}>
//                     Selected Services ({selectedServices.length})
//                   </Typography>
//                   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                     {selectedServices.map((service) => (
//                       <Chip
//                         key={service.id}
//                         label={`${service.name} - ₹${service.price}`}
//                         onDelete={() => setSelectedServices(prev => prev.filter(s => s.id !== service.id))}
//                         sx={{
//                           background: 'rgba(100, 26, 137, 0.2)',
//                           color: '#C084FC',
//                           border: '1px solid rgba(100, 26, 137, 0.5)',
//                           borderRadius: '4px',
//                         }}
//                       />
//                     ))}
//                   </Box>
//                 </Box>
//               )}
//             </Box>
//           );

//         default:
//           return null;
//       }
//     };

//     return (
//       <Dialog
//         open={openCreateBooking}
//         onClose={handleCloseCreateBooking}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "80vh",
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: "1px solid #334155",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600, color: textPrimary }}>
//             {actionType === 'edit' ? 'Edit Booking' : 'Create New Booking'}
//           </Typography>
//           <IconButton onClick={handleCloseCreateBooking} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 0 }}>
//           <Stepper activeStep={activeStep} sx={{ p: 3, borderBottom: '1px solid #334155' }}>
//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel>{label}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>

//           {renderStepContent()}
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: "1px solid #334155",
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={() => activeStep > 0 ? setActiveStep(activeStep - 1) : handleCloseCreateBooking()}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//             }}
//           >
//             {activeStep === 0 ? 'Cancel' : 'Back'}
//           </Button>

//           <Button
//             onClick={() => {
//               if (activeStep < steps.length - 1) {
//                 setActiveStep(activeStep + 1);
//               } else {
//                 // Handle booking completion
//                 console.log('Booking completed:', {
//                   user: userType === 'existing' ? selectedUser : newUserData,
//                   acCounts,
//                   selectedServices,
//                   bookingDetails
//                 });
//                 handleCloseCreateBooking();
//               }
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             {activeStep === steps.length - 1 ? 'Complete Booking' : 'Next'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* View Booking Details Dialog */}
//         <Dialog
//           open={openViewBooking}
//           onClose={handleCloseViewBooking}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white',
//               maxWidth: '1200px',
//             },
//           }}
//         >
//           <DialogContent sx={{ p: 0 }}>
//             {selectedBooking && (
//               <Box>
//                 {/* Header with Back button and Status */}
//                 <Box sx={{
//                   p: 3,
//                   borderBottom: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <IconButton
//                       onClick={handleCloseViewBooking}
//                       sx={{ color: '#CBD5E1' }}
//                     >
//                       <ArrowBack />
//                     </IconButton>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                       Booking Detail
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={`Status : ${selectedBooking.status}`}
//                     sx={{
//                       bgcolor: statusColors[selectedBooking.status]?.bg || '#F3F4F6',
//                       color: statusColors[selectedBooking.status]?.text || '#6B7280',
//                       fontWeight: 600,
//                       fontSize: '0.875rem',
//                       px: 2,
//                       py: 1,
//                     }}
//                   />
//                 </Box>

//                 {/* Main Content */}
//                 <Box sx={{ p: 3 }}>
//                   <Grid container spacing={3}>
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Customer Information
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Full Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.fullName || selectedBooking.userName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Contact Number
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.contactNumber || selectedBooking.userContact}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Customer Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.customerType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Date
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingDate}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Slot
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSlot}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Service Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.serviceAddress}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.address}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Show action buttons based on action type */}
//                     {actionType && (
//                       <Grid item xs={12}>
//                         <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                           <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                             Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                           </Typography>

//                           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                             {actionType === 'edit' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<Edit />}
//                                 onClick={() => {
//                                   handleCloseViewBooking();
//                                   setOpenCreateBooking(true);
//                                 }}
//                                 sx={{
//                                   bgcolor: '#F59E0B',
//                                   '&:hover': { bgcolor: '#D97706' }
//                                 }}
//                               >
//                                 Edit Booking
//                               </Button>
//                             )}

//                             {actionType === 'assign' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<PersonAdd />}
//                                 sx={{
//                                   bgcolor: '#22C55E',
//                                   '&:hover': { bgcolor: '#16A34A' }
//                                 }}
//                               >
//                                 Assign Technician
//                               </Button>
//                             )}

//                             <Button
//                               variant="contained"
//                               sx={{
//                                 bgcolor: '#3B82F6',
//                                 '&:hover': { bgcolor: '#2563EB' }
//                               }}
//                             >
//                               Save Changes
//                             </Button>
//                           </Box>
//                         </Paper>
//                       </Grid>
//                     )}
//                   </Grid>
//                 </Box>

//                 {/* Action Buttons */}
//                 <Box sx={{
//                   p: 3,
//                   borderTop: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'flex-end',
//                   gap: 2
//                 }}>
//                   <Button
//                     variant="outlined"
//                     startIcon={<Print />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Print
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<Share />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Share
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<FileDownload />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Download
//                   </Button>

//                   <Button
//                     variant="contained"
//                     onClick={handleCloseViewBooking}
//                     sx={{
//                       bgcolor: '#D6242F',
//                       '&:hover': {
//                         bgcolor: '#B91C1C'
//                       }
//                     }}
//                   >
//                     Close
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* Create Booking Dialog */}
//         {renderCreateBookingDialog()}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;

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
//   Divider,
//   CircularProgress,
//   Stepper,
//   Step,
//   StepLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Checkbox,
//   Tabs,
//   Tab,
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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
//   CalendarToday,
//   Schedule,
//   Person,
//   AccountCircle,
//   LocalOffer,
//   Comment,
//   Business,
//   Home,
//   Apartment,
//   Check,
//   ExpandMore,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [openCreateBooking, setOpenCreateBooking] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "(319) 555-0115",
//     customerType: "HNI",
//     bookingDate: "12 November 2024",
//     bookingSlot: "First Half",
//     serviceAddress: "Office",
//     address: "2972 Westheimer Rd, Santa Ana, Illinois 85486",

//     serviceDetails: {
//       report: ["Window AC - 2", "Split AC - 5", "Cassette AC - 3"],
//       sterilization: ["Vrv/Vrf AC - 1", "Ducted AC - 3"],
//       gasCharging: ["Tower AC - 4", "Cassette AC - 3"],
//     },

//     invoice: {
//       billTo: "Mr. Rajesh Kumar",
//       phone: "+9198767 76834",
//       invoiceId: "#ACDOCK0098",
//       date: "12-Nov-2024",
//       items: [
//         { description: "Water Leakage Repair", quantity: "01", unitPrice: "3000.00", total: "3000.00" },
//         { description: "Gas Topup", quantity: "01", unitPrice: "9000.00", total: "9000.00" },
//         { description: "PCB Fault Repair", quantity: "01", unitPrice: "4000.00", total: "4000.00" },
//       ],
//       total: "16000.00",
//     },

//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",

//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Out Stand", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Gas Top UP", value: "12345" },
//       { name: "Jiri", value: "12345" },
//       { name: "Drain Pipe Soft", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Corecutting", value: "12345" },
//       { name: "Drain Pipe Hard", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state && location.state.fromEnquiryPage) {
//       const { enquiryData, action, createNew } = location.state;

//       console.log('Received from enquiry page:', { enquiryData, action, createNew });

//       if (createNew) {
//         // Open create booking dialog
//         setOpenCreateBooking(true);
//       } else if (enquiryData && action) {
//         // Set enquiry data and open appropriate modal
//         setEnquiryData(enquiryData);
//         setActionType(action);

//         // Find the booking from mock data that matches the enquiry
//         const matchingBooking = mockBookings.find(b => 
//           b.userName === enquiryData.userName || 
//           b.bookingId === enquiryData.bookingId
//         );

//         if (matchingBooking) {
//           // Combine enquiry data with mock booking detail
//           const combinedData = {
//             ...mockBookingDetail,
//             ...matchingBooking,
//             ...enquiryData
//           };
//           setSelectedBooking(combinedData);
//         } else {
//           // Use mock data with enquiry data
//           setSelectedBooking({
//             ...mockBookingDetail,
//             ...enquiryData
//           });
//         }

//         // Open view booking dialog
//         setOpenViewBooking(true);

//         // Clear the location state to prevent reopening on refresh
//         navigate('/bookings', { replace: true, state: {} });
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCreateBooking = () => {
//     setOpenCreateBooking(true);
//   };

//   const handleCloseCreateBooking = () => {
//     setOpenCreateBooking(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   // Create Booking Dialog States
//   const [activeStep, setActiveStep] = useState(0);
//   const [userType, setUserType] = useState("existing");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [newUserData, setNewUserData] = useState({
//     fullName: "",
//     phone: "",
//     email: "",
//     userType: "Regular"
//   });
//   const [acCounts, setAcCounts] = useState([
//     { id: 1, name: "SPLIT AC", count: 0 },
//     { id: 2, name: "VRV/VRF AC", count: 0 },
//     { id: 3, name: "WINDOW AC", count: 0 },
//     { id: 4, name: "DUCTED AC", count: 0 },
//     { id: 5, name: "CASSETTE AC", count: 0 },
//     { id: 6, name: "TOWER AC", count: 0 },
//     { id: 7, name: "CONCEALED AC", count: 0 },
//   ]);
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [bookingDetails, setBookingDetails] = useState({
//     date: "12 November 2024",
//     slot: "First Half",
//     comments: "",
//     coupon: ""
//   });
//   const [expandedServiceCategory, setExpandedServiceCategory] = useState(null);

//   const serviceCategories = [
//     {
//       id: 1,
//       name: "All Services",
//       services: [
//         { id: 1, name: "AC Repair", price: 500, selected: false },
//         { id: 2, name: "AC Installation", price: 1500, selected: false },
//         { id: 3, name: "Gas Charging", price: 800, selected: false },
//         { id: 4, name: "Sterilization", price: 300, selected: false },
//         { id: 5, name: "Compressor Repair", price: 2000, selected: false },
//       ]
//     },
//   ];

//   const usersList = [
//     { id: 1, name: "Jessica Alba", phone: "+91 98765 43210", email: "jessica@example.com", type: "Regular" },
//     { id: 2, name: "Robert Fox", phone: "+91 98765 43211", email: "robert@example.com", type: "HNI" },
//     { id: 3, name: "Arlene McCoy", phone: "+91 98765 43212", email: "arlene@example.com", type: "VIP" },
//     { id: 4, name: "Jane Cooper", phone: "+91 98765 43213", email: "jane@example.com", type: "Regular" },
//   ];

//   const addressList = [
//     {
//       id: 1,
//       type: "Home",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       type: "Office",
//       address: "202, MG Road, Mumbai\nLandmark: Near Station\nMaharashtra - 400001"
//     },
//     {
//       id: 3,
//       type: "Other",
//       address: "303, Connaught Place, Delhi\nLandmark: Central Park\nDelhi - 110001"
//     },
//   ];

//   const steps = ["User", "AC Details", "Services", "Payment", "Booking"];

//   // Initialize with enquiry data if available
//   useEffect(() => {
//     if (enquiryData && openCreateBooking) {
//       // Pre-fill form with enquiry data
//       setNewUserData({
//         fullName: enquiryData.userName || "",
//         phone: enquiryData.userContact || "",
//         email: enquiryData.email || "",
//         userType: enquiryData.customerType || "Regular"
//       });

//       // If action is edit, set to edit mode
//       if (actionType === 'edit') {
//         // You can pre-fill more fields here based on enquiryData
//       }
//     }
//   }, [enquiryData, openCreateBooking, actionType]);

//   const renderCreateBookingDialog = () => {
//     const textPrimary = "#fff";
//     const textSecondary = "#94A3B8";

//     const renderStepContent = () => {
//       switch (activeStep) {
//         case 0: // User Selection
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 User Selection
//               </Typography>

//               <Box sx={{ mb: 4 }}>
//                 <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//                   <Tabs
//                     value={userType}
//                     onChange={(e, newValue) => setUserType(newValue)}
//                     sx={{
//                       '& .MuiTab-root': {
//                         color: textSecondary,
//                         textTransform: 'none',
//                         fontSize: 14,
//                         minHeight: 48,
//                         '&.Mui-selected': {
//                           color: '#C084FC',
//                         }
//                       },
//                       '& .MuiTabs-indicator': {
//                         backgroundColor: '#C084FC',
//                       }
//                     }}
//                   >
//                     <Tab label="Existing User" value="existing" />
//                     <Tab label="New User" value="new" />
//                   </Tabs>
//                 </Box>

//                 {userType === "existing" ? (
//                   <Box sx={{ mt: 3 }}>
//                     <TextField
//                       fullWidth
//                       placeholder="Search user..."
//                       sx={{
//                         mb: 3,
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#0F172A",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Search sx={{ color: textSecondary }} />
//                           </InputAdornment>
//                         ),
//                         sx: { height: "40px" }
//                       }}
//                     />

//                     <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
//                       {usersList.map((user) => (
//                         <Box
//                           key={user.id}
//                           onClick={() => setSelectedUser(user)}
//                           sx={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'space-between',
//                             p: 2,
//                             mb: 1,
//                             background: selectedUser?.id === user.id ? 'rgba(100, 26, 137, 0.2)' : 'transparent',
//                             border: selectedUser?.id === user.id ? '1px solid #641A89' : '1px solid #334155',
//                             borderRadius: '8px',
//                             cursor: 'pointer',
//                             '&:hover': {
//                               background: 'rgba(100, 26, 137, 0.1)'
//                             }
//                           }}
//                         >
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ width: 40, height: 40, bgcolor: '#641A89' }}>
//                               <Person />
//                             </Avatar>
//                             <Box>
//                               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                 {user.name}
//                               </Typography>
//                               <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 {user.phone} • {user.type}
//                               </Typography>
//                             </Box>
//                           </Box>
//                           {selectedUser?.id === user.id && (
//                             <Check sx={{ color: '#22C55E' }} />
//                           )}
//                         </Box>
//                       ))}
//                     </Box>
//                   </Box>
//                 ) : (
//                   <Box sx={{ mt: 3 }}>
//                     <Grid container spacing={2}>
//                       <Grid item xs={12}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Full Name
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="fullName"
//                           value={newUserData.fullName}
//                           onChange={(e) => setNewUserData({ ...newUserData, fullName: e.target.value })}
//                           placeholder="Enter full name"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <AccountCircle sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12} sm={6}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Phone Number
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="phone"
//                           value={newUserData.phone}
//                           onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
//                           placeholder="Enter phone number"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <Phone sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12} sm={6}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           Email Address
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           name="email"
//                           value={newUserData.email}
//                           onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
//                           placeholder="Enter email address"
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             startAdornment: (
//                               <InputAdornment position="start">
//                                 <Email sx={{ color: textSecondary }} />
//                               </InputAdornment>
//                             ),
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>

//                       <Grid item xs={12}>
//                         <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                           User Type
//                         </Typography>
//                         <FormControl fullWidth>
//                           <Select
//                             name="userType"
//                             value={newUserData.userType}
//                             onChange={(e) => setNewUserData({ ...newUserData, userType: e.target.value })}
//                             sx={{
//                               height: "40px",
//                               color: textPrimary,
//                               background: "#0F172A",
//                               borderRadius: "6px",
//                               '& .MuiOutlinedInput-notchedOutline': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover .MuiOutlinedInput-notchedOutline': {
//                                 borderColor: '#475569'
//                               },
//                             }}
//                           >
//                             <MenuItem value="Regular">Regular</MenuItem>
//                             <MenuItem value="HNI">HNI</MenuItem>
//                             <MenuItem value="VIP">VIP</MenuItem>
//                             <MenuItem value="SME">SME</MenuItem>
//                           </Select>
//                         </FormControl>
//                       </Grid>
//                     </Grid>
//                   </Box>
//                 )}
//               </Box>
//             </Box>
//           );

//         case 1: // AC Details
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 AC Details
//               </Typography>

//               <Grid container spacing={2}>
//                 {acCounts.map((ac) => (
//                   <Grid item xs={12} sm={6} key={ac.id}>
//                     <Box sx={{
//                       background: "#0F172A",
//                       border: "1px solid #334155",
//                       borderRadius: "8px",
//                       p: 2
//                     }}>
//                       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                         <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                           {ac.name}
//                         </Typography>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                           <IconButton
//                             size="small"
//                             onClick={() => setAcCounts(prev => prev.map(a => a.id === ac.id ? { ...a, count: Math.max(0, a.count - 1) } : a))}
//                             sx={{
//                               color: textSecondary,
//                               background: 'rgba(148, 163, 184, 0.1)',
//                               width: 24,
//                               height: 24
//                             }}
//                           >
//                             <Typography sx={{ fontSize: 14 }}>-</Typography>
//                           </IconButton>
//                           <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
//                             {ac.count}
//                           </Typography>
//                           <IconButton
//                             size="small"
//                             onClick={() => setAcCounts(prev => prev.map(a => a.id === ac.id ? { ...a, count: a.count + 1 } : a))}
//                             sx={{
//                               color: textSecondary,
//                               background: 'rgba(148, 163, 184, 0.1)',
//                               width: 24,
//                               height: 24
//                             }}
//                           >
//                             <Typography sx={{ fontSize: 14 }}>+</Typography>
//                           </IconButton>
//                         </Box>
//                       </Box>
//                       <Button
//                         fullWidth
//                         size="small"
//                         startIcon={<ExpandMore />}
//                         sx={{
//                           color: '#C084FC',
//                           border: '1px dashed #C084FC',
//                           borderRadius: '4px',
//                           textTransform: 'none',
//                           fontSize: 12
//                         }}
//                       >
//                         Manage
//                       </Button>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                   Total ACs: {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                 </Typography>
//               </Box>
//             </Box>
//           );

//         case 2: // Services
//           return (
//             <Box sx={{ p: 3 }}>
//               <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//                 Services
//               </Typography>

//               <Box sx={{ mb: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                   Select Service Category
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                   {serviceCategories.map((category) => (
//                     <Chip
//                       key={category.id}
//                       label={category.name}
//                       onClick={() => setExpandedServiceCategory(category.id)}
//                       sx={{
//                         background: expandedServiceCategory === category.id ? '#641A89' : 'rgba(100, 26, 137, 0.1)',
//                         color: expandedServiceCategory === category.id ? textPrimary : '#C084FC',
//                         border: '1px solid rgba(100, 26, 137, 0.5)',
//                         borderRadius: '4px',
//                         '&:hover': {
//                           background: '#641A89'
//                         }
//                       }}
//                     />
//                   ))}
//                 </Box>
//               </Box>

//               {expandedServiceCategory && (
//                 <Box sx={{
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 2,
//                   mb: 3
//                 }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {serviceCategories.find(c => c.id === expandedServiceCategory)?.name}
//                     </Typography>
//                     <IconButton
//                       size="small"
//                       onClick={() => setExpandedServiceCategory(null)}
//                       sx={{ color: textSecondary }}
//                     >
//                       <Close fontSize="small" />
//                     </IconButton>
//                   </Box>

//                   <Grid container spacing={2}>
//                     {serviceCategories
//                       .find(c => c.id === expandedServiceCategory)
//                       ?.services.map((service) => (
//                         <Grid item xs={12} sm={6} key={service.id}>
//                           <Box
//                             onClick={() => {
//                               if (selectedServices.some(s => s.id === service.id)) {
//                                 setSelectedServices(prev => prev.filter(s => s.id !== service.id));
//                               } else {
//                                 setSelectedServices(prev => [...prev, service]);
//                               }
//                             }}
//                             sx={{
//                               display: 'flex',
//                               justifyContent: 'space-between',
//                               alignItems: 'center',
//                               p: 2,
//                               background: selectedServices.some(s => s.id === service.id)
//                                 ? 'rgba(100, 26, 137, 0.2)'
//                                 : 'transparent',
//                               border: selectedServices.some(s => s.id === service.id)
//                                 ? '1px solid #641A89'
//                                 : '1px solid #334155',
//                               borderRadius: '6px',
//                               cursor: 'pointer',
//                               '&:hover': {
//                                 background: 'rgba(100, 26, 137, 0.1)'
//                               }
//                             }}
//                           >
//                             <Box>
//                               <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                                 {service.name}
//                               </Typography>
//                               <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 ₹{service.price}
//                               </Typography>
//                             </Box>
//                             {selectedServices.some(s => s.id === service.id) && (
//                               <Check sx={{ color: '#22C55E' }} />
//                             )}
//                           </Box>
//                         </Grid>
//                       ))}
//                   </Grid>
//                 </Box>
//               )}

//               {selectedServices.length > 0 && (
//                 <Box sx={{
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 2
//                 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 2 }}>
//                     Selected Services ({selectedServices.length})
//                   </Typography>
//                   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                     {selectedServices.map((service) => (
//                       <Chip
//                         key={service.id}
//                         label={`${service.name} - ₹${service.price}`}
//                         onDelete={() => setSelectedServices(prev => prev.filter(s => s.id !== service.id))}
//                         sx={{
//                           background: 'rgba(100, 26, 137, 0.2)',
//                           color: '#C084FC',
//                           border: '1px solid rgba(100, 26, 137, 0.5)',
//                           borderRadius: '4px',
//                         }}
//                       />
//                     ))}
//                   </Box>
//                 </Box>
//               )}
//             </Box>
//           );

//         default:
//           return null;
//       }
//     };

//     return (
//       <Dialog
//         open={openCreateBooking}
//         onClose={handleCloseCreateBooking}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "80vh",
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: "1px solid #334155",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600, color: textPrimary }}>
//             {actionType === 'edit' ? 'Edit Booking' : 'Create New Booking'}
//           </Typography>
//           <IconButton onClick={handleCloseCreateBooking} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 0 }}>
//           <Stepper activeStep={activeStep} sx={{ p: 3, borderBottom: '1px solid #334155' }}>
//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel>{label}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>

//           {renderStepContent()}
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: "1px solid #334155",
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={() => activeStep > 0 ? setActiveStep(activeStep - 1) : handleCloseCreateBooking()}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//             }}
//           >
//             {activeStep === 0 ? 'Cancel' : 'Back'}
//           </Button>

//           <Button
//             onClick={() => {
//               if (activeStep < steps.length - 1) {
//                 setActiveStep(activeStep + 1);
//               } else {
//                 // Handle booking completion
//                 console.log('Booking completed:', {
//                   user: userType === 'existing' ? selectedUser : newUserData,
//                   acCounts,
//                   selectedServices,
//                   bookingDetails
//                 });
//                 handleCloseCreateBooking();
//               }
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             {activeStep === steps.length - 1 ? 'Complete Booking' : 'Next'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* View Booking Details Dialog */}
//         <Dialog
//           open={openViewBooking}
//           onClose={handleCloseViewBooking}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white',
//               maxWidth: '1200px',
//             },
//           }}
//         >
//           <DialogContent sx={{ p: 0 }}>
//             {selectedBooking && (
//               <Box>
//                 {/* Header with Back button and Status */}
//                 <Box sx={{
//                   p: 3,
//                   borderBottom: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <IconButton
//                       onClick={handleCloseViewBooking}
//                       sx={{ color: '#CBD5E1' }}
//                     >
//                       <ArrowBack />
//                     </IconButton>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                       Booking Detail
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={`Status : ${selectedBooking.status}`}
//                     sx={{
//                       bgcolor: statusColors[selectedBooking.status]?.bg || '#F3F4F6',
//                       color: statusColors[selectedBooking.status]?.text || '#6B7280',
//                       fontWeight: 600,
//                       fontSize: '0.875rem',
//                       px: 2,
//                       py: 1,
//                     }}
//                   />
//                 </Box>

//                 {/* Main Content */}
//                 <Box sx={{ p: 3 }}>
//                   <Grid container spacing={3}>
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Customer Information
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Full Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.fullName || selectedBooking.userName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Contact Number
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.contactNumber || selectedBooking.userContact}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Customer Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.customerType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Date
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingDate}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Slot
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSlot}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Service Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.serviceAddress}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.address}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Show action buttons based on action type from enquiry page */}
//                     {actionType && (
//                       <Grid item xs={12}>
//                         <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                           <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                             Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                           </Typography>

//                           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                             {actionType === 'edit' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<Edit />}
//                                 onClick={() => {
//                                   handleCloseViewBooking();
//                                   setOpenCreateBooking(true);
//                                 }}
//                                 sx={{
//                                   bgcolor: '#F59E0B',
//                                   '&:hover': { bgcolor: '#D97706' }
//                                 }}
//                               >
//                                 Edit Booking
//                               </Button>
//                             )}

//                             {actionType === 'assign' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<PersonAdd />}
//                                 sx={{
//                                   bgcolor: '#22C55E',
//                                   '&:hover': { bgcolor: '#16A34A' }
//                                 }}
//                               >
//                                 Assign Technician
//                               </Button>
//                             )}

//                             <Button
//                               variant="contained"
//                               sx={{
//                                 bgcolor: '#3B82F6',
//                                 '&:hover': { bgcolor: '#2563EB' }
//                               }}
//                             >
//                               Save Changes
//                             </Button>
//                           </Box>
//                         </Paper>
//                       </Grid>
//                     )}
//                   </Grid>
//                 </Box>

//                 {/* Action Buttons */}
//                 <Box sx={{
//                   p: 3,
//                   borderTop: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'flex-end',
//                   gap: 2
//                 }}>
//                   <Button
//                     variant="outlined"
//                     startIcon={<Print />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Print
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<Share />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Share
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<FileDownload />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Download
//                   </Button>

//                   <Button
//                     variant="contained"
//                     onClick={handleCloseViewBooking}
//                     sx={{
//                       bgcolor: '#D6242F',
//                       '&:hover': {
//                         bgcolor: '#B91C1C'
//                       }
//                     }}
//                   >
//                     Close
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* Create Booking Dialog */}
//         {renderCreateBookingDialog()}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;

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
//   Divider,
//   CircularProgress,
//   Stepper,
//   Step,
//   StepLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Checkbox,
//   Tabs,
//   Tab,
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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
//   CalendarToday,
//   Schedule,
//   Person,
//   AccountCircle,
//   LocalOffer,
//   Comment,
//   Business,
//   Home,
//   Apartment,
//   Check,
//   ExpandMore,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // For the simple create booking dialog
//   const [openSimpleCreateDialog, setOpenSimpleCreateDialog] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "(319) 555-0115",
//     customerType: "HNI",
//     bookingDate: "12 November 2024",
//     bookingSlot: "First Half",
//     serviceAddress: "Office",
//     address: "2972 Westheimer Rd, Santa Ana, Illinois 85486",

//     serviceDetails: {
//       report: ["Window AC - 2", "Split AC - 5", "Cassette AC - 3"],
//       sterilization: ["Vrv/Vrf AC - 1", "Ducted AC - 3"],
//       gasCharging: ["Tower AC - 4", "Cassette AC - 3"],
//     },

//     invoice: {
//       billTo: "Mr. Rajesh Kumar",
//       phone: "+9198767 76834",
//       invoiceId: "#ACDOCK0098",
//       date: "12-Nov-2024",
//       items: [
//         { description: "Water Leakage Repair", quantity: "01", unitPrice: "3000.00", total: "3000.00" },
//         { description: "Gas Topup", quantity: "01", unitPrice: "9000.00", total: "9000.00" },
//         { description: "PCB Fault Repair", quantity: "01", unitPrice: "4000.00", total: "4000.00" },
//       ],
//       total: "16000.00",
//     },

//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",

//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Out Stand", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Gas Top UP", value: "12345" },
//       { name: "Jiri", value: "12345" },
//       { name: "Drain Pipe Soft", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Corecutting", value: "12345" },
//       { name: "Drain Pipe Hard", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   // State for simple create booking dialog
//   const [simpleBookingData, setSimpleBookingData] = useState({
//     userType: 'existing',
//     existingUser: '',
//     fullName: '',
//     phone: '',
//     email: '',
//     userCategory: 'Regular',

//     serviceCategory: 'ALL SERVICES',

//     bookingDate: '',
//     bookingSlot: 'FIRST HALF',

//     // Service options
//     allServices: [
//       { id: 1, name: 'STERILIZATION', selected: false },
//       { id: 2, name: 'REPAIR', selected: false },
//       { id: 3, name: 'INSTALLATION', selected: false },
//       { id: 4, name: 'COMPRESSOR', selected: false },
//       { id: 5, name: 'GAS CHARGING', selected: false },
//       { id: 6, name: 'COMMERCIAL AC', selected: false },
//       { id: 7, name: 'AMC', selected: false },
//       { id: 8, name: 'COPPER PIPING', selected: false },
//       { id: 9, name: 'OTHER', selected: false },
//     ],
//   });

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state && location.state.fromEnquiryPage) {
//       const { enquiryData, action, createNew } = location.state;

//       console.log('Received from enquiry page:', { enquiryData, action, createNew });

//       if (createNew) {
//         // Open create booking dialog (simple version)
//         setOpenSimpleCreateDialog(true);
//       } else if (enquiryData && action) {
//         // Set enquiry data and open appropriate modal
//         setEnquiryData(enquiryData);
//         setActionType(action);

//         // Find the booking from mock data that matches the enquiry
//         const matchingBooking = mockBookings.find(b => 
//           b.userName === enquiryData.userName || 
//           b.bookingId === enquiryData.bookingId
//         );

//         if (matchingBooking) {
//           // Combine enquiry data with mock booking detail
//           const combinedData = {
//             ...mockBookingDetail,
//             ...matchingBooking,
//             ...enquiryData
//           };
//           setSelectedBooking(combinedData);
//         } else {
//           // Use mock data with enquiry data
//           setSelectedBooking({
//             ...mockBookingDetail,
//             ...enquiryData
//           });
//         }

//         // Open view booking dialog
//         setOpenViewBooking(true);

//         // Clear the location state to prevent reopening on refresh
//         navigate('/bookings', { replace: true, state: {} });
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCreateBooking = () => {
//     setOpenSimpleCreateDialog(true);
//   };

//   const handleCloseSimpleCreateDialog = () => {
//     setOpenSimpleCreateDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   // Get current date in dd-mm-yyyy format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Simple Create Booking Dialog
//   const renderSimpleCreateBookingDialog = () => {
//     const textPrimary = "#fff";
//     const textSecondary = "#94A3B8";

//     const handleServiceClick = (serviceId) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         allServices: prev.allServices.map(service => 
//           service.id === serviceId 
//             ? { ...service, selected: !service.selected }
//             : service
//         )
//       }));
//     };

//     const handleUserTypeChange = (type) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         userType: type
//       }));
//     };

//     const handleBookingSlotChange = (slot) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         bookingSlot: slot
//       }));
//     };

//     const handleServiceCategoryChange = (category) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         serviceCategory: category
//       }));
//     };

//     return (
//       <Dialog
//         open={openSimpleCreateDialog}
//         onClose={handleCloseSimpleCreateDialog}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: "1px solid #334155",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Create Booking
//           </Typography>
//           <IconButton onClick={handleCloseSimpleCreateDialog} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           {/* User Type Selection */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               User Type
//             </Typography>
//             <Box sx={{ display: 'flex', gap: 2 }}>
//               <Button
//                 fullWidth
//                 variant={simpleBookingData.userType === 'existing' ? 'contained' : 'outlined'}
//                 onClick={() => handleUserTypeChange('existing')}
//                 sx={{
//                   background: simpleBookingData.userType === 'existing' ? '#641A89' : 'transparent',
//                   color: simpleBookingData.userType === 'existing' ? textPrimary : textSecondary,
//                   border: '1px solid',
//                   borderColor: simpleBookingData.userType === 'existing' ? '#641A89' : '#334155',
//                   borderRadius: "8px",
//                   textTransform: 'none',
//                   fontSize: 14,
//                   py: 1.5,
//                   '&:hover': {
//                     background: simpleBookingData.userType === 'existing' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     borderColor: simpleBookingData.userType === 'existing' ? '#7B2CBF' : '#475569'
//                   }
//                 }}
//               >
//                 Existing User
//               </Button>
//               <Button
//                 fullWidth
//                 variant={simpleBookingData.userType === 'new' ? 'contained' : 'outlined'}
//                 onClick={() => handleUserTypeChange('new')}
//                 sx={{
//                   background: simpleBookingData.userType === 'new' ? '#641A89' : 'transparent',
//                   color: simpleBookingData.userType === 'new' ? textPrimary : textSecondary,
//                   border: '1px solid',
//                   borderColor: simpleBookingData.userType === 'new' ? '#641A89' : '#334155',
//                   borderRadius: "8px",
//                   textTransform: 'none',
//                   fontSize: 14,
//                   py: 1.5,
//                   '&:hover': {
//                     background: simpleBookingData.userType === 'new' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     borderColor: simpleBookingData.userType === 'new' ? '#7B2CBF' : '#475569'
//                   }
//                 }}
//               >
//                 + New User
//               </Button>
//             </Box>

//             {/* User Details based on selection */}
//             {simpleBookingData.userType === 'existing' ? (
//               <Box sx={{ mt: 3 }}>
//                 <TextField
//                   fullWidth
//                   placeholder="Search existing user..."
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "8px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Search sx={{ color: textSecondary }} />
//                       </InputAdornment>
//                     ),
//                     sx: { height: "48px" }
//                   }}
//                 />
//               </Box>
//             ) : (
//               <Grid container spacing={2} sx={{ mt: 2 }}>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Full Name"
//                     value={simpleBookingData.fullName}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Phone Number"
//                     value={simpleBookingData.phone}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, phone: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Email Address"
//                     value={simpleBookingData.email}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, email: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth>
//                     <Select
//                       value={simpleBookingData.userCategory}
//                       onChange={(e) => setSimpleBookingData(prev => ({ ...prev, userCategory: e.target.value }))}
//                       sx={{
//                         height: "48px",
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#475569'
//                         },
//                       }}
//                     >
//                       <MenuItem value="Regular">Regular</MenuItem>
//                       <MenuItem value="HNI">HNI</MenuItem>
//                       <MenuItem value="VIP">VIP</MenuItem>
//                       <MenuItem value="SME">SME</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Grid>
//               </Grid>
//             )}
//           </Box>

//           {/* All Services Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               All Services
//             </Typography>

//             {/* Service Category Pills */}
//             <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
//               {['ALL SERVICES', 'MAINTENANCE', 'REPAIR', 'INSTALLATION', 'COMMERCIAL'].map((category) => (
//                 <Chip
//                   key={category}
//                   label={category}
//                   onClick={() => handleServiceCategoryChange(category)}
//                   sx={{
//                     background: simpleBookingData.serviceCategory === category ? '#641A89' : '#0F172A',
//                     color: simpleBookingData.serviceCategory === category ? textPrimary : textSecondary,
//                     border: '1px solid',
//                     borderColor: simpleBookingData.serviceCategory === category ? '#641A89' : '#334155',
//                     borderRadius: '20px',
//                     fontWeight: 500,
//                     fontSize: 13,
//                     px: 2,
//                     py: 1,
//                     '&:hover': {
//                       background: simpleBookingData.serviceCategory === category ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     }
//                   }}
//                 />
//               ))}
//             </Box>

//             {/* Service Grid */}
//             <Grid container spacing={1.5}>
//               {simpleBookingData.allServices.map((service) => (
//                 <Grid item xs={6} sm={4} key={service.id}>
//                   <Box
//                     onClick={() => handleServiceClick(service.id)}
//                     sx={{
//                       p: 2,
//                       background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#0F172A',
//                       border: '1px solid',
//                       borderColor: service.selected ? '#641A89' : '#334155',
//                       borderRadius: '8px',
//                       cursor: 'pointer',
//                       display: 'flex',
//                       flexDirection: 'column',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       minHeight: '80px',
//                       textAlign: 'center',
//                       '&:hover': {
//                         background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                       }
//                     }}
//                   >
//                     <Typography 
//                       sx={{ 
//                         color: service.selected ? '#C084FC' : textPrimary,
//                         fontSize: 12,
//                         fontWeight: 600,
//                         textAlign: 'center',
//                         lineHeight: 1.2
//                       }}
//                     >
//                       {service.name}
//                     </Typography>
//                     {service.selected && (
//                       <Check sx={{ color: '#22C55E', fontSize: 16, mt: 0.5 }} />
//                     )}
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>

//           {/* Booking Date and Slot */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               Booking Date & Slot
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   placeholder="Booking Date"
//                   value={simpleBookingData.bookingDate || getCurrentDate()}
//                   onChange={(e) => setSimpleBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "8px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "48px" }
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} md={6}>
//                 <Box sx={{ display: 'flex', gap: 2 }}>
//                   <Button
//                     fullWidth
//                     variant={simpleBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('FIRST HALF')}
//                     sx={{
//                       background: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                       color: simpleBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                       borderRadius: "8px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1.5,
//                       '&:hover': {
//                         background: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     FIRST HALF
//                   </Button>
//                   <Button
//                     fullWidth
//                     variant={simpleBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('SECOND HALF')}
//                     sx={{
//                       background: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                       color: simpleBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                       borderRadius: "8px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1.5,
//                       '&:hover': {
//                         background: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     SECOND HALF
//                   </Button>
//                 </Box>
//               </Grid>
//             </Grid>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: "1px solid #334155",
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={handleCloseSimpleCreateDialog}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             onClick={() => {
//               // Save booking logic here
//               console.log('Simple booking data:', simpleBookingData);

//               // Get selected services
//               const selectedServices = simpleBookingData.allServices
//                 .filter(service => service.selected)
//                 .map(service => service.name);

//               console.log('Selected services:', selectedServices);

//               // Close dialog and show success message
//               handleCloseSimpleCreateDialog();

//               // You can add success toast/notification here
//               alert('Booking created successfully!');
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* View Booking Details Dialog */}
//         <Dialog
//           open={openViewBooking}
//           onClose={handleCloseViewBooking}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: {
//               borderRadius: 2,
//               bgcolor: '#1E293B',
//               color: 'white',
//               maxWidth: '1200px',
//             },
//           }}
//         >
//           <DialogContent sx={{ p: 0 }}>
//             {selectedBooking && (
//               <Box>
//                 {/* Header with Back button and Status */}
//                 <Box sx={{
//                   p: 3,
//                   borderBottom: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   alignItems: 'center'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <IconButton
//                       onClick={handleCloseViewBooking}
//                       sx={{ color: '#CBD5E1' }}
//                     >
//                       <ArrowBack />
//                     </IconButton>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                       Booking Detail
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={`Status : ${selectedBooking.status}`}
//                     sx={{
//                       bgcolor: statusColors[selectedBooking.status]?.bg || '#F3F4F6',
//                       color: statusColors[selectedBooking.status]?.text || '#6B7280',
//                       fontWeight: 600,
//                       fontSize: '0.875rem',
//                       px: 2,
//                       py: 1,
//                     }}
//                   />
//                 </Box>

//                 {/* Main Content */}
//                 <Box sx={{ p: 3 }}>
//                   <Grid container spacing={3}>
//                     <Grid item xs={12}>
//                       <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                         <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                           Customer Information
//                         </Typography>

//                         <Grid container spacing={2}>
//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Full Name
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.fullName || selectedBooking.userName}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Contact Number
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.contactNumber || selectedBooking.userContact}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Customer Type
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.customerType}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Date
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingDate}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Booking Slot
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.bookingSlot}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Service Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.serviceAddress}
//                               </Typography>
//                             </Box>
//                           </Grid>

//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 0.5 }}>
//                                 Address
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
//                                 {selectedBooking.address}
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Paper>
//                     </Grid>

//                     {/* Show action buttons based on action type from enquiry page */}
//                     {actionType && (
//                       <Grid item xs={12}>
//                         <Paper sx={{ p: 3, borderRadius: 2, border: '1px solid #334155', bgcolor: '#0F172A' }}>
//                           <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#CBD5E1', pb: 2, borderBottom: '1px solid #334155' }}>
//                             Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                           </Typography>

//                           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                             {actionType === 'edit' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<Edit />}
//                                 onClick={() => {
//                                   handleCloseViewBooking();
//                                   setOpenSimpleCreateDialog(true);
//                                 }}
//                                 sx={{
//                                   bgcolor: '#F59E0B',
//                                   '&:hover': { bgcolor: '#D97706' }
//                                 }}
//                               >
//                                 Edit Booking
//                               </Button>
//                             )}

//                             {actionType === 'assign' && (
//                               <Button
//                                 variant="contained"
//                                 startIcon={<PersonAdd />}
//                                 sx={{
//                                   bgcolor: '#22C55E',
//                                   '&:hover': { bgcolor: '#16A34A' }
//                                 }}
//                               >
//                                 Assign Technician
//                               </Button>
//                             )}

//                             <Button
//                               variant="contained"
//                               sx={{
//                                 bgcolor: '#3B82F6',
//                                 '&:hover': { bgcolor: '#2563EB' }
//                               }}
//                             >
//                               Save Changes
//                             </Button>
//                           </Box>
//                         </Paper>
//                       </Grid>
//                     )}
//                   </Grid>
//                 </Box>

//                 {/* Action Buttons */}
//                 <Box sx={{
//                   p: 3,
//                   borderTop: '1px solid #334155',
//                   display: 'flex',
//                   justifyContent: 'flex-end',
//                   gap: 2
//                 }}>
//                   <Button
//                     variant="outlined"
//                     startIcon={<Print />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Print
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<Share />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Share
//                   </Button>

//                   <Button
//                     variant="outlined"
//                     startIcon={<FileDownload />}
//                     sx={{
//                       color: '#CBD5E1',
//                       borderColor: '#334155',
//                       '&:hover': {
//                         borderColor: '#475569',
//                         bgcolor: '#1E293B'
//                       }
//                     }}
//                   >
//                     Download
//                   </Button>

//                   <Button
//                     variant="contained"
//                     onClick={handleCloseViewBooking}
//                     sx={{
//                       bgcolor: '#D6242F',
//                       '&:hover': {
//                         bgcolor: '#B91C1C'
//                       }
//                     }}
//                   >
//                     Close
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* Simple Create Booking Dialog */}
//         {renderSimpleCreateBookingDialog()}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;

// // components/pages/BookingPage.jsx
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
//   Divider,
//   CircularProgress,
//   Tabs,
//   Tab,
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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
//   CalendarToday,
//   Schedule,
//   Person,
//   AccountCircle,
//   LocalOffer,
//   Comment,
//   Business,
//   Home,
//   Apartment,
//   Check,
//   ExpandMore,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// // Constants for styling
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // For the simple create booking dialog
//   const [openSimpleCreateDialog, setOpenSimpleCreateDialog] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details matching the images
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "+91 8838949908",
//     customerType: "Retail",
//     bookingDate: "16 December 2025",
//     bookingSlot: "FIRST HALF",
//     serviceAddress: "HOME",
//     address: "111, new road, hospital, indore, mp. 452010",

//     // Service Details
//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",
//     sterilization: "SPUTAC - 1",

//     // Parts
//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Drain Pipe (Soft)", value: "12345" },
//       { name: "Drain Pipe (Hard)", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Gas Top-Up", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "Outdoor Stand", value: "12345" },
//       { name: "Jin", value: "12345" },
//       { name: "Core Cutting", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     // Workshop & Payment
//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     // Remark
//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   // State for simple create booking dialog
//   const [simpleBookingData, setSimpleBookingData] = useState({
//     userType: 'existing',
//     existingUser: '',
//     fullName: '',
//     phone: '',
//     email: '',
//     userCategory: 'Regular',

//     serviceCategory: 'ALL SERVICES',

//     bookingDate: '',
//     bookingSlot: 'FIRST HALF',

//     // Service options
//     allServices: [
//       { id: 1, name: 'STERILIZATION', selected: false },
//       { id: 2, name: 'REPAIR', selected: false },
//       { id: 3, name: 'INSTALLATION', selected: false },
//       { id: 4, name: 'COMPRESSOR', selected: false },
//       { id: 5, name: 'GAS CHARGING', selected: false },
//       { id: 6, name: 'COMMERCIAL AC', selected: false },
//       { id: 7, name: 'AMC', selected: false },
//       { id: 8, name: 'COPPER PIPING', selected: false },
//       { id: 9, name: 'OTHER', selected: false },
//     ],
//   });

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state && location.state.fromEnquiryPage) {
//       const { enquiryData, action, createNew } = location.state;

//       console.log('Received from enquiry page:', { enquiryData, action, createNew });

//       if (createNew) {
//         // Open create booking dialog (simple version)
//         setOpenSimpleCreateDialog(true);
//       } else if (enquiryData && action) {
//         // Set enquiry data and open appropriate modal
//         setEnquiryData(enquiryData);
//         setActionType(action);

//         // Find the booking from mock data that matches the enquiry
//         const matchingBooking = mockBookings.find(b => 
//           b.userName === enquiryData.userName || 
//           b.bookingId === enquiryData.bookingId
//         );

//         if (matchingBooking) {
//           // Combine enquiry data with mock booking detail
//           const combinedData = {
//             ...mockBookingDetail,
//             ...matchingBooking,
//             ...enquiryData
//           };
//           setSelectedBooking(combinedData);
//         } else {
//           // Use mock data with enquiry data
//           setSelectedBooking({
//             ...mockBookingDetail,
//             ...enquiryData
//           });
//         }

//         // Open view booking dialog
//         setOpenViewBooking(true);

//         // Clear the location state to prevent reopening on refresh
//         navigate('/bookings', { replace: true, state: {} });
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCreateBooking = () => {
//     setOpenSimpleCreateDialog(true);
//   };

//   const handleCloseSimpleCreateDialog = () => {
//     setOpenSimpleCreateDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   // Get current date in dd-mm-yyyy format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // View Booking Dialog Component
//   const ViewBookingDialog = ({ open, onClose, booking }) => {
//     if (!booking) return null;

//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="xl"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Booking Details
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 0 }}>
//           {/* Main Content matching the image layout */}
//           <Box sx={{ p: 3 }}>
//             {/* Customer Details Section - Matching first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Customer Detail
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Full Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.fullName || booking.userName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Contact Number
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.contactNumber || booking.userContact}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Customer Type
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.customerType}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Date
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingDate}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Slot
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Service Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.serviceAddress}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       minHeight: "52px"
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.address}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Service Details Section - Matching second image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Service Detail
//               </Typography>

//               {/* Sterilization Section */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   STERILIZATION
//                 </Typography>
//                 <Box sx={{
//                   p: 2,
//                   background: "#1E293B",
//                   borderRadius: "6px",
//                   border: border,
//                   display: 'inline-block'
//                 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                     {booking.sterilization || "SPUTAC - 1"}
//                   </Typography>
//                 </Box>
//               </Box>

//               {/* Divider */}
//               <Divider sx={{ borderColor: '#334155', my: 3 }} />

//               {/* Service Table */}
//               <Box sx={{ 
//                 background: "#1E293B",
//                 borderRadius: "8px",
//                 border: border,
//                 overflow: 'hidden',
//                 mb: 3
//               }}>
//                 <Table>
//                   <TableBody>
//                     {/* First Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Booking Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         {booking.bookingService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Brand
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, width: '25%' }}>
//                         {booking.brand}
//                       </TableCell>
//                     </TableRow>

//                     {/* Second Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Booking Sub-Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.bookingSubService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         AC Type
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.acType}
//                       </TableCell>
//                     </TableRow>

//                     {/* Third Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Inverter
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.inverter}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Star Rating
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.starRating}
//                       </TableCell>
//                     </TableRow>

//                     {/* Fourth Row */}
//                     <TableRow>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Tr
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.tr}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Number of ACs
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.numberOfACs}
//                       </TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </Box>

//               {/* Parts Grid - Matching the 3x4 grid from image */}
//               <Grid container spacing={2}>
//                 {/* First Row */}
//                 {[
//                   { name: "Copper Pipe", value: "12345" },
//                   { name: "Cable", value: "12345" },
//                   { name: "Drain Pipe (Soft)", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Second Row */}
//                 {[
//                   { name: "Drain Pipe (Hard)", value: "12345" },
//                   { name: "Gas Charging", value: "12345" },
//                   { name: "Gas Top-Up", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Third Row */}
//                 {[
//                   { name: "Capacitor", value: "12345" },
//                   { name: "Contactor", value: "12345" },
//                   { name: "Outdoor Stand", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Fourth Row */}
//                 {[
//                   { name: "Jin", value: "12345" },
//                   { name: "Core Cutting", value: "12345" },
//                   { name: "No2", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>

//             {/* Workshop and Payment Section - From first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Workshop & Payment Details
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Taken to Workshop
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partTakenToWorkshop}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Amount Paid
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.amountPaid}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Payment Mode
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.paymentMode}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Remarks Section */}
//             <Box>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Remarks
//               </Typography>

//               <Box sx={{
//                 p: 3,
//                 background: "#1E293B",
//                 borderRadius: "6px",
//                 border: border,
//                 minHeight: "100px"
//               }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>
//                   {booking.remark}
//                 </Typography>
//               </Box>
//             </Box>

//             {/* Show action buttons based on action type from enquiry page */}
//             {actionType && (
//               <Box sx={{ mt: 4, pt: 3, borderTop: border }}>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 3
//                 }}>
//                   Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                 </Typography>

//                 <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                   {actionType === 'edit' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<Edit />}
//                       onClick={() => {
//                         onClose();
//                         setOpenSimpleCreateDialog(true);
//                       }}
//                       sx={{
//                         bgcolor: '#F59E0B',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#D97706' }
//                       }}
//                     >
//                       Edit Booking
//                     </Button>
//                   )}

//                   {actionType === 'assign' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<PersonAdd />}
//                       sx={{
//                         bgcolor: '#22C55E',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#16A34A' }
//                       }}
//                     >
//                       Assign Technician
//                     </Button>
//                   )}

//                   <Button
//                     variant="contained"
//                     sx={{
//                       bgcolor: '#3B82F6',
//                       textTransform: 'none',
//                       '&:hover': { bgcolor: '#2563EB' }
//                     }}
//                   >
//                     Save Changes
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={onClose}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Close
//           </Button>

//           <Button
//             startIcon={<Print />}
//             sx={{
//               color: textPrimary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               background: "#1E293B",
//               '&:hover': {
//                 background: "#334155"
//               }
//             }}
//           >
//             Print
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // Simple Create Booking Dialog
//   const renderSimpleCreateBookingDialog = () => {
//     const handleServiceClick = (serviceId) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         allServices: prev.allServices.map(service => 
//           service.id === serviceId 
//             ? { ...service, selected: !service.selected }
//             : service
//         )
//       }));
//     };

//     const handleUserTypeChange = (type) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         userType: type
//       }));
//     };

//     const handleBookingSlotChange = (slot) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         bookingSlot: slot
//       }));
//     };

//     const handleServiceCategoryChange = (category) => {
//       setSimpleBookingData(prev => ({
//         ...prev,
//         serviceCategory: category
//       }));
//     };

//     return (
//       <Dialog
//         open={openSimpleCreateDialog}
//         onClose={handleCloseSimpleCreateDialog}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: "1px solid #334155",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Create Booking
//           </Typography>
//           <IconButton onClick={handleCloseSimpleCreateDialog} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           {/* User Type Selection */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               User Type
//             </Typography>
//             <Box sx={{ display: 'flex', gap: 2 }}>
//               <Button
//                 fullWidth
//                 variant={simpleBookingData.userType === 'existing' ? 'contained' : 'outlined'}
//                 onClick={() => handleUserTypeChange('existing')}
//                 sx={{
//                   background: simpleBookingData.userType === 'existing' ? '#641A89' : 'transparent',
//                   color: simpleBookingData.userType === 'existing' ? textPrimary : textSecondary,
//                   border: '1px solid',
//                   borderColor: simpleBookingData.userType === 'existing' ? '#641A89' : '#334155',
//                   borderRadius: "8px",
//                   textTransform: 'none',
//                   fontSize: 14,
//                   py: 1.5,
//                   '&:hover': {
//                     background: simpleBookingData.userType === 'existing' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     borderColor: simpleBookingData.userType === 'existing' ? '#7B2CBF' : '#475569'
//                   }
//                 }}
//               >
//                 Existing User
//               </Button>
//               <Button
//                 fullWidth
//                 variant={simpleBookingData.userType === 'new' ? 'contained' : 'outlined'}
//                 onClick={() => handleUserTypeChange('new')}
//                 sx={{
//                   background: simpleBookingData.userType === 'new' ? '#641A89' : 'transparent',
//                   color: simpleBookingData.userType === 'new' ? textPrimary : textSecondary,
//                   border: '1px solid',
//                   borderColor: simpleBookingData.userType === 'new' ? '#641A89' : '#334155',
//                   borderRadius: "8px",
//                   textTransform: 'none',
//                   fontSize: 14,
//                   py: 1.5,
//                   '&:hover': {
//                     background: simpleBookingData.userType === 'new' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     borderColor: simpleBookingData.userType === 'new' ? '#7B2CBF' : '#475569'
//                   }
//                 }}
//               >
//                 + New User
//               </Button>
//             </Box>

//             {/* User Details based on selection */}
//             {simpleBookingData.userType === 'existing' ? (
//               <Box sx={{ mt: 3 }}>
//                 <TextField
//                   fullWidth
//                   placeholder="Search existing user..."
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "8px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Search sx={{ color: textSecondary }} />
//                       </InputAdornment>
//                     ),
//                     sx: { height: "48px" }
//                   }}
//                 />
//               </Box>
//             ) : (
//               <Grid container spacing={2} sx={{ mt: 2 }}>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Full Name"
//                     value={simpleBookingData.fullName}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Phone Number"
//                     value={simpleBookingData.phone}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, phone: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     placeholder="Email Address"
//                     value={simpleBookingData.email}
//                     onChange={(e) => setSimpleBookingData(prev => ({ ...prev, email: e.target.value }))}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       sx: { height: "48px" }
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth>
//                     <Select
//                       value={simpleBookingData.userCategory}
//                       onChange={(e) => setSimpleBookingData(prev => ({ ...prev, userCategory: e.target.value }))}
//                       sx={{
//                         height: "48px",
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "8px",
//                         '& .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#475569'
//                         },
//                       }}
//                     >
//                       <MenuItem value="Regular">Regular</MenuItem>
//                       <MenuItem value="HNI">HNI</MenuItem>
//                       <MenuItem value="VIP">VIP</MenuItem>
//                       <MenuItem value="SME">SME</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Grid>
//               </Grid>
//             )}
//           </Box>

//           {/* All Services Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               All Services
//             </Typography>

//             {/* Service Category Pills */}
//             <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
//               {['ALL SERVICES', 'MAINTENANCE', 'REPAIR', 'INSTALLATION', 'COMMERCIAL'].map((category) => (
//                 <Chip
//                   key={category}
//                   label={category}
//                   onClick={() => handleServiceCategoryChange(category)}
//                   sx={{
//                     background: simpleBookingData.serviceCategory === category ? '#641A89' : '#0F172A',
//                     color: simpleBookingData.serviceCategory === category ? textPrimary : textSecondary,
//                     border: '1px solid',
//                     borderColor: simpleBookingData.serviceCategory === category ? '#641A89' : '#334155',
//                     borderRadius: '20px',
//                     fontWeight: 500,
//                     fontSize: 13,
//                     px: 2,
//                     py: 1,
//                     '&:hover': {
//                       background: simpleBookingData.serviceCategory === category ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                     }
//                   }}
//                 />
//               ))}
//             </Box>

//             {/* Service Grid */}
//             <Grid container spacing={1.5}>
//               {simpleBookingData.allServices.map((service) => (
//                 <Grid item xs={6} sm={4} key={service.id}>
//                   <Box
//                     onClick={() => handleServiceClick(service.id)}
//                     sx={{
//                       p: 2,
//                       background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#0F172A',
//                       border: '1px solid',
//                       borderColor: service.selected ? '#641A89' : '#334155',
//                       borderRadius: '8px',
//                       cursor: 'pointer',
//                       display: 'flex',
//                       flexDirection: 'column',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       minHeight: '80px',
//                       textAlign: 'center',
//                       '&:hover': {
//                         background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                       }
//                     }}
//                   >
//                     <Typography 
//                       sx={{ 
//                         color: service.selected ? '#C084FC' : textPrimary,
//                         fontSize: 12,
//                         fontWeight: 600,
//                         textAlign: 'center',
//                         lineHeight: 1.2
//                       }}
//                     >
//                       {service.name}
//                     </Typography>
//                     {service.selected && (
//                       <Check sx={{ color: '#22C55E', fontSize: 16, mt: 0.5 }} />
//                     )}
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>

//           {/* Booking Date and Slot */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
//               Booking Date & Slot
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   placeholder="Booking Date"
//                   value={simpleBookingData.bookingDate || getCurrentDate()}
//                   onChange={(e) => setSimpleBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "8px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "48px" }
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} md={6}>
//                 <Box sx={{ display: 'flex', gap: 2 }}>
//                   <Button
//                     fullWidth
//                     variant={simpleBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('FIRST HALF')}
//                     sx={{
//                       background: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                       color: simpleBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                       borderRadius: "8px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1.5,
//                       '&:hover': {
//                         background: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: simpleBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     FIRST HALF
//                   </Button>
//                   <Button
//                     fullWidth
//                     variant={simpleBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('SECOND HALF')}
//                     sx={{
//                       background: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                       color: simpleBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                       borderRadius: "8px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1.5,
//                       '&:hover': {
//                         background: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: simpleBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     SECOND HALF
//                   </Button>
//                 </Box>
//               </Grid>
//             </Grid>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: "1px solid #334155",
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={handleCloseSimpleCreateDialog}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             onClick={() => {
//               // Save booking logic here
//               console.log('Simple booking data:', simpleBookingData);

//               // Get selected services
//               const selectedServices = simpleBookingData.allServices
//                 .filter(service => service.selected)
//                 .map(service => service.name);

//               console.log('Selected services:', selectedServices);

//               // Close dialog and show success message
//               handleCloseSimpleCreateDialog();

//               // You can add success toast/notification here
//               alert('Booking created successfully!');
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* View Booking Dialog */}
//         {selectedBooking && (
//           <ViewBookingDialog
//             open={openViewBooking}
//             onClose={handleCloseViewBooking}
//             booking={selectedBooking}
//           />
//         )}

//         {/* Simple Create Booking Dialog */}
//         {renderSimpleCreateBookingDialog()}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;

// // components/pages/BookingPage.jsx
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
//   Divider,
//   CircularProgress,
//   Tabs,
//   Tab,
//   Checkbox,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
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
//   ArrowBack,
//   Print,
//   Share,
//   FileDownload,
//   CalendarToday,
//   Schedule,
//   Person,
//   AccountCircle,
//   LocalOffer,
//   Comment,
//   Business,
//   Home,
//   Apartment,
//   Check,
//   ExpandMore,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// // Constants for styling
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // For the simple create booking dialog
//   const [openSimpleCreateDialog, setOpenSimpleCreateDialog] = useState(false);
//   const [openEditBookingDialog, setOpenEditBookingDialog] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details matching the images
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "+91 8838949908",
//     email: "N/A",
//     customerType: "Retail",
//     bookingDate: "16-12-2025",
//     bookingSlot: "FIRST HALF",
//     serviceAddress: "HOME",
//     address: "111, new road, hospital, indore, mp. 452010",

//     // Service Details
//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",
//     sterilization: "SPUTAC - 1",

//     // Parts
//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Drain Pipe (Soft)", value: "12345" },
//       { name: "Drain Pipe (Hard)", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Gas Top-Up", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "Outdoor Stand", value: "12345" },
//       { name: "Jin", value: "12345" },
//       { name: "Core Cutting", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     // Workshop & Payment
//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     // Remark
//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   // State for edit booking dialog matching the image
//   const [editBookingData, setEditBookingData] = useState({
//     fullName: "sachin",
//     contactNumber: "8839849908",
//     email: "N/A",
//     customerType: "RETAIL",

//     // Services
//     services: [
//       { id: 1, name: "STERILIZATION", selected: true },
//       { id: 2, name: "AMC", selected: false },
//       { id: 3, name: "REPAIR", selected: false },
//       { id: 4, name: "INSTALLATION", selected: false },
//       { id: 5, name: "OTHER", selected: false },
//       { id: 6, name: "COMPRESSOR", selected: false },
//       { id: 7, name: "GAS CHARGING", selected: false },
//       { id: 8, name: "COMMERCIAL AC", selected: false },
//     ],

//     sterilizationDetail: "SPLIT AC - 1",
//     bookingDate: "16-12-2025",
//     serviceAddress: "111, NEW ROAD, INDORE",
//     landmark: "HOSPITAL",
//     state: "MP",
//     pincode: "452010",
//     bookingSlot: "FIRST HALF",

//     // Address type
//     addressType: "Home",
//   });

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state && location.state.fromEnquiryPage) {
//       const { enquiryData, action, createNew } = location.state;

//       console.log('Received from enquiry page:', { enquiryData, action, createNew });

//       if (createNew) {
//         // Open create booking dialog (simple version)
//         setOpenSimpleCreateDialog(true);
//       } else if (enquiryData && action) {
//         // Set enquiry data and open appropriate modal
//         setEnquiryData(enquiryData);
//         setActionType(action);

//         // Find the booking from mock data that matches the enquiry
//         const matchingBooking = mockBookings.find(b => 
//           b.userName === enquiryData.userName || 
//           b.bookingId === enquiryData.bookingId
//         );

//         if (matchingBooking) {
//           // Combine enquiry data with mock booking detail
//           const combinedData = {
//             ...mockBookingDetail,
//             ...matchingBooking,
//             ...enquiryData
//           };
//           setSelectedBooking(combinedData);

//           // If action is edit, open edit dialog directly
//           if (action === 'edit') {
//             setOpenViewBooking(false);
//             setOpenEditBookingDialog(true);
//           } else {
//             setOpenViewBooking(true);
//           }
//         } else {
//           // Use mock data with enquiry data
//           setSelectedBooking({
//             ...mockBookingDetail,
//             ...enquiryData
//           });

//           // If action is edit, open edit dialog directly
//           if (action === 'edit') {
//             setOpenViewBooking(false);
//             setOpenEditBookingDialog(true);
//           } else {
//             setOpenViewBooking(true);
//           }
//         }

//         // Clear the location state to prevent reopening on refresh
//         navigate('/bookings', { replace: true, state: {} });
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCreateBooking = () => {
//     setOpenSimpleCreateDialog(true);
//   };

//   const handleCloseSimpleCreateDialog = () => {
//     setOpenSimpleCreateDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseEditBookingDialog = () => {
//     setOpenEditBookingDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   // Get current date in dd-mm-yyyy format
//   const getCurrentDate = () => {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Handle service click in edit dialog
//   const handleServiceClick = (serviceId) => {
//     setEditBookingData(prev => ({
//       ...prev,
//       services: prev.services.map(service => 
//         service.id === serviceId 
//           ? { ...service, selected: !service.selected }
//           : service
//       )
//     }));
//   };

//   // Handle address type change
//   const handleAddressTypeChange = (type) => {
//     setEditBookingData(prev => ({
//       ...prev,
//       addressType: type
//     }));
//   };

//   // Handle booking slot change
//   const handleBookingSlotChange = (slot) => {
//     setEditBookingData(prev => ({
//       ...prev,
//       bookingSlot: slot
//     }));
//   };

//   // Edit Booking Dialog Component - Matching the image exactly
//   const EditBookingDialog = ({ open, onClose }) => {
//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Edit Booking
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           {/* Customer Information - Top Section */}
//           <Grid container spacing={2} sx={{ mb: 4 }}>
//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.fullName}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.contactNumber}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.email}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, email: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.customerType}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, customerType: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>
//           </Grid>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* All Services Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 16, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               All Services
//             </Typography>

//             {/* Services Grid - 2x4 layout */}
//             <Grid container spacing={2}>
//               {editBookingData.services.map((service) => (
//                 <Grid item xs={6} sm={4} md={3} key={service.id}>
//                   <Box
//                     onClick={() => handleServiceClick(service.id)}
//                     sx={{
//                       p: 2,
//                       background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
//                       border: '1px solid',
//                       borderColor: service.selected ? '#641A89' : '#334155',
//                       borderRadius: '8px',
//                       cursor: 'pointer',
//                       display: 'flex',
//                       flexDirection: 'column',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       minHeight: '80px',
//                       textAlign: 'center',
//                       position: 'relative',
//                       '&:hover': {
//                         background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                       }
//                     }}
//                   >
//                     <Typography 
//                       sx={{ 
//                         color: service.selected ? '#C084FC' : textPrimary,
//                         fontSize: 12,
//                         fontWeight: 600,
//                         textAlign: 'center',
//                         lineHeight: 1.2
//                       }}
//                     >
//                       {service.name}
//                     </Typography>
//                     {service.selected && (
//                       <Box sx={{
//                         position: 'absolute',
//                         top: 4,
//                         right: 4,
//                         width: 20,
//                         height: 20,
//                         borderRadius: '50%',
//                         background: '#22C55E',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center'
//                       }}>
//                         <Check sx={{ color: 'white', fontSize: 14 }} />
//                       </Box>
//                     )}
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* Sterilization Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 16, 
//               fontWeight: 600,
//               mb: 2
//             }}>
//               STERILIZATION
//             </Typography>
//             <TextField
//               fullWidth
//               value={editBookingData.sterilizationDetail}
//               onChange={(e) => setEditBookingData(prev => ({ ...prev, sterilizationDetail: e.target.value }))}
//               sx={{
//                 '& .MuiOutlinedInput-root': {
//                   color: textPrimary,
//                   background: "#1E293B",
//                   borderRadius: "6px",
//                   '& fieldset': {
//                     borderColor: '#334155'
//                   },
//                   '&:hover fieldset': {
//                     borderColor: '#475569'
//                   },
//                 },
//                 maxWidth: '300px'
//               }}
//               InputProps={{
//                 sx: { height: "40px" }
//               }}
//             />
//           </Box>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* Booking Date and Address Section */}
//           <Grid container spacing={3} sx={{ mb: 4 }}>
//             <Grid item xs={12} md={6}>
//               <Box>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.bookingDate}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Service Address
//                 </Typography>

//                 {/* Address Type Buttons */}
//                 <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                   <Button
//                     variant={editBookingData.addressType === 'Home' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Home')}
//                     sx={{
//                       background: editBookingData.addressType === 'Home' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Home' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Home' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Home' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Home' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Home
//                   </Button>
//                   <Button
//                     variant={editBookingData.addressType === 'Office' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Office')}
//                     sx={{
//                       background: editBookingData.addressType === 'Office' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Office' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Office' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Office' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Office' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Office
//                   </Button>
//                   <Button
//                     variant={editBookingData.addressType === 'Other' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Other')}
//                     sx={{
//                       background: editBookingData.addressType === 'Other' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Other' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Other' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Other' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Other' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Other
//                   </Button>
//                 </Box>

//                 {/* Address Fields */}
//                 <TextField
//                   fullWidth
//                   placeholder="Street Address"
//                   value={editBookingData.serviceAddress}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                     mb: 2
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />

//                 <Grid container spacing={2}>
//                   <Grid item xs={6}>
//                     <TextField
//                       fullWidth
//                       placeholder="Landmark"
//                       value={editBookingData.landmark}
//                       onChange={(e) => setEditBookingData(prev => ({ ...prev, landmark: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Grid>
//                   <Grid item xs={6}>
//                     <TextField
//                       fullWidth
//                       placeholder="State"
//                       value={editBookingData.state}
//                       onChange={(e) => setEditBookingData(prev => ({ ...prev, state: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Grid>
//                 </Grid>

//                 <TextField
//                   fullWidth
//                   placeholder="Pincode"
//                   value={editBookingData.pincode}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, pincode: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                     mt: 2
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />

//                 {/* Add Address Button */}
//                 <Button
//                   startIcon={<Add />}
//                   sx={{
//                     color: '#641A89',
//                     border: '1px solid #641A89',
//                     borderRadius: "6px",
//                     textTransform: 'none',
//                     fontSize: 14,
//                     mt: 2,
//                     py: 1,
//                     px: 3,
//                     '&:hover': {
//                       background: 'rgba(100, 26, 137, 0.1)',
//                       borderColor: '#7B2CBF'
//                     }
//                   }}
//                 >
//                   + Add Address
//                 </Button>
//               </Box>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Box>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Booking Slot
//                 </Typography>

//                 <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
//                   <Button
//                     fullWidth
//                     variant={editBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('FIRST HALF')}
//                     sx={{
//                       background: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                       color: editBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 2,
//                       '&:hover': {
//                         background: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     FIRST HALF
//                   </Button>
//                   <Button
//                     fullWidth
//                     variant={editBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('SECOND HALF')}
//                     sx={{
//                       background: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                       color: editBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 2,
//                       '&:hover': {
//                         background: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     SECOND HALF
//                   </Button>
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={handleCloseEditBookingDialog}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             onClick={() => {
//               console.log('Updated booking data:', editBookingData);
//               handleCloseEditBookingDialog();
//               alert('Booking updated successfully!');
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // View Booking Dialog Component
//   const ViewBookingDialog = ({ open, onClose, booking }) => {
//     if (!booking) return null;

//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="xl"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Booking Details
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 0 }}>
//           {/* Main Content matching the image layout */}
//           <Box sx={{ p: 3 }}>
//             {/* Customer Details Section - Matching first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Customer Detail
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Full Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.fullName || booking.userName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Contact Number
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.contactNumber || booking.userContact}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Customer Type
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.customerType}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Date
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingDate}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Slot
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Service Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.serviceAddress}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       minHeight: "52px"
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.address}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Service Details Section - Matching second image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Service Detail
//               </Typography>

//               {/* Sterilization Section */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   STERILIZATION
//                 </Typography>
//                 <Box sx={{
//                   p: 2,
//                   background: "#1E293B",
//                   borderRadius: "6px",
//                   border: border,
//                   display: 'inline-block'
//                 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                     {booking.sterilization || "SPUTAC - 1"}
//                   </Typography>
//                 </Box>
//               </Box>

//               {/* Divider */}
//               <Divider sx={{ borderColor: '#334155', my: 3 }} />

//               {/* Service Table */}
//               <Box sx={{ 
//                 background: "#1E293B",
//                 borderRadius: "8px",
//                 border: border,
//                 overflow: 'hidden',
//                 mb: 3
//               }}>
//                 <Table>
//                   <TableBody>
//                     {/* First Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Booking Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         {booking.bookingService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Brand
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, width: '25%' }}>
//                         {booking.brand}
//                       </TableCell>
//                     </TableRow>

//                     {/* Second Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Booking Sub-Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.bookingSubService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         AC Type
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.acType}
//                       </TableCell>
//                     </TableRow>

//                     {/* Third Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Inverter
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.inverter}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Star Rating
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.starRating}
//                       </TableCell>
//                     </TableRow>

//                     {/* Fourth Row */}
//                     <TableRow>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Tr
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.tr}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Number of ACs
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.numberOfACs}
//                       </TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </Box>

//               {/* Parts Grid - Matching the 3x4 grid from image */}
//               <Grid container spacing={2}>
//                 {/* First Row */}
//                 {[
//                   { name: "Copper Pipe", value: "12345" },
//                   { name: "Cable", value: "12345" },
//                   { name: "Drain Pipe (Soft)", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Second Row */}
//                 {[
//                   { name: "Drain Pipe (Hard)", value: "12345" },
//                   { name: "Gas Charging", value: "12345" },
//                   { name: "Gas Top-Up", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Third Row */}
//                 {[
//                   { name: "Capacitor", value: "12345" },
//                   { name: "Contactor", value: "12345" },
//                   { name: "Outdoor Stand", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Fourth Row */}
//                 {[
//                   { name: "Jin", value: "12345" },
//                   { name: "Core Cutting", value: "12345" },
//                   { name: "No2", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>

//             {/* Workshop and Payment Section - From first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Workshop & Payment Details
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Taken to Workshop
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partTakenToWorkshop}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Amount Paid
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.amountPaid}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Payment Mode
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.paymentMode}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Remarks Section */}
//             <Box>
//               <Typography sx={{ 
//                 color: textPrimary, 
//                 fontSize: 18, 
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border 
//               }}>
//                 Remarks
//               </Typography>

//               <Box sx={{
//                 p: 3,
//                 background: "#1E293B",
//                 borderRadius: "6px",
//                 border: border,
//                 minHeight: "100px"
//               }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>
//                   {booking.remark}
//                 </Typography>
//               </Box>
//             </Box>

//             {/* Show action buttons based on action type from enquiry page */}
//             {actionType && (
//               <Box sx={{ mt: 4, pt: 3, borderTop: border }}>
//                 <Typography sx={{ 
//                   color: textPrimary, 
//                   fontSize: 16, 
//                   fontWeight: 600,
//                   mb: 3
//                 }}>
//                   Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                 </Typography>

//                 <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                   {actionType === 'edit' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<Edit />}
//                       onClick={() => {
//                         onClose();
//                         setOpenEditBookingDialog(true);
//                       }}
//                       sx={{
//                         bgcolor: '#F59E0B',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#D97706' }
//                       }}
//                     >
//                       Edit Booking
//                     </Button>
//                   )}

//                   {actionType === 'assign' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<PersonAdd />}
//                       sx={{
//                         bgcolor: '#22C55E',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#16A34A' }
//                       }}
//                     >
//                       Assign Technician
//                     </Button>
//                   )}

//                   <Button
//                     variant="contained"
//                     sx={{
//                       bgcolor: '#3B82F6',
//                       textTransform: 'none',
//                       '&:hover': { bgcolor: '#2563EB' }
//                     }}
//                   >
//                     Save Changes
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={onClose}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Close
//           </Button>

//           <Button
//             startIcon={<Print />}
//             sx={{
//               color: textPrimary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               background: "#1E293B",
//               '&:hover': {
//                 background: "#334155"
//               }
//             }}
//           >
//             Print
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // Simple Create Booking Dialog (Keep existing)
//   const renderSimpleCreateBookingDialog = () => {
//     // ... (Keep the existing create booking dialog code)
//     return null; // Placeholder
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* View Booking Dialog */}
//         {selectedBooking && (
//           <ViewBookingDialog
//             open={openViewBooking}
//             onClose={handleCloseViewBooking}
//             booking={selectedBooking}
//           />
//         )}

//         {/* Edit Booking Dialog */}
//         <EditBookingDialog
//           open={openEditBookingDialog}
//           onClose={handleCloseEditBookingDialog}
//         />

//         {/* Simple Create Booking Dialog */}
//         {renderSimpleCreateBookingDialog()}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;


// // components/pages/BookingPage.jsx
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
//   Grid,
//   InputAdornment,
//   Tooltip,
//   Divider,
//   Stepper,
//   Step,
//   StepLabel,
//   StepContent,
// } from '@mui/material';
// import {
//   Search,
//   Add,
//   Edit,
//   Visibility,
//   Close,
//   PersonAdd,
//   Print,
//   CalendarToday,
//   Star,
//   CheckCircle,
//   Check,
//   ArrowBack,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// // Constants for styling
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";

// const BookingPage = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [openViewBooking, setOpenViewBooking] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   // For the create booking dialog
//   const [openCreateDialog, setOpenCreateDialog] = useState(false);
//   const [openEditBookingDialog, setOpenEditBookingDialog] = useState(false);
//   const [openAssignTechDialog, setOpenAssignTechDialog] = useState(false);
//   const [enquiryData, setEnquiryData] = useState(null);
//   const [actionType, setActionType] = useState(null);
//   const [selectedBookingForAssign, setSelectedBookingForAssign] = useState(null);
//   const [availableTechnicians] = useState([
//     { id: 1, name: "Arun Kumar", rating: 4.5, jobs: 12, avatarColor: "#4F46E5" },
//     { id: 2, name: "Rahul Sharma", rating: 4.2, jobs: 8, avatarColor: "#10B981" },
//     { id: 3, name: "Rajesh Patel", rating: 4.7, jobs: 15, avatarColor: "#F59E0B" },
//     { id: 4, name: "Suresh Verma", rating: 4.0, jobs: 10, avatarColor: "#8B5CF6" },
//     { id: 5, name: "Mohan Singh", rating: 4.8, jobs: 20, avatarColor: "#EF4444" },
//   ]);

//   // State for assign technician dialog
//   const [selectedTech, setSelectedTech] = useState(null);
//   const [searchTech, setSearchTech] = useState('');

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Mock data matching the image design
//   const mockBookings = [
//     {
//       id: 1,
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#4F46E5",
//       email: "arlene@example.com",
//       customerType: "Regular",
//       address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//     },
//     {
//       id: 2,
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#10B981",
//       email: "jane@example.com",
//       customerType: "HNI",
//       address: "202, MG Road, Mumbai"
//     },
//     {
//       id: 3,
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Paid",
//       avatarColor: "#F59E0B",
//       email: "bessie@example.com",
//       customerType: "Regular",
//       address: "303, Connaught Place, Delhi"
//     },
//     {
//       id: 4,
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Payment Pending",
//       avatarColor: "#8B5CF6",
//       email: "esther@example.com",
//       customerType: "HNI",
//       address: "404, Brigade Road, Bangalore"
//     },
//     {
//       id: 5,
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Payment Pending",
//       avatarColor: "#EF4444",
//       email: "dianne@example.com",
//       customerType: "Regular",
//       address: "505, Park Street, Kolkata"
//     },
//     {
//       id: 6,
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Paid",
//       avatarColor: "#06B6D4",
//       email: "jerome@example.com",
//       customerType: "HNI",
//       address: "606, Charminar Road, Hyderabad"
//     },
//   ];

//   // Mock data for booking details matching the images
//   const mockBookingDetail = {
//     id: 1,
//     bookingId: "ACDOC1234",
//     status: "Paid",
//     fullName: "Courtney Henry",
//     contactNumber: "+91 8838949908",
//     email: "N/A",
//     customerType: "Retail",
//     bookingDate: "16-12-2025",
//     bookingSlot: "FIRST HALF",
//     serviceAddress: "HOME",
//     address: "111, new road, hospital, indore, mp. 452010",

//     // Service Details
//     bookingService: "Repair",
//     brand: "Samsung",
//     bookingSubService: "WINDOW AC - 2",
//     acType: "Window air conditioner",
//     inverter: "Inverter",
//     starRating: "4 Star",
//     tr: "1.5 Tr",
//     numberOfACs: "15",
//     sterilization: "SPUTAC - 1",

//     // Parts
//     parts: [
//       { name: "Copper Pipe", value: "12345" },
//       { name: "Cable", value: "12345" },
//       { name: "Drain Pipe (Soft)", value: "12345" },
//       { name: "Drain Pipe (Hard)", value: "12345" },
//       { name: "Gas Charging", value: "12345" },
//       { name: "Gas Top-Up", value: "12345" },
//       { name: "Capacitor", value: "12345" },
//       { name: "Contactor", value: "12345" },
//       { name: "Outdoor Stand", value: "12345" },
//       { name: "Jin", value: "12345" },
//       { name: "Core Cutting", value: "12345" },
//       { name: "No2", value: "12345" },
//     ],

//     // Workshop & Payment
//     partTakenToWorkshop: "Yes",
//     partName: "Motor",
//     amountPaid: "1200",
//     paymentMode: "Online",

//     // Remark
//     remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//   };

//   // State for edit booking dialog matching the image
//   const [editBookingData, setEditBookingData] = useState({
//     fullName: "sachin",
//     contactNumber: "8839849908",
//     email: "N/A",
//     customerType: "RETAIL",

//     // Services
//     services: [
//       { id: 1, name: "STERILIZATION", selected: true },
//       { id: 2, name: "AMC", selected: false },
//       { id: 3, name: "REPAIR", selected: false },
//       { id: 4, name: "INSTALLATION", selected: false },
//       { id: 5, name: "OTHER", selected: false },
//       { id: 6, name: "COMPRESSOR", selected: false },
//       { id: 7, name: "GAS CHARGING", selected: false },
//       { id: 8, name: "COMMERCIAL AC", selected: false },
//     ],

//     sterilizationDetail: "SPLIT AC - 1",
//     bookingDate: "16-12-2025",
//     serviceAddress: "111, NEW ROAD, INDORE",
//     landmark: "HOSPITAL",
//     state: "MP",
//     pincode: "452010",
//     bookingSlot: "FIRST HALF",

//     // Address type
//     addressType: "Home",
//   });

//   // State for create booking dialog
//   const [createBookingData, setCreateBookingData] = useState({
//     fullName: "",
//     contactNumber: "",
//     email: "",
//     customerType: "RETAIL",

//     // Services
//     services: [
//       { id: 1, name: "STERILIZATION", selected: true },
//       { id: 2, name: "AMC", selected: false },
//       { id: 3, name: "REPAIR", selected: false },
//       { id: 4, name: "INSTALLATION", selected: false },
//       { id: 5, name: "OTHER", selected: false },
//       { id: 6, name: "COMPRESSOR", selected: false },
//       { id: 7, name: "GAS CHARGING", selected: false },
//       { id: 8, name: "COMMERCIAL AC", selected: false },
//     ],

//     sterilizationDetail: "",
//     bookingDate: getCurrentDate(),
//     serviceAddress: "",
//     landmark: "",
//     state: "",
//     pincode: "",
//     bookingSlot: "FIRST HALF",
//     addressType: "Home",
//   });

//   // Get current date in dd-mm-yyyy format
//   function getCurrentDate() {
//     const today = new Date();
//     const day = String(today.getDate()).padStart(2, '0');
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const year = today.getFullYear();
//     return `${day}-${month}-${year}`;
//   }

//   useEffect(() => {
//     loadBookings();

//     // Check if redirected from EnquiryPage
//     if (location.state && location.state.fromEnquiryPage) {
//       const { enquiryData, action, createNew } = location.state;

//       console.log('Received from enquiry page:', { enquiryData, action, createNew });

//       if (createNew) {
//         // Open create booking dialog
//         setOpenCreateDialog(true);
//       } else if (enquiryData && action) {
//         // Set enquiry data and open appropriate modal
//         setEnquiryData(enquiryData);
//         setActionType(action);

//         // Find the booking from mock data that matches the enquiry
//         const matchingBooking = mockBookings.find(b =>
//           b.userName === enquiryData.userName ||
//           b.bookingId === enquiryData.bookingId
//         );

//         if (matchingBooking) {
//           // Combine enquiry data with mock booking detail
//           const combinedData = {
//             ...mockBookingDetail,
//             ...matchingBooking,
//             ...enquiryData
//           };
//           setSelectedBooking(combinedData);

//           // If action is edit, open edit dialog directly
//           if (action === 'edit') {
//             setOpenViewBooking(false);
//             setOpenEditBookingDialog(true);
//           } else if (action === 'assign') {
//             setOpenViewBooking(false);
//             setSelectedBookingForAssign(combinedData);
//             setOpenAssignTechDialog(true);
//           } else {
//             setOpenViewBooking(true);
//           }
//         } else {
//           // Use mock data with enquiry data
//           setSelectedBooking({
//             ...mockBookingDetail,
//             ...enquiryData
//           });

//           // If action is edit, open edit dialog directly
//           if (action === 'edit') {
//             setOpenViewBooking(false);
//             setOpenEditBookingDialog(true);
//           } else if (action === 'assign') {
//             setOpenViewBooking(false);
//             setSelectedBookingForAssign({
//               ...mockBookingDetail,
//               ...enquiryData
//             });
//             setOpenAssignTechDialog(true);
//           } else {
//             setOpenViewBooking(true);
//           }
//         }

//         // Clear the location state to prevent reopening on refresh
//         navigate('/bookings', { replace: true, state: {} });
//       }
//     }
//   }, [location]);

//   const loadBookings = async () => {
//     try {
//       setBookings(mockBookings);
//     } catch (error) {
//       console.error('Error loading bookings:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statusColors = {
//     Paid: { bg: '#D1FAE5', text: '#059669' },
//     "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//     "Booking": { bg: '#FEF3C7', text: '#D97706' },
//     "Assigned": { bg: '#D1FAE5', text: '#059669' },
//     "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//   };

//   const filteredBookings = bookings.filter(booking => {
//     const matchesSearch =
//       booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//       booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//       booking.userContact.includes(search);

//     const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const initials = (name) => {
//     return name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase();
//   };

//   const handleViewBooking = (booking) => {
//     setSelectedBooking({ ...mockBookingDetail, ...booking });
//     setOpenViewBooking(true);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCreateBooking = () => {
//     setOpenCreateDialog(true);
//   };

//   const handleCloseCreateDialog = () => {
//     setOpenCreateDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseViewBooking = () => {
//     setOpenViewBooking(false);
//     setSelectedBooking(null);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleCloseEditBookingDialog = () => {
//     setOpenEditBookingDialog(false);
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   const handleAssignTechnician = (booking) => {
//     setSelectedBookingForAssign(booking);
//     setOpenAssignTechDialog(true);
//   };

//   const handleCloseAssignTechDialog = () => {
//     setOpenAssignTechDialog(false);
//     setSelectedBookingForAssign(null);
//     setSelectedTech(null);
//     setSearchTech('');
//     setEnquiryData(null);
//     setActionType(null);
//   };

//   // Handle service click in edit/create dialog
//   const handleServiceClick = (serviceId, isCreate = false) => {
//     if (isCreate) {
//       setCreateBookingData(prev => ({
//         ...prev,
//         services: prev.services.map(service =>
//           service.id === serviceId
//             ? { ...service, selected: !service.selected }
//             : service
//         )
//       }));
//     } else {
//       setEditBookingData(prev => ({
//         ...prev,
//         services: prev.services.map(service =>
//           service.id === serviceId
//             ? { ...service, selected: !service.selected }
//             : service
//         )
//       }));
//     }
//   };

//   // Handle address type change
//   const handleAddressTypeChange = (type, isCreate = false) => {
//     if (isCreate) {
//       setCreateBookingData(prev => ({
//         ...prev,
//         addressType: type
//       }));
//     } else {
//       setEditBookingData(prev => ({
//         ...prev,
//         addressType: type
//       }));
//     }
//   };

//   // Handle booking slot change
//   const handleBookingSlotChange = (slot, isCreate = false) => {
//     if (isCreate) {
//       setCreateBookingData(prev => ({
//         ...prev,
//         bookingSlot: slot
//       }));
//     } else {
//       setEditBookingData(prev => ({
//         ...prev,
//         bookingSlot: slot
//       }));
//     }
//   };

//   // Handle technician selection in assign dialog
//   const handleTechSelect = (tech) => {
//     setSelectedTech(tech);
//   };

//   // Handle assign technician
//   const handleAssign = () => {
//     if (selectedTech && selectedBookingForAssign) {
//       console.log(`Assigned ${selectedTech.name} to booking ${selectedBookingForAssign.bookingId}`);

//       // Update the local state for demonstration
//       const updatedBookings = bookings.map(b =>
//         b.id === selectedBookingForAssign.id
//           ? { ...b, technicianName: selectedTech.name }
//           : b
//       );
//       setBookings(updatedBookings);

//       handleCloseAssignTechDialog();
//       alert(`Technician ${selectedTech.name} assigned successfully!`);
//     }
//   };

//   // Filter technicians based on search
//   const filteredTechs = availableTechnicians.filter(tech =>
//     tech.name.toLowerCase().includes(searchTech.toLowerCase())
//   );

//   // Create Booking Dialog Component
//   const CreateBookingDialog = ({ open, onClose }) => {
//     const [activeStep, setActiveStep] = useState(0);

//     const handleNext = () => {
//       setActiveStep((prevStep) => prevStep + 1);
//     };

//     const handleBack = () => {
//       setActiveStep((prevStep) => prevStep - 1);
//     };

//     const handleCreate = () => {
//       console.log('Creating booking with data:', createBookingData);
//       onClose();
//       alert('Booking created successfully!');

//       // Reset form
//       setCreateBookingData({
//         fullName: "",
//         contactNumber: "",
//         email: "",
//         customerType: "RETAIL",
//         services: [
//           { id: 1, name: "STERILIZATION", selected: true },
//           { id: 2, name: "AMC", selected: false },
//           { id: 3, name: "REPAIR", selected: false },
//           { id: 4, name: "INSTALLATION", selected: false },
//           { id: 5, name: "OTHER", selected: false },
//           { id: 6, name: "COMPRESSOR", selected: false },
//           { id: 7, name: "GAS CHARGING", selected: false },
//           { id: 8, name: "COMMERCIAL AC", selected: false },
//         ],
//         sterilizationDetail: "",
//         bookingDate: getCurrentDate(),
//         serviceAddress: "",
//         landmark: "",
//         state: "",
//         pincode: "",
//         bookingSlot: "FIRST HALF",
//         addressType: "Home",
//       });
//       setActiveStep(0);
//     };

//     const steps = [
//       {
//         label: 'Customer Details',
//         description: 'Enter customer information',
//       },
//       {
//         label: 'Service Details',
//         description: 'Select services and schedule',
//       },
//       {
//         label: 'Confirmation',
//         description: 'Review and confirm booking',
//       },
//     ];

//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Create New Booking
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           <Stepper activeStep={activeStep} orientation="vertical" sx={{ mb: 4 }}>
//             {steps.map((step, index) => (
//               <Step key={step.label}>
//                 <StepLabel
//                   sx={{
//                     '& .MuiStepLabel-label': {
//                       color: textPrimary,
//                       fontWeight: 600,
//                     }
//                   }}
//                 >
//                   {step.label}
//                 </StepLabel>
//                 <StepContent>
//                   <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                     {step.description}
//                   </Typography>
//                 </StepContent>
//               </Step>
//             ))}
//           </Stepper>

//           {activeStep === 0 && (
//             <Box>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3
//               }}>
//                 Customer Information
//               </Typography>

//               <Grid container spacing={2} sx={{ mb: 4 }}>
//                 <Grid item xs={12} sm={6} md={4}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <TextField
//                       fullWidth
//                       value={createBookingData.fullName}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                       placeholder="Enter full name"
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={4}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <TextField
//                       fullWidth
//                       value={createBookingData.contactNumber}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
//                       placeholder="Enter contact number"
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={4}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                       Email Address
//                     </Typography>
//                     <TextField
//                       fullWidth
//                       value={createBookingData.email}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, email: e.target.value }))}
//                       placeholder="Enter email address"
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={4}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <TextField
//                       fullWidth
//                       value={createBookingData.customerType}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, customerType: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>
//           )}

//           {activeStep === 1 && (
//             <Box>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3
//               }}>
//                 Service Details
//               </Typography>

//               {/* All Services Section */}
//               <Box sx={{ mb: 4 }}>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 3
//                 }}>
//                   All Services
//                 </Typography>

//                 <Grid container spacing={2}>
//                   {createBookingData.services.map((service) => (
//                     <Grid item xs={6} sm={4} md={3} key={service.id}>
//                       <Box
//                         onClick={() => handleServiceClick(service.id, true)}
//                         sx={{
//                           p: 2,
//                           background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
//                           border: '1px solid',
//                           borderColor: service.selected ? '#641A89' : '#334155',
//                           borderRadius: '8px',
//                           cursor: 'pointer',
//                           display: 'flex',
//                           flexDirection: 'column',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           minHeight: '80px',
//                           textAlign: 'center',
//                           position: 'relative',
//                           '&:hover': {
//                             background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                           }
//                         }}
//                       >
//                         <Typography
//                           sx={{
//                             color: service.selected ? '#C084FC' : textPrimary,
//                             fontSize: 12,
//                             fontWeight: 600,
//                             textAlign: 'center',
//                             lineHeight: 1.2
//                           }}
//                         >
//                           {service.name}
//                         </Typography>
//                         {service.selected && (
//                           <Box sx={{
//                             position: 'absolute',
//                             top: 4,
//                             right: 4,
//                             width: 20,
//                             height: 20,
//                             borderRadius: '50%',
//                             background: '#22C55E',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center'
//                           }}>
//                             <Check sx={{ color: 'white', fontSize: 14 }} />
//                           </Box>
//                         )}
//                       </Box>
//                     </Grid>
//                   ))}
//                 </Grid>
//               </Box>

//               {/* Divider */}
//               <Divider sx={{ borderColor: '#334155', my: 3 }} />

//               {/* Sterilization Section */}
//               <Box sx={{ mb: 4 }}>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   STERILIZATION
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={createBookingData.sterilizationDetail}
//                   onChange={(e) => setCreateBookingData(prev => ({ ...prev, sterilizationDetail: e.target.value }))}
//                   placeholder="Enter sterilization details"
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                     maxWidth: '300px'
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>

//               {/* Divider */}
//               <Divider sx={{ borderColor: '#334155', my: 3 }} />

//               {/* Booking Date and Address Section */}
//               <Grid container spacing={3} sx={{ mb: 4 }}>
//                 <Grid item xs={12} md={6}>
//                   <Box>
//                     <Typography sx={{
//                       color: textPrimary,
//                       fontSize: 16,
//                       fontWeight: 600,
//                       mb: 2
//                     }}>
//                       Booking Date
//                     </Typography>
//                     <TextField
//                       fullWidth
//                       value={createBookingData.bookingDate}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <CalendarToday sx={{ color: textSecondary, fontSize: 18 }} />
//                           </InputAdornment>
//                         ),
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>

//                   <Box sx={{ mt: 3 }}>
//                     <Typography sx={{
//                       color: textPrimary,
//                       fontSize: 16,
//                       fontWeight: 600,
//                       mb: 2
//                     }}>
//                       Service Address
//                     </Typography>

//                     {/* Address Type Buttons */}
//                     <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                       <Button
//                         variant={createBookingData.addressType === 'Home' ? 'contained' : 'outlined'}
//                         onClick={() => handleAddressTypeChange('Home', true)}
//                         sx={{
//                           background: createBookingData.addressType === 'Home' ? '#641A89' : 'transparent',
//                           color: createBookingData.addressType === 'Home' ? textPrimary : textSecondary,
//                           border: '1px solid',
//                           borderColor: createBookingData.addressType === 'Home' ? '#641A89' : '#334155',
//                           borderRadius: "6px",
//                           textTransform: 'none',
//                           fontSize: 14,
//                           py: 1,
//                           px: 3,
//                           '&:hover': {
//                             background: createBookingData.addressType === 'Home' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                             borderColor: createBookingData.addressType === 'Home' ? '#7B2CBF' : '#475569'
//                           }
//                         }}
//                       >
//                         Home
//                       </Button>
//                       <Button
//                         variant={createBookingData.addressType === 'Office' ? 'contained' : 'outlined'}
//                         onClick={() => handleAddressTypeChange('Office', true)}
//                         sx={{
//                           background: createBookingData.addressType === 'Office' ? '#641A89' : 'transparent',
//                           color: createBookingData.addressType === 'Office' ? textPrimary : textSecondary,
//                           border: '1px solid',
//                           borderColor: createBookingData.addressType === 'Office' ? '#641A89' : '#334155',
//                           borderRadius: "6px",
//                           textTransform: 'none',
//                           fontSize: 14,
//                           py: 1,
//                           px: 3,
//                           '&:hover': {
//                             background: createBookingData.addressType === 'Office' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                             borderColor: createBookingData.addressType === 'Office' ? '#7B2CBF' : '#475569'
//                           }
//                         }}
//                       >
//                         Office
//                       </Button>
//                       <Button
//                         variant={createBookingData.addressType === 'Other' ? 'contained' : 'outlined'}
//                         onClick={() => handleAddressTypeChange('Other', true)}
//                         sx={{
//                           background: createBookingData.addressType === 'Other' ? '#641A89' : 'transparent',
//                           color: createBookingData.addressType === 'Other' ? textPrimary : textSecondary,
//                           border: '1px solid',
//                           borderColor: createBookingData.addressType === 'Other' ? '#641A89' : '#334155',
//                           borderRadius: "6px",
//                           textTransform: 'none',
//                           fontSize: 14,
//                           py: 1,
//                           px: 3,
//                           '&:hover': {
//                             background: createBookingData.addressType === 'Other' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                             borderColor: createBookingData.addressType === 'Other' ? '#7B2CBF' : '#475569'
//                           }
//                         }}
//                       >
//                         Other
//                       </Button>
//                     </Box>

//                     {/* Address Fields */}
//                     <TextField
//                       fullWidth
//                       placeholder="Street Address"
//                       value={createBookingData.serviceAddress}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                         mb: 2
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />

//                     <Grid container spacing={2}>
//                       <Grid item xs={6}>
//                         <TextField
//                           fullWidth
//                           placeholder="Landmark"
//                           value={createBookingData.landmark}
//                           onChange={(e) => setCreateBookingData(prev => ({ ...prev, landmark: e.target.value }))}
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#1E293B",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>
//                       <Grid item xs={6}>
//                         <TextField
//                           fullWidth
//                           placeholder="State"
//                           value={createBookingData.state}
//                           onChange={(e) => setCreateBookingData(prev => ({ ...prev, state: e.target.value }))}
//                           sx={{
//                             '& .MuiOutlinedInput-root': {
//                               color: textPrimary,
//                               background: "#1E293B",
//                               borderRadius: "6px",
//                               '& fieldset': {
//                                 borderColor: '#334155'
//                               },
//                               '&:hover fieldset': {
//                                 borderColor: '#475569'
//                               },
//                             },
//                           }}
//                           InputProps={{
//                             sx: { height: "40px" }
//                           }}
//                         />
//                       </Grid>
//                     </Grid>

//                     <TextField
//                       fullWidth
//                       placeholder="Pincode"
//                       value={createBookingData.pincode}
//                       onChange={(e) => setCreateBookingData(prev => ({ ...prev, pincode: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                         mt: 2
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Box>
//                     <Typography sx={{
//                       color: textPrimary,
//                       fontSize: 16,
//                       fontWeight: 600,
//                       mb: 2
//                     }}>
//                       Booking Slot
//                     </Typography>

//                     <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
//                       <Button
//                         fullWidth
//                         variant={createBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                         onClick={() => handleBookingSlotChange('FIRST HALF', true)}
//                         sx={{
//                           background: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                           color: createBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                           border: '1px solid',
//                           borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                           borderRadius: "6px",
//                           textTransform: 'none',
//                           fontSize: 14,
//                           py: 2,
//                           '&:hover': {
//                             background: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                             borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                           }
//                         }}
//                       >
//                         FIRST HALF
//                       </Button>
//                       <Button
//                         fullWidth
//                         variant={createBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                         onClick={() => handleBookingSlotChange('SECOND HALF', true)}
//                         sx={{
//                           background: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                           color: createBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                           border: '1px solid',
//                           borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                           borderRadius: "6px",
//                           textTransform: 'none',
//                           fontSize: 14,
//                           py: 2,
//                           '&:hover': {
//                             background: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                             borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                           }
//                         }}
//                       >
//                         SECOND HALF
//                       </Button>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>
//           )}

//           {activeStep === 2 && (
//             <Box>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3
//               }}>
//                 Review and Confirm
//               </Typography>

//               <Box sx={{
//                 background: "#1E293B",
//                 borderRadius: "8px",
//                 border: border,
//                 p: 3,
//                 mb: 3
//               }}>
//                 <Grid container spacing={2}>
//                   <Grid item xs={6}>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Name:
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {createBookingData.fullName}
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number:
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {createBookingData.contactNumber}
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date:
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {createBookingData.bookingDate}
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Slot:
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       {createBookingData.bookingSlot}
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={12}>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Services Selected:
//                     </Typography>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       {createBookingData.services.filter(s => s.selected).map(service => (
//                         <Chip
//                           key={service.id}
//                           label={service.name}
//                           size="small"
//                           sx={{
//                             bgcolor: 'rgba(100, 26, 137, 0.2)',
//                             color: '#C084FC',
//                             border: '1px solid #641A89'
//                           }}
//                         />
//                       ))}
//                     </Box>
//                   </Grid>
//                 </Grid>
//               </Box>

//               <Box sx={{
//                 background: "rgba(34, 197, 94, 0.1)",
//                 border: "1px solid #22C55E",
//                 borderRadius: "8px",
//                 p: 2
//               }}>
//                 <Typography sx={{ color: '#22C55E', fontSize: 14, fontWeight: 600 }}>
//                   Ready to create booking? Please review all details before confirming.
//                 </Typography>
//               </Box>
//             </Box>
//           )}
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={activeStep === 0 ? onClose : handleBack}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             {activeStep === 0 ? 'Cancel' : 'Back'}
//           </Button>

//           <Button
//             onClick={activeStep === steps.length - 1 ? handleCreate : handleNext}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             {activeStep === steps.length - 1 ? 'Create Booking' : 'Next'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // Edit Booking Dialog Component
//   const EditBookingDialog = ({ open, onClose }) => {
//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Edit Booking
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           {/* Customer Information - Top Section */}
//           <Grid container spacing={2} sx={{ mb: 4 }}>
//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.fullName}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.contactNumber}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.email}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, email: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} sm={6} md={3}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.customerType}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, customerType: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>
//           </Grid>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* All Services Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{
//               color: textPrimary,
//               fontSize: 16,
//               fontWeight: 600,
//               mb: 3
//             }}>
//               All Services
//             </Typography>

//             {/* Services Grid - 2x4 layout */}
//             <Grid container spacing={2}>
//               {editBookingData.services.map((service) => (
//                 <Grid item xs={6} sm={4} md={3} key={service.id}>
//                   <Box
//                     onClick={() => handleServiceClick(service.id)}
//                     sx={{
//                       p: 2,
//                       background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
//                       border: '1px solid',
//                       borderColor: service.selected ? '#641A89' : '#334155',
//                       borderRadius: '8px',
//                       cursor: 'pointer',
//                       display: 'flex',
//                       flexDirection: 'column',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       minHeight: '80px',
//                       textAlign: 'center',
//                       position: 'relative',
//                       '&:hover': {
//                         background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                       }
//                     }}
//                   >
//                     <Typography
//                       sx={{
//                         color: service.selected ? '#C084FC' : textPrimary,
//                         fontSize: 12,
//                         fontWeight: 600,
//                         textAlign: 'center',
//                         lineHeight: 1.2
//                       }}
//                     >
//                       {service.name}
//                     </Typography>
//                     {service.selected && (
//                       <Box sx={{
//                         position: 'absolute',
//                         top: 4,
//                         right: 4,
//                         width: 20,
//                         height: 20,
//                         borderRadius: '50%',
//                         background: '#22C55E',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center'
//                       }}>
//                         <Check sx={{ color: 'white', fontSize: 14 }} />
//                       </Box>
//                     )}
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* Sterilization Section */}
//           <Box sx={{ mb: 4 }}>
//             <Typography sx={{
//               color: textPrimary,
//               fontSize: 16,
//               fontWeight: 600,
//               mb: 2
//             }}>
//               STERILIZATION
//             </Typography>
//             <TextField
//               fullWidth
//               value={editBookingData.sterilizationDetail}
//               onChange={(e) => setEditBookingData(prev => ({ ...prev, sterilizationDetail: e.target.value }))}
//               sx={{
//                 '& .MuiOutlinedInput-root': {
//                   color: textPrimary,
//                   background: "#1E293B",
//                   borderRadius: "6px",
//                   '& fieldset': {
//                     borderColor: '#334155'
//                   },
//                   '&:hover fieldset': {
//                     borderColor: '#475569'
//                   },
//                 },
//                 maxWidth: '300px'
//               }}
//               InputProps={{
//                 sx: { height: "40px" }
//               }}
//             />
//           </Box>

//           {/* Divider */}
//           <Divider sx={{ borderColor: '#334155', my: 3 }} />

//           {/* Booking Date and Address Section */}
//           <Grid container spacing={3} sx={{ mb: 4 }}>
//             <Grid item xs={12} md={6}>
//               <Box>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={editBookingData.bookingDate}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Service Address
//                 </Typography>

//                 {/* Address Type Buttons */}
//                 <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                   <Button
//                     variant={editBookingData.addressType === 'Home' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Home')}
//                     sx={{
//                       background: editBookingData.addressType === 'Home' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Home' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Home' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Home' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Home' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Home
//                   </Button>
//                   <Button
//                     variant={editBookingData.addressType === 'Office' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Office')}
//                     sx={{
//                       background: editBookingData.addressType === 'Office' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Office' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Office' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Office' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Office' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Office
//                   </Button>
//                   <Button
//                     variant={editBookingData.addressType === 'Other' ? 'contained' : 'outlined'}
//                     onClick={() => handleAddressTypeChange('Other')}
//                     sx={{
//                       background: editBookingData.addressType === 'Other' ? '#641A89' : 'transparent',
//                       color: editBookingData.addressType === 'Other' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.addressType === 'Other' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1,
//                       px: 3,
//                       '&:hover': {
//                         background: editBookingData.addressType === 'Other' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.addressType === 'Other' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     Other
//                   </Button>
//                 </Box>

//                 {/* Address Fields */}
//                 <TextField
//                   fullWidth
//                   placeholder="Street Address"
//                   value={editBookingData.serviceAddress}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                     mb: 2
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />

//                 <Grid container spacing={2}>
//                   <Grid item xs={6}>
//                     <TextField
//                       fullWidth
//                       placeholder="Landmark"
//                       value={editBookingData.landmark}
//                       onChange={(e) => setEditBookingData(prev => ({ ...prev, landmark: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Grid>
//                   <Grid item xs={6}>
//                     <TextField
//                       fullWidth
//                       placeholder="State"
//                       value={editBookingData.state}
//                       onChange={(e) => setEditBookingData(prev => ({ ...prev, state: e.target.value }))}
//                       sx={{
//                         '& .MuiOutlinedInput-root': {
//                           color: textPrimary,
//                           background: "#1E293B",
//                           borderRadius: "6px",
//                           '& fieldset': {
//                             borderColor: '#334155'
//                           },
//                           '&:hover fieldset': {
//                             borderColor: '#475569'
//                           },
//                         },
//                       }}
//                       InputProps={{
//                         sx: { height: "40px" }
//                       }}
//                     />
//                   </Grid>
//                 </Grid>

//                 <TextField
//                   fullWidth
//                   placeholder="Pincode"
//                   value={editBookingData.pincode}
//                   onChange={(e) => setEditBookingData(prev => ({ ...prev, pincode: e.target.value }))}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       '& fieldset': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover fieldset': {
//                         borderColor: '#475569'
//                       },
//                     },
//                     mt: 2
//                   }}
//                   InputProps={{
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Box>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   Booking Slot
//                 </Typography>

//                 <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
//                   <Button
//                     fullWidth
//                     variant={editBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('FIRST HALF')}
//                     sx={{
//                       background: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                       color: editBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 2,
//                       '&:hover': {
//                         background: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     FIRST HALF
//                   </Button>
//                   <Button
//                     fullWidth
//                     variant={editBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                     onClick={() => handleBookingSlotChange('SECOND HALF')}
//                     sx={{
//                       background: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                       color: editBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                       border: '1px solid',
//                       borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                       borderRadius: "6px",
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 2,
//                       '&:hover': {
//                         background: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                         borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                       }
//                     }}
//                   >
//                     SECOND HALF
//                   </Button>
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={handleCloseEditBookingDialog}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             onClick={() => {
//               console.log('Updated booking data:', editBookingData);
//               handleCloseEditBookingDialog();
//               alert('Booking updated successfully!');
//             }}
//             sx={{
//               background: "#641A89",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "#7B2CBF"
//               }
//             }}
//           >
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // View Booking Dialog Component
//   const ViewBookingDialog = ({ open, onClose, booking }) => {
//     if (!booking) return null;

//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="xl"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "90vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//             Booking Details
//           </Typography>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 0 }}>
//           {/* Main Content matching the image layout */}
//           <Box sx={{ p: 3 }}>
//             {/* Customer Details Section - Matching first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border
//               }}>
//                 Customer Detail
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Full Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.fullName || booking.userName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Contact Number
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.contactNumber || booking.userContact}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Customer Type
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.customerType}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Date
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingDate}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Booking Slot
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Service Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.serviceAddress}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Address
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       minHeight: "52px"
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.address}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Service Details Section - Matching second image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border
//               }}>
//                 Service Detail
//               </Typography>

//               {/* Sterilization Section */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 2
//                 }}>
//                   STERILIZATION
//                 </Typography>
//                 <Box sx={{
//                   p: 2,
//                   background: "#1E293B",
//                   borderRadius: "6px",
//                   border: border,
//                   display: 'inline-block'
//                 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                     {booking.sterilization || "SPUTAC - 1"}
//                   </Typography>
//                 </Box>
//               </Box>

//               {/* Divider */}
//               <Divider sx={{ borderColor: '#334155', my: 3 }} />

//               {/* Service Table */}
//               <Box sx={{
//                 background: "#1E293B",
//                 borderRadius: "8px",
//                 border: border,
//                 overflow: 'hidden',
//                 mb: 3
//               }}>
//                 <Table>
//                   <TableBody>
//                     {/* First Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Booking Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         {booking.bookingService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                         Brand
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, width: '25%' }}>
//                         {booking.brand}
//                       </TableCell>
//                     </TableRow>

//                     {/* Second Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Booking Sub-Service
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.bookingSubService}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         AC Type
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.acType}
//                       </TableCell>
//                     </TableRow>

//                     {/* Third Row */}
//                     <TableRow sx={{ borderBottom: border }}>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Inverter
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.inverter}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Star Rating
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.starRating}
//                       </TableCell>
//                     </TableRow>

//                     {/* Fourth Row */}
//                     <TableRow>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Tr
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                         {booking.tr}
//                       </TableCell>
//                       <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                         Number of ACs
//                       </TableCell>
//                       <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                         {booking.numberOfACs}
//                       </TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </Box>

//               {/* Parts Grid - Matching the 3x4 grid from image */}
//               <Grid container spacing={2}>
//                 {/* First Row */}
//                 {[
//                   { name: "Copper Pipe", value: "12345" },
//                   { name: "Cable", value: "12345" },
//                   { name: "Drain Pipe (Soft)", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Second Row */}
//                 {[
//                   { name: "Drain Pipe (Hard)", value: "12345" },
//                   { name: "Gas Charging", value: "12345" },
//                   { name: "Gas Top-Up", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Third Row */}
//                 {[
//                   { name: "Capacitor", value: "12345" },
//                   { name: "Contactor", value: "12345" },
//                   { name: "Outdoor Stand", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}

//                 {/* Fourth Row */}
//                 {[
//                   { name: "Jin", value: "12345" },
//                   { name: "Core Cutting", value: "12345" },
//                   { name: "No2", value: "12345" },
//                 ].map((part, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border,
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center'
//                     }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         {part.name}
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {part.value}
//                       </Typography>
//                     </Box>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>

//             {/* Workshop and Payment Section - From first image */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border
//               }}>
//                 Workshop & Payment Details
//               </Typography>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Taken to Workshop
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partTakenToWorkshop}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Part Name
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.partName}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Amount Paid
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.amountPaid}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>

//                 <Grid item xs={12} sm={6} md={3}>
//                   <Box>
//                     <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                       Payment Mode
//                     </Typography>
//                     <Box sx={{
//                       p: 2,
//                       background: "#1E293B",
//                       borderRadius: "6px",
//                       border: border
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {booking.paymentMode}
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Box>

//             {/* Remarks Section */}
//             <Box>
//               <Typography sx={{
//                 color: textPrimary,
//                 fontSize: 18,
//                 fontWeight: 600,
//                 mb: 3,
//                 pb: 2,
//                 borderBottom: border
//               }}>
//                 Remarks
//               </Typography>

//               <Box sx={{
//                 p: 3,
//                 background: "#1E293B",
//                 borderRadius: "6px",
//                 border: border,
//                 minHeight: "100px"
//               }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>
//                   {booking.remark}
//                 </Typography>
//               </Box>
//             </Box>

//             {/* Show action buttons based on action type from enquiry page */}
//             {actionType && (
//               <Box sx={{ mt: 4, pt: 3, borderTop: border }}>
//                 <Typography sx={{
//                   color: textPrimary,
//                   fontSize: 16,
//                   fontWeight: 600,
//                   mb: 3
//                 }}>
//                   Action Required: {actionType === 'view' ? 'View Details' : actionType === 'edit' ? 'Edit Booking' : 'Assign Technician'}
//                 </Typography>

//                 <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                   {actionType === 'edit' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<Edit />}
//                       onClick={() => {
//                         onClose();
//                         setOpenEditBookingDialog(true);
//                       }}
//                       sx={{
//                         bgcolor: '#F59E0B',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#D97706' }
//                       }}
//                     >
//                       Edit Booking
//                     </Button>
//                   )}

//                   {actionType === 'assign' && (
//                     <Button
//                       variant="contained"
//                       startIcon={<PersonAdd />}
//                       onClick={() => {
//                         onClose();
//                         setSelectedBookingForAssign(booking);
//                         setOpenAssignTechDialog(true);
//                       }}
//                       sx={{
//                         bgcolor: '#22C55E',
//                         textTransform: 'none',
//                         '&:hover': { bgcolor: '#16A34A' }
//                       }}
//                     >
//                       Assign Technician
//                     </Button>
//                   )}

//                   <Button
//                     variant="contained"
//                     sx={{
//                       bgcolor: '#3B82F6',
//                       textTransform: 'none',
//                       '&:hover': { bgcolor: '#2563EB' }
//                     }}
//                   >
//                     Save Changes
//                   </Button>
//                 </Box>
//               </Box>
//             )}
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={onClose}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Close
//           </Button>

//           <Button
//             startIcon={<Print />}
//             sx={{
//               color: textPrimary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               background: "#1E293B",
//               '&:hover': {
//                 background: "#334155"
//               }
//             }}
//           >
//             Print
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   // Assign Technician Dialog Component
//   const AssignTechnicianDialog = ({ open, onClose, booking }) => {
//     return (
//       <Dialog
//         open={open}
//         onClose={onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: cardBg,
//             borderRadius: "12px",
//             color: textPrimary,
//             border: border,
//             maxHeight: "80vh",
//             overflow: 'auto',
//           }
//         }}
//       >
//         <DialogTitle sx={{
//           p: 3,
//           borderBottom: border,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           background: "rgba(30, 41, 59, 0.3)"
//         }}>
//           <Box>
//             <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary, mb: 1 }}>
//               Assign Technician
//             </Typography>
//             <Typography variant="body2" sx={{ color: textSecondary, fontSize: 14 }}>
//               Booking ID: {booking?.bookingId} • Customer: {booking?.userName}
//             </Typography>
//           </Box>
//           <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent sx={{ p: 3 }}>
//           {/* Search Bar */}
//           <Box sx={{ mb: 3 }}>
//             <TextField
//               fullWidth
//               placeholder="Search Technician..."
//               value={searchTech}
//               onChange={(e) => setSearchTech(e.target.value)}
//               sx={{
//                 '& .MuiOutlinedInput-root': {
//                   color: textPrimary,
//                   background: "#1E293B",
//                   borderRadius: "8px",
//                   '& fieldset': {
//                     borderColor: '#334155'
//                   },
//                   '&:hover fieldset': {
//                     borderColor: '#475569'
//                   },
//                   '&.Mui-focused fieldset': {
//                     borderColor: '#641A89'
//                   },
//                 },
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: textSecondary }} />
//                   </InputAdornment>
//                 ),
//                 sx: { height: "44px" }
//               }}
//             />
//           </Box>

//           {/* Selected Technician (if any) */}
//           {selectedTech && (
//             <Box sx={{
//               mb: 3,
//               p: 2,
//               background: 'rgba(34, 197, 94, 0.1)',
//               border: '1px solid #22C55E',
//               borderRadius: '8px'
//             }}>
//               <Typography sx={{ color: '#22C55E', fontSize: 14, fontWeight: 600, mb: 1 }}>
//                 Selected Technician:
//               </Typography>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                 <Avatar sx={{ bgcolor: selectedTech.avatarColor, width: 40, height: 40 }}>
//                   {initials(selectedTech.name)}
//                 </Avatar>
//                 <Box>
//                   <Typography sx={{ color: textPrimary, fontWeight: 600 }}>
//                     {selectedTech.name}
//                   </Typography>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                       <Star sx={{ color: '#FBBF24', fontSize: 14 }} />
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         {selectedTech.rating}
//                       </Typography>
//                     </Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                       • {selectedTech.jobs} jobs completed
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Box>
//             </Box>
//           )}

//           {/* Available Technicians Grid */}
//           <Typography sx={{
//             color: textPrimary,
//             fontSize: 16,
//             fontWeight: 600,
//             mb: 2
//           }}>
//             Available Technicians
//           </Typography>

//           <Grid container spacing={2}>
//             {filteredTechs.map((tech) => (
//               <Grid item xs={12} sm={6} key={tech.id}>
//                 <Box
//                   onClick={() => handleTechSelect(tech)}
//                   sx={{
//                     p: 2,
//                     background: selectedTech?.id === tech.id ? 'rgba(34, 197, 94, 0.1)' : '#1E293B',
//                     border: '2px solid',
//                     borderColor: selectedTech?.id === tech.id ? '#22C55E' : '#334155',
//                     borderRadius: '8px',
//                     cursor: 'pointer',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 2,
//                     '&:hover': {
//                       background: selectedTech?.id === tech.id ? 'rgba(34, 197, 94, 0.15)' : '#2D3748',
//                     }
//                   }}
//                 >
//                   <Avatar sx={{ bgcolor: tech.avatarColor, width: 48, height: 48 }}>
//                     {initials(tech.name)}
//                   </Avatar>

//                   <Box sx={{ flex: 1 }}>
//                     <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                       <Typography sx={{ color: textPrimary, fontWeight: 600 }}>
//                         {tech.name}
//                       </Typography>
//                       <Box sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 0.5,
//                         background: selectedTech?.id === tech.id ? '#22C55E' : '#334155',
//                         color: selectedTech?.id === tech.id ? 'white' : textSecondary,
//                         borderRadius: '4px',
//                         px: 1,
//                         py: 0.5
//                       }}>
//                         <Star sx={{ fontSize: 14 }} />
//                         <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
//                           {tech.rating}
//                         </Typography>
//                       </Box>
//                     </Box>

//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         {tech.jobs} jobs completed
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         •
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         Available Now
//                       </Typography>
//                     </Box>
//                   </Box>

//                   {selectedTech?.id === tech.id && (
//                     <CheckCircle sx={{ color: '#22C55E' }} />
//                   )}
//                 </Box>
//               </Grid>
//             ))}
//           </Grid>

//           {filteredTechs.length === 0 && (
//             <Box sx={{
//               p: 4,
//               textAlign: 'center',
//               border: '1px dashed #334155',
//               borderRadius: '8px'
//             }}>
//               <Typography sx={{ color: textSecondary }}>
//                 No technicians found matching your search
//               </Typography>
//             </Box>
//           )}

//           {/* Booking Details Summary */}
//           <Box sx={{ mt: 4, p: 3, background: '#1E293B', borderRadius: '8px', border: border }}>
//             <Typography sx={{
//               color: textPrimary,
//               fontSize: 16,
//               fontWeight: 600,
//               mb: 2
//             }}>
//               Booking Details
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={6} sm={3}>
//                 <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 0.5, fontSize: 12 }}>
//                   Service Type
//                 </Typography>
//                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                   AC Repair
//                 </Typography>
//               </Grid>

//               <Grid item xs={6} sm={3}>
//                 <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 0.5, fontSize: 12 }}>
//                   Booking Slot
//                 </Typography>
//                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                   {booking?.bookingSlot}
//                 </Typography>
//               </Grid>

//               <Grid item xs={6} sm={3}>
//                 <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 0.5, fontSize: 12 }}>
//                   Service Address
//                 </Typography>
//                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                   {booking?.address?.split('\n')[0] || 'Home'}
//                 </Typography>
//               </Grid>

//               <Grid item xs={6} sm={3}>
//                 <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 0.5, fontSize: 12 }}>
//                   Priority
//                 </Typography>
//                 <Chip
//                   label="Normal"
//                   size="small"
//                   sx={{
//                     bgcolor: '#FEF3C7',
//                     color: '#D97706',
//                     fontSize: '0.7rem',
//                     height: 20
//                   }}
//                 />
//               </Grid>
//             </Grid>
//           </Box>

//           {/* Instructions */}
//           <Box sx={{ mt: 3, p: 2, background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', border: '1px solid #3B82F6' }}>
//             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 0.5 }}>
//               Instructions for Technician
//             </Typography>
//             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//               Please ensure the technician carries all necessary tools and parts for AC repair.
//               Customer prefers service between 10 AM - 12 PM.
//             </Typography>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={{
//           p: 3,
//           borderTop: border,
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={onClose}
//             sx={{
//               color: textSecondary,
//               border: border,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(148, 163, 184, 0.1)"
//               }
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             onClick={handleAssign}
//             disabled={!selectedTech}
//             sx={{
//               background: !selectedTech ? "#475569" : "#22C55E",
//               color: textPrimary,
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 4,
//               py: 1,
//               '&:hover': {
//                 background: !selectedTech ? "#475569" : "#16A34A"
//               },
//               '&.Mui-disabled': {
//                 background: "#334155",
//                 color: "#64748B"
//               }
//             }}
//           >
//             Assign Technician
//           </Button>
//         </DialogActions>
//       </Dialog>
//     );
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{
//         px: 3,
//         py: 2,
//         bgcolor: '#0F172A',
//         minHeight: '100vh',
//         color: 'white'
//       }}>
//         {/* Header */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//             Booking
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleCreateBooking}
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
//               Create Booking
//             </Button>
//           </Box>
//         </Box>

//         {/* Booking Table */}
//         <Paper
//           elevation={0}
//           sx={{
//             bgcolor: '#1E293B',
//             border: '1px solid #334155',
//             borderRadius: 1,
//             overflow: 'hidden',
//           }}
//         >
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking ID
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Technician Name
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       User Contact
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Booking Slot
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Status
//                     </Typography>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                       Action
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredBookings.map((booking) => (
//                   <TableRow
//                     key={booking.id}
//                     hover
//                     sx={{
//                       '&:hover': { bgcolor: '#334155' },
//                       borderBottom: '1px solid #334155',
//                       '&:last-child': { borderBottom: 'none' },
//                       height: 70,
//                     }}
//                   >
//                     <TableCell sx={{ py: 2, pl: 3 }}>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                         {booking.bookingId}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar
//                           sx={{
//                             bgcolor: booking.avatarColor,
//                             width: 36,
//                             height: 36,
//                             fontSize: 14,
//                             fontWeight: 600,
//                           }}
//                         >
//                           {initials(booking.userName)}
//                         </Avatar>
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                             {booking.userName}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.technicianName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.userContact}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                         {booking.bookingSlot}
//                       </Typography>
//                     </TableCell>

//                     <TableCell sx={{ py: 2 }}>
//                       <Chip
//                         label={booking.status}
//                         size="small"
//                         sx={{
//                           bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                           color: statusColors[booking.status]?.text || '#6B7280',
//                           fontWeight: 600,
//                           fontSize: '0.75rem',
//                           height: 24,
//                           borderRadius: 1,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                       <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                         <Tooltip title="Assign Technician">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleAssignTechnician(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#22C55E',
//                                 bgcolor: '#064E3B'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <PersonAdd fontSize="small" />
//                           </IconButton>
//                         </Tooltip>

//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewBooking(booking)}
//                             sx={{
//                               color: '#94A3B8',
//                               bgcolor: '#334155',
//                               '&:hover': {
//                                 color: '#3B82F6',
//                                 bgcolor: '#1E3A8A'
//                               },
//                               width: 32,
//                               height: 32,
//                             }}
//                           >
//                             <Visibility fontSize="small" />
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
//             borderTop: '1px solid #334155',
//             display: 'flex',
//             justifyContent: 'center',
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
//                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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
//           </Box>
//         </Paper>

//         {/* All Dialogs */}
//         {selectedBooking && (
//           <ViewBookingDialog
//             open={openViewBooking}
//             onClose={handleCloseViewBooking}
//             booking={selectedBooking}
//           />
//         )}

//         {/* Create Booking Dialog */}
//         <CreateBookingDialog
//           open={openCreateDialog}
//           onClose={handleCloseCreateDialog}
//         />

//         {/* Edit Booking Dialog */}
//         <EditBookingDialog
//           open={openEditBookingDialog}
//           onClose={handleCloseEditBookingDialog}
//         />

//         {/* Assign Technician Dialog */}
//         {selectedBookingForAssign && (
//           <AssignTechnicianDialog
//             open={openAssignTechDialog}
//             onClose={handleCloseAssignTechDialog}
//             booking={selectedBookingForAssign}
//           />
//         )}
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BookingPage;


// // components/pages/BookingPage.jsx
// import React, { useState, useEffect } from 'react';
// import {
//     Box,
//     Button,
//     Typography,
//     Paper,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Chip,
//     Avatar,
//     IconButton,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField,
//     Grid,
//     InputAdornment,
//     Tooltip,
//     Divider,
//     Select,
//     MenuItem,
//     FormControl,
//     InputLabel,
// } from '@mui/material';
// import {
//     Search,
//     Add,
//     Edit,
//     Visibility,
//     Close,
//     PersonAdd,
//     Print,
//     CalendarToday,
//     Star,
//     CheckCircle,
//     Check,
//     ArrowBack,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { useLocation, useNavigate } from 'react-router-dom';

// // Constants for styling
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";

// const BookingPage = () => {
//     const [bookings, setBookings] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [search, setSearch] = useState('');
//     const [filterStatus, setFilterStatus] = useState('all');
//     const [openViewBooking, setOpenViewBooking] = useState(false);
//     const [selectedBooking, setSelectedBooking] = useState(null);
//     const [page, setPage] = useState(0);
//     const [rowsPerPage, setRowsPerPage] = useState(10);

//     // For the create booking dialog
//     const [openCreateDialog, setOpenCreateDialog] = useState(false);
//     const [openEditBookingDialog, setOpenEditBookingDialog] = useState(false);
//     const [openAssignTechDialog, setOpenAssignTechDialog] = useState(false);
//     const [enquiryData, setEnquiryData] = useState(null);
//     const [actionType, setActionType] = useState(null);
//     const [selectedBookingForAssign, setSelectedBookingForAssign] = useState(null);
//     const [availableTechnicians] = useState([
//         { id: 1, name: "Arun Kumar", rating: 4.5, jobs: 12, avatarColor: "#4F46E5" },
//         { id: 2, name: "Rahul Sharma", rating: 4.2, jobs: 8, avatarColor: "#10B981" },
//         { id: 3, name: "Rajesh Patel", rating: 4.7, jobs: 15, avatarColor: "#F59E0B" },
//         { id: 4, name: "Suresh Verma", rating: 4.0, jobs: 10, avatarColor: "#8B5CF6" },
//         { id: 5, name: "Mohan Singh", rating: 4.8, jobs: 20, avatarColor: "#EF4444" },
//     ]);

//     // State for assign technician dialog
//     const [selectedTech, setSelectedTech] = useState(null);
//     const [searchTech, setSearchTech] = useState('');

//     const location = useLocation();
//     const navigate = useNavigate();

//     // Mock data matching the image design
//     const mockBookings = [
//         {
//             id: 1,
//             bookingId: "ACDOC1234",
//             userName: "Arlene McCoy",
//             technicianName: "N/A",
//             userContact: "(229) 555-0109",
//             bookingSlot: "04/01/2025 - 2nd",
//             status: "Paid",
//             avatarColor: "#4F46E5",
//             email: "arlene@example.com",
//             customerType: "Regular",
//             address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//         },
//         {
//             id: 2,
//             bookingId: "ACDOC1234",
//             userName: "Jane Cooper",
//             technicianName: "N/A",
//             userContact: "(907) 555-0101",
//             bookingSlot: "04/01/2025 - 1st",
//             status: "Paid",
//             avatarColor: "#10B981",
//             email: "jane@example.com",
//             customerType: "HNI",
//             address: "202, MG Road, Mumbai"
//         },
//         {
//             id: 3,
//             bookingId: "ACDOC1234",
//             userName: "Bessie Cooper",
//             technicianName: "Darrell Steward",
//             userContact: "(907) 555-0101",
//             bookingSlot: "04/01/2025 - 1st",
//             status: "Paid",
//             avatarColor: "#F59E0B",
//             email: "bessie@example.com",
//             customerType: "Regular",
//             address: "303, Connaught Place, Delhi"
//         },
//         {
//             id: 4,
//             bookingId: "ACDOC1234",
//             userName: "Esther Howard",
//             technicianName: "Floyd Miles",
//             userContact: "(209) 555-0104",
//             bookingSlot: "04/01/2025 - 1st",
//             status: "Payment Pending",
//             avatarColor: "#8B5CF6",
//             email: "esther@example.com",
//             customerType: "HNI",
//             address: "404, Brigade Road, Bangalore"
//         },
//         {
//             id: 5,
//             bookingId: "ACDOC1234",
//             userName: "Dianne Russell",
//             technicianName: "Arlene McCoy",
//             userContact: "(209) 555-0104",
//             bookingSlot: "04/01/2025 - 2nd",
//             status: "Payment Pending",
//             avatarColor: "#EF4444",
//             email: "dianne@example.com",
//             customerType: "Regular",
//             address: "505, Park Street, Kolkata"
//         },
//         {
//             id: 6,
//             bookingId: "ACDOC1234",
//             userName: "Jerome Ball",
//             technicianName: "Robert Fox",
//             userContact: "(505) 555-0125",
//             bookingSlot: "04/01/2025 - 2nd",
//             status: "Paid",
//             avatarColor: "#06B6D4",
//             email: "jerome@example.com",
//             customerType: "HNI",
//             address: "606, Charminar Road, Hyderabad"
//         },
//     ];

//     // Mock data for booking details matching the images
//     const mockBookingDetail = {
//         id: 1,
//         bookingId: "ACDOC1234",
//         status: "Paid",
//         fullName: "Satihin",
//         contactNumber: "+91 8839049908",
//         email: "N/A",
//         customerType: "Retail",
//         bookingDate: "16 December 2025",
//         bookingSlot: "FIRST HALF",
//         serviceAddress: "HOME",
//         address: "111, new road, hospital, indore, mp. 452010",

//         // Service Details
//         bookingService: "Repair",
//         brand: "Samsung",
//         bookingSubService: "WINDOW AC - 2",
//         acType: "Window air conditioner",
//         inverter: "Inverter",
//         starRating: "4 Star",
//         tr: "1.6 Tr",
//         numberOfACs: "15",
//         sterilization: "SPLIT AC - 1",

//         // Parts
//         parts: [
//             { name: "Copper Pipe", value: "12345" },
//             { name: "Cable", value: "12345" },
//             { name: "Drain Pipe (Soft)", value: "12345" },
//             { name: "Drain Pipe (Hard)", value: "12345" },
//             { name: "Gas Charging", value: "12345" },
//             { name: "Gas Top-Up", value: "12345" },
//             { name: "Capacitor", value: "12345" },
//             { name: "Contactor", value: "12345" },
//             { name: "Outdoor Stand", value: "12345" },
//             { name: "Jiri", value: "12345" },
//             { name: "Core Cutting", value: "12345" },
//             { name: "No2", value: "12345" },
//         ],

//         // Workshop & Payment
//         partTakenToWorkshop: "Yes",
//         partName: "Motor",
//         amountPaid: "1200",
//         paymentMode: "Online",

//         // Remark
//         remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
//     };

//     // State for edit booking dialog matching the image
//     const [editBookingData, setEditBookingData] = useState({
//         fullName: "sachin",
//         contactNumber: "8839849908",
//         email: "N/A",
//         customerType: "RETAIL",

//         // Services
//         services: [
//             { id: 1, name: "STERILIZATION", selected: true },
//             { id: 2, name: "AMC", selected: false },
//             { id: 3, name: "REPAIR", selected: false },
//             { id: 4, name: "INSTALLATION", selected: false },
//             { id: 5, name: "OTHER", selected: false },
//             { id: 6, name: "COMPRESSOR", selected: false },
//             { id: 7, name: "GAS CHARGING", selected: false },
//             { id: 8, name: "COMMERCIAL AC", selected: false },
//         ],

//         sterilizationDetail: "SPLIT AC - 1",
//         bookingDate: "16-12-2025",
//         serviceAddress: "111, NEW ROAD, INDORE",
//         landmark: "HOSPITAL",
//         state: "MP",
//         pincode: "452010",
//         bookingSlot: "FIRST HALF",

//         // Address type
//         addressType: "Home",
//     });

//     // State for create booking dialog
//     const [createBookingData, setCreateBookingData] = useState({
//         fullName: "",
//         contactNumber: "",
//         email: "",
//         customerType: "RETAIL",

//         // Services
//         services: [
//             { id: 1, name: "STERILIZATION", selected: true },
//             { id: 2, name: "AMC", selected: false },
//             { id: 3, name: "REPAIR", selected: false },
//             { id: 4, name: "INSTALLATION", selected: false },
//             { id: 5, name: "OTHER", selected: false },
//             { id: 6, name: "COMPRESSOR", selected: false },
//             { id: 7, name: "GAS CHARGING", selected: false },
//             { id: 8, name: "COMMERCIAL AC", selected: false },
//         ],

//         sterilizationDetail: "",
//         bookingDate: getCurrentDate(),
//         serviceAddress: "",
//         landmark: "",
//         state: "",
//         pincode: "",
//         bookingSlot: "FIRST HALF",
//         addressType: "Home",
//     });

//     // Get current date in dd-mm-yyyy format
//     function getCurrentDate() {
//         const today = new Date();
//         const day = String(today.getDate()).padStart(2, '0');
//         const month = String(today.getMonth() + 1).padStart(2, '0');
//         const year = today.getFullYear();
//         return `${day}-${month}-${year}`;
//     }

//     useEffect(() => {
//         loadBookings();

//         // Check if redirected from EnquiryPage
//         if (location.state && location.state.fromEnquiryPage) {
//             const { enquiryData, action, createNew } = location.state;

//             console.log('Received from enquiry page:', { enquiryData, action, createNew });

//             if (createNew) {
//                 // Open create booking dialog
//                 setOpenCreateDialog(true);
//             } else if (enquiryData && action) {
//                 // Set enquiry data and open appropriate modal
//                 setEnquiryData(enquiryData);
//                 setActionType(action);

//                 // Find the booking from mock data that matches the enquiry
//                 const matchingBooking = mockBookings.find(b =>
//                     b.userName === enquiryData.userName ||
//                     b.bookingId === enquiryData.bookingId
//                 );

//                 if (matchingBooking) {
//                     // Combine enquiry data with mock booking detail
//                     const combinedData = {
//                         ...mockBookingDetail,
//                         ...matchingBooking,
//                         ...enquiryData
//                     };
//                     setSelectedBooking(combinedData);

//                     // If action is edit, open edit dialog directly
//                     if (action === 'edit') {
//                         setOpenViewBooking(false);
//                         setOpenEditBookingDialog(true);
//                     } else if (action === 'assign') {
//                         setOpenViewBooking(false);
//                         setSelectedBookingForAssign(combinedData);
//                         setOpenAssignTechDialog(true);
//                     } else {
//                         setOpenViewBooking(true);
//                     }
//                 } else {
//                     // Use mock data with enquiry data
//                     setSelectedBooking({
//                         ...mockBookingDetail,
//                         ...enquiryData
//                     });

//                     // If action is edit, open edit dialog directly
//                     if (action === 'edit') {
//                         setOpenViewBooking(false);
//                         setOpenEditBookingDialog(true);
//                     } else if (action === 'assign') {
//                         setOpenViewBooking(false);
//                         setSelectedBookingForAssign({
//                             ...mockBookingDetail,
//                             ...enquiryData
//                         });
//                         setOpenAssignTechDialog(true);
//                     } else {
//                         setOpenViewBooking(true);
//                     }
//                 }

//                 // Clear the location state to prevent reopening on refresh
//                 navigate('/bookings', { replace: true, state: {} });
//             }
//         }
//     }, [location]);

//     const loadBookings = async () => {
//         try {
//             setBookings(mockBookings);
//         } catch (error) {
//             console.error('Error loading bookings:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const statusColors = {
//         Paid: { bg: '#D1FAE5', text: '#059669' },
//         "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
//         "Booking": { bg: '#FEF3C7', text: '#D97706' },
//         "Assigned": { bg: '#D1FAE5', text: '#059669' },
//         "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
//     };

//     const filteredBookings = bookings.filter(booking => {
//         const matchesSearch =
//             booking.userName.toLowerCase().includes(search.toLowerCase()) ||
//             booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
//             booking.userContact.includes(search);

//         const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

//         return matchesSearch && matchesStatus;
//     });

//     const initials = (name) => {
//         return name
//             .split(' ')
//             .map(n => n[0])
//             .join('')
//             .toUpperCase();
//     };

//     const handleViewBooking = (booking) => {
//         setSelectedBooking({ ...mockBookingDetail, ...booking });
//         setOpenViewBooking(true);
//         setEnquiryData(null);
//         setActionType(null);
//     };

//     const handleCreateBooking = () => {
//         setOpenCreateDialog(true);
//     };

//     const handleCloseCreateDialog = () => {
//         setOpenCreateDialog(false);
//         setEnquiryData(null);
//         setActionType(null);
//     };

//     const handleCloseViewBooking = () => {
//         setOpenViewBooking(false);
//         setSelectedBooking(null);
//         setEnquiryData(null);
//         setActionType(null);
//     };

//     const handleCloseEditBookingDialog = () => {
//         setOpenEditBookingDialog(false);
//         setEnquiryData(null);
//         setActionType(null);
//     };

//     const handleAssignTechnician = (booking) => {
//         setSelectedBookingForAssign(booking);
//         setOpenAssignTechDialog(true);
//     };

//     const handleCloseAssignTechDialog = () => {
//         setOpenAssignTechDialog(false);
//         setSelectedBookingForAssign(null);
//         setSelectedTech(null);
//         setSearchTech('');
//         setEnquiryData(null);
//         setActionType(null);
//     };

//     // Handle service click in edit/create dialog
//     const handleServiceClick = (serviceId, isCreate = false) => {
//         if (isCreate) {
//             setCreateBookingData(prev => ({
//                 ...prev,
//                 services: prev.services.map(service =>
//                     service.id === serviceId
//                         ? { ...service, selected: !service.selected }
//                         : service
//                 )
//             }));
//         } else {
//             setEditBookingData(prev => ({
//                 ...prev,
//                 services: prev.services.map(service =>
//                     service.id === serviceId
//                         ? { ...service, selected: !service.selected }
//                         : service
//                 )
//             }));
//         }
//     };

//     // Handle address type change
//     const handleAddressTypeChange = (type, isCreate = false) => {
//         if (isCreate) {
//             setCreateBookingData(prev => ({
//                 ...prev,
//                 addressType: type
//             }));
//         } else {
//             setEditBookingData(prev => ({
//                 ...prev,
//                 addressType: type
//             }));
//         }
//     };

//     // Handle booking slot change
//     const handleBookingSlotChange = (slot, isCreate = false) => {
//         if (isCreate) {
//             setCreateBookingData(prev => ({
//                 ...prev,
//                 bookingSlot: slot
//             }));
//         } else {
//             setEditBookingData(prev => ({
//                 ...prev,
//                 bookingSlot: slot
//             }));
//         }
//     };

//     // Handle technician selection in assign dialog
//     const handleTechSelect = (tech) => {
//         setSelectedTech(tech);
//     };

//     // Handle assign technician
//     const handleAssign = () => {
//         if (selectedTech && selectedBookingForAssign) {
//             console.log(`Assigned ${selectedTech.name} to booking ${selectedBookingForAssign.bookingId}`);

//             // Update the local state for demonstration
//             const updatedBookings = bookings.map(b =>
//                 b.id === selectedBookingForAssign.id
//                     ? { ...b, technicianName: selectedTech.name }
//                     : b
//             );
//             setBookings(updatedBookings);

//             handleCloseAssignTechDialog();
//             alert(`Technician ${selectedTech.name} assigned successfully!`);
//         }
//     };

//     // Filter technicians based on search
//     const filteredTechs = availableTechnicians.filter(tech =>
//         tech.name.toLowerCase().includes(searchTech.toLowerCase())
//     );

//     // Create Booking Dialog Component - इमेज के अनुसार सरल फॉर्म
//     const CreateBookingDialog = ({ open, onClose }) => {
//         return (
//             <Dialog
//                 open={open}
//                 onClose={onClose}
//                 maxWidth="md"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         background: cardBg,
//                         borderRadius: "12px",
//                         color: textPrimary,
//                         border: border,
//                         maxHeight: "90vh",
//                         overflow: 'auto',
//                     }
//                 }}
//             >
//                 <DialogTitle sx={{
//                     p: 3,
//                     borderBottom: border,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     background: "rgba(30, 41, 59, 0.3)"
//                 }}>
//                     <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//                         Create New Booking
//                     </Typography>
//                     <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//                         <Close />
//                     </IconButton>
//                 </DialogTitle>

//                 <DialogContent sx={{ p: 3 }}>
//                     {/* Customer Information - Top Section */}
//                     <Grid container spacing={2} sx={{ mb: 4 }}>
//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Full Name
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={createBookingData.fullName}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                                     placeholder="Enter full name"
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Contact Number
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={createBookingData.contactNumber}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
//                                     placeholder="Enter contact number"
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Email Address
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={createBookingData.email}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, email: e.target.value }))}
//                                     placeholder="Enter email address"
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Customer Type
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={createBookingData.customerType}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, customerType: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>
//                     </Grid>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* All Services Section - इमेज के अनुसार */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 16,
//                             fontWeight: 600,
//                             mb: 3
//                         }}>
//                             All Services
//                         </Typography>

//                         {/* Services Grid - 2x4 layout इमेज के अनुसार */}
//                         <Grid container spacing={2}>
//                             {createBookingData.services.map((service) => (
//                                 <Grid item xs={6} sm={4} md={3} key={service.id}>
//                                     <Box
//                                         onClick={() => handleServiceClick(service.id, true)}
//                                         sx={{
//                                             p: 2,
//                                             background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
//                                             border: '1px solid',
//                                             borderColor: service.selected ? '#641A89' : '#334155',
//                                             borderRadius: '8px',
//                                             cursor: 'pointer',
//                                             display: 'flex',
//                                             flexDirection: 'column',
//                                             alignItems: 'center',
//                                             justifyContent: 'center',
//                                             minHeight: '80px',
//                                             textAlign: 'center',
//                                             position: 'relative',
//                                             '&:hover': {
//                                                 background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                                             }
//                                         }}
//                                     >
//                                         <Typography
//                                             sx={{
//                                                 color: service.selected ? '#C084FC' : textPrimary,
//                                                 fontSize: 12,
//                                                 fontWeight: 600,
//                                                 textAlign: 'center',
//                                                 lineHeight: 1.2
//                                             }}
//                                         >
//                                             {service.name}
//                                         </Typography>
//                                         {service.selected && (
//                                             <Box sx={{
//                                                 position: 'absolute',
//                                                 top: 4,
//                                                 right: 4,
//                                                 width: 20,
//                                                 height: 20,
//                                                 borderRadius: '50%',
//                                                 background: '#22C55E',
//                                                 display: 'flex',
//                                                 alignItems: 'center',
//                                                 justifyContent: 'center'
//                                             }}>
//                                                 <Check sx={{ color: 'white', fontSize: 14 }} />
//                                             </Box>
//                                         )}
//                                     </Box>
//                                 </Grid>
//                             ))}
//                         </Grid>
//                     </Box>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* Sterilization Section - इमेज के अनुसार */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 16,
//                             fontWeight: 600,
//                             mb: 2
//                         }}>
//                             STERILIZATION
//                         </Typography>
//                         <TextField
//                             fullWidth
//                             value={createBookingData.sterilizationDetail}
//                             onChange={(e) => setCreateBookingData(prev => ({ ...prev, sterilizationDetail: e.target.value }))}
//                             placeholder="Enter sterilization details"
//                             sx={{
//                                 '& .MuiOutlinedInput-root': {
//                                     color: textPrimary,
//                                     background: "#1E293B",
//                                     borderRadius: "6px",
//                                     '& fieldset': {
//                                         borderColor: '#334155'
//                                     },
//                                     '&:hover fieldset': {
//                                         borderColor: '#475569'
//                                     },
//                                 },
//                                 maxWidth: '300px'
//                             }}
//                             InputProps={{
//                                 sx: { height: "40px" }
//                             }}
//                         />
//                     </Box>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* Booking Date and Address Section - इमेज के अनुसार */}
//                     <Grid container spacing={3} sx={{ mb: 4 }}>
//                         <Grid item xs={12} md={6}>
//                             <Box>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Booking Date
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={createBookingData.bookingDate}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>

//                             <Box sx={{ mt: 3 }}>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Service Address
//                                 </Typography>

//                                 {/* Address Type Buttons - इमेज के अनुसार */}
//                                 <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                                     <Button
//                                         variant={createBookingData.addressType === 'Home' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Home', true)}
//                                         sx={{
//                                             background: createBookingData.addressType === 'Home' ? '#641A89' : 'transparent',
//                                             color: createBookingData.addressType === 'Home' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: createBookingData.addressType === 'Home' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: createBookingData.addressType === 'Home' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: createBookingData.addressType === 'Home' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Home
//                                     </Button>
//                                     <Button
//                                         variant={createBookingData.addressType === 'Office' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Office', true)}
//                                         sx={{
//                                             background: createBookingData.addressType === 'Office' ? '#641A89' : 'transparent',
//                                             color: createBookingData.addressType === 'Office' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: createBookingData.addressType === 'Office' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: createBookingData.addressType === 'Office' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: createBookingData.addressType === 'Office' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Office
//                                     </Button>
//                                     <Button
//                                         variant={createBookingData.addressType === 'Other' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Other', true)}
//                                         sx={{
//                                             background: createBookingData.addressType === 'Other' ? '#641A89' : 'transparent',
//                                             color: createBookingData.addressType === 'Other' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: createBookingData.addressType === 'Other' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: createBookingData.addressType === 'Other' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: createBookingData.addressType === 'Other' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Other
//                                     </Button>
//                                 </Box>

//                                 {/* Address Fields */}
//                                 <TextField
//                                     fullWidth
//                                     placeholder="Street Address"
//                                     value={createBookingData.serviceAddress}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                         mb: 2
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />

//                                 <Grid container spacing={2}>
//                                     <Grid item xs={6}>
//                                         <TextField
//                                             fullWidth
//                                             placeholder="Landmark"
//                                             value={createBookingData.landmark}
//                                             onChange={(e) => setCreateBookingData(prev => ({ ...prev, landmark: e.target.value }))}
//                                             sx={{
//                                                 '& .MuiOutlinedInput-root': {
//                                                     color: textPrimary,
//                                                     background: "#1E293B",
//                                                     borderRadius: "6px",
//                                                     '& fieldset': {
//                                                         borderColor: '#334155'
//                                                     },
//                                                     '&:hover fieldset': {
//                                                         borderColor: '#475569'
//                                                     },
//                                                 },
//                                             }}
//                                             InputProps={{
//                                                 sx: { height: "40px" }
//                                             }}
//                                         />
//                                     </Grid>
//                                     <Grid item xs={6}>
//                                         <TextField
//                                             fullWidth
//                                             placeholder="State"
//                                             value={createBookingData.state}
//                                             onChange={(e) => setCreateBookingData(prev => ({ ...prev, state: e.target.value }))}
//                                             sx={{
//                                                 '& .MuiOutlinedInput-root': {
//                                                     color: textPrimary,
//                                                     background: "#1E293B",
//                                                     borderRadius: "6px",
//                                                     '& fieldset': {
//                                                         borderColor: '#334155'
//                                                     },
//                                                     '&:hover fieldset': {
//                                                         borderColor: '#475569'
//                                                     },
//                                                 },
//                                             }}
//                                             InputProps={{
//                                                 sx: { height: "40px" }
//                                             }}
//                                         />
//                                     </Grid>
//                                 </Grid>

//                                 <TextField
//                                     fullWidth
//                                     placeholder="Pincode"
//                                     value={createBookingData.pincode}
//                                     onChange={(e) => setCreateBookingData(prev => ({ ...prev, pincode: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                         mt: 2
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} md={6}>
//                             <Box>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Booking Slot
//                                 </Typography>

//                                 <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
//                                     <Button
//                                         fullWidth
//                                         variant={createBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                                         onClick={() => handleBookingSlotChange('FIRST HALF', true)}
//                                         sx={{
//                                             background: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                                             color: createBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 2,
//                                             '&:hover': {
//                                                 background: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         FIRST HALF
//                                     </Button>
//                                     <Button
//                                         fullWidth
//                                         variant={createBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                                         onClick={() => handleBookingSlotChange('SECOND HALF', true)}
//                                         sx={{
//                                             background: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                                             color: createBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 2,
//                                             '&:hover': {
//                                                 background: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         SECOND HALF
//                                     </Button>
//                                 </Box>
//                             </Box>
//                         </Grid>
//                     </Grid>
//                 </DialogContent>

//                 <DialogActions sx={{
//                     p: 3,
//                     borderTop: border,
//                     justifyContent: "space-between"
//                 }}>
//                     <Button
//                         onClick={onClose}
//                         sx={{
//                             color: textSecondary,
//                             border: border,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "rgba(148, 163, 184, 0.1)"
//                             }
//                         }}
//                     >
//                         Cancel
//                     </Button>

//                     <Button
//                         onClick={() => {
//                             console.log('Creating booking with data:', createBookingData);
//                             onClose();
//                             alert('Booking created successfully!');

//                             // Reset form
//                             setCreateBookingData({
//                                 fullName: "",
//                                 contactNumber: "",
//                                 email: "",
//                                 customerType: "RETAIL",
//                                 services: [
//                                     { id: 1, name: "STERILIZATION", selected: true },
//                                     { id: 2, name: "AMC", selected: false },
//                                     { id: 3, name: "REPAIR", selected: false },
//                                     { id: 4, name: "INSTALLATION", selected: false },
//                                     { id: 5, name: "OTHER", selected: false },
//                                     { id: 6, name: "COMPRESSOR", selected: false },
//                                     { id: 7, name: "GAS CHARGING", selected: false },
//                                     { id: 8, name: "COMMERCIAL AC", selected: false },
//                                 ],
//                                 sterilizationDetail: "",
//                                 bookingDate: getCurrentDate(),
//                                 serviceAddress: "",
//                                 landmark: "",
//                                 state: "",
//                                 pincode: "",
//                                 bookingSlot: "FIRST HALF",
//                                 addressType: "Home",
//                             });
//                         }}
//                         sx={{
//                             background: "#641A89",
//                             color: textPrimary,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "#7B2CBF"
//                             }
//                         }}
//                     >
//                         Create Booking
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         );
//     };

//     // Edit Booking Dialog Component
//     const EditBookingDialog = ({ open, onClose }) => {
//         return (
//             <Dialog
//                 open={open}
//                 onClose={onClose}
//                 maxWidth="md"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         background: cardBg,
//                         borderRadius: "12px",
//                         color: textPrimary,
//                         border: border,
//                         maxHeight: "90vh",
//                         overflow: 'auto',
//                     }
//                 }}
//             >
//                 <DialogTitle sx={{
//                     p: 3,
//                     borderBottom: border,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     background: "rgba(30, 41, 59, 0.3)"
//                 }}>
//                     <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//                         Edit Booking
//                     </Typography>
//                     <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//                         <Close />
//                     </IconButton>
//                 </DialogTitle>

//                 <DialogContent sx={{ p: 3 }}>
//                     {/* Customer Information - Top Section */}
//                     <Grid container spacing={2} sx={{ mb: 4 }}>
//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Full Name
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={editBookingData.fullName}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, fullName: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Contact Number
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={editBookingData.contactNumber}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Email Address
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={editBookingData.email}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, email: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} sm={6} md={3}>
//                             <Box>
//                                 <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                     Customer Type
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={editBookingData.customerType}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, customerType: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>
//                     </Grid>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* All Services Section */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 16,
//                             fontWeight: 600,
//                             mb: 3
//                         }}>
//                             All Services
//                         </Typography>

//                         {/* Services Grid - 2x4 layout */}
//                         <Grid container spacing={2}>
//                             {editBookingData.services.map((service) => (
//                                 <Grid item xs={6} sm={4} md={3} key={service.id}>
//                                     <Box
//                                         onClick={() => handleServiceClick(service.id)}
//                                         sx={{
//                                             p: 2,
//                                             background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
//                                             border: '1px solid',
//                                             borderColor: service.selected ? '#641A89' : '#334155',
//                                             borderRadius: '8px',
//                                             cursor: 'pointer',
//                                             display: 'flex',
//                                             flexDirection: 'column',
//                                             alignItems: 'center',
//                                             justifyContent: 'center',
//                                             minHeight: '80px',
//                                             textAlign: 'center',
//                                             position: 'relative',
//                                             '&:hover': {
//                                                 background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
//                                             }
//                                         }}
//                                     >
//                                         <Typography
//                                             sx={{
//                                                 color: service.selected ? '#C084FC' : textPrimary,
//                                                 fontSize: 12,
//                                                 fontWeight: 600,
//                                                 textAlign: 'center',
//                                                 lineHeight: 1.2
//                                             }}
//                                         >
//                                             {service.name}
//                                         </Typography>
//                                         {service.selected && (
//                                             <Box sx={{
//                                                 position: 'absolute',
//                                                 top: 4,
//                                                 right: 4,
//                                                 width: 20,
//                                                 height: 20,
//                                                 borderRadius: '50%',
//                                                 background: '#22C55E',
//                                                 display: 'flex',
//                                                 alignItems: 'center',
//                                                 justifyContent: 'center'
//                                             }}>
//                                                 <Check sx={{ color: 'white', fontSize: 14 }} />
//                                             </Box>
//                                         )}
//                                     </Box>
//                                 </Grid>
//                             ))}
//                         </Grid>
//                     </Box>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* Sterilization Section */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 16,
//                             fontWeight: 600,
//                             mb: 2
//                         }}>
//                             STERILIZATION
//                         </Typography>
//                         <TextField
//                             fullWidth
//                             value={editBookingData.sterilizationDetail}
//                             onChange={(e) => setEditBookingData(prev => ({ ...prev, sterilizationDetail: e.target.value }))}
//                             sx={{
//                                 '& .MuiOutlinedInput-root': {
//                                     color: textPrimary,
//                                     background: "#1E293B",
//                                     borderRadius: "6px",
//                                     '& fieldset': {
//                                         borderColor: '#334155'
//                                     },
//                                     '&:hover fieldset': {
//                                         borderColor: '#475569'
//                                     },
//                                 },
//                                 maxWidth: '300px'
//                             }}
//                             InputProps={{
//                                 sx: { height: "40px" }
//                             }}
//                         />
//                     </Box>

//                     {/* Divider */}
//                     <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                     {/* Booking Date and Address Section */}
//                     <Grid container spacing={3} sx={{ mb: 4 }}>
//                         <Grid item xs={12} md={6}>
//                             <Box>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Booking Date
//                                 </Typography>
//                                 <TextField
//                                     fullWidth
//                                     value={editBookingData.bookingDate}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>

//                             <Box sx={{ mt: 3 }}>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Service Address
//                                 </Typography>

//                                 {/* Address Type Buttons */}
//                                 <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                                     <Button
//                                         variant={editBookingData.addressType === 'Home' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Home')}
//                                         sx={{
//                                             background: editBookingData.addressType === 'Home' ? '#641A89' : 'transparent',
//                                             color: editBookingData.addressType === 'Home' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: editBookingData.addressType === 'Home' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: editBookingData.addressType === 'Home' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: editBookingData.addressType === 'Home' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Home
//                                     </Button>
//                                     <Button
//                                         variant={editBookingData.addressType === 'Office' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Office')}
//                                         sx={{
//                                             background: editBookingData.addressType === 'Office' ? '#641A89' : 'transparent',
//                                             color: editBookingData.addressType === 'Office' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: editBookingData.addressType === 'Office' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: editBookingData.addressType === 'Office' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: editBookingData.addressType === 'Office' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Office
//                                     </Button>
//                                     <Button
//                                         variant={editBookingData.addressType === 'Other' ? 'contained' : 'outlined'}
//                                         onClick={() => handleAddressTypeChange('Other')}
//                                         sx={{
//                                             background: editBookingData.addressType === 'Other' ? '#641A89' : 'transparent',
//                                             color: editBookingData.addressType === 'Other' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: editBookingData.addressType === 'Other' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 1,
//                                             px: 3,
//                                             '&:hover': {
//                                                 background: editBookingData.addressType === 'Other' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: editBookingData.addressType === 'Other' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         Other
//                                     </Button>
//                                 </Box>

//                                 {/* Address Fields */}
//                                 <TextField
//                                     fullWidth
//                                     placeholder="Street Address"
//                                     value={editBookingData.serviceAddress}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                         mb: 2
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />

//                                 <Grid container spacing={2}>
//                                     <Grid item xs={6}>
//                                         <TextField
//                                             fullWidth
//                                             placeholder="Landmark"
//                                             value={editBookingData.landmark}
//                                             onChange={(e) => setEditBookingData(prev => ({ ...prev, landmark: e.target.value }))}
//                                             sx={{
//                                                 '& .MuiOutlinedInput-root': {
//                                                     color: textPrimary,
//                                                     background: "#1E293B",
//                                                     borderRadius: "6px",
//                                                     '& fieldset': {
//                                                         borderColor: '#334155'
//                                                     },
//                                                     '&:hover fieldset': {
//                                                         borderColor: '#475569'
//                                                     },
//                                                 },
//                                             }}
//                                             InputProps={{
//                                                 sx: { height: "40px" }
//                                             }}
//                                         />
//                                     </Grid>
//                                     <Grid item xs={6}>
//                                         <TextField
//                                             fullWidth
//                                             placeholder="State"
//                                             value={editBookingData.state}
//                                             onChange={(e) => setEditBookingData(prev => ({ ...prev, state: e.target.value }))}
//                                             sx={{
//                                                 '& .MuiOutlinedInput-root': {
//                                                     color: textPrimary,
//                                                     background: "#1E293B",
//                                                     borderRadius: "6px",
//                                                     '& fieldset': {
//                                                         borderColor: '#334155'
//                                                     },
//                                                     '&:hover fieldset': {
//                                                         borderColor: '#475569'
//                                                     },
//                                                 },
//                                             }}
//                                             InputProps={{
//                                                 sx: { height: "40px" }
//                                             }}
//                                         />
//                                     </Grid>
//                                 </Grid>

//                                 <TextField
//                                     fullWidth
//                                     placeholder="Pincode"
//                                     value={editBookingData.pincode}
//                                     onChange={(e) => setEditBookingData(prev => ({ ...prev, pincode: e.target.value }))}
//                                     sx={{
//                                         '& .MuiOutlinedInput-root': {
//                                             color: textPrimary,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             '& fieldset': {
//                                                 borderColor: '#334155'
//                                             },
//                                             '&:hover fieldset': {
//                                                 borderColor: '#475569'
//                                             },
//                                         },
//                                         mt: 2
//                                     }}
//                                     InputProps={{
//                                         sx: { height: "40px" }
//                                     }}
//                                 />
//                             </Box>
//                         </Grid>

//                         <Grid item xs={12} md={6}>
//                             <Box>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     Booking Slot
//                                 </Typography>

//                                 <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
//                                     <Button
//                                         fullWidth
//                                         variant={editBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
//                                         onClick={() => handleBookingSlotChange('FIRST HALF')}
//                                         sx={{
//                                             background: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
//                                             color: editBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 2,
//                                             '&:hover': {
//                                                 background: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         FIRST HALF
//                                     </Button>
//                                     <Button
//                                         fullWidth
//                                         variant={editBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
//                                         onClick={() => handleBookingSlotChange('SECOND HALF')}
//                                         sx={{
//                                             background: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
//                                             color: editBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
//                                             border: '1px solid',
//                                             borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
//                                             borderRadius: "6px",
//                                             textTransform: 'none',
//                                             fontSize: 14,
//                                             py: 2,
//                                             '&:hover': {
//                                                 background: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
//                                                 borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
//                                             }
//                                         }}
//                                     >
//                                         SECOND HALF
//                                     </Button>
//                                 </Box>
//                             </Box>
//                         </Grid>
//                     </Grid>
//                 </DialogContent>

//                 <DialogActions sx={{
//                     p: 3,
//                     borderTop: border,
//                     justifyContent: "space-between"
//                 }}>
//                     <Button
//                         onClick={handleCloseEditBookingDialog}
//                         sx={{
//                             color: textSecondary,
//                             border: border,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "rgba(148, 163, 184, 0.1)"
//                             }
//                         }}
//                     >
//                         Cancel
//                     </Button>

//                     <Button
//                         onClick={() => {
//                             console.log('Updated booking data:', editBookingData);
//                             handleCloseEditBookingDialog();
//                             alert('Booking updated successfully!');
//                         }}
//                         sx={{
//                             background: "#641A89",
//                             color: textPrimary,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "#7B2CBF"
//                             }
//                         }}
//                     >
//                         Save
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         );
//     };

//     // View Booking Dialog Component - इमेज के अनुसार
//     const ViewBookingDialog = ({ open, onClose, booking }) => {
//         if (!booking) return null;

//         return (
//             <Dialog
//                 open={open}
//                 onClose={onClose}
//                 maxWidth="lg"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         background: cardBg,
//                         borderRadius: "12px",
//                         color: textPrimary,
//                         border: border,
//                         maxHeight: "90vh",
//                         overflow: 'auto',
//                     }
//                 }}
//             >
//                 <DialogTitle sx={{
//                     p: 3,
//                     borderBottom: border,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     background: "rgba(30, 41, 59, 0.3)"
//                 }}>
//                     <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//                         Booking Details
//                     </Typography>
//                     <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//                         <Close />
//                     </IconButton>
//                 </DialogTitle>

//                 <DialogContent sx={{ p: 0 }}>
//                     {/* Main Content matching the image layout */}
//                     <Box sx={{ p: 3 }}>
//                         {/* Customer Details Section - First image from your files */}
//                         <Box sx={{ mb: 4 }}>
//                             <Typography sx={{
//                                 color: textPrimary,
//                                 fontSize: 18,
//                                 fontWeight: 600,
//                                 mb: 3,
//                                 pb: 2,
//                                 borderBottom: border
//                             }}>
//                                 Customer Detail
//                             </Typography>

//                             <Grid container spacing={2}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Full Name
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 Satihin
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Contact Number
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 +91 8839049908
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Customer Type
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 Retail
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Booking Date
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 16 December 2025
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Booking Slot
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 FIRST HALF
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Service Address
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 HOME
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} md={6}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Address
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border,
//                                             minHeight: "52px"
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 111, new road, hospital, indore, mp. 452010
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>
//                             </Grid>
//                         </Box>

//                         {/* Service Details Section - Second image from your files */}
//                         <Box sx={{ mb: 4 }}>
//                             <Typography sx={{
//                                 color: textPrimary,
//                                 fontSize: 18,
//                                 fontWeight: 600,
//                                 mb: 3,
//                                 pb: 2,
//                                 borderBottom: border
//                             }}>
//                                 Service Detail
//                             </Typography>

//                             {/* Sterilization Section */}
//                             <Box sx={{ mb: 3 }}>
//                                 <Typography sx={{
//                                     color: textPrimary,
//                                     fontSize: 16,
//                                     fontWeight: 600,
//                                     mb: 2
//                                 }}>
//                                     STERILIZATION
//                                 </Typography>
//                                 <Box sx={{
//                                     p: 2,
//                                     background: "#1E293B",
//                                     borderRadius: "6px",
//                                     border: border,
//                                     display: 'inline-block'
//                                 }}>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                         SPLIT AC - 1
//                                     </Typography>
//                                 </Box>
//                             </Box>

//                             {/* Divider */}
//                             <Divider sx={{ borderColor: '#334155', my: 3 }} />

//                             {/* Service Table */}
//                             <Box sx={{
//                                 background: "#1E293B",
//                                 borderRadius: "8px",
//                                 border: border,
//                                 overflow: 'hidden',
//                                 mb: 3
//                             }}>
//                                 <Table>
//                                     <TableBody>
//                                         {/* First Row */}
//                                         <TableRow sx={{ borderBottom: border }}>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                                                 Booking Service
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                                                 Repair
//                                             </TableCell>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
//                                                 Brand
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500, width: '25%' }}>
//                                                 Samsung
//                                             </TableCell>
//                                         </TableRow>

//                                         {/* Second Row */}
//                                         <TableRow sx={{ borderBottom: border }}>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 Booking Sub-Service
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                                                 WINDOW AC - 2
//                                             </TableCell>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 AC Type
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                                                 Window air conditioner
//                                             </TableCell>
//                                         </TableRow>

//                                         {/* Third Row */}
//                                         <TableRow sx={{ borderBottom: border }}>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 Inverter
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                                                 Inverter
//                                             </TableCell>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 Star Rating
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                                                 4 Star
//                                             </TableCell>
//                                         </TableRow>

//                                         {/* Fourth Row */}
//                                         <TableRow>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 Tr
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
//                                                 1.6 Tr
//                                             </TableCell>
//                                             <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
//                                                 Number of ACs
//                                             </TableCell>
//                                             <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
//                                                 15
//                                             </TableCell>
//                                         </TableRow>
//                                     </TableBody>
//                                 </Table>
//                             </Box>

//                             {/* Parts Grid - 3x4 grid from image */}
//                             <Grid container spacing={2}>
//                                 {/* First Row */}
//                                 {[
//                                     { name: "Copper Pipe", value: "12345" },
//                                     { name: "Cable", value: "12345" },
//                                     { name: "Drain Pipe (Soft)", value: "12345" },
//                                 ].map((part, index) => (
//                                     <Grid item xs={12} sm={6} md={4} key={index}>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border,
//                                             display: 'flex',
//                                             justifyContent: 'space-between',
//                                             alignItems: 'center'
//                                         }}>
//                                             <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                                                 {part.name}
//                                             </Typography>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 {part.value}
//                                             </Typography>
//                                         </Box>
//                                     </Grid>
//                                 ))}

//                                 {/* Second Row */}
//                                 {[
//                                     { name: "Drain Pipe (Hard)", value: "12345" },
//                                     { name: "Gas Charging", value: "12345" },
//                                     { name: "Gas Top-Up", value: "12345" },
//                                 ].map((part, index) => (
//                                     <Grid item xs={12} sm={6} md={4} key={index}>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border,
//                                             display: 'flex',
//                                             justifyContent: 'space-between',
//                                             alignItems: 'center'
//                                         }}>
//                                             <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                                                 {part.name}
//                                             </Typography>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 {part.value}
//                                             </Typography>
//                                         </Box>
//                                     </Grid>
//                                 ))}

//                                 {/* Third Row */}
//                                 {[
//                                     { name: "Capacitor", value: "12345" },
//                                     { name: "Contactor", value: "12345" },
//                                     { name: "Outdoor Stand", value: "12345" },
//                                 ].map((part, index) => (
//                                     <Grid item xs={12} sm={6} md={4} key={index}>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border,
//                                             display: 'flex',
//                                             justifyContent: 'space-between',
//                                             alignItems: 'center'
//                                         }}>
//                                             <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                                                 {part.name}
//                                             </Typography>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 {part.value}
//                                             </Typography>
//                                         </Box>
//                                     </Grid>
//                                 ))}

//                                 {/* Fourth Row */}
//                                 {[
//                                     { name: "Jiri", value: "12345" },
//                                     { name: "Core Cutting", value: "12345" },
//                                     { name: "No2", value: "12345" },
//                                 ].map((part, index) => (
//                                     <Grid item xs={12} sm={6} md={4} key={index}>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border,
//                                             display: 'flex',
//                                             justifyContent: 'space-between',
//                                             alignItems: 'center'
//                                         }}>
//                                             <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                                                 {part.name}
//                                             </Typography>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 {part.value}
//                                             </Typography>
//                                         </Box>
//                                     </Grid>
//                                 ))}
//                             </Grid>
//                         </Box>

//                         {/* Workshop and Payment Section - From first image */}
//                         <Box sx={{ mb: 4 }}>
//                             <Typography sx={{
//                                 color: textPrimary,
//                                 fontSize: 18,
//                                 fontWeight: 600,
//                                 mb: 3,
//                                 pb: 2,
//                                 borderBottom: border
//                             }}>
//                                 Workshop & Payment Details
//                             </Typography>

//                             <Grid container spacing={2}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Part Taken to Workshop
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 Yes
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Part Name
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 Motor
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Amount Paid
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 1200
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>

//                                 <Grid item xs={12} sm={6} md={3}>
//                                     <Box>
//                                         <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
//                                             Payment Mode
//                                         </Typography>
//                                         <Box sx={{
//                                             p: 2,
//                                             background: "#1E293B",
//                                             borderRadius: "6px",
//                                             border: border
//                                         }}>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                                 Online
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                 </Grid>
//                             </Grid>
//                         </Box>

//                         {/* Remarks Section */}
//                         <Box>
//                             <Typography sx={{
//                                 color: textPrimary,
//                                 fontSize: 18,
//                                 fontWeight: 600,
//                                 mb: 3,
//                                 pb: 2,
//                                 borderBottom: border
//                             }}>
//                                 Remarks
//                             </Typography>

//                             <Box sx={{
//                                 p: 3,
//                                 background: "#1E293B",
//                                 borderRadius: "6px",
//                                 border: border,
//                                 minHeight: "100px"
//                             }}>
//                                 <Typography sx={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>
//                                     There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
//                                 </Typography>
//                             </Box>
//                         </Box>
//                     </Box>
//                 </DialogContent>

//                 <DialogActions sx={{
//                     p: 3,
//                     borderTop: border,
//                     justifyContent: "flex-end",
//                     gap: 2
//                 }}>
//                     <Button
//                         onClick={onClose}
//                         sx={{
//                             color: textSecondary,
//                             border: border,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "rgba(148, 163, 184, 0.1)"
//                             }
//                         }}
//                     >
//                         Close
//                     </Button>

//                     <Button
//                         startIcon={<Print />}
//                         sx={{
//                             color: textPrimary,
//                             border: border,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             background: "#1E293B",
//                             '&:hover': {
//                                 background: "#334155"
//                             }
//                         }}
//                     >
//                         Print
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         );
//     };
//     const AssignTechnicianDialog = ({ open, onClose, booking }) => {
//         return (
//             <Dialog
//                 open={open}
//                 onClose={onClose}
//                 maxWidth="md"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         background: cardBg,
//                         borderRadius: "12px",
//                         color: textPrimary,
//                         border: border,
//                         maxHeight: "90vh",
//                         overflow: 'auto',
//                     }
//                 }}
//             >
//                 <DialogTitle sx={{
//                     p: 3,
//                     borderBottom: border,
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     background: "rgba(30, 41, 59, 0.3)"
//                 }}>
//                     <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
//                         Assign Technician
//                     </Typography>
//                     <IconButton onClick={onClose} sx={{ color: textSecondary }}>
//                         <Close />
//                     </IconButton>
//                 </DialogTitle>

//                 <DialogContent sx={{ p: 3 }}>
//                     {/* Booking Detail Section - इमेज के अनुसार */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 18,
//                             fontWeight: 600,
//                             mb: 3,
//                             pb: 2,
//                             borderBottom: border
//                         }}>
//                             Booking Detail
//                         </Typography>

//                         <Grid container spacing={2}>
//                             <Grid item xs={12} md={6}>
//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Full Name
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         Sachin
//                                     </Typography>
//                                 </Box>

//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Customer Type
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         RETAIL
//                                     </Typography>
//                                 </Box>

//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Booking Slot
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         First half
//                                     </Typography>
//                                 </Box>

//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Address
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         111, new road, hospital, indore, mp, 452010
//                                     </Typography>
//                                 </Box>
//                             </Grid>

//                             <Grid item xs={12} md={6}>
//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Contact Number
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         +91 6839049908
//                                     </Typography>
//                                 </Box>

//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Booking Date
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         15 December 2025
//                                     </Typography>
//                                 </Box>

//                                 <Box sx={{ mb: 2 }}>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                         Service Address
//                                     </Typography>
//                                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                         HOME
//                                     </Typography>
//                                 </Box>
//                             </Grid>
//                         </Grid>
//                     </Box>

//                     {/* Service Detail Section */}
//                     <Box sx={{ mb: 4 }}>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 18,
//                             fontWeight: 600,
//                             mb: 2,
//                             pb: 2,
//                             borderBottom: border
//                         }}>
//                             Service Detail
//                         </Typography>

//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600 }}>
//                                 STERILIZATION
//                             </Typography>
//                             <Box sx={{
//                                 p: 1,
//                                 px: 2,
//                                 background: "#1E293B",
//                                 borderRadius: "6px",
//                                 border: border
//                             }}>
//                                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                                     SPLIT - 1
//                                 </Typography>
//                             </Box>
//                         </Box>
//                     </Box>

//                     {/* Assign Technician Section */}
//                     <Box>
//                         <Typography sx={{
//                             color: textPrimary,
//                             fontSize: 18,
//                             fontWeight: 600,
//                             mb: 3,
//                             pb: 2,
//                             borderBottom: border
//                         }}>
//                             Assign Technician
//                         </Typography>

//                         {/* Search Technician */}
//                         <Box sx={{ mb: 3 }}>
//                             <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                 Search Technician
//                             </Typography>
//                             <TextField
//                                 fullWidth
//                                 placeholder="Search technician"
//                                 value={searchTech}
//                                 onChange={(e) => setSearchTech(e.target.value)}
//                                 sx={{
//                                     '& .MuiOutlinedInput-root': {
//                                         color: textPrimary,
//                                         background: "#1E293B",
//                                         borderRadius: "6px",
//                                         '& fieldset': {
//                                             borderColor: '#334155'
//                                         },
//                                         '&:hover fieldset': {
//                                             borderColor: '#475569'
//                                         },
//                                     },
//                                     maxWidth: '300px'
//                                 }}
//                                 InputProps={{
//                                     startAdornment: (
//                                         <InputAdornment position="start">
//                                             <Search sx={{ color: textSecondary }} />
//                                         </InputAdornment>
//                                     ),
//                                     sx: { height: "40px" }
//                                 }}
//                             />
//                         </Box>

//                         {/* Sort By */}
//                         <Box sx={{ mb: 4 }}>
//                             <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
//                                 Sort by
//                             </Typography>
//                             <Select
//                                 value="name"
//                                 sx={{
//                                     color: textPrimary,
//                                     background: "#1E293B",
//                                     borderRadius: "6px",
//                                     '& .MuiOutlinedInput-notchedOutline': {
//                                         borderColor: '#334155'
//                                     },
//                                     '&:hover .MuiOutlinedInput-notchedOutline': {
//                                         borderColor: '#475569'
//                                     },
//                                     maxWidth: '200px'
//                                 }}
//                             >
//                                 <MenuItem value="name">Name</MenuItem>
//                                 <MenuItem value="rating">Rating</MenuItem>
//                                 <MenuItem value="jobs">Jobs Completed</MenuItem>
//                             </Select>
//                         </Box>

//                         {/* Technician List */}
//                         <Box sx={{ mb: 3 }}>
//                             <Typography sx={{ color: textSecondary, fontSize: 12, mb: 2 }}>
//                                 Technician
//                             </Typography>

//                             {/* Single Technician Card - इमेज के अनुसार */}
//                             <Box sx={{
//                                 p: 2,
//                                 background: "#1E293B",
//                                 borderRadius: "8px",
//                                 border: border,
//                                 cursor: 'pointer',
//                                 '&:hover': {
//                                     background: "#334155",
//                                     borderColor: '#475569'
//                                 }
//                             }}>
//                                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                         <Avatar sx={{ bgcolor: '#4F46E5', width: 40, height: 40 }}>
//                                             SN
//                                         </Avatar>
//                                         <Box>
//                                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                                                 Strap Nabiya
//                                             </Typography>
//                                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                                 +91 7000762544
//                                             </Typography>
//                                         </Box>
//                                     </Box>
//                                     <Typography sx={{ color: textSecondary, fontSize: 12, fontWeight: 600 }}>
//                                         Technician
//                                     </Typography>
//                                 </Box>
//                             </Box>
//                         </Box>

//                         {/* Pagination */}
//                         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3 }}>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 Rows per page: 5 ▼
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                                 1-1 of 1
//                             </Typography>
//                         </Box>
//                     </Box>
//                 </DialogContent>

//                 <DialogActions sx={{
//                     p: 3,
//                     borderTop: border,
//                     justifyContent: "space-between"
//                 }}>
//                     <Button
//                         onClick={onClose}
//                         sx={{
//                             color: textSecondary,
//                             border: border,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "rgba(148, 163, 184, 0.1)"
//                             }
//                         }}
//                     >
//                         Cancel
//                     </Button>

//                     <Button
//                         onClick={handleAssign}
//                         sx={{
//                             background: "#641A89",
//                             color: textPrimary,
//                             borderRadius: "6px",
//                             textTransform: "none",
//                             fontSize: 14,
//                             px: 4,
//                             py: 1,
//                             '&:hover': {
//                                 background: "#7B2CBF"
//                             }
//                         }}
//                     >
//                         Assign
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         );
//     };

//     return (
//         <DashboardTemplate>
//             <Box sx={{
//                 px: 3,
//                 py: 2,
//                 bgcolor: '#0F172A',
//                 minHeight: '100vh',
//                 color: 'white'
//             }}>
//                 {/* Header */}
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                     <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
//                         Booking
//                     </Typography>

//                     <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
//                         <Button
//                             variant="contained"
//                             startIcon={<Add />}
//                             onClick={handleCreateBooking}
//                             sx={{
//                                 bgcolor: '#641A89',
//                                 textTransform: 'none',
//                                 fontWeight: 600,
//                                 borderRadius: 1,
//                                 height: 40,
//                                 px: 3,
//                                 '&:hover': {
//                                     bgcolor: '#7B2CBF',
//                                 },
//                             }}
//                         >
//                             Create Booking
//                         </Button>
//                     </Box>
//                 </Box>

//                 {/* Booking Table */}
//                 <Paper
//                     elevation={0}
//                     sx={{
//                         bgcolor: '#1E293B',
//                         border: '1px solid #334155',
//                         borderRadius: 1,
//                         overflow: 'hidden',
//                     }}
//                 >
//                     <TableContainer>
//                         <Table>
//                             <TableHead>
//                                 <TableRow sx={{ bgcolor: '#0F172A', height: 60 }}>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pl: 3 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             Booking ID
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             User Name
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             Technician Name
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             User Contact
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             Booking Slot
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             Status
//                                         </Typography>
//                                     </TableCell>
//                                     <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2, pr: 3, textAlign: 'right' }}>
//                                         <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                             Action
//                                         </Typography>
//                                     </TableCell>
//                                 </TableRow>
//                             </TableHead>

//                             <TableBody>
//                                 {filteredBookings.map((booking) => (
//                                     <TableRow
//                                         key={booking.id}
//                                         hover
//                                         sx={{
//                                             '&:hover': { bgcolor: '#334155' },
//                                             borderBottom: '1px solid #334155',
//                                             '&:last-child': { borderBottom: 'none' },
//                                             height: 70,
//                                         }}
//                                     >
//                                         <TableCell sx={{ py: 2, pl: 3 }}>
//                                             <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                                                 {booking.bookingId}
//                                             </Typography>
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2 }}>
//                                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                                 <Avatar
//                                                     sx={{
//                                                         bgcolor: booking.avatarColor,
//                                                         width: 36,
//                                                         height: 36,
//                                                         fontSize: 14,
//                                                         fontWeight: 600,
//                                                     }}
//                                                 >
//                                                     {initials(booking.userName)}
//                                                 </Avatar>
//                                                 <Box>
//                                                     <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
//                                                         {booking.userName}
//                                                     </Typography>
//                                                 </Box>
//                                             </Box>
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2 }}>
//                                             <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                                                 {booking.technicianName}
//                                             </Typography>
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2 }}>
//                                             <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                                                 {booking.userContact}
//                                             </Typography>
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2 }}>
//                                             <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
//                                                 {booking.bookingSlot}
//                                             </Typography>
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2 }}>
//                                             <Chip
//                                                 label={booking.status}
//                                                 size="small"
//                                                 sx={{
//                                                     bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
//                                                     color: statusColors[booking.status]?.text || '#6B7280',
//                                                     fontWeight: 600,
//                                                     fontSize: '0.75rem',
//                                                     height: 24,
//                                                     borderRadius: 1,
//                                                 }}
//                                             />
//                                         </TableCell>

//                                         <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
//                                             <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
//                                                 <Tooltip title="Assign Technician">
//                                                     <IconButton
//                                                         size="small"
//                                                         onClick={() => handleAssignTechnician(booking)}
//                                                         sx={{
//                                                             color: '#94A3B8',
//                                                             bgcolor: '#334155',
//                                                             '&:hover': {
//                                                                 color: '#22C55E',
//                                                                 bgcolor: '#064E3B'
//                                                             },
//                                                             width: 32,
//                                                             height: 32,
//                                                         }}
//                                                     >
//                                                         <PersonAdd fontSize="small" />
//                                                     </IconButton>
//                                                 </Tooltip>

//                                                 <Tooltip title="Edit">
//                                                     <IconButton
//                                                         size="small"
//                                                         onClick={() => setOpenEditBookingDialog(true)}
//                                                         sx={{
//                                                             color: '#94A3B8',
//                                                             bgcolor: '#334155',
//                                                             '&:hover': {
//                                                                 color: '#F59E0B',
//                                                                 bgcolor: '#78350F'
//                                                             },
//                                                             width: 32,
//                                                             height: 32,
//                                                         }}
//                                                     >
//                                                         <Edit fontSize="small" />
//                                                     </IconButton>
//                                                 </Tooltip>

//                                                 <Tooltip title="View">
//                                                     <IconButton
//                                                         size="small"
//                                                         onClick={() => handleViewBooking(booking)}
//                                                         sx={{
//                                                             color: '#94A3B8',
//                                                             bgcolor: '#334155',
//                                                             '&:hover': {
//                                                                 color: '#3B82F6',
//                                                                 bgcolor: '#1E3A8A'
//                                                             },
//                                                             width: 32,
//                                                             height: 32,
//                                                         }}
//                                                     >
//                                                         <Visibility fontSize="small" />
//                                                     </IconButton>
//                                                 </Tooltip>
//                                             </Box>
//                                         </TableCell>
//                                     </TableRow>
//                                 ))}
//                             </TableBody>
//                         </Table>
//                     </TableContainer>

//                     {/* Pagination */}
//                     <Box sx={{
//                         p: 2,
//                         borderTop: '1px solid #334155',
//                         display: 'flex',
//                         justifyContent: 'center',
//                         alignItems: 'center',
//                         bgcolor: '#0F172A',
//                         gap: 2,
//                     }}>
//                         <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                             <Button
//                                 size="small"
//                                 disabled={page === 0}
//                                 sx={{
//                                     color: '#CBD5E1',
//                                     minWidth: 32,
//                                     height: 32,
//                                     bgcolor: '#1E293B',
//                                     border: '1px solid #334155',
//                                     '&.Mui-disabled': {
//                                         color: '#475569',
//                                         bgcolor: '#0F172A'
//                                     },
//                                     '&:hover': {
//                                         bgcolor: '#334155'
//                                     }
//                                 }}
//                             >
//                                 &lt;
//                             </Button>

//                             <Button
//                                 size="small"
//                                 sx={{
//                                     minWidth: 32,
//                                     height: 32,
//                                     color: '#FFFFFF',
//                                     bgcolor: '#641A89',
//                                     '&:hover': {
//                                         bgcolor: '#7B2CBF'
//                                     }
//                                 }}
//                             >
//                                 1
//                             </Button>

//                             <Button
//                                 size="small"
//                                 sx={{
//                                     minWidth: 32,
//                                     height: 32,
//                                     color: '#CBD5E1',
//                                     bgcolor: '#1E293B',
//                                     border: '1px solid #334155',
//                                     '&:hover': {
//                                         bgcolor: '#334155'
//                                     }
//                                 }}
//                             >
//                                 2
//                             </Button>

//                             <Button
//                                 size="small"
//                                 sx={{
//                                     minWidth: 32,
//                                     height: 32,
//                                     color: '#CBD5E1',
//                                     bgcolor: '#1E293B',
//                                     border: '1px solid #334155',
//                                     '&:hover': {
//                                         bgcolor: '#334155'
//                                     }
//                                 }}
//                             >
//                                 3
//                             </Button>

//                             <Typography sx={{ color: '#CBD5E1', mx: 1 }}>
//                                 ...
//                             </Typography>

//                             <Button
//                                 size="small"
//                                 sx={{
//                                     minWidth: 32,
//                                     height: 32,
//                                     color: '#CBD5E1',
//                                     bgcolor: '#1E293B',
//                                     border: '1px solid #334155',
//                                     '&:hover': {
//                                         bgcolor: '#334155'
//                                     }
//                                 }}
//                             >
//                                 60
//                             </Button>

//                             <Button
//                                 size="small"
//                                 disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
//                                 sx={{
//                                     color: '#CBD5E1',
//                                     minWidth: 32,
//                                     height: 32,
//                                     bgcolor: '#1E293B',
//                                     border: '1px solid #334155',
//                                     '&.Mui-disabled': {
//                                         color: '#475569',
//                                         bgcolor: '#0F172A'
//                                     },
//                                     '&:hover': {
//                                         bgcolor: '#334155'
//                                     }
//                                 }}
//                             >
//                                 &gt;
//                             </Button>
//                         </Box>
//                     </Box>
//                 </Paper>

//                 {/* All Dialogs */}
//                 {selectedBooking && (
//                     <ViewBookingDialog
//                         open={openViewBooking}
//                         onClose={handleCloseViewBooking}
//                         booking={selectedBooking}
//                     />
//                 )}

//                 {/* Create Booking Dialog */}
//                 <CreateBookingDialog
//                     open={openCreateDialog}
//                     onClose={handleCloseCreateDialog}
//                 />

//                 {/* Edit Booking Dialog */}
//                 <EditBookingDialog
//                     open={openEditBookingDialog}
//                     onClose={handleCloseEditBookingDialog}
//                 />

//                 {/* Assign Technician Dialog */}
//                 {selectedBookingForAssign && (
//                     <AssignTechnicianDialog
//                         open={openAssignTechDialog}
//                         onClose={handleCloseAssignTechDialog}
//                         booking={selectedBookingForAssign}
//                     />
//                 )}
//             </Box>
//         </DashboardTemplate>
//     );
// };

// export default BookingPage;


// components/pages/BookingPage.jsx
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
    Grid,
    InputAdornment,
    Tooltip,
    Divider,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Checkbox,
} from '@mui/material';
import {
    Search,
    Add,
    Edit,
    Visibility,
    Close,
    PersonAdd,
    Print,
    CalendarToday,
    Star,
    CheckCircle,
    Check,
    ArrowBack,
} from '@mui/icons-material';
import DashboardTemplate from '../templates/DashboardTemplate';
import { useLocation, useNavigate } from 'react-router-dom';

// Constants for styling
const textPrimary = "#fff";
const textSecondary = "#94A3B8";
const cardBg = "#0F1724";
const border = "1px solid #1E293B";

const BookingPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [openViewBooking, setOpenViewBooking] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // For the create booking dialog
    const [openCreateDialog, setOpenCreateDialog] = useState(false);
    const [openEditBookingDialog, setOpenEditBookingDialog] = useState(false);
    const [openAssignTechDialog, setOpenAssignTechDialog] = useState(false);
    const [enquiryData, setEnquiryData] = useState(null);
    const [actionType, setActionType] = useState(null);
    const [selectedBookingForAssign, setSelectedBookingForAssign] = useState(null);
    const [availableTechnicians] = useState([
        { id: 1, name: "Arun Kumarasdassa", rating: 4.5, jobs: 12, avatarColor: "#4F46E5" },
        { id: 2, name: "Rahul Sharma", rating: 4.2, jobs: 8, avatarColor: "#10B981" },
        { id: 3, name: "Rajesh Patel", rating: 4.7, jobs: 15, avatarColor: "#F59E0B" },
        { id: 4, name: "Suresh Verma", rating: 4.0, jobs: 10, avatarColor: "#8B5CF6" },
        { id: 5, name: "Mohan Singh", rating: 4.8, jobs: 20, avatarColor: "#EF4444" },
    ]);

    // State for assign technician dialog
    const [selectedTech, setSelectedTech] = useState(null);
    const [searchTech, setSearchTech] = useState('');

    const location = useLocation();
    const navigate = useNavigate();

    // Mock data matching the image design
    const mockBookings = [
        {
            id: 1,
            bookingId: "ACDOC1234",
            userName: "Arlene McCoy",
            technicianName: "N/A",
            userContact: "(229) 555-0109",
            bookingSlot: "04/01/2025 - 2nd",
            status: "Paid",
            avatarColor: "#4F46E5",
            email: "arlene@example.com",
            customerType: "Regular",
            address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
        },
        {
            id: 2,
            bookingId: "ACDOC1234",
            userName: "Jane Cooper",
            technicianName: "N/A",
            userContact: "(907) 555-0101",
            bookingSlot: "04/01/2025 - 1st",
            status: "Paid",
            avatarColor: "#10B981",
            email: "jane@example.com",
            customerType: "HNI",
            address: "202, MG Road, Mumbai"
        },
        {
            id: 3,
            bookingId: "ACDOC1234",
            userName: "Bessie Cooper",
            technicianName: "Darrell Steward",
            userContact: "(907) 555-0101",
            bookingSlot: "04/01/2025 - 1st",
            status: "Paid",
            avatarColor: "#F59E0B",
            email: "bessie@example.com",
            customerType: "Regular",
            address: "303, Connaught Place, Delhi"
        },
        {
            id: 4,
            bookingId: "ACDOC1234",
            userName: "Esther Howard",
            technicianName: "Floyd Miles",
            userContact: "(209) 555-0104",
            bookingSlot: "04/01/2025 - 1st",
            status: "Payment Pending",
            avatarColor: "#8B5CF6",
            email: "esther@example.com",
            customerType: "HNI",
            address: "404, Brigade Road, Bangalore"
        },
        {
            id: 5,
            bookingId: "ACDOC1234",
            userName: "Dianne Russell",
            technicianName: "Arlene McCoy",
            userContact: "(209) 555-0104",
            bookingSlot: "04/01/2025 - 2nd",
            status: "Payment Pending",
            avatarColor: "#EF4444",
            email: "dianne@example.com",
            customerType: "Regular",
            address: "505, Park Street, Kolkata"
        },
        {
            id: 6,
            bookingId: "ACDOC1234",
            userName: "Jerome Ball",
            technicianName: "Robert Fox",
            userContact: "(505) 555-0125",
            bookingSlot: "04/01/2025 - 2nd",
            status: "Paid",
            avatarColor: "#06B6D4",
            email: "jerome@example.com",
            customerType: "HNI",
            address: "606, Charminar Road, Hyderabad"
        },
    ];

    // Mock data for booking details matching the images
    const mockBookingDetail = {
        id: 1,
        bookingId: "ACDOC1234",
        status: "Paid",
        fullName: "Satihin",
        contactNumber: "+91 8839049908",
        email: "N/A",
        customerType: "Retail",
        bookingDate: "16 December 2025",
        bookingSlot: "FIRST HALF",
        serviceAddress: "HOME",
        address: "111, new road, hospital, indore, mp. 452010",

        // Service Details
        bookingService: "Repair",
        brand: "Samsung",
        bookingSubService: "WINDOW AC - 2",
        acType: "Window air conditioner",
        inverter: "Inverter",
        starRating: "4 Star",
        tr: "1.6 Tr",
        numberOfACs: "15",
        sterilization: "SPLIT AC - 1",

        // Parts
        parts: [
            { name: "Copper Pipe", value: "12345" },
            { name: "Cable", value: "12345" },
            { name: "Drain Pipe (Soft)", value: "12345" },
            { name: "Drain Pipe (Hard)", value: "12345" },
            { name: "Gas Charging", value: "12345" },
            { name: "Gas Top-Up", value: "12345" },
            { name: "Capacitor", value: "12345" },
            { name: "Contactor", value: "12345" },
            { name: "Outdoor Stand", value: "12345" },
            { name: "Jiri", value: "12345" },
            { name: "Core Cutting", value: "12345" },
            { name: "No2", value: "12345" },
        ],

        // Workshop & Payment
        partTakenToWorkshop: "Yes",
        partName: "Motor",
        amountPaid: "1200",
        paymentMode: "Online",

        // Remark
        remark: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    };

    // State for edit booking dialog matching the image
    const [editBookingData, setEditBookingData] = useState({
        fullName: "sachin",
        contactNumber: "8839849908",
        email: "N/A",
        customerType: "RETAIL",

        // Services
        services: [
            { id: 1, name: "STERILIZATION", selected: true },
            { id: 2, name: "AMC", selected: false },
            { id: 3, name: "REPAIR", selected: false },
            { id: 4, name: "INSTALLATION", selected: false },
            { id: 5, name: "OTHER", selected: false },
            { id: 6, name: "COMPRESSOR", selected: false },
            { id: 7, name: "GAS CHARGING", selected: false },
            { id: 8, name: "COMMERCIAL AC", selected: false },
        ],

        sterilizationDetail: "SPLIT AC - 1",
        bookingDate: "16-12-2025",
        serviceAddress: "111, NEW ROAD, INDORE",
        landmark: "HOSPITAL",
        state: "MP",
        pincode: "452010",
        bookingSlot: "FIRST HALF",

        // Address type
        addressType: "Home",
    });

    // State for create booking dialog
    const [createBookingData, setCreateBookingData] = useState({
        fullName: "",
        contactNumber: "",
        email: "",
        customerType: "RETAIL",
        isExistingUser: false,

        // Services
        services: [
            { id: 1, name: "STERILIZATION", selected: true },
            { id: 2, name: "AMC", selected: false },
            { id: 3, name: "REPAIR", selected: false },
            { id: 4, name: "INSTALLATION", selected: false },
            { id: 5, name: "OTHER", selected: false },
            { id: 6, name: "COMPRESSOR", selected: false },
            { id: 7, name: "GAS CHARGING", selected: false },
            { id: 8, name: "COMMERCIAL AC", selected: false },
        ],

        sterilizationDetail: "",
        bookingDate: getCurrentDate(),
        serviceAddress: "",
        landmark: "",
        state: "",
        pincode: "",
        bookingSlot: "FIRST HALF",
        addressType: "Home",
    });

    // Get current date in dd-mm-yyyy format
    function getCurrentDate() {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        return `${day}-${month}-${year}`;
    }

    useEffect(() => {
        loadBookings();

        // Check if redirected from EnquiryPage
        if (location.state && location.state.fromEnquiryPage) {
            const { enquiryData, action, createNew } = location.state;

            console.log('Received from enquiry page:', { enquiryData, action, createNew });

            if (createNew) {
                // Open create booking dialog
                setOpenCreateDialog(true);
            } else if (enquiryData && action) {
                // Set enquiry data and open appropriate modal
                setEnquiryData(enquiryData);
                setActionType(action);

                // Find the booking from mock data that matches the enquiry
                const matchingBooking = mockBookings.find(b =>
                    b.userName === enquiryData.userName ||
                    b.bookingId === enquiryData.bookingId
                );

                if (matchingBooking) {
                    // Combine enquiry data with mock booking detail
                    const combinedData = {
                        ...mockBookingDetail,
                        ...matchingBooking,
                        ...enquiryData
                    };
                    setSelectedBooking(combinedData);

                    // If action is edit, open edit dialog directly
                    if (action === 'edit') {
                        setOpenViewBooking(false);
                        setOpenEditBookingDialog(true);
                    } else if (action === 'assign') {
                        setOpenViewBooking(false);
                        setSelectedBookingForAssign(combinedData);
                        setOpenAssignTechDialog(true);
                    } else {
                        setOpenViewBooking(true);
                    }
                } else {
                    // Use mock data with enquiry data
                    setSelectedBooking({
                        ...mockBookingDetail,
                        ...enquiryData
                    });

                    // If action is edit, open edit dialog directly
                    if (action === 'edit') {
                        setOpenViewBooking(false);
                        setOpenEditBookingDialog(true);
                    } else if (action === 'assign') {
                        setOpenViewBooking(false);
                        setSelectedBookingForAssign({
                            ...mockBookingDetail,
                            ...enquiryData
                        });
                        setOpenAssignTechDialog(true);
                    } else {
                        setOpenViewBooking(true);
                    }
                }

                // Clear the location state to prevent reopening on refresh
                navigate('/bookings', { replace: true, state: {} });
            }
        }
    }, [location]);

    const loadBookings = async () => {
        try {
            setBookings(mockBookings);
        } catch (error) {
            console.error('Error loading bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const statusColors = {
        Paid: { bg: '#D1FAE5', text: '#059669' },
        "Payment Pending": { bg: '#FEF3C7', text: '#D97706' },
        "Booking": { bg: '#FEF3C7', text: '#D97706' },
        "Assigned": { bg: '#D1FAE5', text: '#059669' },
        "In Progress": { bg: '#DBEAFE', text: '#1D4ED8' },
        "Holding": { bg: '#FEF3C7', text: '#D97706' },
    };

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch =
            booking.userName.toLowerCase().includes(search.toLowerCase()) ||
            booking.bookingId.toLowerCase().includes(search.toLowerCase()) ||
            booking.userContact.includes(search);

        const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const initials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    const handleViewBooking = (booking) => {
        setSelectedBooking({ ...mockBookingDetail, ...booking });
        setOpenViewBooking(true);
        setEnquiryData(null);
        setActionType(null);
    };

    const handleCreateBooking = () => {
        setOpenCreateDialog(true);
    };

    const handleCloseCreateDialog = () => {
        setOpenCreateDialog(false);
        setEnquiryData(null);
        setActionType(null);
    };

    const handleCloseViewBooking = () => {
        setOpenViewBooking(false);
        setSelectedBooking(null);
        setEnquiryData(null);
        setActionType(null);
    };

    const handleCloseEditBookingDialog = () => {
        setOpenEditBookingDialog(false);
        setEnquiryData(null);
        setActionType(null);
    };

    const handleAssignTechnician = (booking) => {
        setSelectedBookingForAssign(booking);
        setOpenAssignTechDialog(true);
    };

    const handleCloseAssignTechDialog = () => {
        setOpenAssignTechDialog(false);
        setSelectedBookingForAssign(null);
        setSelectedTech(null);
        setSearchTech('');
        setEnquiryData(null);
        setActionType(null);
    };

    // Handle service click in edit/create dialog
    const handleServiceClick = (serviceId, isCreate = false) => {
        if (isCreate) {
            setCreateBookingData(prev => ({
                ...prev,
                services: prev.services.map(service =>
                    service.id === serviceId
                        ? { ...service, selected: !service.selected }
                        : service
                )
            }));
        } else {
            setEditBookingData(prev => ({
                ...prev,
                services: prev.services.map(service =>
                    service.id === serviceId
                        ? { ...service, selected: !service.selected }
                        : service
                )
            }));
        }
    };

    // Handle address type change
    const handleAddressTypeChange = (type, isCreate = false) => {
        if (isCreate) {
            setCreateBookingData(prev => ({
                ...prev,
                addressType: type
            }));
        } else {
            setEditBookingData(prev => ({
                ...prev,
                addressType: type
            }));
        }
    };

    // Handle booking slot change
    const handleBookingSlotChange = (slot, isCreate = false) => {
        if (isCreate) {
            setCreateBookingData(prev => ({
                ...prev,
                bookingSlot: slot
            }));
        } else {
            setEditBookingData(prev => ({
                ...prev,
                bookingSlot: slot
            }));
        }
    };

    // Handle technician selection in assign dialog
    const handleTechSelect = (tech) => {
        setSelectedTech(tech);
    };

    // Handle assign technician
    const handleAssign = () => {
        if (selectedTech && selectedBookingForAssign) {
            console.log(`Assigned ${selectedTech.name} to booking ${selectedBookingForAssign.bookingId}`);

            // Update the local state for demonstration
            const updatedBookings = bookings.map(b =>
                b.id === selectedBookingForAssign.id
                    ? { ...b, technicianName: selectedTech.name }
                    : b
            );
            setBookings(updatedBookings);

            handleCloseAssignTechDialog();
            alert(`Technician ${selectedTech.name} assigned successfully!`);
        }
    };

    // Filter technicians based on search
    const filteredTechs = availableTechnicians.filter(tech =>
        tech.name.toLowerCase().includes(searchTech.toLowerCase())
    );

    // Create Booking Dialog Component - इमेज के अनुसार सटीक
    const CreateBookingDialog = ({ open, onClose }) => {
        return (
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        background: cardBg,
                        borderRadius: "12px",
                        color: textPrimary,
                        border: border,
                        maxHeight: "90vh",
                        overflow: 'auto',
                    }
                }}
            >
                <DialogTitle sx={{
                    p: 3,
                    borderBottom: border,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(30, 41, 59, 0.3)"
                }}>
                    <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
                        Create Booking
                    </Typography>
                    <IconButton onClick={onClose} sx={{ color: textSecondary }}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 3 }}>
                    {/* Existing User Checkbox - इमेज के अनुसार */}
                    <Box sx={{ mb: 3 }}>
                        <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 1 }}>
                            Existing User
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Checkbox
                                checked={createBookingData.isExistingUser}
                                onChange={(e) => setCreateBookingData(prev => ({ ...prev, isExistingUser: e.target.checked }))}
                                sx={{
                                    color: '#641A89',
                                    '&.Mui-checked': {
                                        color: '#641A89',
                                    },
                                    padding: 0,
                                    '& .MuiSvgIcon-root': {
                                        fontSize: 24
                                    }
                                }}
                            />
                            <Typography sx={{ color: textSecondary, fontSize: 14 }}>
                                Check if existing user
                            </Typography>
                        </Box>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ borderColor: '#334155', my: 3 }} />

                    {/* All Services Section - इमेज के अनुसार */}
                    <Box sx={{ mb: 4 }}>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 16,
                            fontWeight: 600,
                            mb: 3
                        }}>
                            All Services
                        </Typography>

                        {/* Services Grid - 2x4 layout इमेज के अनुसार */}
                        <Grid container spacing={2}>
                            {createBookingData.services.map((service) => (
                                <Grid item xs={6} sm={4} md={3} key={service.id}>
                                    <Box
                                        onClick={() => handleServiceClick(service.id, true)}
                                        sx={{
                                            p: 2,
                                            background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
                                            border: '1px solid',
                                            borderColor: service.selected ? '#641A89' : '#334155',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            minHeight: '60px',
                                            textAlign: 'center',
                                            position: 'relative',
                                            '&:hover': {
                                                background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
                                            }
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: service.selected ? '#C084FC' : textPrimary,
                                                fontSize: 12,
                                                fontWeight: 600,
                                                textAlign: 'center',
                                                lineHeight: 1.2
                                            }}
                                        >
                                            {service.name}
                                        </Typography>
                                        {service.selected && (
                                            <Box sx={{
                                                position: 'absolute',
                                                top: 4,
                                                right: 4,
                                                width: 20,
                                                height: 20,
                                                borderRadius: '50%',
                                                background: '#22C55E',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <Check sx={{ color: 'white', fontSize: 14 }} />
                                            </Box>
                                        )}
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ borderColor: '#334155', my: 3 }} />

                    {/* Booking Date and Slot Section - इमेज के अनुसार */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid item xs={12} md={6}>
                            <Box>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    Booking Date
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={createBookingData.bookingDate}
                                    onChange={(e) => setCreateBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
                                    placeholder="20-12-2025"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    Booking Slot
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 2 }}>
                                    <Button
                                        fullWidth
                                        variant={createBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
                                        onClick={() => handleBookingSlotChange('FIRST HALF', true)}
                                        sx={{
                                            background: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
                                            color: createBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
                                            border: '1px solid',
                                            borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
                                            borderRadius: "6px",
                                            textTransform: 'none',
                                            fontSize: 14,
                                            py: 1.5,
                                            '&:hover': {
                                                background: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                                                borderColor: createBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
                                            }
                                        }}
                                    >
                                        FIRST HALF
                                    </Button>
                                    <Button
                                        fullWidth
                                        variant={createBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
                                        onClick={() => handleBookingSlotChange('SECOND HALF', true)}
                                        sx={{
                                            background: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
                                            color: createBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
                                            border: '1px solid',
                                            borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
                                            borderRadius: "6px",
                                            textTransform: 'none',
                                            fontSize: 14,
                                            py: 1.5,
                                            '&:hover': {
                                                background: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                                                borderColor: createBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
                                            }
                                        }}
                                    >
                                        SECOND HALF
                                    </Button>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions sx={{
                    p: 3,
                    borderTop: border,
                    justifyContent: "space-between"
                }}>
                    <Button
                        onClick={onClose}
                        sx={{
                            color: textSecondary,
                            border: border,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "rgba(148, 163, 184, 0.1)"
                            }
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={() => {
                            console.log('Creating booking with data:', createBookingData);
                            onClose();
                            alert('Booking created successfully!');

                            // Reset form
                            setCreateBookingData({
                                fullName: "",
                                contactNumber: "",
                                email: "",
                                customerType: "RETAIL",
                                isExistingUser: false,
                                services: [
                                    { id: 1, name: "STERILIZATION", selected: true },
                                    { id: 2, name: "AMC", selected: false },
                                    { id: 3, name: "REPAIR", selected: false },
                                    { id: 4, name: "INSTALLATION", selected: false },
                                    { id: 5, name: "OTHER", selected: false },
                                    { id: 6, name: "COMPRESSOR", selected: false },
                                    { id: 7, name: "GAS CHARGING", selected: false },
                                    { id: 8, name: "COMMERCIAL AC", selected: false },
                                ],
                                sterilizationDetail: "",
                                bookingDate: getCurrentDate(),
                                serviceAddress: "",
                                landmark: "",
                                state: "",
                                pincode: "",
                                bookingSlot: "FIRST HALF",
                                addressType: "Home",
                            });
                        }}
                        sx={{
                            background: "#641A89",
                            color: textPrimary,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "#7B2CBF"
                            }
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        );
    };

    // Edit Booking Dialog Component - इमेज के अनुसार
    const EditBookingDialog = ({ open, onClose }) => {
        return (
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        background: cardBg,
                        borderRadius: "12px",
                        color: textPrimary,
                        border: border,
                        maxHeight: "90vh",
                        overflow: 'auto',
                    }
                }}
            >
                <DialogTitle sx={{
                    p: 3,
                    borderBottom: border,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(30, 41, 59, 0.3)"
                }}>
                    <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
                        Edit Booking
                    </Typography>
                    <IconButton onClick={onClose} sx={{ color: textSecondary }}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 3 }}>
                    {/* Customer Information - Top Section */}
                    <Grid container spacing={2} sx={{ mb: 4 }}>
                        <Grid item xs={12} sm={6} md={3}>
                            <Box>
                                <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                    Full Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={editBookingData.fullName}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, fullName: e.target.value }))}
                                    placeholder="sachin"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={6} md={3}>
                            <Box>
                                <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                    Contact Number
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={editBookingData.contactNumber}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, contactNumber: e.target.value }))}
                                    placeholder="8389849808"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={6} md={3}>
                            <Box>
                                <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                    Email Address
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={editBookingData.email}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, email: e.target.value }))}
                                    placeholder="N/A"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={6} md={3}>
                            <Box>
                                <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                    Customer Type
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={editBookingData.customerType}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, customerType: e.target.value }))}
                                    placeholder="RETAIL"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>

                    {/* Divider */}
                    <Divider sx={{ borderColor: '#334155', my: 3 }} />

                    {/* All Services Section */}
                    <Box sx={{ mb: 4 }}>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 16,
                            fontWeight: 600,
                            mb: 3
                        }}>
                            All Services
                        </Typography>

                        {/* Services Grid - 2x4 layout */}
                        <Grid container spacing={2}>
                            {editBookingData.services.map((service) => (
                                <Grid item xs={6} sm={4} md={3} key={service.id}>
                                    <Box
                                        onClick={() => handleServiceClick(service.id)}
                                        sx={{
                                            p: 2,
                                            background: service.selected ? 'rgba(100, 26, 137, 0.2)' : '#1E293B',
                                            border: '1px solid',
                                            borderColor: service.selected ? '#641A89' : '#334155',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            minHeight: '60px',
                                            textAlign: 'center',
                                            position: 'relative',
                                            '&:hover': {
                                                background: service.selected ? 'rgba(100, 26, 137, 0.3)' : 'rgba(148, 163, 184, 0.05)',
                                            }
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: service.selected ? '#C084FC' : textPrimary,
                                                fontSize: 12,
                                                fontWeight: 600,
                                                textAlign: 'center',
                                                lineHeight: 1.2
                                            }}
                                        >
                                            {service.name}
                                        </Typography>
                                        {service.selected && (
                                            <Box sx={{
                                                position: 'absolute',
                                                top: 4,
                                                right: 4,
                                                width: 20,
                                                height: 20,
                                                borderRadius: '50%',
                                                background: '#22C55E',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <Check sx={{ color: 'white', fontSize: 14 }} />
                                            </Box>
                                        )}
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ borderColor: '#334155', my: 3 }} />

                    {/* Sterilization Section - इमेज के अनुसार */}
                    <Box sx={{ mb: 4 }}>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 16,
                            fontWeight: 600,
                            mb: 2
                        }}>
                            STERILIZATION
                        </Typography>
                        <Box sx={{
                            p: 1.5,
                            px: 2,
                            background: "#1E293B",
                            borderRadius: "6px",
                            border: border,
                            display: 'inline-block'
                        }}>
                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                SPLIT AC - 1
                            </Typography>
                        </Box>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ borderColor: '#334155', my: 3 }} />

                    {/* Booking Date and Address Section */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid item xs={12} md={6}>
                            <Box>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    Booking Date
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={editBookingData.bookingDate}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
                                    placeholder="15-12-2025"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />
                            </Box>

                            <Box sx={{ mt: 3 }}>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    Service Address
                                </Typography>

                                {/* Address Fields */}
                                <TextField
                                    fullWidth
                                    placeholder="111, NEW ROAD, INDORE"
                                    value={editBookingData.serviceAddress}
                                    onChange={(e) => setEditBookingData(prev => ({ ...prev, serviceAddress: e.target.value }))}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            color: textPrimary,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            '& fieldset': {
                                                borderColor: '#334155'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#475569'
                                            },
                                        },
                                        mb: 2
                                    }}
                                    InputProps={{
                                        sx: { height: "40px" }
                                    }}
                                />

                                <Grid container spacing={2} sx={{ mb: 2 }}>
                                    <Grid item xs={6}>
                                        <TextField
                                            fullWidth
                                            placeholder="Landmark: HOSPITAL"
                                            value={`Landmark: ${editBookingData.landmark}`}
                                            onChange={(e) => setEditBookingData(prev => ({
                                                ...prev,
                                                landmark: e.target.value.replace('Landmark: ', '')
                                            }))}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    color: textPrimary,
                                                    background: "#1E293B",
                                                    borderRadius: "6px",
                                                    '& fieldset': {
                                                        borderColor: '#334155'
                                                    },
                                                    '&:hover fieldset': {
                                                        borderColor: '#475569'
                                                    },
                                                },
                                            }}
                                            InputProps={{
                                                sx: { height: "40px" }
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={6}>
                                        <TextField
                                            fullWidth
                                            placeholder="MP - 452010"
                                            value={`${editBookingData.state} - ${editBookingData.pincode}`}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                const parts = value.split(' - ');
                                                if (parts.length === 2) {
                                                    setEditBookingData(prev => ({
                                                        ...prev,
                                                        state: parts[0],
                                                        pincode: parts[1]
                                                    }));
                                                }
                                            }}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    color: textPrimary,
                                                    background: "#1E293B",
                                                    borderRadius: "6px",
                                                    '& fieldset': {
                                                        borderColor: '#334155'
                                                    },
                                                    '&:hover fieldset': {
                                                        borderColor: '#475569'
                                                    },
                                                },
                                            }}
                                            InputProps={{
                                                sx: { height: "40px" }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                {/* Add Address Button - इमेज के अनुसार */}
                                <Button
                                    startIcon={<Add />}
                                    sx={{
                                        color: '#641A89',
                                        border: '1px solid #641A89',
                                        borderRadius: "6px",
                                        textTransform: 'none',
                                        fontSize: 14,
                                        py: 1,
                                        px: 3,
                                        mt: 1,
                                        '&:hover': {
                                            background: 'rgba(100, 26, 137, 0.1)',
                                            borderColor: '#7B2CBF'
                                        }
                                    }}
                                >
                                    + Add Address
                                </Button>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    Booking Slot
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
                                    <Button
                                        fullWidth
                                        variant={editBookingData.bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
                                        onClick={() => handleBookingSlotChange('FIRST HALF')}
                                        sx={{
                                            background: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
                                            color: editBookingData.bookingSlot === 'FIRST HALF' ? textPrimary : textSecondary,
                                            border: '1px solid',
                                            borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
                                            borderRadius: "6px",
                                            textTransform: 'none',
                                            fontSize: 14,
                                            py: 1.5,
                                            '&:hover': {
                                                background: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                                                borderColor: editBookingData.bookingSlot === 'FIRST HALF' ? '#7B2CBF' : '#475569'
                                            }
                                        }}
                                    >
                                        FIRST HALF
                                    </Button>
                                    <Button
                                        fullWidth
                                        variant={editBookingData.bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
                                        onClick={() => handleBookingSlotChange('SECOND HALF')}
                                        sx={{
                                            background: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
                                            color: editBookingData.bookingSlot === 'SECOND HALF' ? textPrimary : textSecondary,
                                            border: '1px solid',
                                            borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
                                            borderRadius: "6px",
                                            textTransform: 'none',
                                            fontSize: 14,
                                            py: 1.5,
                                            '&:hover': {
                                                background: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                                                borderColor: editBookingData.bookingSlot === 'SECOND HALF' ? '#7B2CBF' : '#475569'
                                            }
                                        }}
                                    >
                                        SECOND HALF
                                    </Button>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions sx={{
                    p: 3,
                    borderTop: border,
                    justifyContent: "space-between"
                }}>
                    <Button
                        onClick={handleCloseEditBookingDialog}
                        sx={{
                            color: textSecondary,
                            border: border,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "rgba(148, 163, 184, 0.1)"
                            }
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={() => {
                            console.log('Updated booking data:', editBookingData);
                            handleCloseEditBookingDialog();
                            alert('Booking updated successfully!');
                        }}
                        sx={{
                            background: "#641A89",
                            color: textPrimary,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "#7B2CBF"
                            }
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        );
    };

    // View Booking Dialog Component - इमेज के अनुसार
    const ViewBookingDialog = ({ open, onClose, booking }) => {
        if (!booking) return null;

        return (
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        background: cardBg,
                        borderRadius: "12px",
                        color: textPrimary,
                        border: border,
                        maxHeight: "90vh",
                        overflow: 'auto',
                    }
                }}
            >
                <DialogTitle sx={{
                    p: 3,
                    borderBottom: border,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(30, 41, 59, 0.3)"
                }}>
                    <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
                        Booking Details
                    </Typography>
                    <IconButton onClick={onClose} sx={{ color: textSecondary }}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 0 }}>
                    {/* Main Content matching the image layout */}
                    <Box sx={{ p: 3 }}>
                        {/* Customer Details Section - First image from your files */}
                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{
                                color: textPrimary,
                                fontSize: 18,
                                fontWeight: 600,
                                mb: 3,
                                pb: 2,
                                borderBottom: border
                            }}>
                                Customer Detail
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Full Name
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                admin
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Contact Number
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                +91 8839049908
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Customer Type
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                Retail
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Booking Date
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                16 December 2025
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Booking Slot
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                FIRST HALF
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Service Address
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                HOME
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Address
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border,
                                            minHeight: "52px"
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                111, new road, hospital, indore, mp, 452010
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>

                        {/* Service Details Section - Second image from your files */}
                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{
                                color: textPrimary,
                                fontSize: 18,
                                fontWeight: 600,
                                mb: 3,
                                pb: 2,
                                borderBottom: border
                            }}>
                                Service Detail
                            </Typography>

                            {/* Sterilization Section */}
                            <Box sx={{ mb: 3 }}>
                                <Typography sx={{
                                    color: textPrimary,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    mb: 2
                                }}>
                                    STERILIZATION
                                </Typography>
                                <Box sx={{
                                    p: 2,
                                    background: "#1E293B",
                                    borderRadius: "6px",
                                    border: border,
                                    display: 'inline-block'
                                }}>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                        SPLIT AC - 1
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Divider */}
                            <Divider sx={{ borderColor: '#334155', my: 3 }} />

                            {/* Service Table - इमेज के अनुसार */}
                            <Box sx={{
                                background: "#1E293B",
                                borderRadius: "8px",
                                border: border,
                                overflow: 'hidden',
                                mb: 3
                            }}>
                                <Table>
                                    <TableBody>
                                        {/* First Row */}
                                        <TableRow sx={{ borderBottom: border }}>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
                                                Booking Service
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border, width: '25%' }}>
                                                Repair
                                            </TableCell>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border, width: '25%' }}>
                                                Brand
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500, width: '25%' }}>
                                                Samsung
                                            </TableCell>
                                        </TableRow>

                                        {/* Second Row */}
                                        <TableRow sx={{ borderBottom: border }}>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                Booking Sub-Service
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
                                                WINDOW AC - 2
                                            </TableCell>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                AC Type
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
                                                Window air conditioner
                                            </TableCell>
                                        </TableRow>

                                        {/* Third Row */}
                                        <TableRow sx={{ borderBottom: border }}>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                Inverter
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
                                                Inverter
                                            </TableCell>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                Star Rating
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
                                                4 Star
                                            </TableCell>
                                        </TableRow>

                                        {/* Fourth Row */}
                                        <TableRow>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                Tr
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500, borderRight: border }}>
                                                1.6 Tr
                                            </TableCell>
                                            <TableCell sx={{ color: textSecondary, fontWeight: 500, borderRight: border }}>
                                                Number of ACs
                                            </TableCell>
                                            <TableCell sx={{ color: textPrimary, fontWeight: 500 }}>
                                                16
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </Box>

                            {/* Parts Grid - 3x4 grid from image */}
                            <Grid container spacing={2}>
                                {/* Row 1 */}
                                {[
                                    { name: "Copper Pipe", value: "12345" },
                                    { name: "Cable", value: "12345" },
                                    { name: "Drain Pipe (Soft)", value: "12345" },
                                ].map((part, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border,
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <Typography sx={{ color: textSecondary, fontSize: 14 }}>
                                                {part.name}
                                            </Typography>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                {part.value}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}

                                {/* Row 2 */}
                                {[
                                    { name: "Drain Pipe (Hard)", value: "12345" },
                                    { name: "Gas Charging", value: "12345" },
                                    { name: "Gas Top-Up", value: "12345" },
                                ].map((part, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border,
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <Typography sx={{ color: textSecondary, fontSize: 14 }}>
                                                {part.name}
                                            </Typography>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                {part.value}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}

                                {/* Row 3 */}
                                {[
                                    { name: "Capacitor", value: "12345" },
                                    { name: "Contactor", value: "12345" },
                                    { name: "Outdoor Stand", value: "12345" },
                                ].map((part, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border,
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <Typography sx={{ color: textSecondary, fontSize: 14 }}>
                                                {part.name}
                                            </Typography>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                {part.value}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}

                                {/* Row 4 */}
                                {[
                                    { name: "Jiri", value: "12345" },
                                    { name: "Core Cutting", value: "12345" },
                                    { name: "No2", value: "12345" },
                                ].map((part, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border,
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <Typography sx={{ color: textSecondary, fontSize: 14 }}>
                                                {part.name}
                                            </Typography>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                {part.value}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>

                        {/* Workshop and Payment Section - From last image */}
                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{
                                color: textPrimary,
                                fontSize: 18,
                                fontWeight: 600,
                                mb: 3,
                                pb: 2,
                                borderBottom: border
                            }}>
                                Workshop & Payment Details
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Part Taken to Workshop
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                Yes
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Amount Paid
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                1200
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Part Name
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                Motor
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6} md={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: textSecondary, display: 'block', mb: 1, fontSize: 12 }}>
                                            Payment Mode
                                        </Typography>
                                        <Box sx={{
                                            p: 2,
                                            background: "#1E293B",
                                            borderRadius: "6px",
                                            border: border
                                        }}>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                                Online
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>

                        {/* Remarks Section */}
                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{
                                color: textPrimary,
                                fontSize: 18,
                                fontWeight: 600,
                                mb: 3,
                                pb: 2,
                                borderBottom: border
                            }}>
                                Remark
                            </Typography>

                            <Box sx={{
                                p: 3,
                                background: "#1E293B",
                                borderRadius: "6px",
                                border: border,
                                minHeight: "100px"
                            }}>
                                <Typography sx={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>
                                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                                </Typography>
                            </Box>
                        </Box>

                        {/* Status Section - इमेज के अनुसार */}
                        <Box sx={{ mt: 3, pt: 3, borderTop: border }}>
                            <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 2 }}>
                                Status:
                            </Typography>
                            <Chip
                                label="Holding"
                                sx={{
                                    bgcolor: '#FEF3C7',
                                    color: '#D97706',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    height: 32,
                                    borderRadius: 1,
                                }}
                            />
                        </Box>
                    </Box>
                </DialogContent>

                <DialogActions sx={{
                    p: 3,
                    borderTop: border,
                    justifyContent: "flex-end",
                    gap: 2
                }}>
                    <Button
                        onClick={onClose}
                        sx={{
                            color: textSecondary,
                            border: border,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "rgba(148, 163, 184, 0.1)"
                            }
                        }}
                    >
                        Close
                    </Button>

                    <Button
                        startIcon={<Print />}
                        sx={{
                            color: textPrimary,
                            border: border,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            background: "#1E293B",
                            '&:hover': {
                                background: "#334155"
                            }
                        }}
                    >
                        Print
                    </Button>
                </DialogActions>
            </Dialog>
        );
    };

    // Assign Technician Dialog - पहली इमेज के अनुसार
    const AssignTechnicianDialog = ({ open, onClose, booking }) => {
        return (
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        background: cardBg,
                        borderRadius: "12px",
                        color: textPrimary,
                        border: border,
                        maxHeight: "90vh",
                        overflow: 'auto',
                    }
                }}
            >
                <DialogTitle sx={{
                    p: 3,
                    borderBottom: border,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "rgba(30, 41, 59, 0.3)"
                }}>
                    <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
                        Assign Technician
                    </Typography>
                    <IconButton onClick={onClose} sx={{ color: textSecondary }}>
                        <Close />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 3 }}>
                    {/* Booking Detail Section - इमेज के अनुसार */}
                    <Box sx={{ mb: 4 }}>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 18,
                            fontWeight: 600,
                            mb: 3,
                            pb: 2,
                            borderBottom: border
                        }}>
                            Booking Detail
                        </Typography>

                        <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Full Name
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        Sachin
                                    </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Customer Type
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        RETAIL
                                    </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Booking Slot
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        First half
                                    </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Address
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        111, new road, hospital, indore, mp, 452010
                                    </Typography>
                                </Box>
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Contact Number
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        +91 6839049908
                                    </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Booking Date
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        15 December 2025
                                    </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                        Service Address
                                    </Typography>
                                    <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                        HOME
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    {/* Service Detail Section */}
                    <Box sx={{ mb: 4 }}>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 18,
                            fontWeight: 600,
                            mb: 2,
                            pb: 2,
                            borderBottom: border
                        }}>
                            Service Detail
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600 }}>
                                STERILIZATION
                            </Typography>
                            <Box sx={{
                                p: 1,
                                px: 2,
                                background: "#1E293B",
                                borderRadius: "6px",
                                border: border
                            }}>
                                <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
                                    SPLIT - 1
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* Assign Technician Section */}
                    <Box>
                        <Typography sx={{
                            color: textPrimary,
                            fontSize: 18,
                            fontWeight: 600,
                            mb: 3,
                            pb: 2,
                            borderBottom: border
                        }}>
                            Assign Technician
                        </Typography>

                        {/* Search Technician */}
                        <Box sx={{ mb: 3 }}>
                            <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                Search Technician
                            </Typography>
                            <TextField
                                fullWidth
                                placeholder="Search technician"
                                value={searchTech}
                                onChange={(e) => setSearchTech(e.target.value)}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        color: textPrimary,
                                        background: "#1E293B",
                                        borderRadius: "6px",
                                        '& fieldset': {
                                            borderColor: '#334155'
                                        },
                                        '&:hover fieldset': {
                                            borderColor: '#475569'
                                        },
                                    },
                                    maxWidth: '300px'
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Search sx={{ color: textSecondary }} />
                                        </InputAdornment>
                                    ),
                                    sx: { height: "40px" }
                                }}
                            />
                        </Box>

                        {/* Sort By */}
                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{ color: textSecondary, fontSize: 12, mb: 1 }}>
                                Sort by
                            </Typography>
                            <Select
                                value="name"
                                sx={{
                                    color: textPrimary,
                                    background: "#1E293B",
                                    borderRadius: "6px",
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#334155'
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#475569'
                                    },
                                    maxWidth: '200px'
                                }}
                            >
                                <MenuItem value="name">Name</MenuItem>
                                <MenuItem value="rating">Rating</MenuItem>
                                <MenuItem value="jobs">Jobs Completed</MenuItem>
                            </Select>
                        </Box>

                        {/* Technician List */}
                        <Box sx={{ mb: 3 }}>
                            <Typography sx={{ color: textSecondary, fontSize: 12, mb: 2 }}>
                                Technician
                            </Typography>

                            {/* Single Technician Card - इमेज के अनुसार */}
                            <Box sx={{
                                p: 2,
                                background: "#1E293B",
                                borderRadius: "8px",
                                border: border,
                                cursor: 'pointer',
                                '&:hover': {
                                    background: "#334155",
                                    borderColor: '#475569'
                                }
                            }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Avatar sx={{ bgcolor: '#4F46E5', width: 40, height: 40 }}>
                                            SN
                                        </Avatar>
                                        <Box>
                                            <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
                                                Strap Nabiya
                                            </Typography>
                                            <Typography sx={{ color: textSecondary, fontSize: 12 }}>
                                                +91 7000762544
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Typography sx={{ color: textSecondary, fontSize: 12, fontWeight: 600 }}>
                                        Technician
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        {/* Pagination - इमेज के अनुसार */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3 }}>
                            <Typography sx={{ color: textSecondary, fontSize: 12 }}>
                                Rows per page: 5 ▼
                            </Typography>
                            <Typography sx={{ color: textSecondary, fontSize: 12 }}>
                                1-1 of 1
                            </Typography>
                        </Box>
                    </Box>
                </DialogContent>

                <DialogActions sx={{
                    p: 3,
                    borderTop: border,
                    justifyContent: "space-between"
                }}>
                    <Button
                        onClick={onClose}
                        sx={{
                            color: textSecondary,
                            border: border,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "rgba(148, 163, 184, 0.1)"
                            }
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleAssign}
                        sx={{
                            background: "#641A89",
                            color: textPrimary,
                            borderRadius: "6px",
                            textTransform: "none",
                            fontSize: 14,
                            px: 4,
                            py: 1,
                            '&:hover': {
                                background: "#7B2CBF"
                            }
                        }}
                    >
                        Assign
                    </Button>
                </DialogActions>
            </Dialog>
        );
    };

    return (
        <DashboardTemplate>
            <Box sx={{
                px: 3,
                py: 2,
                bgcolor: '#0F172A',
                minHeight: '100vh',
                color: 'white'
            }}>
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                        Booking
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={handleCreateBooking}
                            sx={{
                                bgcolor: '#641A89',
                                textTransform: 'none',
                                fontWeight: 600,
                                borderRadius: 1,
                                height: 40,
                                px: 3,
                                '&:hover': {
                                    bgcolor: '#7B2CBF',
                                },
                            }}
                        >
                            Create Booking
                        </Button>
                    </Box>
                </Box>

                {/* Booking Table */}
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
                                            Booking ID
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                            User Name
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                            Technician Name
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                            User Contact
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#CBD5E1', py: 2 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                            Booking Slot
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
                                {filteredBookings.map((booking) => (
                                    <TableRow
                                        key={booking.id}
                                        hover
                                        sx={{
                                            '&:hover': { bgcolor: '#334155' },
                                            borderBottom: '1px solid #334155',
                                            '&:last-child': { borderBottom: 'none' },
                                            height: 70,
                                        }}
                                    >
                                        <TableCell sx={{ py: 2, pl: 3 }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
                                                {booking.bookingId}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{ py: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar
                                                    sx={{
                                                        bgcolor: booking.avatarColor,
                                                        width: 36,
                                                        height: 36,
                                                        fontSize: 14,
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    {initials(booking.userName)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#F1F5F9' }}>
                                                        {booking.userName}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>

                                        <TableCell sx={{ py: 2 }}>
                                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                                                {booking.technicianName}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{ py: 2 }}>
                                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                                                {booking.userContact}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{ py: 2 }}>
                                            <Typography variant="body2" sx={{ color: '#CBD5E1', fontWeight: 500 }}>
                                                {booking.bookingSlot}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{ py: 2 }}>
                                            <Chip
                                                label={booking.status}
                                                size="small"
                                                sx={{
                                                    bgcolor: statusColors[booking.status]?.bg || '#F3F4F6',
                                                    color: statusColors[booking.status]?.text || '#6B7280',
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem',
                                                    height: 24,
                                                    borderRadius: 1,
                                                }}
                                            />
                                        </TableCell>

                                        <TableCell sx={{ py: 2, pr: 3, textAlign: 'right' }}>
                                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                                <Tooltip title="Assign Technician">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleAssignTechnician(booking)}
                                                        sx={{
                                                            color: '#94A3B8',
                                                            bgcolor: '#334155',
                                                            '&:hover': {
                                                                color: '#22C55E',
                                                                bgcolor: '#064E3B'
                                                            },
                                                            width: 32,
                                                            height: 32,
                                                        }}
                                                    >
                                                        <PersonAdd fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>

                                                <Tooltip title="Edit">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => setOpenEditBookingDialog(true)}
                                                        sx={{
                                                            color: '#94A3B8',
                                                            bgcolor: '#334155',
                                                            '&:hover': {
                                                                color: '#F59E0B',
                                                                bgcolor: '#78350F'
                                                            },
                                                            width: 32,
                                                            height: 32,
                                                        }}
                                                    >
                                                        <Edit fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>

                                                <Tooltip title="View">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleViewBooking(booking)}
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

                    {/* Pagination */}
                    <Box sx={{
                        p: 2,
                        borderTop: '1px solid #334155',
                        display: 'flex',
                        justifyContent: 'center',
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
                                    bgcolor: '#641A89',
                                    '&:hover': {
                                        bgcolor: '#7B2CBF'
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
                                disabled={page >= Math.ceil(filteredBookings.length / rowsPerPage) - 1}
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

                {/* All Dialogs */}
                {selectedBooking && (
                    <ViewBookingDialog
                        open={openViewBooking}
                        onClose={handleCloseViewBooking}
                        booking={selectedBooking}
                    />
                )}

                {/* Create Booking Dialog */}
                <CreateBookingDialog
                    open={openCreateDialog}
                    onClose={handleCloseCreateDialog}
                />

                {/* Edit Booking Dialog */}
                <EditBookingDialog
                    open={openEditBookingDialog}
                    onClose={handleCloseEditBookingDialog}
                />

                {/* Assign Technician Dialog */}
                {selectedBookingForAssign && (
                    <AssignTechnicianDialog
                        open={openAssignTechDialog}
                        onClose={handleCloseAssignTechDialog}
                        booking={selectedBookingForAssign}
                    />
                )}
            </Box>
        </DashboardTemplate>
    );
};

export default BookingPage;
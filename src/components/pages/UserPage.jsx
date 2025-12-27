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
//   IconButton,
//   TextField,
//   InputAdornment,
//   Avatar,
//   Grid,
//   Card,
//   CardContent,
//   Divider,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   MenuItem,
//   Select,
//   FormControl,
//   InputLabel,
//   Switch,
//   FormControlLabel,
// } from '@mui/material';
// import {
//   Search,
//   Add,
//   MoreVert,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   Home,
//   Payment,
//   Book,
//   LocalOffer,
//   Settings,
//   Logout,
// } from '@mui/icons-material';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import { api } from '../../services/api';

// const UserPage = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openUserDetail, setOpenUserDetail] = useState(false);
//   const [openAddUser, setOpenAddUser] = useState(false);
//   const [openDisableDialog, setOpenDisableDialog] = useState(false);
//   const [userToDisable, setUserToDisable] = useState(null);

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     try {
//       // Mock data based on your image
//       const mockUsers = [
//         {
//           id: 1,
//           name: 'Arlene McCoy',
//           contact: '(229) 555-0109',
//           type: 'Retail',
//           email: 'sara.cruz@example.com',
//           registrationDate: 'Mon, 30 Dec, 04:23 pm',
//           status: 'disable',
//           avatarColor: '#FF6B6B',
//         },
//         {
//           id: 2,
//           name: 'Jane Cooper',
//           contact: '(907) 555-0101',
//           type: 'SME',
//           email: 'sara.cruz@example.com',
//           registrationDate: 'Sun, 29 Dec, 12:21 pm',
//           status: 'disable',
//           avatarColor: '#4ECDC4',
//         },
//         {
//           id: 3,
//           name: 'Bessie Cooper',
//           contact: '(907) 555-0101',
//           type: 'HNI',
//           email: 'sara.cruz@example.com',
//           registrationDate: 'Thu, 26 Dec, 03:26 pm',
//           status: 'disable',
//           avatarColor: '#FFD166',
//         },
//         {
//           id: 4,
//           name: 'Pathontivvanc',
//           contact: '(209) 555-0104',
//           type: 'Large Scale',
//           email: 'felicia.reid@example.com',
//           registrationDate: 'Sun, 29 Dec, 12:21 pm',
//           status: 'disable',
//           avatarColor: '#06D6A0',
//         },
//         {
//           id: 5,
//           name: 'Dianne Russell',
//           contact: '(209) 555-0104',
//           type: 'Large Scale',
//           email: 'felicia.reid@example.com',
//           registrationDate: 'Thu, 26 Dec, 03:26 pm',
//           status: 'disable',
//           avatarColor: '#118AB2',
//         },
//         {
//           id: 6,
//           name: 'Jerome Bell',
//           contact: '(505) 555-0125',
//           type: 'Large Scale',
//           email: 'felicia.reid@example.com',
//           registrationDate: 'Thu, 26 Dec, 03:26 pm',
//           status: 'disable',
//           avatarColor: '#EF476F',
//         },
//       ];
//       setUsers(mockUsers);
//     } catch (error) {
//       console.error('Error loading users:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleViewUser = (user) => {
//     setSelectedUser(user);
//     setOpenUserDetail(true);
//   };

//   const handleDisableUser = (user) => {
//     setUserToDisable(user);
//     setOpenDisableDialog(true);
//   };

//   const confirmDisableUser = () => {
//     // API call to disable user would go here
//     setOpenDisableDialog(false);
//     setUserToDisable(null);
//   };

//   const filteredUsers = users.filter(user =>
//     user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.contact.includes(searchTerm)
//   );

//   const statusColors = {
//     active: 'success',
//     disable: 'error',
//     pending: 'warning',
//   };

//   const getInitials = (name) => {
//     return name
//       .split(' ')
//       .map(word => word[0])
//       .join('')
//       .toUpperCase();
//   };

//   return (
//     <DashboardTemplate>
//       {/* Header Section */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Box display="flex" alignItems="center" gap={2}>
//           <Home sx={{ color: 'primary.main' }} />
//           <Typography variant="h5" fontWeight="bold">
//             Home
//           </Typography>
//         </Box>

//         <Box display="flex" alignItems="center" gap={2}>
//           <TextField
//             placeholder="Search anything"
//             variant="outlined"
//             size="small"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search />
//                 </InputAdornment>
//               ),
//             }}
//             sx={{ width: 250 }}
//           />

//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             onClick={() => setOpenAddUser(true)}
//             sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
//           >
//             Add User
//           </Button>
//         </Box>
//       </Box>

//       {/* Main Content */}
//       <Grid container spacing={3}>
//         {/* User Table Section */}
//         <Grid item xs={12} md={8}>
//           <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
//             <CardContent>
//               <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Box sx={{ width: 8, height: 8, bgcolor: 'primary.main', borderRadius: '50%' }} />
//                 Experiences
//               </Typography>

//               <TableContainer>
//                 <Table>
//                   <TableHead>
//                     <TableRow sx={{ bgcolor: '#f5f5f5' }}>
//                       <TableCell>Name</TableCell>
//                       <TableCell>Contact Number</TableCell>
//                       <TableCell>Type</TableCell>
//                       <TableCell>Email Address</TableCell>
//                       <TableCell>Registration Date</TableCell>
//                       <TableCell>Status</TableCell>
//                       <TableCell>Action</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {filteredUsers.map((user) => (
//                       <TableRow key={user.id} hover>
//                         <TableCell>
//                           <Box display="flex" alignItems="center" gap={2}>
//                             <Avatar sx={{ bgcolor: user.avatarColor, width: 32, height: 32, fontSize: 14 }}>
//                               {getInitials(user.name)}
//                             </Avatar>
//                             <Typography variant="body2">{user.name}</Typography>
//                           </Box>
//                         </TableCell>
//                         <TableCell>{user.contact}</TableCell>
//                         <TableCell>
//                           <Chip
//                             label={user.type}
//                             size="small"
//                             sx={{
//                               bgcolor: user.type === 'HNI' ? '#FFE4E6' : 
//                                       user.type === 'SME' ? '#E6F4FF' : 
//                                       user.type === 'Retail' ? '#F0F9FF' : '#F0F0F0',
//                               color: 'text.primary',
//                               fontWeight: 500,
//                             }}
//                           />
//                         </TableCell>
//                         <TableCell>{user.email}</TableCell>
//                         <TableCell>{user.registrationDate}</TableCell>
//                         <TableCell>
//                           <Chip
//                             label={user.status.toUpperCase()}
//                             size="small"
//                             color={statusColors[user.status]}
//                             variant="outlined"
//                           />
//                         </TableCell>
//                         <TableCell>
//                           <Box display="flex" gap={1}>
//                             <IconButton size="small" onClick={() => handleViewUser(user)}>
//                               <Visibility fontSize="small" />
//                             </IconButton>
//                             <IconButton size="small">
//                               <Edit fontSize="small" />
//                             </IconButton>
//                             <IconButton size="small" onClick={() => handleDisableUser(user)}>
//                               <Delete fontSize="small" />
//                             </IconButton>
//                           </Box>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             </CardContent>
//           </Card>

//           {/* Bottom Navigation */}
//           <Box display="flex" justifyContent="space-between" mt={3} sx={{ bgcolor: 'white', p: 2, borderRadius: 2, boxShadow: 1 }}>
//             <Box display="flex" alignItems="center" gap={3}>
//               <Button startIcon={<Home />} color="inherit">
//                 Home
//               </Button>
//               <Button startIcon={<Payment />} color="inherit">
//                 Payment
//               </Button>
//               <Button startIcon={<Book />} color="inherit">
//                 Booking
//               </Button>
//               <Button startIcon={<LocalOffer />} color="inherit">
//                 Promotion
//               </Button>
//               <Button startIcon={<Settings />} color="inherit">
//                 Setting
//               </Button>
//             </Box>
//             <Button startIcon={<Logout />} color="inherit">
//               Logout
//             </Button>
//           </Box>
//         </Grid>

//         {/* User Detail Sidebar */}
//         {selectedUser && (
//           <Grid item xs={12} md={4}>
//             <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
//               <CardContent>
//                 <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <Box sx={{ width: 8, height: 8, bgcolor: 'primary.main', borderRadius: '50%' }} />
//                   Jane Cooper Detail
//                 </Typography>

//                 <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
//                   <Avatar sx={{ width: 80, height: 80, bgcolor: '#4ECDC4', mb: 2, fontSize: 24 }}>
//                     {getInitials(selectedUser.name)}
//                   </Avatar>
//                   <Typography variant="h6">{selectedUser.name}</Typography>
//                   <Typography variant="body2" color="textSecondary">{selectedUser.email}</Typography>
//                 </Box>

//                 <Grid container spacing={2} mb={3}>
//                   <Grid item xs={12}>
//                     <Typography variant="subtitle2" color="textSecondary">Full Name</Typography>
//                     <Typography variant="body1">{selectedUser.name}</Typography>
//                   </Grid>
//                   <Grid item xs={12}>
//                     <Typography variant="subtitle2" color="textSecondary">Email Address</Typography>
//                     <Typography variant="body1">curtis.weaver@example.com</Typography>
//                   </Grid>
//                   <Grid item xs={12}>
//                     <Typography variant="subtitle2" color="textSecondary">Contact Number</Typography>
//                     <Typography variant="body1">(319) 555-0115</Typography>
//                   </Grid>
//                   <Grid item xs={12}>
//                     <Typography variant="subtitle2" color="textSecondary">Customer Type</Typography>
//                     <Chip label="HNI" sx={{ bgcolor: '#FFE4E6', fontWeight: 500 }} />
//                   </Grid>
//                 </Grid>

//                 <Divider sx={{ my: 2 }} />

//                 <Typography variant="subtitle1" gutterBottom>
//                   User Addresses
//                 </Typography>
//                 <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
//                   <Typography variant="body2">101, Rajwada, Indore</Typography>
//                   <Typography variant="caption" color="textSecondary">
//                     Landmark: Near Market
//                   </Typography>
//                   <Typography variant="caption" display="block" color="textSecondary">
//                     Andaman and Nicobar Islands - 452020
//                   </Typography>
//                 </Paper>

//                 <Button
//                   fullWidth
//                   variant="outlined"
//                   startIcon={<Add />}
//                   sx={{ mb: 2 }}
//                 >
//                   Add Address
//                 </Button>

//                 <Box display="flex" gap={2}>
//                   <Button fullWidth variant="contained" onClick={() => setOpenAddUser(true)}>
//                     Create User
//                   </Button>
//                   <Button fullWidth variant="outlined" color="secondary">
//                     Edit User
//                   </Button>
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>
//         )}
//       </Grid>

//       {/* Disable User Dialog */}
//       <Dialog open={openDisableDialog} onClose={() => setOpenDisableDialog(false)}>
//         <DialogTitle>Confirm Action</DialogTitle>
//         <DialogContent>
//           <Typography>
//             Are you sure you want to disable this user?
//           </Typography>
//           {userToDisable && (
//             <Box mt={2} p={2} bgcolor="#f5f5f5" borderRadius={1}>
//               <Typography variant="body2">{userToDisable.name}</Typography>
//               <Typography variant="caption" color="textSecondary">{userToDisable.email}</Typography>
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDisableDialog(false)}>Cancel</Button>
//           <Button onClick={confirmDisableUser} color="error" variant="contained">
//             Disable
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Add User Dialog */}
//       <Dialog open={openAddUser} onClose={() => setOpenAddUser(false)} maxWidth="sm" fullWidth>
//         <DialogTitle>Add New User</DialogTitle>
//         <DialogContent>
//           <Grid container spacing={2} sx={{ mt: 1 }}>
//             <Grid item xs={12}>
//               <TextField fullWidth label="Full Name" variant="outlined" />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField fullWidth label="Email Address" variant="outlined" />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField fullWidth label="Contact Number" variant="outlined" />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <InputLabel>Customer Type</InputLabel>
//                 <Select label="Customer Type" defaultValue="">
//                   <MenuItem value="retail">Retail</MenuItem>
//                   <MenuItem value="sme">SME</MenuItem>
//                   <MenuItem value="hni">HNI</MenuItem>
//                   <MenuItem value="large">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item xs={12}>
//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="Active Status"
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenAddUser(false)}>Cancel</Button>
//           <Button variant="contained" onClick={() => setOpenAddUser(false)}>
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </DashboardTemplate>
//   );
// };

// export default UserPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Grid,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Divider,
// } from "@mui/material";

// import { Search, Add, Edit, Delete, Visibility } from "@mui/icons-material";
// import DashboardTemplate from "../templates/DashboardTemplate";

// const mockUsers = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDelete, setOpenDelete] = useState(false);

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   return (
//     <DashboardTemplate>
//       <Box p={2}>
//         {/* TOP BAR */}
//         <Box display="flex" justifyContent="space-between" alignItems="center">
//           <Typography variant="h5" color="#fff">
//             Users
//           </Typography>

//           <Box display="flex" gap={2}>
//             <TextField
//               placeholder="Search"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               sx={{
//                 input: { color: "#fff" },
//                 width: 250,
//                 bgcolor: "#1B2431",
//                 borderRadius: 1,
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: "#aaa" }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               sx={{
//                 background: "#D6242F",
//                 "&:hover": { background: "#a91924" },
//               }}
//             >
//               Add User
//             </Button>
//           </Box>
//         </Box>

//         <Grid container spacing={2} mt={2}>
//           {/* LEFT LIST TABLE */}
//           <Grid item xs={12} md={8}>
//             <Card sx={{ bgcolor: "#0F1724", color: "#fff", borderRadius: 2 }}>
//               <CardContent>
//                 <Typography variant="h6" mb={2}>
//                   User List
//                 </Typography>

//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ color: "#aaa" }}>Name</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Contact</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Type</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Email</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Date</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Status</TableCell>
//                       <TableCell sx={{ color: "#aaa" }}>Action</TableCell>
//                     </TableRow>
//                   </TableHead>

//                   <TableBody>
//                     {mockUsers
//                       .filter((u) =>
//                         u.name.toLowerCase().includes(search.toLowerCase())
//                       )
//                       .map((user) => (
//                         <TableRow key={user.id} hover>
//                           <TableCell>
//                             <Box display="flex" alignItems="center" gap={1}>
//                               <Avatar sx={{ bgcolor: user.avatar }}>
//                                 {initials(user.name)}
//                               </Avatar>
//                               {user.name}
//                             </Box>
//                           </TableCell>

//                           <TableCell>{user.contact}</TableCell>

//                           <TableCell>
//                             <Chip
//                               label={user.type}
//                               sx={{
//                                 bgcolor: typeColor[user.type],
//                                 fontWeight: 600,
//                               }}
//                             />
//                           </TableCell>

//                           <TableCell>{user.email}</TableCell>

//                           <TableCell>{user.date}</TableCell>

//                           <TableCell>
//                             <Chip
//                               label="DISABLE"
//                               color="error"
//                               variant="outlined"
//                               size="small"
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <IconButton
//                               onClick={() => setSelectedUser(user)}
//                               size="small"
//                               sx={{ color: "#fff" }}
//                             >
//                               <Visibility />
//                             </IconButton>

//                             <IconButton size="small" sx={{ color: "#fff" }}>
//                               <Edit />
//                             </IconButton>

//                             <IconButton
//                               size="small"
//                               sx={{ color: "#D6242F" }}
//                               onClick={() => {
//                                 setSelectedUser(user);
//                                 setOpenDelete(true);
//                               }}
//                             >
//                               <Delete />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//           </Grid>

//           {/* RIGHT USER DETAIL SIDEBAR */}
//           {selectedUser && (
//             <Grid item xs={12} md={4}>
//               <Card sx={{ bgcolor: "#0F1724", color: "#fff", borderRadius: 2 }}>
//                 <CardContent>
//                   <Typography variant="h6" mb={2}>
//                     User Detail
//                   </Typography>

//                   <Box textAlign="center">
//                     <Avatar
//                       sx={{
//                         bgcolor: selectedUser.avatar,
//                         width: 80,
//                         height: 80,
//                         mx: "auto",
//                         fontSize: 24,
//                         mb: 1,
//                       }}
//                     >
//                       {initials(selectedUser.name)}
//                     </Avatar>

//                     <Typography variant="h6">{selectedUser.name}</Typography>
//                     <Typography variant="body2" color="#bbb">
//                       {selectedUser.email}
//                     </Typography>
//                   </Box>

//                   <Divider sx={{ my: 2, borderColor: "#333" }} />

//                   <Typography fontSize={14}>Contact Number</Typography>
//                   <Typography mb={1}>{selectedUser.contact}</Typography>

//                   <Typography fontSize={14}>User Type</Typography>
//                   <Chip
//                     label={selectedUser.type}
//                     sx={{
//                       bgcolor: typeColor[selectedUser.type],
//                       mt: 1,
//                       fontWeight: 600,
//                     }}
//                   />

//                   <Divider sx={{ my: 2, borderColor: "#333" }} />

//                   <Button
//                     fullWidth
//                     variant="contained"
//                     sx={{ background: "#D6242F", mb: 1 }}
//                   >
//                     Edit User
//                   </Button>

//                   <Button fullWidth variant="outlined" sx={{ color: "#fff" }}>
//                     Add Address
//                   </Button>
//                 </CardContent>
//               </Card>
//             </Grid>
//           )}
//         </Grid>

//         {/* DELETE CONFIRMATION MODAL */}
//         <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
//           <DialogTitle>Are you sure?</DialogTitle>
//           <DialogContent>
//             <Typography>
//               You want to delete **{selectedUser?.name}**?
//             </Typography>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
//             <Button
//               variant="contained"
//               color="error"
//               onClick={() => setOpenDelete(false)}
//             >
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default UserPage;



// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Grid,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Divider,
//   Tabs,
//   Tab,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   TrendingUp,
//   TrendingDown,
//   MoreVert,
//   Download,
//   FilterList,
//   DateRange,
//   Email,
//   Phone,
//   Person,
//   Business,
// } from "@mui/icons-material";

// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "active",
//     performance: "+12.5%",
//     trend: "up",
//     avatar: "#FF6B6B",
//     rank: 1,
//     points: 2450,
//     address: "123 Main St, New York, NY 10001",
//     joinDate: "Jan 15, 2023",
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "inactive",
//     performance: "-3.2%",
//     trend: "down",
//     avatar: "#4ECDC4",
//     rank: 2,
//     points: 2310,
//     address: "456 Park Ave, San Francisco, CA 94107",
//     joinDate: "Feb 28, 2023",
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "active",
//     performance: "+8.7%",
//     trend: "up",
//     avatar: "#FFD166",
//     rank: 3,
//     points: 2250,
//     address: "789 Market St, Chicago, IL 60606",
//     joinDate: "Mar 10, 2023",
//   },
//   {
//     id: 4,
//     name: "John Smith",
//     email: "john.smith@example.com",
//     contact: "(415) 555-0132",
//     type: "Retail",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     performance: "+15.2%",
//     trend: "up",
//     avatar: "#9D4EDD",
//     rank: 4,
//     points: 2180,
//     address: "321 Oak St, Boston, MA 02108",
//     joinDate: "Apr 5, 2023",
//   },
//   {
//     id: 5,
//     name: "David Lee",
//     email: "david.lee@example.com",
//     contact: "(305) 555-0189",
//     type: "SME",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "inactive",
//     performance: "-5.1%",
//     trend: "down",
//     avatar: "#118AB2",
//     rank: 5,
//     points: 2100,
//     address: "654 Pine St, Miami, FL 33131",
//     joinDate: "May 20, 2023",
//   },
//   {
//     id: 6,
//     name: "Sarah Johnson",
//     email: "sarah.j@example.com",
//     contact: "(617) 555-0115",
//     type: "HNI",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "active",
//     performance: "+9.3%",
//     trend: "up",
//     avatar: "#06D6A0",
//     rank: 6,
//     points: 2050,
//     address: "987 Elm St, Seattle, WA 98101",
//     joinDate: "Jun 15, 2023",
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(users[0]);
//   const [openDelete, setOpenDelete] = useState(false);
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");

//   const typeColor = {
//     HNI: { bg: "#FFE4E6", text: "#BE123C" },
//     SME: { bg: "#E6F4FF", text: "#0369A1" },
//     Retail: { bg: "#F0F9FF", text: "#0C4A6E" },
//     "Large Scale": { bg: "#F0F0F0", text: "#374151" },
//   };

//   const statusColor = {
//     active: { bg: "rgba(16, 185, 129, 0.1)", text: "#10B981", border: "#10B981" },
//     inactive: { bg: "rgba(239, 68, 68, 0.1)", text: "#EF4444", border: "#EF4444" },
//     disable: { bg: "rgba(107, 114, 128, 0.1)", text: "#6B7280", border: "#6B7280" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
//                          user.email.toLowerCase().includes(search.toLowerCase());
//     const matchesType = filterType === "all" || user.type === filterType;
//     const matchesTab = tabValue === 0 ? true : 
//                       tabValue === 1 ? user.status === "active" :
//                       tabValue === 2 ? user.status === "inactive" :
//                       user.rank <= 3;

//     return matchesSearch && matchesType && matchesTab;
//   });

//   return (
//     <Box sx={{ p: 3, bgcolor: "#0F172A", minHeight: "100vh" }}>
//       {/* HEADER SECTION */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Box>
//           <Typography variant="h4" fontWeight="bold" color="#fff">
//             User Management
//           </Typography>
//           <Typography variant="body2" color="#94A3B8">
//             Manage and monitor all system users
//           </Typography>
//         </Box>

//         <Box display="flex" gap={2} alignItems="center">
//           <Button
//             variant="outlined"
//             startIcon={<Download />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Export
//           </Button>
//           <Button
//             variant="outlined"
//             startIcon={<FilterList />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Filters
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             sx={{
//               background: "#D6242F",
//               "&:hover": { background: "#B91C1C" },
//             }}
//           >
//             Add User
//           </Button>
//         </Box>
//       </Box>

//       {/* STATS CARDS */}
//       <Grid container spacing={3} mb={4}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent>
//               <Typography color="#94A3B8" fontSize={14}>
//                 Total Users
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {users.length}
//               </Typography>
//               <Box display="flex" alignItems="center" mt={1}>
//                 <TrendingUp sx={{ color: "#10B981", mr: 1 }} />
//                 <Typography color="#10B981" fontSize={14}>
//                   +5 new this week
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent>
//               <Typography color="#94A3B8" fontSize={14}>
//                 Active Users
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {users.filter(u => u.status === "active").length}
//               </Typography>
//               <Box display="flex" alignItems="center" mt={1}>
//                 <TrendingUp sx={{ color: "#10B981", mr: 1 }} />
//                 <Typography color="#10B981" fontSize={14}>
//                   +12% this month
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent>
//               <Typography color="#94A3B8" fontSize={14}>
//                 Retail Users
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {users.filter(u => u.type === "Retail").length}
//               </Typography>
//               <Box display="flex" alignItems="center" mt={1}>
//                 <TrendingDown sx={{ color: "#EF4444", mr: 1 }} />
//                 <Typography color="#EF4444" fontSize={14}>
//                   -2% from last month
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent>
//               <Typography color="#94A3B8" fontSize={14}>
//                 Top User
//               </Typography>
//               <Box display="flex" alignItems="center" mt={1}>
//                 <Avatar sx={{ bgcolor: "#FF6B6B", width: 32, height: 32, mr: 2 }}>
//                   {initials(users[0].name)}
//                 </Avatar>
//                 <Box>
//                   <Typography fontWeight="bold">{users[0].name}</Typography>
//                   <Typography color="#94A3B8" fontSize={12}>
//                     {users[0].points} points
//                   </Typography>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* FILTER BAR */}
//       <Paper
//         sx={{
//           p: 2,
//           mb: 3,
//           bgcolor: "#1E293B",
//           borderRadius: 2,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <Box display="flex" gap={2} alignItems="center">
//           <Tabs
//             value={tabValue}
//             onChange={(e, newValue) => setTabValue(newValue)}
//             sx={{
//               "& .MuiTab-root": { color: "#94A3B8" },
//               "& .Mui-selected": { color: "#fff" },
//               "& .MuiTabs-indicator": { bgcolor: "#D6242F" },
//             }}
//           >
//             <Tab label="All Users" />
//             <Tab label="Active" />
//             <Tab label="Inactive" />
//             <Tab label="Top Rated" />
//           </Tabs>

//           <FormControl size="small" sx={{ minWidth: 150 }}>
//             <Select
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//               sx={{
//                 color: "#fff",
//                 bgcolor: "#0F172A",
//                 "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//               }}
//             >
//               <MenuItem value="all">All Types</MenuItem>
//               <MenuItem value="HNI">HNI</MenuItem>
//               <MenuItem value="SME">SME</MenuItem>
//               <MenuItem value="Retail">Retail</MenuItem>
//             </Select>
//           </FormControl>
//         </Box>

//         <Box display="flex" gap={2} alignItems="center">
//           <TextField
//             placeholder="Search users..."
//             size="small"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{
//               width: 250,
//               "& .MuiInputBase-root": { color: "#fff", bgcolor: "#0F172A" },
//               "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search sx={{ color: "#64748B" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </Box>
//       </Paper>

//       {/* MAIN CONTENT */}
//       <Grid container spacing={3}>
//         {/* LEFT TABLE */}
//         <Grid item xs={12} lg={8}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent>
//               <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                 <Typography variant="h6" fontWeight="bold">
//                   User List
//                 </Typography>
//                 <Box display="flex" gap={1}>
//                   <IconButton size="small" sx={{ color: "#94A3B8" }}>
//                     <DateRange />
//                   </IconButton>
//                   <IconButton size="small" sx={{ color: "#94A3B8" }}>
//                     <MoreVert />
//                   </IconButton>
//                 </Box>
//               </Box>

//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Name</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Contact</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Type</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Email</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Date</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Status</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600 }}>Actions</TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {filteredUsers.map((user) => (
//                     <TableRow
//                       key={user.id}
//                       hover
//                       sx={{
//                         "&:hover": { bgcolor: "#2D3748" },
//                         cursor: "pointer",
//                       }}
//                       onClick={() => setSelectedUser(user)}
//                     >
//                       <TableCell>
//                         <Box display="flex" alignItems="center" gap={2}>
//                           <Avatar sx={{ bgcolor: user.avatar }}>
//                             {initials(user.name)}
//                           </Avatar>
//                           <Box>
//                             <Typography fontWeight="medium">{user.name}</Typography>
//                             <Typography fontSize={12} color="#94A3B8">
//                               Joined {user.joinDate}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>

//                       <TableCell>
//                         <Typography>{user.contact}</Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Chip
//                           label={user.type}
//                           size="small"
//                           sx={{
//                             bgcolor: typeColor[user.type]?.bg || "#E5E7EB",
//                             color: typeColor[user.type]?.text || "#374151",
//                             fontWeight: 600,
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell>
//                         <Typography fontSize={14}>{user.email}</Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Typography fontSize={14}>{user.date}</Typography>
//                       </TableCell>

//                       <TableCell>
//                         <Chip
//                           label={user.status.toUpperCase()}
//                           size="small"
//                           sx={{
//                             bgcolor: statusColor[user.status]?.bg,
//                             color: statusColor[user.status]?.text,
//                             fontWeight: 600,
//                             border: `1px solid ${statusColor[user.status]?.border}`,
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell>
//                         <Box display="flex" gap={1}>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#fff", bgcolor: "#334155" },
//                             }}
//                           >
//                             <Visibility fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#3B82F6", bgcolor: "#334155" },
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#EF4444", bgcolor: "#334155" },
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedUser(user);
//                               setOpenDelete(true);
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </Grid>

//         {/* RIGHT SIDEBAR - USER DETAILS */}
//         <Grid item xs={12} lg={4}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff", height: "100%" }}>
//             <CardContent>
//               <Typography variant="h6" fontWeight="bold" mb={3}>
//                 User Details
//               </Typography>

//               {selectedUser ? (
//                 <>
//                   {/* PROFILE HEADER */}
//                   <Box textAlign="center" mb={3}>
//                     <Avatar
//                       sx={{
//                         bgcolor: selectedUser.avatar,
//                         width: 80,
//                         height: 80,
//                         mx: "auto",
//                         mb: 2,
//                         fontSize: 28,
//                         fontWeight: "bold",
//                       }}
//                     >
//                       {initials(selectedUser.name)}
//                     </Avatar>
//                     <Typography variant="h6" fontWeight="bold">
//                       {selectedUser.name}
//                     </Typography>
//                     <Typography color="#94A3B8" mb={2}>
//                       {selectedUser.email}
//                     </Typography>

//                     <Box display="flex" justifyContent="center" gap={2}>
//                       <Chip
//                         label={`Rank #${selectedUser.rank}`}
//                         sx={{
//                           bgcolor: "#3B82F6",
//                           color: "#fff",
//                           fontWeight: "bold",
//                         }}
//                       />
//                       <Chip
//                         label={selectedUser.type}
//                         sx={{
//                           bgcolor: typeColor[selectedUser.type]?.bg,
//                           color: typeColor[selectedUser.type]?.text,
//                           fontWeight: 600,
//                         }}
//                       />
//                     </Box>
//                   </Box>

//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   {/* CONTACT INFO */}
//                   <Box mb={3}>
//                     <Typography color="#94A3B8" fontSize={14} mb={2} display="flex" alignItems="center" gap={1}>
//                       <Phone fontSize="small" /> Contact Information
//                     </Typography>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2, mb: 2 }}>
//                       <Typography fontSize={14} color="#94A3B8">
//                         Phone Number
//                       </Typography>
//                       <Typography fontWeight="medium">{selectedUser.contact}</Typography>
//                     </Paper>

//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography fontSize={14} color="#94A3B8">
//                         Email Address
//                       </Typography>
//                       <Typography fontWeight="medium">{selectedUser.email}</Typography>
//                     </Paper>
//                   </Box>

//                   {/* ADDITIONAL INFO */}
//                   <Box mb={3}>
//                     <Typography color="#94A3B8" fontSize={14} mb={2} display="flex" alignItems="center" gap={1}>
//                       <Person fontSize="small" /> User Information
//                     </Typography>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2, mb: 2 }}>
//                       <Typography fontSize={14} color="#94A3B8">
//                         Join Date
//                       </Typography>
//                       <Typography fontWeight="medium">{selectedUser.joinDate}</Typography>
//                     </Paper>

//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography fontSize={14} color="#94A3B8">
//                         Last Active
//                       </Typography>
//                       <Typography fontWeight="medium">{selectedUser.date}</Typography>
//                     </Paper>
//                   </Box>

//                   {/* ADDRESS */}
//                   <Box mb={3}>
//                     <Typography color="#94A3B8" fontSize={14} mb={2} display="flex" alignItems="center" gap={1}>
//                       <Business fontSize="small" /> Address
//                     </Typography>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography fontSize={14} color="#94A3B8">
//                         Primary Address
//                       </Typography>
//                       <Typography fontWeight="medium">{selectedUser.address}</Typography>
//                     </Paper>
//                   </Box>

//                   {/* ACTIONS */}
//                   <Box display="flex" gap={2}>
//                     <Button
//                       fullWidth
//                       variant="contained"
//                       startIcon={<Edit />}
//                       sx={{
//                         background: "#D6242F",
//                         "&:hover": { background: "#B91C1C" },
//                       }}
//                     >
//                       Edit User
//                     </Button>
//                     <Button
//                       fullWidth
//                       variant="outlined"
//                       startIcon={<Add />}
//                       sx={{ color: "#fff", borderColor: "#334155" }}
//                     >
//                       Add Address
//                     </Button>
//                   </Box>
//                 </>
//               ) : (
//                 <Box textAlign="center" py={4}>
//                   <Person sx={{ fontSize: 48, color: "#94A3B8", mb: 2 }} />
//                   <Typography color="#94A3B8">
//                     Select a user to view details
//                   </Typography>
//                 </Box>
//               )}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* DELETE MODAL */}
//       <Dialog
//         open={openDelete}
//         onClose={() => setOpenDelete(false)}
//         PaperProps={{
//           sx: { bgcolor: "#1E293B", color: "#fff" },
//         }}
//       >
//         <DialogTitle>Delete User</DialogTitle>
//         <DialogContent>
//           <Typography>
//             Are you sure you want to delete{" "}
//             <Typography component="span" fontWeight="bold" color="#EF4444">
//               {selectedUser?.name}
//             </Typography>
//             ? This action cannot be undone.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDelete(false)} sx={{ color: "#94A3B8" }}>
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ bgcolor: "#EF4444", "&:hover": { bgcolor: "#DC2626" } }}
//             onClick={() => setOpenDelete(false)}
//           >
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Grid,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Divider,
//   Tabs,
//   Tab,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   Switch,
//   InputLabel,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Home,
//   LocationOn,
//   Phone,
//   Email,
//   CalendarToday,
//   Business,
//   Receipt,
//   Build,
//   Settings,
//   Close,
// } from "@mui/icons-material";

// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "active",
//     avatar: "#FF6B6B",
//     address: "123 Main St, New York, NY 10001",
//     joinDate: "Jan 15, 2023",
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "inactive",
//     avatar: "#4ECDC4",
//     address: "456 Park Ave, San Francisco, CA 94107",
//     joinDate: "Feb 28, 2023",
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "active",
//     avatar: "#FFD166",
//     address: "789 Market St, Chicago, IL 60606",
//     joinDate: "Mar 10, 2023",
//   },
//   {
//     id: 4,
//     name: "John Smith",
//     email: "john.smith@example.com",
//     contact: "(415) 555-0132",
//     type: "Retail",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     address: "321 Oak St, Boston, MA 02108",
//     joinDate: "Apr 5, 2023",
//   },
//   {
//     id: 5,
//     name: "David Lee",
//     email: "david.lee@example.com",
//     contact: "(305) 555-0189",
//     type: "SME",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "inactive",
//     avatar: "#118AB2",
//     address: "654 Pine St, Miami, FL 33131",
//     joinDate: "May 20, 2023",
//   },
//   {
//     id: 6,
//     name: "Sarah Johnson",
//     email: "sarah.j@example.com",
//     contact: "(617) 555-0115",
//     type: "HNI",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "active",
//     avatar: "#06D6A0",
//     address: "987 Elm St, Seattle, WA 98101",
//     joinDate: "Jun 15, 2023",
//   },
// ];

// const bookingHistory = [
//   {
//     id: "AC/10100",
//     bookingId: "AC/10100",
//     technician: "Abdul Raheem",
//     service: "Installation",
//     subBrand: "SMT / AC #1",
//     bookingDate: "Mon, 30 Dec, 04:23 pm",
//     status: "completed",
//   },
//   {
//     id: "AC/10101",
//     bookingId: "AC/10101",
//     technician: "Javed Jameel",
//     service: "Installation",
//     subBrand: "PANASONIC / AC #2",
//     bookingDate: "Mon, 29 Dec, 02:15 pm",
//     status: "pending",
//   },
//   {
//     id: "AC/10102",
//     bookingId: "AC/10102",
//     technician: "Babar Kaleem",
//     service: "Gas Checking",
//     subBrand: "SMT / AC #3",
//     bookingDate: "Sun, 28 Dec, 11:30 am",
//     status: "completed",
//   },
//   {
//     id: "AC/10103",
//     bookingId: "AC/10103",
//     technician: "Ali Nawaz",
//     service: "Repair",
//     subBrand: "EVEREADY / AC #4",
//     bookingDate: "Sat, 27 Dec, 03:45 pm",
//     status: "cancelled",
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(users[0]);
//   const [openDelete, setOpenDelete] = useState(false);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");

//   const typeColor = {
//     HNI: { bg: "#FFE4E6", text: "#BE123C" },
//     SME: { bg: "#E6F4FF", text: "#0369A1" },
//     Retail: { bg: "#F0F9FF", text: "#0C4A6E" },
//     "Large Scale": { bg: "#F0F0F0", text: "#374151" },
//   };

//   const statusColor = {
//     active: { bg: "#D1FAE5", text: "#065F46", border: "#10B981" },
//     inactive: { bg: "#FEE2E2", text: "#7F1D1D", border: "#EF4444" },
//     disable: { bg: "#F3F4F6", text: "#374151", border: "#6B7280" },
//   };

//   const bookingStatusColor = {
//     completed: { bg: "#D1FAE5", text: "#065F46" },
//     pending: { bg: "#FEF3C7", text: "#92400E" },
//     cancelled: { bg: "#FEE2E2", text: "#7F1D1D" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
//                          user.email.toLowerCase().includes(search.toLowerCase()) ||
//                          user.contact.includes(search);
//     const matchesType = filterType === "all" || user.type === filterType;

//     return matchesSearch && matchesType;
//   });

//   return (
//     <Box sx={{ p: 3, bgcolor: "#F9FAFB", minHeight: "100vh" }}>
//       {/* HEADER SECTION */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Box>
//           <Typography variant="h4" fontWeight="bold" color="#111827">
//             User
//           </Typography>
//         </Box>

//         <Box display="flex" gap={2} alignItems="center">
//           <TextField
//             placeholder="Search"
//             size="small"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{
//               width: 250,
//               "& .MuiInputBase-root": { 
//                 bgcolor: "#fff",
//                 borderRadius: 1,
//               },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search sx={{ color: "#6B7280" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             onClick={() => setOpenCreateUser(true)}
//             sx={{
//               background: "#D6242F",
//               "&:hover": { background: "#B91C1C" },
//             }}
//           >
//             Add User
//           </Button>
//         </Box>
//       </Box>

//       {/* FILTER BAR */}
//       <Box display="flex" gap={2} mb={3}>
//         <FormControl size="small" sx={{ minWidth: 150, bgcolor: "#fff", borderRadius: 1 }}>
//           <Select
//             value={filterType}
//             onChange={(e) => setFilterType(e.target.value)}
//             sx={{
//               "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E5E7EB" },
//             }}
//           >
//             <MenuItem value="all">All Types</MenuItem>
//             <MenuItem value="HNI">HNI</MenuItem>
//             <MenuItem value="SME">SME</MenuItem>
//             <MenuItem value="Retail">Retail</MenuItem>
//           </Select>
//         </FormControl>
//       </Box>

//       {/* MAIN CONTENT */}
//       <Grid container spacing={3}>
//         {/* LEFT TABLE */}
//         <Grid item xs={12} lg={8}>
//           <Card sx={{ bgcolor: "#fff", borderRadius: 2, boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
//             <CardContent sx={{ p: 0 }}>
//               <Table>
//                 <TableHead sx={{ bgcolor: "#F9FAFB" }}>
//                   <TableRow>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Name</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Contact Number</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Type</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Email Address</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Last Active Date</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Status</TableCell>
//                     <TableCell sx={{ color: "#6B7280", fontWeight: 600, borderBottom: "1px solid #E5E7EB" }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {filteredUsers.map((user) => (
//                     <TableRow
//                       key={user.id}
//                       hover
//                       sx={{
//                         "&:hover": { bgcolor: "#F9FAFB" },
//                         cursor: "pointer",
//                         borderBottom: "1px solid #E5E7EB",
//                       }}
//                       onClick={() => setSelectedUser(user)}
//                     >
//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Box display="flex" alignItems="center" gap={2}>
//                           <Avatar sx={{ bgcolor: user.avatar, width: 32, height: 32 }}>
//                             {initials(user.name)}
//                           </Avatar>
//                           <Box>
//                             <Typography fontWeight="medium" color="#111827">{user.name}</Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Typography color="#374151">{user.contact}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Chip
//                           label={user.type}
//                           size="small"
//                           sx={{
//                             bgcolor: typeColor[user.type]?.bg || "#E5E7EB",
//                             color: typeColor[user.type]?.text || "#374151",
//                             fontWeight: 500,
//                             borderRadius: "4px",
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Typography fontSize={14} color="#374151">{user.email}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Typography fontSize={14} color="#374151">{user.date}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Chip
//                           label={user.status === "active" ? "ACTIVE" : "INACTIVE"}
//                           size="small"
//                           sx={{
//                             bgcolor: user.status === "active" ? statusColor.active.bg : statusColor.inactive.bg,
//                             color: user.status === "active" ? statusColor.active.text : statusColor.inactive.text,
//                             fontWeight: 600,
//                             borderRadius: "4px",
//                             textTransform: "uppercase",
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell sx={{ borderBottom: "1px solid #E5E7EB" }}>
//                         <Box display="flex" gap={1}>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#6B7280",
//                               "&:hover": { color: "#3B82F6", bgcolor: "#EFF6FF" },
//                             }}
//                           >
//                             <Visibility fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#6B7280",
//                               "&:hover": { color: "#10B981", bgcolor: "#ECFDF5" },
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setOpenEditUser(true);
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#6B7280",
//                               "&:hover": { color: "#EF4444", bgcolor: "#FEF2F2" },
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedUser(user);
//                               setOpenDisable(true);
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </Grid>

//         {/* RIGHT SIDEBAR - USER DETAILS */}
//         <Grid item xs={12} lg={4}>
//           <Card sx={{ bgcolor: "#fff", borderRadius: 2, boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
//             <CardContent>
//               <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                 <Typography variant="h6" fontWeight="bold" color="#111827">
//                   User Details
//                 </Typography>
//                 <IconButton size="small">
//                   <Close />
//                 </IconButton>
//               </Box>

//               {selectedUser && (
//                 <>
//                   {/* PROFILE HEADER */}
//                   <Box textAlign="center" mb={3}>
//                     <Avatar
//                       sx={{
//                         bgcolor: selectedUser.avatar,
//                         width: 64,
//                         height: 64,
//                         mx: "auto",
//                         mb: 2,
//                         fontSize: 24,
//                         fontWeight: "bold",
//                       }}
//                     >
//                       {initials(selectedUser.name)}
//                     </Avatar>
//                     <Typography variant="h6" fontWeight="bold" color="#111827">
//                       {selectedUser.name}
//                     </Typography>
//                     <Typography variant="body2" color="#6B7280">
//                       {selectedUser.email}
//                     </Typography>
//                   </Box>

//                   {/* USER INFO SECTION */}
//                   <Box mb={3}>
//                     <Grid container spacing={2}>
//                       <Grid item xs={6}>
//                         <Typography variant="body2" color="#6B7280" gutterBottom>
//                           Full Name
//                         </Typography>
//                         <Typography fontWeight="medium" color="#111827">
//                           {selectedUser.name}
//                         </Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography variant="body2" color="#6B7280" gutterBottom>
//                           Email Address
//                         </Typography>
//                         <Typography fontWeight="medium" color="#111827">
//                           {selectedUser.email}
//                         </Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography variant="body2" color="#6B7280" gutterBottom>
//                           Contact Number
//                         </Typography>
//                         <Typography fontWeight="medium" color="#111827">
//                           {selectedUser.contact}
//                         </Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography variant="body2" color="#6B7280" gutterBottom>
//                           Customer Type
//                         </Typography>
//                         <Chip
//                           label={selectedUser.type}
//                           size="small"
//                           sx={{
//                             bgcolor: typeColor[selectedUser.type]?.bg,
//                             color: typeColor[selectedUser.type]?.text,
//                             fontWeight: 500,
//                           }}
//                         />
//                       </Grid>
//                     </Grid>
//                   </Box>

//                   {/* ADDRESS SECTION */}
//                   <Box mb={3}>
//                     <Typography variant="subtitle2" fontWeight="600" color="#111827" gutterBottom>
//                       User Addresses
//                     </Typography>
//                     <Paper
//                       sx={{
//                         p: 2,
//                         bgcolor: "#F9FAFB",
//                         borderRadius: 2,
//                         border: "1px solid #E5E7EB",
//                       }}
//                     >
//                       <Box display="flex" alignItems="center" gap={1} mb={1}>
//                         <Home fontSize="small" color="action" />
//                         <Typography variant="body2" color="#111827" fontWeight="500">
//                           Primary Address
//                         </Typography>
//                       </Box>
//                       <Typography variant="body2" color="#6B7280">
//                         {selectedUser.address}
//                       </Typography>
//                     </Paper>
//                   </Box>

//                   <Divider sx={{ my: 3 }} />

//                   {/* BOOKING HISTORY */}
//                   <Box>
//                     <Typography variant="subtitle2" fontWeight="600" color="#111827" gutterBottom>
//                       Booking History
//                     </Typography>

//                     <Table size="small">
//                       <TableHead>
//                         <TableRow>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Booking ID</TableCell>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Technician</TableCell>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Service</TableCell>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Sub-Brand</TableCell>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Booking Date</TableCell>
//                           <TableCell sx={{ color: "#6B7280", fontWeight: 600, p: 1 }}>Status</TableCell>
//                         </TableRow>
//                       </TableHead>
//                       <TableBody>
//                         {bookingHistory.map((booking) => (
//                           <TableRow key={booking.id} hover>
//                             <TableCell sx={{ p: 1 }}>
//                               <Typography fontSize={12} color="#111827">
//                                 {booking.bookingId}
//                               </Typography>
//                             </TableCell>
//                             <TableCell sx={{ p: 1 }}>
//                               <Typography fontSize={12} color="#374151">
//                                 {booking.technician}
//                               </Typography>
//                             </TableCell>
//                             <TableCell sx={{ p: 1 }}>
//                               <Typography fontSize={12} color="#374151">
//                                 {booking.service}
//                               </Typography>
//                             </TableCell>
//                             <TableCell sx={{ p: 1 }}>
//                               <Typography fontSize={12} color="#374151">
//                                 {booking.subBrand}
//                               </Typography>
//                             </TableCell>
//                             <TableCell sx={{ p: 1 }}>
//                               <Typography fontSize={12} color="#374151">
//                                 {booking.bookingDate}
//                               </Typography>
//                             </TableCell>
//                             <TableCell sx={{ p: 1 }}>
//                               <Chip
//                                 label={booking.status.toUpperCase()}
//                                 size="small"
//                                 sx={{
//                                   bgcolor: bookingStatusColor[booking.status]?.bg,
//                                   color: bookingStatusColor[booking.status]?.text,
//                                   fontSize: "10px",
//                                   height: "20px",
//                                   fontWeight: 600,
//                                 }}
//                               />
//                             </TableCell>
//                           </TableRow>
//                         ))}
//                       </TableBody>
//                     </Table>
//                   </Box>
//                 </>
//               )}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* DISABLE USER MODAL */}
//       <Dialog
//         open={openDisable}
//         onClose={() => setOpenDisable(false)}
//         maxWidth="xs"
//         fullWidth
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #E5E7EB", pb: 2 }}>
//           <Typography fontWeight="600">Are you sure you want to disable this user?</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ pt: 3, pb: 2 }}>
//           <Typography color="#6B7280">
//             This action will restrict the user's access to the system.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, borderTop: "1px solid #E5E7EB" }}>
//           <Button
//             onClick={() => setOpenDisable(false)}
//             sx={{ 
//               color: "#6B7280",
//               "&:hover": { bgcolor: "#F3F4F6" }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F",
//               "&:hover": { bgcolor: "#B91C1C" }
//             }}
//             onClick={() => setOpenDisable(false)}
//           >
//             Disable
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* DELETE USER MODAL */}
//       <Dialog
//         open={openDelete}
//         onClose={() => setOpenDelete(false)}
//         maxWidth="xs"
//         fullWidth
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #E5E7EB", pb: 2 }}>
//           <Typography fontWeight="600">Delete User</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ pt: 3, pb: 2 }}>
//           <Typography color="#6B7280">
//             Are you sure you want to delete {selectedUser?.name}? This action cannot be undone.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, borderTop: "1px solid #E5E7EB" }}>
//           <Button
//             onClick={() => setOpenDelete(false)}
//             sx={{ 
//               color: "#6B7280",
//               "&:hover": { bgcolor: "#F3F4F6" }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F",
//               "&:hover": { bgcolor: "#B91C1C" }
//             }}
//             onClick={() => setOpenDelete(false)}
//           >
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* ADD ADDRESS MODAL */}
//       <Dialog
//         open={openAddAddress}
//         onClose={() => setOpenAddAddress(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #E5E7EB", pb: 2 }}>
//           <Typography fontWeight="600">Add Address</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ pt: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Home / House No"
//                 placeholder="Enter house number"
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="City"
//                 placeholder="Enter city"
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Address"
//                 placeholder="Enter full address"
//                 multiline
//                 rows={2}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="State"
//                 placeholder="Enter state"
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Zip Code"
//                 placeholder="Enter zip code"
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Phone"
//                 placeholder="Enter phone number"
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, borderTop: "1px solid #E5E7EB" }}>
//           <Button
//             onClick={() => setOpenAddAddress(false)}
//             sx={{ 
//               color: "#6B7280",
//               "&:hover": { bgcolor: "#F3F4F6" }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F",
//               "&:hover": { bgcolor: "#B91C1C" }
//             }}
//             onClick={() => setOpenAddAddress(false)}
//           >
//             Save Address
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* EDIT USER MODAL */}
//       <Dialog
//         open={openEditUser}
//         onClose={() => setOpenEditUser(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #E5E7EB", pb: 2 }}>
//           <Typography fontWeight="600">Edit User</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ pt: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Full Name"
//                 defaultValue={selectedUser?.name}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Contact Number"
//                 defaultValue={selectedUser?.contact}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Email Address"
//                 defaultValue={selectedUser?.email}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Address"
//                 defaultValue={selectedUser?.address}
//                 multiline
//                 rows={2}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth size="small">
//                 <InputLabel>Customer Type</InputLabel>
//                 <Select
//                   label="Customer Type"
//                   defaultValue={selectedUser?.type}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, borderTop: "1px solid #E5E7EB" }}>
//           <Button
//             onClick={() => setOpenEditUser(false)}
//             sx={{ 
//               color: "#6B7280",
//               "&:hover": { bgcolor: "#F3F4F6" }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F",
//               "&:hover": { bgcolor: "#B91C1C" }
//             }}
//             onClick={() => setOpenEditUser(false)}
//           >
//             Update User
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* CREATE USER MODAL */}
//       <Dialog
//         open={openCreateUser}
//         onClose={() => setOpenCreateUser(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #E5E7EB", pb: 2 }}>
//           <Typography fontWeight="600">Create User</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ pt: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Full Name"
//                 placeholder="Enter full name"
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Contact Number"
//                 placeholder="Enter contact number"
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Email Address"
//                 placeholder="Enter email address"
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Address"
//                 placeholder="Enter address"
//                 multiline
//                 rows={2}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth size="small">
//                 <InputLabel>Customer Type</InputLabel>
//                 <Select label="Customer Type">
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, borderTop: "1px solid #E5E7EB" }}>
//           <Button
//             onClick={() => setOpenCreateUser(false)}
//             sx={{ 
//               color: "#6B7280",
//               "&:hover": { bgcolor: "#F3F4F6" }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F",
//               "&:hover": { bgcolor: "#B91C1C" }
//             }}
//             onClick={() => setOpenCreateUser(false)}
//           >
//             Create User
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UserPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Grid,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Divider,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemIcon,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   LocationOn,
//   Email,
//   Phone,
//   Person,
//   Business,
//   Home,
//   Close,
// } from "@mui/icons-material";

// // Mock data based on images
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(users[0]);
//   const [openDelete, setOpenDelete] = useState(false);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [addressType, setAddressType] = useState("Home");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) =>
//     user.name.toLowerCase().includes(search.toLowerCase()) ||
//     user.email.toLowerCase().includes(search.toLowerCase()) ||
//     user.contact.includes(search)
//   );

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleEditUser = () => {
//     // Handle edit user logic here
//     setOpenEditUser(false);
//   };

//   const handleCreateUser = () => {
//     // Handle create user logic here
//     setOpenCreateUser(false);
//   };

//   return (
//     <Box sx={{ p: 3, bgcolor: "#0F172A", minHeight: "100vh" }}>
//       {/* HEADER SECTION */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Typography variant="h4" fontWeight="bold" color="#fff">
//           User
//         </Typography>

//         <Box display="flex" gap={2} alignItems="center">
//           <TextField
//             placeholder="Search"
//             size="small"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{
//               width: 250,
//               "& .MuiInputBase-root": { 
//                 color: "#fff", 
//                 bgcolor: "#1E293B",
//                 borderRadius: 1,
//               },
//               "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search sx={{ color: "#64748B" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="outlined"
//             startIcon={<Download />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Export
//           </Button>

//           <Button
//             variant="outlined"
//             startIcon={<FilterList />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Filter
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             sx={{
//               background: "#D6242F",
//               "&:hover": { background: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(true)}
//           >
//             Create User
//           </Button>
//         </Box>
//       </Box>

//       {/* MAIN CONTENT */}
//       <Grid container spacing={3}>
//         {/* LEFT TABLE */}
//         <Grid item xs={12} lg={8}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//             <CardContent sx={{ p: 0 }}>
//               <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
//                 <Typography variant="h6" fontWeight="bold">
//                   User List
//                 </Typography>
//               </Box>

//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Name</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Contact Number</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Type</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Email address</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Registered Date</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Status</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {filteredUsers.map((user) => (
//                     <TableRow
//                       key={user.id}
//                       hover
//                       sx={{
//                         "&:hover": { bgcolor: "#2D3748" },
//                         cursor: "pointer",
//                         borderColor: "#334155",
//                       }}
//                       onClick={() => setSelectedUser(user)}
//                     >
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Box display="flex" alignItems="center" gap={2}>
//                           <Avatar sx={{ bgcolor: user.avatar, width: 32, height: 32 }}>
//                             {initials(user.name)}
//                           </Avatar>
//                           <Typography fontWeight="medium">{user.name}</Typography>
//                         </Box>
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Typography>{user.contact}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Chip
//                           label={user.type}
//                           size="small"
//                           sx={{
//                             bgcolor: typeColor[user.type],
//                             color: typeTextColor[user.type],
//                             fontWeight: 600,
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Typography fontSize={14}>{user.email}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Typography fontSize={14}>{user.date}</Typography>
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Chip
//                           label={user.status.toUpperCase()}
//                           size="small"
//                           sx={{
//                             bgcolor: statusBgColor[user.status],
//                             color: statusColor[user.status],
//                             fontWeight: 600,
//                             border: `1px solid ${statusColor[user.status]}`,
//                           }}
//                         />
//                       </TableCell>

//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Box display="flex" gap={1}>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#fff", bgcolor: "#334155" },
//                             }}
//                           >
//                             <Visibility fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#3B82F6", bgcolor: "#334155" },
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setOpenEditUser(true);
//                             }}
//                           >
//                             <Edit fontSize="small" />
//                           </IconButton>
//                           <IconButton
//                             size="small"
//                             sx={{
//                               color: "#94A3B8",
//                               "&:hover": { color: "#EF4444", bgcolor: "#334155" },
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedUser(user);
//                               setOpenDisable(true);
//                             }}
//                           >
//                             <Delete fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </CardContent>
//           </Card>
//         </Grid>

//         {/* RIGHT SIDEBAR - USER DETAILS */}
//         <Grid item xs={12} lg={4}>
//           <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff", height: "100%" }}>
//             <CardContent>
//               <Typography variant="h6" fontWeight="bold" mb={3}>
//                 User Details
//               </Typography>

//               {selectedUser && (
//                 <>
//                   {/* PROFILE HEADER */}
//                   <Box textAlign="center" mb={3}>
//                     <Avatar
//                       sx={{
//                         bgcolor: selectedUser.avatar,
//                         width: 80,
//                         height: 80,
//                         mx: "auto",
//                         mb: 2,
//                         fontSize: 28,
//                         fontWeight: "bold",
//                       }}
//                     >
//                       {initials(selectedUser.name)}
//                     </Avatar>
//                     <Typography variant="h6" fontWeight="bold" gutterBottom>
//                       {selectedUser.fullName || selectedUser.name}
//                     </Typography>
//                   </Box>

//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   {/* USER INFO */}
//                   <Box mb={3}>
//                     <Grid container spacing={2}>
//                       <Grid item xs={6}>
//                         <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                           Full Name
//                         </Typography>
//                         <Typography fontWeight="medium">
//                           {selectedUser.fullName || selectedUser.name}
//                         </Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                           Email Address
//                         </Typography>
//                         <Typography fontWeight="medium">{selectedUser.email}</Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                           Contact Number
//                         </Typography>
//                         <Typography fontWeight="medium">{selectedUser.contact}</Typography>
//                       </Grid>
//                       <Grid item xs={6}>
//                         <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                           Customer Type
//                         </Typography>
//                         <Chip
//                           label={selectedUser.customerType || selectedUser.type}
//                           size="small"
//                           sx={{
//                             bgcolor: typeColor[selectedUser.type],
//                             color: typeTextColor[selectedUser.type],
//                             fontWeight: 600,
//                             mt: 0.5,
//                           }}
//                         />
//                       </Grid>
//                     </Grid>
//                   </Box>

//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   {/* USER ADDRESSES */}
//                   <Box mb={3}>
//                     <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                       <Typography color="#94A3B8" fontSize={14}>
//                         User Addresses
//                       </Typography>
//                       <Button
//                         size="small"
//                         startIcon={<Add />}
//                         sx={{ color: "#D6242F", fontSize: 12 }}
//                         onClick={() => setOpenAddAddress(true)}
//                       >
//                         Add Address
//                       </Button>
//                     </Box>

//                     {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                       <List dense>
//                         {selectedUser.addresses.map((addr) => (
//                           <ListItem 
//                             key={addr.id}
//                             sx={{ 
//                               bgcolor: "#0F172A", 
//                               mb: 1, 
//                               borderRadius: 1,
//                               border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                             }}
//                           >
//                             <ListItemIcon sx={{ minWidth: 36 }}>
//                               {addr.type === "Home" ? <Home sx={{ color: "#94A3B8" }} /> : <Business sx={{ color: "#94A3B8" }} />}
//                             </ListItemIcon>
//                             <ListItemText
//                               primary={
//                                 <Typography fontSize={14}>
//                                   {addr.type} {addr.isPrimary && "(Primary)"}
//                                 </Typography>
//                               }
//                               secondary={
//                                 <Typography fontSize={12} color="#94A3B8">
//                                   {addr.address}
//                                 </Typography>
//                               }
//                             />
//                           </ListItem>
//                         ))}
//                       </List>
//                     ) : (
//                       <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2, textAlign: "center" }}>
//                         <Typography color="#94A3B8" fontSize={14}>
//                           No addresses added yet
//                         </Typography>
//                       </Paper>
//                     )}
//                   </Box>

//                   {/* BOOKING HISTORY - Only for selected user */}
//                   {selectedUser.id === 1 && (
//                     <>
//                       <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                       <Box mb={3}>
//                         <Typography variant="subtitle1" fontWeight="bold" mb={2}>
//                           Booking History
//                         </Typography>

//                         <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                           <Table size="small">
//                             <TableHead>
//                               <TableRow>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking ID</TableCell>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Technician</TableCell>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Service</TableCell>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Sub-Branch</TableCell>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking Date</TableCell>
//                                 <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Status</TableCell>
//                               </TableRow>
//                             </TableHead>
//                             <TableBody>
//                               {selectedUser.bookingHistory?.map((booking) => (
//                                 <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.id}</TableCell>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.technician}</TableCell>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.service}</TableCell>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.subBranch}</TableCell>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.bookingDate}</TableCell>
//                                   <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                     <Chip
//                                       label={booking.status}
//                                       size="small"
//                                       sx={{
//                                         bgcolor: booking.status === "Completed" ? "rgba(16, 185, 129, 0.1)" :
//                                                 booking.status === "Pending" ? "rgba(245, 158, 11, 0.1)" :
//                                                 "rgba(239, 68, 68, 0.1)",
//                                         color: booking.status === "Completed" ? "#10B981" :
//                                               booking.status === "Pending" ? "#F59E0B" :
//                                               "#EF4444",
//                                         fontWeight: 600,
//                                         fontSize: 10,
//                                       }}
//                                     />
//                                   </TableCell>
//                                 </TableRow>
//                               ))}
//                             </TableBody>
//                           </Table>
//                         </Paper>
//                       </Box>
//                     </>
//                   )}

//                   {/* ACTIONS */}
//                   <Box display="flex" gap={2}>
//                     <Button
//                       fullWidth
//                       variant="contained"
//                       startIcon={<Edit />}
//                       sx={{
//                         background: "#D6242F",
//                         "&:hover": { background: "#B91C1C" },
//                       }}
//                       onClick={() => setOpenEditUser(true)}
//                     >
//                       Edit User
//                     </Button>
//                   </Box>
//                 </>
//               )}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* DISABLE USER MODAL */}
//       <Dialog
//         open={openDisable}
//         onClose={() => setOpenDisable(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             minWidth: 400,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2 }}>
//           <Typography fontWeight="bold">Are you sure you want to disable this user?</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Typography color="#94A3B8" align="center">
//             Disabling this user will prevent them from accessing the system.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 2 }}>
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={() => setOpenDisable(false)}
//             sx={{ 
//               color: "#94A3B8", 
//               borderColor: "#334155",
//               "&:hover": { borderColor: "#64748B" },
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => {
//               // Handle disable user logic here
//               setOpenDisable(false);
//             }}
//           >
//             Disable
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* ADD ADDRESS MODAL */}
//       <Dialog
//         open={openAddAddress}
//         onClose={() => setOpenAddAddress(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Add Address</Typography>
//           <IconButton onClick={() => setOpenAddAddress(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <FormControl fullWidth sx={{ mb: 3 }}>
//             <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Address Type</FormLabel>
//             <RadioGroup
//               row
//               value={addressType}
//               onChange={(e) => {
//                 setAddressType(e.target.value);
//                 setNewAddress({ ...newAddress, type: e.target.value });
//               }}
//             >
//               <FormControlLabel 
//                 value="Home" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Home" 
//                 sx={{ color: "#fff" }}
//               />
//               <FormControlLabel 
//                 value="Office" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Office" 
//                 sx={{ color: "#fff" }}
//               />
//             </RadioGroup>
//           </FormControl>

//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Address"
//                 value={newAddress.address}
//                 onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="City"
//                 value={newAddress.city}
//                 onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="State"
//                 value={newAddress.state}
//                 onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Zip Code"
//                 value={newAddress.zipCode}
//                 onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleAddAddress}
//           >
//             Add Address
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* EDIT USER MODAL */}
//       <Dialog
//         open={openEditUser}
//         onClose={() => setOpenEditUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Edit User</Typography>
//           <IconButton onClick={() => setOpenEditUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 defaultValue={selectedUser?.fullName || selectedUser?.name}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 defaultValue={selectedUser?.contact}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 defaultValue={selectedUser?.email}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue={selectedUser?.type}
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleEditUser}
//           >
//             Update User
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* CREATE USER MODAL */}
//       <Dialog
//         open={openCreateUser}
//         onClose={() => setOpenCreateUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Create User</Typography>
//           <IconButton onClick={() => setOpenCreateUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue="Retail"
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleCreateUser}
//           >
//             Create User
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Grid,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemIcon,
//   Divider,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Close,
//   Home,
//   Business,
//   History,
// } from "@mui/icons-material";

// // Mock data based on images
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//         details: {
//           bookingId: "AC/500001",
//           date: "18 November 2024",
//           serviceType: "AC Repair",
//           amount: "₹5000.00",
//           items: [
//             { name: "Water Leakage Repair", quantity: 1, price: "2400.00", total: "2400.00" },
//             { name: "Coil Cleaning", quantity: 1, price: "2500.00", total: "2500.00" },
//             { name: "PCB Repair", quantity: 1, price: "4500.00", total: "4500.00" },
//           ],
//           acType: "Window conditioner",
//           capacity: "1.5 Ton",
//           invoice: "7",
//           rating: "1,375",
//           numberOfVisits: 15,
//         },
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [openUserDetails, setOpenUserDetails] = useState(false);
//   const [openBookingHistory, setOpenBookingHistory] = useState(false);
//   const [openBookingDetails, setOpenBookingDetails] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [addressType, setAddressType] = useState("Home");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) =>
//     user.name.toLowerCase().includes(search.toLowerCase()) ||
//     user.email.toLowerCase().includes(search.toLowerCase()) ||
//     user.contact.includes(search)
//   );

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleViewBookingDetails = (booking) => {
//     setSelectedBooking(booking);
//     setOpenBookingDetails(true);
//   };

//   return (
//     <Box sx={{ p: 3, bgcolor: "#0F172A", minHeight: "100vh" }}>
//       {/* HEADER SECTION */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Typography variant="h4" fontWeight="bold" color="#fff">
//           User
//         </Typography>

//         <Box display="flex" gap={2} alignItems="center">
//           <TextField
//             placeholder="Search"
//             size="small"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{
//               width: 250,
//               "& .MuiInputBase-root": { 
//                 color: "#fff", 
//                 bgcolor: "#1E293B",
//                 borderRadius: 1,
//               },
//               "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search sx={{ color: "#64748B" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="outlined"
//             startIcon={<Download />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Export
//           </Button>

//           <Button
//             variant="outlined"
//             startIcon={<FilterList />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Filter
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             sx={{
//               background: "#D6242F",
//               "&:hover": { background: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(true)}
//           >
//             Create User
//           </Button>
//         </Box>
//       </Box>

//       {/* USER TABLE - FULL WIDTH */}
//       <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//         <CardContent sx={{ p: 0 }}>
//           <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
//             <Typography variant="h6" fontWeight="bold">
//               User List
//             </Typography>
//           </Box>

//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Name</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Contact Number</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Type</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Email address</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Registered Date</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Status</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Action</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredUsers.map((user) => (
//                 <TableRow
//                   key={user.id}
//                   hover
//                   sx={{
//                     "&:hover": { bgcolor: "#2D3748" },
//                     cursor: "pointer",
//                     borderColor: "#334155",
//                   }}
//                 >
//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Box display="flex" alignItems="center" gap={2}>
//                       <Avatar sx={{ bgcolor: user.avatar, width: 32, height: 32 }}>
//                         {initials(user.name)}
//                       </Avatar>
//                       <Typography fontWeight="medium">{user.name}</Typography>
//                     </Box>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography>{user.contact}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Chip
//                       label={user.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColor[user.type],
//                         color: typeTextColor[user.type],
//                         fontWeight: 600,
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography fontSize={14}>{user.email}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography fontSize={14}>{user.date}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Chip
//                       label={user.status.toUpperCase()}
//                       size="small"
//                       sx={{
//                         bgcolor: statusBgColor[user.status],
//                         color: statusColor[user.status],
//                         fontWeight: 600,
//                         border: `1px solid ${statusColor[user.status]}`,
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Box display="flex" gap={1}>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#fff", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenUserDetails(true);
//                         }}
//                       >
//                         <Visibility fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#3B82F6", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenEditUser(true);
//                         }}
//                       >
//                         <Edit fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#EF4444", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenDisable(true);
//                         }}
//                       >
//                         <Delete fontSize="small" />
//                       </IconButton>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* DISABLE USER MODAL */}
//       <Dialog
//         open={openDisable}
//         onClose={() => setOpenDisable(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             minWidth: 400,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2 }}>
//           <Typography fontWeight="bold">Are you sure you want to disable this user?</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Typography color="#94A3B8" align="center">
//             Disabling this user will prevent them from accessing the system.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 2 }}>
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={() => setOpenDisable(false)}
//             sx={{ 
//               color: "#94A3B8", 
//               borderColor: "#334155",
//               "&:hover": { borderColor: "#64748B" },
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => {
//               setOpenDisable(false);
//             }}
//           >
//             Disable
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* USER DETAILS MODAL */}
//       <Dialog
//         open={openUserDetails}
//         onClose={() => setOpenUserDetails(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">User Details</Typography>
//           <IconButton onClick={() => setOpenUserDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedUser && (
//             <>
//               {/* PROFILE HEADER */}
//               <Box textAlign="center" mb={4}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedUser.avatar,
//                     width: 80,
//                     height: 80,
//                     mx: "auto",
//                     mb: 2,
//                     fontSize: 28,
//                     fontWeight: "bold",
//                   }}
//                 >
//                   {initials(selectedUser.name)}
//                 </Avatar>
//                 <Typography variant="h5" fontWeight="bold" gutterBottom>
//                   {selectedUser.fullName || selectedUser.name}
//                 </Typography>
//               </Box>

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* USER INFO */}
//               <Grid container spacing={3} mb={4}>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Full Name
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.fullName || selectedUser.name}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Email Address
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.email}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Contact Number
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.contact}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Customer Type
//                     </Typography>
//                     <Chip
//                       label={selectedUser.customerType || selectedUser.type}
//                       sx={{
//                         bgcolor: typeColor[selectedUser.type],
//                         color: typeTextColor[selectedUser.type],
//                         fontWeight: 600,
//                         fontSize: 14,
//                         height: 28,
//                         mt: 0.5,
//                       }}
//                     />
//                   </Paper>
//                 </Grid>
//               </Grid>

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* USER ADDRESSES */}
//               <Box mb={4}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                   <Typography variant="subtitle1" fontWeight="bold">
//                     User Addresses
//                   </Typography>
//                   <Button
//                     size="small"
//                     startIcon={<Add />}
//                     sx={{ color: "#D6242F", fontSize: 12 }}
//                     onClick={() => {
//                       setOpenUserDetails(false);
//                       setOpenAddAddress(true);
//                     }}
//                   >
//                     Add Address
//                   </Button>
//                 </Box>

//                 {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                   <Grid container spacing={2}>
//                     {selectedUser.addresses.map((addr) => (
//                       <Grid item xs={12} md={6} key={addr.id}>
//                         <Paper sx={{ 
//                           p: 2, 
//                           bgcolor: "#0F172A", 
//                           borderRadius: 2,
//                           border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                         }}>
//                           <Box display="flex" alignItems="center" gap={1} mb={1}>
//                             {addr.type === "Home" ? <Home sx={{ color: "#94A3B8" }} /> : <Business sx={{ color: "#94A3B8" }} />}
//                             <Typography fontSize={14} fontWeight="medium">
//                               {addr.type} {addr.isPrimary && "(Primary)"}
//                             </Typography>
//                           </Box>
//                           <Typography fontSize={12} color="#94A3B8">
//                             {addr.address}
//                           </Typography>
//                         </Paper>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 ) : (
//                   <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, textAlign: "center" }}>
//                     <Typography color="#94A3B8">
//                       No addresses added yet
//                     </Typography>
//                   </Paper>
//                 )}
//               </Box>

//               {/* BOOKING HISTORY */}
//               {selectedUser.bookingHistory && selectedUser.bookingHistory.length > 0 && (
//                 <>
//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   <Box mb={3}>
//                     <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                       <Typography variant="subtitle1" fontWeight="bold">
//                         Booking History
//                       </Typography>
//                       <Button
//                         size="small"
//                         startIcon={<History />}
//                         sx={{ color: "#3B82F6", fontSize: 12 }}
//                         onClick={() => {
//                           setOpenUserDetails(false);
//                           setOpenBookingHistory(true);
//                         }}
//                       >
//                         View All
//                       </Button>
//                     </Box>

//                     <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                       <Table size="small">
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking ID</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Technician</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Service</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking Date</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Status</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Action</TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {selectedUser.bookingHistory.slice(0, 3).map((booking) => (
//                             <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.id}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.technician}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.service}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.bookingDate}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Chip
//                                   label={booking.status}
//                                   size="small"
//                                   sx={{
//                                     bgcolor: booking.status === "Completed" ? "rgba(16, 185, 129, 0.1)" :
//                                             booking.status === "Pending" ? "rgba(245, 158, 11, 0.1)" :
//                                             "rgba(239, 68, 68, 0.1)",
//                                     color: booking.status === "Completed" ? "#10B981" :
//                                           booking.status === "Pending" ? "#F59E0B" :
//                                           "#EF4444",
//                                     fontWeight: 600,
//                                     fontSize: 10,
//                                   }}
//                                 />
//                               </TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Button
//                                   size="small"
//                                   sx={{ color: "#3B82F6", fontSize: 11 }}
//                                   onClick={() => handleViewBookingDetails(booking)}
//                                 >
//                                   View
//                                 </Button>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </Paper>
//                   </Box>
//                 </>
//               )}

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* ACTIONS */}
//               <Box display="flex" gap={2}>
//                 <Button
//                   fullWidth
//                   variant="contained"
//                   startIcon={<Edit />}
//                   sx={{
//                     background: "#D6242F",
//                     "&:hover": { background: "#B91C1C" },
//                   }}
//                   onClick={() => {
//                     setOpenUserDetails(false);
//                     setOpenEditUser(true);
//                   }}
//                 >
//                   Edit User
//                 </Button>
//               </Box>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING HISTORY MODAL */}
//       <Dialog
//         open={openBookingHistory}
//         onClose={() => setOpenBookingHistory(false)}
//         maxWidth="lg"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking History</Typography>
//           <IconButton onClick={() => setOpenBookingHistory(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedUser && selectedUser.bookingHistory && (
//             <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Technician</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Service</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Sub-Branch</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking Date</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Status</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {selectedUser.bookingHistory.map((booking) => (
//                     <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.id}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.technician}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.service}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.subBranch}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.bookingDate}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Chip
//                           label={booking.status}
//                           size="small"
//                           sx={{
//                             bgcolor: booking.status === "Completed" ? "rgba(16, 185, 129, 0.1)" :
//                                     booking.status === "Pending" ? "rgba(245, 158, 11, 0.1)" :
//                                     "rgba(239, 68, 68, 0.1)",
//                             color: booking.status === "Completed" ? "#10B981" :
//                                   booking.status === "Pending" ? "#F59E0B" :
//                                   "#EF4444",
//                             fontWeight: 600,
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Button
//                           size="small"
//                           sx={{ color: "#3B82F6" }}
//                           onClick={() => {
//                             setOpenBookingHistory(false);
//                             handleViewBookingDetails(booking);
//                           }}
//                         >
//                           View Details
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </Paper>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING DETAILS MODAL */}
//       <Dialog
//         open={openBookingDetails}
//         onClose={() => setOpenBookingDetails(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking Details</Typography>
//           <IconButton onClick={() => setOpenBookingDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedBooking && selectedBooking.details && (
//             <>
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Booking ID: {selectedBooking.details.bookingId}
//               </Typography>

//               <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, mb: 3 }}>
//                 <Typography color="#94A3B8" mb={1}>Booking Date</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.date}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Service Type</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.serviceType}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Total Amount</Typography>
//                 <Typography variant="h5" fontWeight="bold" color="#D6242F" mb={3}>
//                   {selectedBooking.details.amount}
//                 </Typography>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Typography variant="subtitle1" fontWeight="bold" mb={2}>
//                   Service Items
//                 </Typography>
//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Name</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Quantity</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Unit Price</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Total</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {selectedBooking.details.items.map((item, index) => (
//                       <TableRow key={index}>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.name}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.quantity}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.price}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.total}</TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Grid container spacing={3}>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>AC Type</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.acType}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Capacity</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.capacity}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Invoice Number</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.invoice}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Rating</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.rating}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Number of Visits</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.numberOfVisits}</Typography>
//                   </Grid>
//                 </Grid>
//               </Paper>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ADD ADDRESS MODAL */}
//       <Dialog
//         open={openAddAddress}
//         onClose={() => setOpenAddAddress(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Add Address</Typography>
//           <IconButton onClick={() => setOpenAddAddress(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <FormControl fullWidth sx={{ mb: 3 }}>
//             <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Address Type</FormLabel>
//             <RadioGroup
//               row
//               value={addressType}
//               onChange={(e) => {
//                 setAddressType(e.target.value);
//                 setNewAddress({ ...newAddress, type: e.target.value });
//               }}
//             >
//               <FormControlLabel 
//                 value="Home" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Home" 
//                 sx={{ color: "#fff" }}
//               />
//               <FormControlLabel 
//                 value="Office" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Office" 
//                 sx={{ color: "#fff" }}
//               />
//             </RadioGroup>
//           </FormControl>

//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Address"
//                 value={newAddress.address}
//                 onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="City"
//                 value={newAddress.city}
//                 onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="State"
//                 value={newAddress.state}
//                 onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Zip Code"
//                 value={newAddress.zipCode}
//                 onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleAddAddress}
//           >
//             Add Address
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* EDIT USER MODAL */}
//       <Dialog
//         open={openEditUser}
//         onClose={() => setOpenEditUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Edit User</Typography>
//           <IconButton onClick={() => setOpenEditUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 defaultValue={selectedUser?.fullName || selectedUser?.name}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 defaultValue={selectedUser?.contact}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 defaultValue={selectedUser?.email}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue={selectedUser?.type}
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenEditUser(false)}
//           >
//             Update User
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* CREATE USER MODAL */}
//       <Dialog
//         open={openCreateUser}
//         onClose={() => setOpenCreateUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Create User</Typography>
//           <IconButton onClick={() => setOpenCreateUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue="Retail"
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(false)}
//           >
//             Create User
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Grid,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Divider,
//   Tabs,
//   Tab,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Close,
//   Home,
//   Business,
//   History,
//   Phone,
//   Email,
//   Person,
//   LocationOn,
//   CalendarToday,
// } from "@mui/icons-material";

// // Mock data
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//         details: {
//           bookingId: "AC/500001",
//           date: "18 November 2024",
//           serviceType: "AC Repair",
//           amount: "₹5000.00",
//           items: [
//             { name: "Water Leakage Repair", quantity: 1, price: "2400.00", total: "2400.00" },
//             { name: "Coil Cleaning", quantity: 1, price: "2500.00", total: "2500.00" },
//             { name: "PCB Repair", quantity: 1, price: "4500.00", total: "4500.00" },
//           ],
//           acType: "Window conditioner",
//           capacity: "1.5 Ton",
//           invoice: "7",
//           rating: "1,375",
//           numberOfVisits: 15,
//         },
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [openUserDetails, setOpenUserDetails] = useState(false);
//   const [openBookingHistory, setOpenBookingHistory] = useState(false);
//   const [openBookingDetails, setOpenBookingDetails] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [addressType, setAddressType] = useState("Home");
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const bookingStatusColor = {
//     Completed: { bg: "rgba(16, 185, 129, 0.1)", text: "#10B981" },
//     Pending: { bg: "rgba(245, 158, 11, 0.1)", text: "#F59E0B" },
//     Cancelled: { bg: "rgba(239, 68, 68, 0.1)", text: "#EF4444" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = 
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase()) ||
//       user.contact.includes(search);
//     const matchesType = filterType === "all" || user.type === filterType;
//     const matchesTab = 
//       tabValue === 0 ? true : 
//       tabValue === 1 ? user.status === "active" :
//       tabValue === 2 ? user.status === "disable" || user.status === "inactive" :
//       true;

//     return matchesSearch && matchesType && matchesTab;
//   });

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleViewBookingDetails = (booking) => {
//     setSelectedBooking(booking);
//     setOpenBookingDetails(true);
//   };

//   return (
//     <Box sx={{ p: 3, bgcolor: "#0F172A", minHeight: "100vh" }}>
//       {/* HEADER SECTION */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//         <Typography variant="h4" fontWeight="bold" color="#fff">
//           User
//         </Typography>

//         <Box display="flex" gap={2} alignItems="center">
//           <TextField
//             placeholder="Search"
//             size="small"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{
//               width: 250,
//               "& .MuiInputBase-root": { 
//                 color: "#fff", 
//                 bgcolor: "#1E293B",
//                 borderRadius: 1,
//               },
//               "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search sx={{ color: "#64748B" }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="outlined"
//             startIcon={<Download />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Export
//           </Button>

//           <Button
//             variant="outlined"
//             startIcon={<FilterList />}
//             sx={{ color: "#fff", borderColor: "#334155" }}
//           >
//             Filter
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             sx={{
//               background: "#D6242F",
//               "&:hover": { background: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(true)}
//           >
//             Create User
//           </Button>
//         </Box>
//       </Box>

//       {/* FILTER BAR */}
//       <Paper
//         sx={{
//           p: 2,
//           mb: 3,
//           bgcolor: "#1E293B",
//           borderRadius: 2,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <Box display="flex" gap={2} alignItems="center">
//           <Tabs
//             value={tabValue}
//             onChange={(e, newValue) => setTabValue(newValue)}
//             sx={{
//               "& .MuiTab-root": { color: "#94A3B8" },
//               "& .Mui-selected": { color: "#fff" },
//               "& .MuiTabs-indicator": { bgcolor: "#D6242F" },
//             }}
//           >
//             <Tab label="All Users" />
//             <Tab label="Active" />
//             <Tab label="Inactive" />
//             <Tab label="Top Rated" />
//           </Tabs>

//           <FormControl size="small" sx={{ minWidth: 150 }}>
//             <Select
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//               sx={{
//                 color: "#fff",
//                 bgcolor: "#0F172A",
//                 "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//               }}
//             >
//               <MenuItem value="all">All Types</MenuItem>
//               <MenuItem value="HNI">HNI</MenuItem>
//               <MenuItem value="SME">SME</MenuItem>
//               <MenuItem value="Retail">Retail</MenuItem>
//               <MenuItem value="Large Scale">Large Scale</MenuItem>
//             </Select>
//           </FormControl>
//         </Box>
//       </Paper>

//       {/* USER TABLE - FULL WIDTH */}
//       <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//         <CardContent sx={{ p: 0 }}>
//           <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
//             <Typography variant="h6" fontWeight="bold">
//               User List
//             </Typography>
//           </Box>

//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Name</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Contact Number</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Type</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Email Address</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Registered Date</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Status</TableCell>
//                 <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Action</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredUsers.map((user) => (
//                 <TableRow
//                   key={user.id}
//                   hover
//                   sx={{
//                     "&:hover": { bgcolor: "#2D3748" },
//                     borderColor: "#334155",
//                   }}
//                 >
//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Box display="flex" alignItems="center" gap={2}>
//                       <Avatar sx={{ bgcolor: user.avatar, width: 32, height: 32 }}>
//                         {initials(user.name)}
//                       </Avatar>
//                       <Typography fontWeight="medium">{user.name}</Typography>
//                     </Box>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography>{user.contact}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Chip
//                       label={user.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColor[user.type],
//                         color: typeTextColor[user.type],
//                         fontWeight: 600,
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography fontSize={14}>{user.email}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Typography fontSize={14}>{user.date}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Chip
//                       label={user.status.toUpperCase()}
//                       size="small"
//                       sx={{
//                         bgcolor: statusBgColor[user.status],
//                         color: statusColor[user.status],
//                         fontWeight: 600,
//                         border: `1px solid ${statusColor[user.status]}`,
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155" }}>
//                     <Box display="flex" gap={1}>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#fff", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenUserDetails(true);
//                         }}
//                       >
//                         <Visibility fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#3B82F6", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenEditUser(true);
//                         }}
//                       >
//                         <Edit fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { color: "#EF4444", bgcolor: "#334155" },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenDisable(true);
//                         }}
//                       >
//                         <Delete fontSize="small" />
//                       </IconButton>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* DISABLE USER MODAL */}
//       <Dialog
//         open={openDisable}
//         onClose={() => setOpenDisable(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             minWidth: 400,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2 }}>
//           <Typography fontWeight="bold">Are you sure you want to disable this user?</Typography>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Typography color="#94A3B8" align="center">
//             Disabling this user will prevent them from accessing the system.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 2 }}>
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={() => setOpenDisable(false)}
//             sx={{ 
//               color: "#94A3B8", 
//               borderColor: "#334155",
//               "&:hover": { borderColor: "#64748B" },
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenDisable(false)}
//           >
//             Disable
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* USER DETAILS MODAL */}
//       <Dialog
//         open={openUserDetails}
//         onClose={() => setOpenUserDetails(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">User Details</Typography>
//           <IconButton onClick={() => setOpenUserDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedUser && (
//             <>
//               {/* PROFILE HEADER */}
//               <Box textAlign="center" mb={4}>
//                 <Avatar
//                   sx={{
//                     bgcolor: selectedUser.avatar,
//                     width: 80,
//                     height: 80,
//                     mx: "auto",
//                     mb: 2,
//                     fontSize: 28,
//                     fontWeight: "bold",
//                   }}
//                 >
//                   {initials(selectedUser.name)}
//                 </Avatar>
//                 <Typography variant="h5" fontWeight="bold" gutterBottom>
//                   {selectedUser.fullName || selectedUser.name}
//                 </Typography>
//                 <Typography color="#94A3B8">{selectedUser.email}</Typography>
//               </Box>

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* USER INFO */}
//               <Grid container spacing={3} mb={4}>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Full Name
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.fullName || selectedUser.name}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Email Address
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.email}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Contact Number
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.contact}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Customer Type
//                     </Typography>
//                     <Chip
//                       label={selectedUser.customerType || selectedUser.type}
//                       sx={{
//                         bgcolor: typeColor[selectedUser.type],
//                         color: typeTextColor[selectedUser.type],
//                         fontWeight: 600,
//                         fontSize: 14,
//                         height: 28,
//                         mt: 0.5,
//                       }}
//                     />
//                   </Paper>
//                 </Grid>
//               </Grid>

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* USER ADDRESSES */}
//               <Box mb={4}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                   <Typography variant="subtitle1" fontWeight="bold">
//                     User Addresses
//                   </Typography>
//                   <Button
//                     size="small"
//                     startIcon={<Add />}
//                     sx={{ color: "#D6242F", fontSize: 12 }}
//                     onClick={() => {
//                       setOpenUserDetails(false);
//                       setOpenAddAddress(true);
//                     }}
//                   >
//                     Add Address
//                   </Button>
//                 </Box>

//                 {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                   <Grid container spacing={2}>
//                     {selectedUser.addresses.map((addr) => (
//                       <Grid item xs={12} key={addr.id}>
//                         <Paper sx={{ 
//                           p: 2, 
//                           bgcolor: "#0F172A", 
//                           borderRadius: 2,
//                           border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                         }}>
//                           <Box display="flex" alignItems="center" gap={1} mb={1}>
//                             {addr.type === "Home" ? <Home sx={{ color: "#94A3B8" }} /> : <Business sx={{ color: "#94A3B8" }} />}
//                             <Typography fontSize={14} fontWeight="medium">
//                               {addr.type} {addr.isPrimary && "(Primary)"}
//                             </Typography>
//                           </Box>
//                           <Typography fontSize={12} color="#94A3B8">
//                             {addr.address}
//                           </Typography>
//                         </Paper>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 ) : (
//                   <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, textAlign: "center" }}>
//                     <Typography color="#94A3B8">
//                       No addresses added yet
//                     </Typography>
//                   </Paper>
//                 )}
//               </Box>

//               {/* BOOKING HISTORY */}
//               {selectedUser.bookingHistory && selectedUser.bookingHistory.length > 0 && (
//                 <>
//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   <Box mb={3}>
//                     <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                       <Typography variant="subtitle1" fontWeight="bold">
//                         Booking History
//                       </Typography>
//                       <Button
//                         size="small"
//                         startIcon={<History />}
//                         sx={{ color: "#3B82F6", fontSize: 12 }}
//                         onClick={() => {
//                           setOpenUserDetails(false);
//                           setOpenBookingHistory(true);
//                         }}
//                       >
//                         View All
//                       </Button>
//                     </Box>

//                     <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                       <Table size="small">
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking ID</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Technician</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Service</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking Date</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Status</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Action</TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {selectedUser.bookingHistory.slice(0, 3).map((booking) => (
//                             <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.id}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.technician}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.service}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.bookingDate}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Chip
//                                   label={booking.status}
//                                   size="small"
//                                   sx={{
//                                     bgcolor: bookingStatusColor[booking.status]?.bg,
//                                     color: bookingStatusColor[booking.status]?.text,
//                                     fontWeight: 600,
//                                     fontSize: 10,
//                                   }}
//                                 />
//                               </TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Button
//                                   size="small"
//                                   sx={{ color: "#3B82F6", fontSize: 11 }}
//                                   onClick={() => handleViewBookingDetails(booking)}
//                                 >
//                                   View
//                                 </Button>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </Paper>
//                   </Box>
//                 </>
//               )}

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* ACTIONS */}
//               <Box display="flex" gap={2}>
//                 <Button
//                   fullWidth
//                   variant="contained"
//                   startIcon={<Edit />}
//                   sx={{
//                     background: "#D6242F",
//                     "&:hover": { background: "#B91C1C" },
//                   }}
//                   onClick={() => {
//                     setOpenUserDetails(false);
//                     setOpenEditUser(true);
//                   }}
//                 >
//                   Edit User
//                 </Button>
//               </Box>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING HISTORY MODAL */}
//       <Dialog
//         open={openBookingHistory}
//         onClose={() => setOpenBookingHistory(false)}
//         maxWidth="lg"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking History</Typography>
//           <IconButton onClick={() => setOpenBookingHistory(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedUser && selectedUser.bookingHistory && (
//             <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Technician</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Service</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Sub-Branch</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking Date</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Status</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {selectedUser.bookingHistory.map((booking) => (
//                     <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.id}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.technician}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.service}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.subBranch}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.bookingDate}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Chip
//                           label={booking.status}
//                           size="small"
//                           sx={{
//                             bgcolor: bookingStatusColor[booking.status]?.bg,
//                             color: bookingStatusColor[booking.status]?.text,
//                             fontWeight: 600,
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Button
//                           size="small"
//                           sx={{ color: "#3B82F6" }}
//                           onClick={() => {
//                             setOpenBookingHistory(false);
//                             handleViewBookingDetails(booking);
//                           }}
//                         >
//                           View Details
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </Paper>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING DETAILS MODAL */}
//       <Dialog
//         open={openBookingDetails}
//         onClose={() => setOpenBookingDetails(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking Details</Typography>
//           <IconButton onClick={() => setOpenBookingDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedBooking && selectedBooking.details && (
//             <>
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Booking ID: {selectedBooking.details.bookingId}
//               </Typography>

//               <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, mb: 3 }}>
//                 <Typography color="#94A3B8" mb={1}>Booking Date</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.date}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Service Type</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.serviceType}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Total Amount</Typography>
//                 <Typography variant="h5" fontWeight="bold" color="#D6242F" mb={3}>
//                   {selectedBooking.details.amount}
//                 </Typography>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Typography variant="subtitle1" fontWeight="bold" mb={2}>
//                   Service Items
//                 </Typography>
//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Name</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Quantity</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Unit Price</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Total</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {selectedBooking.details.items.map((item, index) => (
//                       <TableRow key={index}>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.name}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.quantity}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.price}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.total}</TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Grid container spacing={3}>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>AC Type</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.acType}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Capacity</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.capacity}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Invoice Number</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.invoice}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Rating</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.rating}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Number of Visits</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.numberOfVisits}</Typography>
//                   </Grid>
//                 </Grid>
//               </Paper>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ADD ADDRESS MODAL */}
//       <Dialog
//         open={openAddAddress}
//         onClose={() => setOpenAddAddress(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Add Address</Typography>
//           <IconButton onClick={() => setOpenAddAddress(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <FormControl fullWidth sx={{ mb: 3 }}>
//             <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Address Type</FormLabel>
//             <RadioGroup
//               row
//               value={addressType}
//               onChange={(e) => {
//                 setAddressType(e.target.value);
//                 setNewAddress({ ...newAddress, type: e.target.value });
//               }}
//             >
//               <FormControlLabel 
//                 value="Home" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Home" 
//                 sx={{ color: "#fff" }}
//               />
//               <FormControlLabel 
//                 value="Office" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Office" 
//                 sx={{ color: "#fff" }}
//               />
//             </RadioGroup>
//           </FormControl>

//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Address"
//                 value={newAddress.address}
//                 onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="City"
//                 value={newAddress.city}
//                 onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="State"
//                 value={newAddress.state}
//                 onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Zip Code"
//                 value={newAddress.zipCode}
//                 onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleAddAddress}
//           >
//             Add Address
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* EDIT USER MODAL */}
//       <Dialog
//         open={openEditUser}
//         onClose={() => setOpenEditUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Edit User</Typography>
//           <IconButton onClick={() => setOpenEditUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 defaultValue={selectedUser?.fullName || selectedUser?.name}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 defaultValue={selectedUser?.contact}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 defaultValue={selectedUser?.email}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue={selectedUser?.type}
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenEditUser(false)}
//           >
//             Update User
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* CREATE USER MODAL */}
//       <Dialog
//         open={openCreateUser}
//         onClose={() => setOpenCreateUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Create User</Typography>
//           <IconButton onClick={() => setOpenCreateUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue="Retail"
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(false)}
//           >
//             Create User
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Grid,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Divider,
//   Tabs,
//   Tab,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Close,
//   Home,
//   Business,
//   History,
// } from "@mui/icons-material";
// import Sidebar from "../organisms/Sidebar"


// // Mock data
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//         details: {
//           bookingId: "AC/500001",
//           date: "18 November 2024",
//           serviceType: "AC Repair",
//           amount: "₹5000.00",
//           items: [
//             { name: "Water Leakage Repair", quantity: 1, price: "2400.00", total: "2400.00" },
//             { name: "Coil Cleaning", quantity: 1, price: "2500.00", total: "2500.00" },
//             { name: "PCB Repair", quantity: 1, price: "4500.00", total: "4500.00" },
//           ],
//           acType: "Window conditioner",
//           capacity: "1.5 Ton",
//           invoice: "7",
//           rating: "1,375",
//           numberOfVisits: 15,
//         },
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [openUserDetails, setOpenUserDetails] = useState(false);
//   const [openBookingHistory, setOpenBookingHistory] = useState(false);
//   const [openBookingDetails, setOpenBookingDetails] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [addressType, setAddressType] = useState("Home");
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const bookingStatusColor = {
//     Completed: { bg: "rgba(16, 185, 129, 0.1)", text: "#10B981" },
//     Pending: { bg: "rgba(245, 158, 11, 0.1)", text: "#F59E0B" },
//     Cancelled: { bg: "rgba(239, 68, 68, 0.1)", text: "#EF4444" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = 
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase()) ||
//       user.contact.includes(search);
//     const matchesType = filterType === "all" || user.type === filterType;
//     const matchesTab = 
//       tabValue === 0 ? true : 
//       tabValue === 1 ? user.status === "active" :
//       tabValue === 2 ? user.status === "disable" || user.status === "inactive" :
//       true;

//     return matchesSearch && matchesType && matchesTab;
//   });

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleViewBookingDetails = (booking) => {
//     setSelectedBooking(booking);
//     setOpenBookingDetails(true);
//   };

//   return (
//     <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0F172A" }}>
//       {/* SIDEBAR - Left side mein */}
//       <Sidebar />

//       {/* MAIN CONTENT - Right side mein */}
//       <Box sx={{ 
//         flex: 1, 
//         p: 3, 
//         ml: "240px", // Sidebar ki width ke hisab se adjust karein
//         width: "calc(100% - 240px)", // Sidebar ko space dete hue
//       }}>
//         {/* HEADER SECTION */}
//         <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//           <Typography variant="h4" fontWeight="bold" color="#fff">
//             User
//           </Typography>

//           <Box display="flex" gap={2} alignItems="center">
//             <TextField
//               placeholder="Search"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               sx={{
//                 width: 250,
//                 "& .MuiInputBase-root": { 
//                   color: "#fff", 
//                   bgcolor: "#1E293B",
//                   borderRadius: 1,
//                 },
//                 "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: "#64748B" }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               variant="outlined"
//               startIcon={<Download />}
//               sx={{ color: "#fff", borderColor: "#334155" }}
//             >
//               Export
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{ color: "#fff", borderColor: "#334155" }}
//             >
//               Filter
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               sx={{
//                 background: "#D6242F",
//                 "&:hover": { background: "#B91C1C" },
//               }}
//               onClick={() => setOpenCreateUser(true)}
//             >
//               Create User
//             </Button>
//           </Box>
//         </Box>

//         {/* FILTER BAR */}
//         <Paper
//           sx={{
//             p: 2,
//             mb: 3,
//             bgcolor: "#1E293B",
//             borderRadius: 2,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <Box display="flex" gap={2} alignItems="center">
//             <Tabs
//               value={tabValue}
//               onChange={(e, newValue) => setTabValue(newValue)}
//               sx={{
//                 "& .MuiTab-root": { color: "#94A3B8" },
//                 "& .Mui-selected": { color: "#fff" },
//                 "& .MuiTabs-indicator": { bgcolor: "#D6242F" },
//               }}
//             >
//               <Tab label="All Users" />
//               <Tab label="Active" />
//               <Tab label="Inactive" />
//               <Tab label="Top Rated" />
//             </Tabs>

//             <FormControl size="small" sx={{ minWidth: 150 }}>
//               <Select
//                 value={filterType}
//                 onChange={(e) => setFilterType(e.target.value)}
//                 sx={{
//                   color: "#fff",
//                   bgcolor: "#0F172A",
//                   "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                 }}
//               >
//                 <MenuItem value="all">All Types</MenuItem>
//                 <MenuItem value="HNI">HNI</MenuItem>
//                 <MenuItem value="SME">SME</MenuItem>
//                 <MenuItem value="Retail">Retail</MenuItem>
//                 <MenuItem value="Large Scale">Large Scale</MenuItem>
//               </Select>
//             </FormControl>
//           </Box>
//         </Paper>

//         {/* USER TABLE - FULL WIDTH */}
//         <Card sx={{ bgcolor: "#1E293B", borderRadius: 2, color: "#fff" }}>
//           <CardContent sx={{ p: 0 }}>
//             <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
//               <Typography variant="h6" fontWeight="bold">
//                 User List
//               </Typography>
//             </Box>

//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Name</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Contact Number</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Type</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Email Address</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Registered Date</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Status</TableCell>
//                   <TableCell sx={{ color: "#94A3B8", fontWeight: 600, borderColor: "#334155" }}>Action</TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredUsers.map((user) => (
//                   <TableRow
//                     key={user.id}
//                     hover
//                     sx={{
//                       "&:hover": { bgcolor: "#2D3748" },
//                       borderColor: "#334155",
//                     }}
//                   >
//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Box display="flex" alignItems="center" gap={2}>
//                         <Avatar sx={{ bgcolor: user.avatar, width: 32, height: 32 }}>
//                           {initials(user.name)}
//                         </Avatar>
//                         <Typography fontWeight="medium">{user.name}</Typography>
//                       </Box>
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Typography>{user.contact}</Typography>
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Chip
//                         label={user.type}
//                         size="small"
//                         sx={{
//                           bgcolor: typeColor[user.type],
//                           color: typeTextColor[user.type],
//                           fontWeight: 600,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Typography fontSize={14}>{user.email}</Typography>
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Typography fontSize={14}>{user.date}</Typography>
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Chip
//                         label={user.status.toUpperCase()}
//                         size="small"
//                         sx={{
//                           bgcolor: statusBgColor[user.status],
//                           color: statusColor[user.status],
//                           fontWeight: 600,
//                           border: `1px solid ${statusColor[user.status]}`,
//                         }}
//                       />
//                     </TableCell>

//                     <TableCell sx={{ borderColor: "#334155" }}>
//                       <Box display="flex" gap={1}>
//                         <IconButton
//                           size="small"
//                           sx={{
//                             color: "#94A3B8",
//                             "&:hover": { color: "#fff", bgcolor: "#334155" },
//                           }}
//                           onClick={() => {
//                             setSelectedUser(user);
//                             setOpenUserDetails(true);
//                           }}
//                         >
//                           <Visibility fontSize="small" />
//                         </IconButton>
//                         <IconButton
//                           size="small"
//                           sx={{
//                             color: "#94A3B8",
//                             "&:hover": { color: "#3B82F6", bgcolor: "#334155" },
//                           }}
//                           onClick={() => {
//                             setSelectedUser(user);
//                             setOpenEditUser(true);
//                           }}
//                         >
//                           <Edit fontSize="small" />
//                         </IconButton>
//                         <IconButton
//                           size="small"
//                           sx={{
//                             color: "#94A3B8",
//                             "&:hover": { color: "#EF4444", bgcolor: "#334155" },
//                           }}
//                           onClick={() => {
//                             setSelectedUser(user);
//                             setOpenDisable(true);
//                           }}
//                         >
//                           <Delete fontSize="small" />
//                         </IconButton>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>

//         {/* DISABLE USER MODAL */}
//         <Dialog
//           open={openDisable}
//           onClose={() => setOpenDisable(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//               minWidth: 400,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2 }}>
//             <Typography fontWeight="bold">Are you sure you want to disable this user?</Typography>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             <Typography color="#94A3B8" align="center">
//               Disabling this user will prevent them from accessing the system.
//             </Typography>
//           </DialogContent>
//           <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 2 }}>
//             <Button
//               fullWidth
//               variant="outlined"
//               onClick={() => setOpenDisable(false)}
//               sx={{ 
//                 color: "#94A3B8", 
//                 borderColor: "#334155",
//                 "&:hover": { borderColor: "#64748B" },
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 "&:hover": { bgcolor: "#B91C1C" },
//               }}
//               onClick={() => setOpenDisable(false)}
//             >
//               Disable
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* USER DETAILS MODAL */}
//         <Dialog
//           open={openUserDetails}
//           onClose={() => setOpenUserDetails(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">User Details</Typography>
//             <IconButton onClick={() => setOpenUserDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             {selectedUser && (
//               <>
//                 {/* PROFILE HEADER */}
//                 <Box textAlign="center" mb={4}>
//                   <Avatar
//                     sx={{
//                       bgcolor: selectedUser.avatar,
//                       width: 80,
//                       height: 80,
//                       mx: "auto",
//                       mb: 2,
//                       fontSize: 28,
//                       fontWeight: "bold",
//                     }}
//                   >
//                     {initials(selectedUser.name)}
//                   </Avatar>
//                   <Typography variant="h5" fontWeight="bold" gutterBottom>
//                     {selectedUser.fullName || selectedUser.name}
//                   </Typography>
//                   <Typography color="#94A3B8">{selectedUser.email}</Typography>
//                 </Box>

//                 <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                 {/* USER INFO */}
//                 <Grid container spacing={3} mb={4}>
//                   <Grid item xs={6}>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                         Full Name
//                       </Typography>
//                       <Typography fontWeight="medium" fontSize={16}>
//                         {selectedUser.fullName || selectedUser.name}
//                       </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Email Address
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.email}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Contact Number
//                     </Typography>
//                     <Typography fontWeight="medium" fontSize={16}>
//                       {selectedUser.contact}
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                     <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                       Customer Type
//                     </Typography>
//                     <Chip
//                       label={selectedUser.customerType || selectedUser.type}
//                       sx={{
//                         bgcolor: typeColor[selectedUser.type],
//                         color: typeTextColor[selectedUser.type],
//                         fontWeight: 600,
//                         fontSize: 14,
//                         height: 28,
//                         mt: 0.5,
//                       }}
//                     />
//                   </Paper>
//                 </Grid>
//               </Grid>

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* USER ADDRESSES */}
//               <Box mb={4}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                   <Typography variant="subtitle1" fontWeight="bold">
//                     User Addresses
//                   </Typography>
//                   <Button
//                     size="small"
//                     startIcon={<Add />}
//                     sx={{ color: "#D6242F", fontSize: 12 }}
//                     onClick={() => {
//                       setOpenUserDetails(false);
//                       setOpenAddAddress(true);
//                     }}
//                   >
//                     Add Address
//                   </Button>
//                 </Box>

//                 {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                   <Grid container spacing={2}>
//                     {selectedUser.addresses.map((addr) => (
//                       <Grid item xs={12} key={addr.id}>
//                         <Paper sx={{ 
//                           p: 2, 
//                           bgcolor: "#0F172A", 
//                           borderRadius: 2,
//                           border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                         }}>
//                           <Box display="flex" alignItems="center" gap={1} mb={1}>
//                             {addr.type === "Home" ? <Home sx={{ color: "#94A3B8" }} /> : <Business sx={{ color: "#94A3B8" }} />}
//                             <Typography fontSize={14} fontWeight="medium">
//                               {addr.type} {addr.isPrimary && "(Primary)"}
//                             </Typography>
//                           </Box>
//                           <Typography fontSize={12} color="#94A3B8">
//                             {addr.address}
//                           </Typography>
//                         </Paper>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 ) : (
//                   <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, textAlign: "center" }}>
//                     <Typography color="#94A3B8">
//                       No addresses added yet
//                     </Typography>
//                   </Paper>
//                 )}
//               </Box>

//               {/* BOOKING HISTORY */}
//               {selectedUser.bookingHistory && selectedUser.bookingHistory.length > 0 && (
//                 <>
//                   <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                   <Box mb={3}>
//                     <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                       <Typography variant="subtitle1" fontWeight="bold">
//                         Booking History
//                       </Typography>
//                       <Button
//                         size="small"
//                         startIcon={<History />}
//                         sx={{ color: "#3B82F6", fontSize: 12 }}
//                         onClick={() => {
//                           setOpenUserDetails(false);
//                           setOpenBookingHistory(true);
//                         }}
//                       >
//                         View All
//                       </Button>
//                     </Box>

//                     <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                       <Table size="small">
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking ID</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Technician</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Service</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking Date</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Status</TableCell>
//                             <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Action</TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {selectedUser.bookingHistory.slice(0, 3).map((booking) => (
//                             <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.id}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.technician}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.service}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.bookingDate}</TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Chip
//                                   label={booking.status}
//                                   size="small"
//                                   sx={{
//                                     bgcolor: bookingStatusColor[booking.status]?.bg,
//                                     color: bookingStatusColor[booking.status]?.text,
//                                     fontWeight: 600,
//                                     fontSize: 10,
//                                   }}
//                                 />
//                               </TableCell>
//                               <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                 <Button
//                                   size="small"
//                                   sx={{ color: "#3B82F6", fontSize: 11 }}
//                                   onClick={() => handleViewBookingDetails(booking)}
//                                 >
//                                   View
//                                 </Button>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </Paper>
//                   </Box>
//                 </>
//               )}

//               <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//               {/* ACTIONS */}
//               <Box display="flex" gap={2}>
//                 <Button
//                   fullWidth
//                   variant="contained"
//                   startIcon={<Edit />}
//                   sx={{
//                     background: "#D6242F",
//                     "&:hover": { background: "#B91C1C" },
//                   }}
//                   onClick={() => {
//                     setOpenUserDetails(false);
//                     setOpenEditUser(true);
//                   }}
//                 >
//                   Edit User
//                 </Button>
//               </Box>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING HISTORY MODAL */}
//       <Dialog
//         open={openBookingHistory}
//         onClose={() => setOpenBookingHistory(false)}
//         maxWidth="lg"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking History</Typography>
//           <IconButton onClick={() => setOpenBookingHistory(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedUser && selectedUser.bookingHistory && (
//             <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Technician</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Service</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Sub-Branch</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking Date</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Status</TableCell>
//                     <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {selectedUser.bookingHistory.map((booking) => (
//                     <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.id}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.technician}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.service}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.subBranch}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>{booking.bookingDate}</TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Chip
//                           label={booking.status}
//                           size="small"
//                           sx={{
//                             bgcolor: bookingStatusColor[booking.status]?.bg,
//                             color: bookingStatusColor[booking.status]?.text,
//                             fontWeight: 600,
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ borderColor: "#334155" }}>
//                         <Button
//                           size="small"
//                           sx={{ color: "#3B82F6" }}
//                           onClick={() => {
//                             setOpenBookingHistory(false);
//                             handleViewBookingDetails(booking);
//                           }}
//                         >
//                           View Details
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </Paper>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* BOOKING DETAILS MODAL */}
//       <Dialog
//         open={openBookingDetails}
//         onClose={() => setOpenBookingDetails(false)}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Booking Details</Typography>
//           <IconButton onClick={() => setOpenBookingDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           {selectedBooking && selectedBooking.details && (
//             <>
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Booking ID: {selectedBooking.details.bookingId}
//               </Typography>

//               <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, mb: 3 }}>
//                 <Typography color="#94A3B8" mb={1}>Booking Date</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.date}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Service Type</Typography>
//                 <Typography fontWeight="medium" mb={3}>{selectedBooking.details.serviceType}</Typography>

//                 <Typography color="#94A3B8" mb={1}>Total Amount</Typography>
//                 <Typography variant="h5" fontWeight="bold" color="#D6242F" mb={3}>
//                   {selectedBooking.details.amount}
//                 </Typography>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Typography variant="subtitle1" fontWeight="bold" mb={2}>
//                   Service Items
//                 </Typography>
//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Name</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Quantity</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Unit Price</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Total</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {selectedBooking.details.items.map((item, index) => (
//                       <TableRow key={index}>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.name}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{item.quantity}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.price}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>₹{item.total}</TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>

//                 <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                 <Grid container spacing={3}>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>AC Type</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.acType}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Capacity</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.capacity}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Invoice Number</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.invoice}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Rating</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.rating}</Typography>
//                   </Grid>
//                   <Grid item xs={12} md={6}>
//                     <Typography color="#94A3B8" mb={1}>Number of Visits</Typography>
//                     <Typography fontWeight="medium">{selectedBooking.details.numberOfVisits}</Typography>
//                   </Grid>
//                 </Grid>
//               </Paper>
//             </>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ADD ADDRESS MODAL */}
//       <Dialog
//         open={openAddAddress}
//         onClose={() => setOpenAddAddress(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Add Address</Typography>
//           <IconButton onClick={() => setOpenAddAddress(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <FormControl fullWidth sx={{ mb: 3 }}>
//             <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Address Type</FormLabel>
//             <RadioGroup
//               row
//               value={addressType}
//               onChange={(e) => {
//                 setAddressType(e.target.value);
//                 setNewAddress({ ...newAddress, type: e.target.value });
//               }}
//             >
//               <FormControlLabel 
//                 value="Home" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Home" 
//                 sx={{ color: "#fff" }}
//               />
//               <FormControlLabel 
//                 value="Office" 
//                 control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                 label="Office" 
//                 sx={{ color: "#fff" }}
//               />
//             </RadioGroup>
//           </FormControl>

//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Address"
//                 value={newAddress.address}
//                 onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="City"
//                 value={newAddress.city}
//                 onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="State"
//                 value={newAddress.state}
//                 onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Zip Code"
//                 value={newAddress.zipCode}
//                 onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={handleAddAddress}
//           >
//             Add Address
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* EDIT USER MODAL */}
//       <Dialog
//         open={openEditUser}
//         onClose={() => setOpenEditUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Edit User</Typography>
//           <IconButton onClick={() => setOpenEditUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 defaultValue={selectedUser?.fullName || selectedUser?.name}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 defaultValue={selectedUser?.contact}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 defaultValue={selectedUser?.email}
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue={selectedUser?.type}
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenEditUser(false)}
//           >
//             Update User
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* CREATE USER MODAL */}
//       <Dialog
//         open={openCreateUser}
//         onClose={() => setOpenCreateUser(false)}
//         PaperProps={{
//           sx: { 
//             bgcolor: "#1E293B", 
//             color: "#fff",
//             borderRadius: 2,
//             width: 500,
//           },
//         }}
//       >
//         <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography fontWeight="bold">Create User</Typography>
//           <IconButton onClick={() => setOpenCreateUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Full Name"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Contact Number"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Email Address"
//                 sx={{
//                   "& .MuiInputLabel-root": { color: "#94A3B8" },
//                   "& .MuiOutlinedInput-root": {
//                     color: "#fff",
//                     "& fieldset": { borderColor: "#334155" },
//                     "&:hover fieldset": { borderColor: "#64748B" },
//                   },
//                 }}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <FormControl fullWidth>
//                 <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                 <Select
//                   defaultValue="Retail"
//                   sx={{
//                     color: "#fff",
//                     bgcolor: "#0F172A",
//                     "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                     "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                   }}
//                 >
//                   <MenuItem value="Retail">Retail</MenuItem>
//                   <MenuItem value="SME">SME</MenuItem>
//                   <MenuItem value="HNI">HNI</MenuItem>
//                   <MenuItem value="Large Scale">Large Scale</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ 
//               bgcolor: "#D6242F", 
//               "&:hover": { bgcolor: "#B91C1C" },
//             }}
//             onClick={() => setOpenCreateUser(false)}
//           >
//             Create User
//           </Button>
//         </DialogActions>
//       </Dialog>
//       </Box>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Grid,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Divider,
//   Tabs,
//   Tab,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Close,
//   Home,
//   Business,
//   History,
// } from "@mui/icons-material";
// import Sidebar from "../organisms/Sidebar"

// // Mock data
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//         details: {
//           bookingId: "AC/500001",
//           date: "18 November 2024",
//           serviceType: "AC Repair",
//           amount: "₹5000.00",
//           items: [
//             { name: "Water Leakage Repair", quantity: 1, price: "2400.00", total: "2400.00" },
//             { name: "Coil Cleaning", quantity: 1, price: "2500.00", total: "2500.00" },
//             { name: "PCB Repair", quantity: 1, price: "4500.00", total: "4500.00" },
//           ],
//           acType: "Window conditioner",
//           capacity: "1.5 Ton",
//           invoice: "7",
//           rating: "1,375",
//           numberOfVisits: 15,
//         },
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [openUserDetails, setOpenUserDetails] = useState(false);
//   const [openBookingHistory, setOpenBookingHistory] = useState(false);
//   const [openBookingDetails, setOpenBookingDetails] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [addressType, setAddressType] = useState("Home");
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const bookingStatusColor = {
//     Completed: { bg: "rgba(16, 185, 129, 0.1)", text: "#10B981" },
//     Pending: { bg: "rgba(245, 158, 11, 0.1)", text: "#F59E0B" },
//     Cancelled: { bg: "rgba(239, 68, 68, 0.1)", text: "#EF4444" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = 
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase()) ||
//       user.contact.includes(search);
//     const matchesType = filterType === "all" || user.type === filterType;
//     const matchesTab = 
//       tabValue === 0 ? true : 
//       tabValue === 1 ? user.status === "active" :
//       tabValue === 2 ? user.status === "disable" || user.status === "inactive" :
//       true;

//     return matchesSearch && matchesType && matchesTab;
//   });

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleViewBookingDetails = (booking) => {
//     setSelectedBooking(booking);
//     setOpenBookingDetails(true);
//   };

//   return (
//     <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0F172A" }}>
//       {/* SIDEBAR */}
//       <Sidebar />

//       {/* MAIN CONTENT */}
//       <Box sx={{ 
//         flex: 1,
//         p: "20px 30px",
//         // ml: "0px", // Reduced sidebar gap
//         // width: "calc(100%)",
//       }}>
//         {/* HEADER SECTION */}
//         <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//           <Typography variant="h4" fontWeight="bold" color="#fff">
//             User
//           </Typography>

//           <Box display="flex" gap={2} alignItems="center">
//             <TextField
//               placeholder="Search"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               sx={{
//                 width: 250,
//                 "& .MuiInputBase-root": { 
//                   color: "#fff", 
//                   bgcolor: "#1E293B",
//                   borderRadius: 1,
//                 },
//                 "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search sx={{ color: "#64748B" }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               variant="outlined"
//               startIcon={<Download />}
//               sx={{ 
//                 color: "#fff", 
//                 borderColor: "#334155",
//                 "&:hover": { borderColor: "#64748B" }
//               }}
//             >
//               Export
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<FilterList />}
//               sx={{ 
//                 color: "#fff", 
//                 borderColor: "#334155",
//                 "&:hover": { borderColor: "#64748B" }
//               }}
//             >
//               Filter
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               sx={{
//                 background: "#D6242F",
//                 "&:hover": { background: "#B91C1C" },
//               }}
//               onClick={() => setOpenCreateUser(true)}
//             >
//               Create User
//             </Button>
//           </Box>
//         </Box>

//         {/* FILTER BAR */}
//         <Paper
//           sx={{
//             p: 2,
//             mb: 3,
//             bgcolor: "#1E293B",
//             borderRadius: 2,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <Box display="flex" gap={2} alignItems="center">
//             <Tabs
//               value={tabValue}
//               onChange={(e, newValue) => setTabValue(newValue)}
//               sx={{
//                 "& .MuiTab-root": { 
//                   color: "#94A3B8",
//                   minHeight: "36px",
//                   fontSize: "14px",
//                   textTransform: "none"
//                 },
//                 "& .Mui-selected": { color: "#fff" },
//                 "& .MuiTabs-indicator": { bgcolor: "#D6242F" },
//               }}
//             >
//               <Tab label="All Users" />
//               <Tab label="Active" />
//               <Tab label="Inactive" />
//               <Tab label="Top Rated" />
//             </Tabs>

//             <FormControl size="small" sx={{ minWidth: 150 }}>
//               <Select
//                 value={filterType}
//                 onChange={(e) => setFilterType(e.target.value)}
//                 sx={{
//                   color: "#fff",
//                   bgcolor: "#0F172A",
//                   "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                   "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                 }}
//               >
//                 <MenuItem value="all">All Types</MenuItem>
//                 <MenuItem value="HNI">HNI</MenuItem>
//                 <MenuItem value="SME">SME</MenuItem>
//                 <MenuItem value="Retail">Retail</MenuItem>
//                 <MenuItem value="Large Scale">Large Scale</MenuItem>
//               </Select>
//             </FormControl>
//           </Box>
//         </Paper>

//         {/* USER TABLE */}
//         <Card sx={{ 
//           bgcolor: "#1E293B", 
//           borderRadius: 2, 
//           color: "#fff",
//           overflow: "hidden"
//         }}>
//           <Box sx={{ 
//             p: 2, 
//             borderBottom: "1px solid #334155",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between"
//           }}>
//             <Typography variant="h6" fontWeight="bold">
//               User List
//             </Typography>
//           </Box>

//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Name
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Contact Number
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Type
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Email Address
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Registered Date
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Status
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   borderColor: "#334155",
//                   py: 2
//                 }}>
//                   Action
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredUsers.map((user) => (
//                 <TableRow
//                   key={user.id}
//                   hover
//                   sx={{
//                     "&:hover": { bgcolor: "#2D3748" },
//                     borderColor: "#334155",
//                   }}
//                 >
//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Box display="flex" alignItems="center" gap={2}>
//                       <Avatar sx={{ 
//                         bgcolor: user.avatar, 
//                         width: 32, 
//                         height: 32,
//                         fontSize: "12px"
//                       }}>
//                         {initials(user.name)}
//                       </Avatar>
//                       <Typography fontWeight="medium" fontSize="14px">
//                         {user.name}
//                       </Typography>
//                     </Box>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Typography fontSize="14px">{user.contact}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Chip
//                       label={user.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColor[user.type],
//                         color: typeTextColor[user.type],
//                         fontWeight: 500,
//                         fontSize: "12px",
//                         height: "24px"
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Typography fontSize="14px">{user.email}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Typography fontSize="14px">{user.date}</Typography>
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Chip
//                       label={user.status.toUpperCase()}
//                       size="small"
//                       sx={{
//                         bgcolor: statusBgColor[user.status],
//                         color: statusColor[user.status],
//                         fontWeight: 600,
//                         border: `1px solid ${statusColor[user.status]}`,
//                         fontSize: "11px",
//                         height: "22px"
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ borderColor: "#334155", py: 2 }}>
//                     <Box display="flex" gap={1}>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { 
//                             color: "#fff", 
//                             bgcolor: "#334155" 
//                           },
//                           width: "32px",
//                           height: "32px"
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenUserDetails(true);
//                         }}
//                       >
//                         <Visibility fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { 
//                             color: "#3B82F6", 
//                             bgcolor: "#334155" 
//                           },
//                           width: "32px",
//                           height: "32px"
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenEditUser(true);
//                         }}
//                       >
//                         <Edit fontSize="small" />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           "&:hover": { 
//                             color: "#EF4444", 
//                             bgcolor: "#334155" 
//                           },
//                           width: "32px",
//                           height: "32px"
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenDisable(true);
//                         }}
//                       >
//                         <Delete fontSize="small" />
//                       </IconButton>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </Card>

//         {/* MODALS (All modals remain the same as before) */}
//         <Dialog
//           open={openDisable}
//           onClose={() => setOpenDisable(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//               minWidth: 400,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2 }}>
//             <Typography fontWeight="bold">Are you sure you want to disable this user?</Typography>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             <Typography color="#94A3B8" align="center">
//               Disabling this user will prevent them from accessing the system.
//             </Typography>
//           </DialogContent>
//           <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 2 }}>
//             <Button
//               fullWidth
//               variant="outlined"
//               onClick={() => setOpenDisable(false)}
//               sx={{ 
//                 color: "#94A3B8", 
//                 borderColor: "#334155",
//                 "&:hover": { borderColor: "#64748B" },
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 "&:hover": { bgcolor: "#B91C1C" },
//               }}
//               onClick={() => setOpenDisable(false)}
//             >
//               Disable
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog
//           open={openUserDetails}
//           onClose={() => setOpenUserDetails(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">User Details</Typography>
//             <IconButton onClick={() => setOpenUserDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             {selectedUser && (
//               <>
//                 <Box textAlign="center" mb={4}>
//                   <Avatar
//                     sx={{
//                       bgcolor: selectedUser.avatar,
//                       width: 80,
//                       height: 80,
//                       mx: "auto",
//                       mb: 2,
//                       fontSize: 28,
//                       fontWeight: "bold",
//                     }}
//                   >
//                     {initials(selectedUser.name)}
//                   </Avatar>
//                   <Typography variant="h5" fontWeight="bold" gutterBottom>
//                     {selectedUser.fullName || selectedUser.name}
//                   </Typography>
//                   <Typography color="#94A3B8">{selectedUser.email}</Typography>
//                 </Box>

//                 <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                 <Grid container spacing={3} mb={4}>
//                   <Grid item xs={6}>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                         Full Name
//                       </Typography>
//                       <Typography fontWeight="medium" fontSize={16}>
//                         {selectedUser.fullName || selectedUser.name}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                         Email Address
//                       </Typography>
//                       <Typography fontWeight="medium" fontSize={16}>
//                         {selectedUser.email}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                         Contact Number
//                       </Typography>
//                       <Typography fontWeight="medium" fontSize={16}>
//                         {selectedUser.contact}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ p: 2, bgcolor: "#0F172A", borderRadius: 2 }}>
//                       <Typography color="#94A3B8" fontSize={14} gutterBottom>
//                         Customer Type
//                       </Typography>
//                       <Chip
//                         label={selectedUser.customerType || selectedUser.type}
//                         sx={{
//                           bgcolor: typeColor[selectedUser.type],
//                           color: typeTextColor[selectedUser.type],
//                           fontWeight: 600,
//                           fontSize: 14,
//                           height: 28,
//                           mt: 0.5,
//                         }}
//                       />
//                     </Paper>
//                   </Grid>
//                 </Grid>

//                 <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                 <Box mb={4}>
//                   <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                     <Typography variant="subtitle1" fontWeight="bold">
//                       User Addresses
//                     </Typography>
//                     <Button
//                       size="small"
//                       startIcon={<Add />}
//                       sx={{ color: "#D6242F", fontSize: 12 }}
//                       onClick={() => {
//                         setOpenUserDetails(false);
//                         setOpenAddAddress(true);
//                       }}
//                     >
//                       Add Address
//                     </Button>
//                   </Box>

//                   {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                     <Grid container spacing={2}>
//                       {selectedUser.addresses.map((addr) => (
//                         <Grid item xs={12} key={addr.id}>
//                           <Paper sx={{ 
//                             p: 2, 
//                             bgcolor: "#0F172A", 
//                             borderRadius: 2,
//                             border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                           }}>
//                             <Box display="flex" alignItems="center" gap={1} mb={1}>
//                               {addr.type === "Home" ? <Home sx={{ color: "#94A3B8" }} /> : <Business sx={{ color: "#94A3B8" }} />}
//                               <Typography fontSize={14} fontWeight="medium">
//                                 {addr.type} {addr.isPrimary && "(Primary)"}
//                               </Typography>
//                             </Box>
//                             <Typography fontSize={12} color="#94A3B8">
//                               {addr.address}
//                             </Typography>
//                           </Paper>
//                         </Grid>
//                       ))}
//                     </Grid>
//                   ) : (
//                     <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, textAlign: "center" }}>
//                       <Typography color="#94A3B8">
//                         No addresses added yet
//                       </Typography>
//                     </Paper>
//                   )}
//                 </Box>

//                 {selectedUser.bookingHistory && selectedUser.bookingHistory.length > 0 && (
//                   <>
//                     <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                     <Box mb={3}>
//                       <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//                         <Typography variant="subtitle1" fontWeight="bold">
//                           Booking History
//                         </Typography>
//                         <Button
//                           size="small"
//                           startIcon={<History />}
//                           sx={{ color: "#3B82F6", fontSize: 12 }}
//                           onClick={() => {
//                             setOpenUserDetails(false);
//                             setOpenBookingHistory(true);
//                           }}
//                         >
//                           View All
//                         </Button>
//                       </Box>

//                       <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                         <Table size="small">
//                           <TableHead>
//                             <TableRow>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking ID</TableCell>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Technician</TableCell>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Service</TableCell>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Booking Date</TableCell>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Status</TableCell>
//                               <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", py: 1 }}>Action</TableCell>
//                             </TableRow>
//                           </TableHead>
//                           <TableBody>
//                             {selectedUser.bookingHistory.slice(0, 3).map((booking) => (
//                               <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.id}</TableCell>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.technician}</TableCell>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.service}</TableCell>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>{booking.bookingDate}</TableCell>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                   <Chip
//                                     label={booking.status}
//                                     size="small"
//                                     sx={{
//                                       bgcolor: bookingStatusColor[booking.status]?.bg,
//                                       color: bookingStatusColor[booking.status]?.text,
//                                       fontWeight: 600,
//                                       fontSize: 10,
//                                     }}
//                                   />
//                                 </TableCell>
//                                 <TableCell sx={{ borderColor: "#334155", py: 1 }}>
//                                   <Button
//                                     size="small"
//                                     sx={{ color: "#3B82F6", fontSize: 11 }}
//                                     onClick={() => handleViewBookingDetails(booking)}
//                                   >
//                                     View
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </Paper>
//                     </Box>
//                   </>
//                 )}

//                 <Divider sx={{ borderColor: "#334155", mb: 3 }} />

//                 <Box display="flex" gap={2}>
//                   <Button
//                     fullWidth
//                     variant="contained"
//                     startIcon={<Edit />}
//                     sx={{
//                       background: "#D6242F",
//                       "&:hover": { background: "#B91C1C" },
//                     }}
//                     onClick={() => {
//                       setOpenUserDetails(false);
//                       setOpenEditUser(true);
//                     }}
//                   >
//                     Edit User
//                   </Button>
//                 </Box>
//               </>
//             )}
//           </DialogContent>
//         </Dialog>

//         <Dialog
//           open={openBookingHistory}
//           onClose={() => setOpenBookingHistory(false)}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">Booking History</Typography>
//             <IconButton onClick={() => setOpenBookingHistory(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             {selectedUser && selectedUser.bookingHistory && (
//               <Paper sx={{ bgcolor: "#0F172A", borderRadius: 2, overflow: "hidden" }}>
//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking ID</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Technician</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Service</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Sub-Branch</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Booking Date</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Status</TableCell>
//                       <TableCell sx={{ color: "#94A3B8", borderColor: "#334155", fontWeight: 600 }}>Action</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {selectedUser.bookingHistory.map((booking) => (
//                       <TableRow key={booking.id} hover sx={{ borderColor: "#334155" }}>
//                         <TableCell sx={{ borderColor: "#334155" }}>{booking.id}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{booking.technician}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{booking.service}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{booking.subBranch}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>{booking.bookingDate}</TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>
//                           <Chip
//                             label={booking.status}
//                             size="small"
//                             sx={{
//                               bgcolor: bookingStatusColor[booking.status]?.bg,
//                               color: bookingStatusColor[booking.status]?.text,
//                               fontWeight: 600,
//                             }}
//                           />
//                         </TableCell>
//                         <TableCell sx={{ borderColor: "#334155" }}>
//                           <Button
//                             size="small"
//                             sx={{ color: "#3B82F6" }}
//                             onClick={() => {
//                               setOpenBookingHistory(false);
//                               handleViewBookingDetails(booking);
//                             }}
//                           >
//                             View Details
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </Paper>
//             )}
//           </DialogContent>
//         </Dialog>

//         <Dialog
//           open={openBookingDetails}
//           onClose={() => setOpenBookingDetails(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">Booking Details</Typography>
//             <IconButton onClick={() => setOpenBookingDetails(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             {selectedBooking && selectedBooking.details && (
//               <>
//                 <Typography variant="h6" fontWeight="bold" mb={2}>
//                   Booking ID: {selectedBooking.details.bookingId}
//                 </Typography>

//                 <Paper sx={{ p: 3, bgcolor: "#0F172A", borderRadius: 2, mb: 3 }}>
//                   <Typography color="#94A3B8" mb={1}>Booking Date</Typography>
//                   <Typography fontWeight="medium" mb={3}>{selectedBooking.details.date}</Typography>

//                   <Typography color="#94A3B8" mb={1}>Service Type</Typography>
//                   <Typography fontWeight="medium" mb={3}>{selectedBooking.details.serviceType}</Typography>

//                   <Typography color="#94A3B8" mb={1}>Total Amount</Typography>
//                   <Typography variant="h5" fontWeight="bold" color="#D6242F" mb={3}>
//                     {selectedBooking.details.amount}
//                   </Typography>

//                   <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                   <Typography variant="subtitle1" fontWeight="bold" mb={2}>
//                     Service Items
//                   </Typography>
//                   <Table>
//                     <TableHead>
//                       <TableRow>
//                         <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Name</TableCell>
//                         <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Quantity</TableCell>
//                         <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Unit Price</TableCell>
//                         <TableCell sx={{ color: "#94A3B8", borderColor: "#334155" }}>Total</TableCell>
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {selectedBooking.details.items.map((item, index) => (
//                         <TableRow key={index}>
//                           <TableCell sx={{ borderColor: "#334155" }}>{item.name}</TableCell>
//                           <TableCell sx={{ borderColor: "#334155" }}>{item.quantity}</TableCell>
//                           <TableCell sx={{ borderColor: "#334155" }}>₹{item.price}</TableCell>
//                           <TableCell sx={{ borderColor: "#334155" }}>₹{item.total}</TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>

//                   <Divider sx={{ borderColor: "#334155", my: 3 }} />

//                   <Grid container spacing={3}>
//                     <Grid item xs={12} md={6}>
//                       <Typography color="#94A3B8" mb={1}>AC Type</Typography>
//                       <Typography fontWeight="medium">{selectedBooking.details.acType}</Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography color="#94A3B8" mb={1}>Capacity</Typography>
//                       <Typography fontWeight="medium">{selectedBooking.details.capacity}</Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography color="#94A3B8" mb={1}>Invoice Number</Typography>
//                       <Typography fontWeight="medium">{selectedBooking.details.invoice}</Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography color="#94A3B8" mb={1}>Rating</Typography>
//                       <Typography fontWeight="medium">{selectedBooking.details.rating}</Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography color="#94A3B8" mb={1}>Number of Visits</Typography>
//                       <Typography fontWeight="medium">{selectedBooking.details.numberOfVisits}</Typography>
//                     </Grid>
//                   </Grid>
//                 </Paper>
//               </>
//             )}
//           </DialogContent>
//         </Dialog>

//         <Dialog
//           open={openAddAddress}
//           onClose={() => setOpenAddAddress(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//               width: 500,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">Add Address</Typography>
//             <IconButton onClick={() => setOpenAddAddress(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             <FormControl fullWidth sx={{ mb: 3 }}>
//               <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Address Type</FormLabel>
//               <RadioGroup
//                 row
//                 value={addressType}
//                 onChange={(e) => {
//                   setAddressType(e.target.value);
//                   setNewAddress({ ...newAddress, type: e.target.value });
//                 }}
//               >
//                 <FormControlLabel 
//                   value="Home" 
//                   control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                   label="Home" 
//                   sx={{ color: "#fff" }}
//                 />
//                 <FormControlLabel 
//                   value="Office" 
//                   control={<Radio sx={{ color: "#64748B", '&.Mui-checked': { color: "#D6242F" } }} />} 
//                   label="Office" 
//                   sx={{ color: "#fff" }}
//                 />
//               </RadioGroup>
//             </FormControl>

//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address"
//                   value={newAddress.address}
//                   onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   value={newAddress.city}
//                   onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   value={newAddress.state}
//                   onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Zip Code"
//                   value={newAddress.zipCode}
//                   onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//             </Grid>
//           </DialogContent>
//           <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 "&:hover": { bgcolor: "#B91C1C" },
//               }}
//               onClick={handleAddAddress}
//             >
//               Add Address
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog
//           open={openEditUser}
//           onClose={() => setOpenEditUser(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//               width: 500,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">Edit User</Typography>
//             <IconButton onClick={() => setOpenEditUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   defaultValue={selectedUser?.fullName || selectedUser?.name}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   defaultValue={selectedUser?.contact}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Email Address"
//                   defaultValue={selectedUser?.email}
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                   <Select
//                     defaultValue={selectedUser?.type}
//                     sx={{
//                       color: "#fff",
//                       bgcolor: "#0F172A",
//                       "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                       "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                     }}
//                   >
//                     <MenuItem value="Retail">Retail</MenuItem>
//                     <MenuItem value="SME">SME</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="Large Scale">Large Scale</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>
//           <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 "&:hover": { bgcolor: "#B91C1C" },
//               }}
//               onClick={() => setOpenEditUser(false)}
//             >
//               Update User
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog
//           open={openCreateUser}
//           onClose={() => setOpenCreateUser(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: 2,
//               width: 500,
//             },
//           }}
//         >
//           <DialogTitle sx={{ borderBottom: "1px solid #334155", pb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography fontWeight="bold">Create User</Typography>
//             <IconButton onClick={() => setOpenCreateUser(false)} size="small" sx={{ color: "#94A3B8" }}>
//               <Close />
//             </IconButton>
//           </DialogTitle>
//           <DialogContent sx={{ py: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Email Address"
//                   sx={{
//                     "& .MuiInputLabel-root": { color: "#94A3B8" },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#fff",
//                       "& fieldset": { borderColor: "#334155" },
//                       "&:hover fieldset": { borderColor: "#64748B" },
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <FormLabel sx={{ color: "#94A3B8", mb: 1 }}>Customer Type</FormLabel>
//                   <Select
//                     defaultValue="Retail"
//                     sx={{
//                       color: "#fff",
//                       bgcolor: "#0F172A",
//                       "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
//                       "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#64748B" },
//                     }}
//                   >
//                     <MenuItem value="Retail">Retail</MenuItem>
//                     <MenuItem value="SME">SME</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="Large Scale">Large Scale</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>
//           <DialogActions sx={{ px: 3, pb: 3, pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 "&:hover": { bgcolor: "#B91C1C" },
//               }}
//               onClick={() => setOpenCreateUser(false)}
//             >
//               Create User
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </Box>
//   );
// };

// export default UserPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Avatar,
//   Chip,
//   Card,
//   CardContent,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   DialogContent,
//   Grid,
//   Paper,
//   Select,
//   MenuItem,
//   FormControl,
//   FormLabel,
//   RadioGroup,
//   FormControlLabel,
//   Radio,
//   Divider,
//   Tabs,
//   Tab,
// } from "@mui/material";
// import {
//   Search,
//   Add,
//   Edit,
//   Delete,
//   Visibility,
//   Download,
//   FilterList,
//   Close,
//   Home,
//   Business,
//   History,
// } from "@mui/icons-material";
// import Sidebar from "../organisms/Sidebar";

// // Mock data
// const users = [
//   {
//     id: 1,
//     name: "Jane Cooper",
//     email: "jane.cooper@example.com",
//     contact: "(229) 555-0109",
//     type: "Retail",
//     date: "Mon, 30 Dec, 04:23 pm",
//     status: "disable",
//     avatar: "#FF6B6B",
//     fullName: "Jane Cooper",
//     customerType: "Retail",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "123 Main St, New York, NY 10001",
//         isPrimary: true,
//       },
//       {
//         id: 2,
//         type: "Office",
//         address: "456 Business Ave, Suite 500",
//         isPrimary: false,
//       },
//     ],
//     bookingHistory: [
//       {
//         id: "AC/500001",
//         technician: "AutomatedKey",
//         service: "Administration",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 09am",
//         status: "Completed",
//         details: {
//           bookingId: "AC/500001",
//           date: "18 November 2024",
//           serviceType: "AC Repair",
//           amount: "₹5000.00",
//           items: [
//             { name: "Water Leakage Repair", quantity: 1, price: "2400.00", total: "2400.00" },
//             { name: "Coil Cleaning", quantity: 1, price: "2500.00", total: "2500.00" },
//             { name: "PCB Repair", quantity: 1, price: "4500.00", total: "4500.00" },
//           ],
//           acType: "Window conditioner",
//           capacity: "1.5 Ton",
//           invoice: "7",
//           rating: "1,375",
//           numberOfVisits: 15,
//         },
//       },
//       {
//         id: "AC/500002",
//         technician: "Javascript",
//         service: "Interactive",
//         subBranch: "PANDOY & A/C #",
//         bookingDate: "05/04/2024 - 10am",
//         status: "Pending",
//       },
//       {
//         id: "AC/500003",
//         technician: "Brand Ginger",
//         service: "Grid Checking",
//         subBranch: "5M & A/C #",
//         bookingDate: "05/04/2024 - 11am",
//         status: "Completed",
//       },
//       {
//         id: "AC/500004",
//         technician: "Ether Network",
//         service: "Repair",
//         subBranch: "EMPIRED & A/C #",
//         bookingDate: "05/04/2024 - 12pm",
//         status: "Cancelled",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Arlene McCoy",
//     email: "arlene@example.com",
//     contact: "(907) 555-0101",
//     type: "SME",
//     date: "Sun, 29 Dec, 12:21 pm",
//     status: "disable",
//     avatar: "#4ECDC4",
//     fullName: "Arlene McCoy",
//     customerType: "SME",
//     addresses: [
//       {
//         id: 1,
//         type: "Home",
//         address: "789 Park Ave, San Francisco, CA 94107",
//         isPrimary: true,
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Bessie Cooper",
//     email: "bessie@example.com",
//     contact: "(907) 555-0101",
//     type: "HNI",
//     date: "Thu, 26 Dec, 03:26 pm",
//     status: "disable",
//     avatar: "#FFD166",
//     fullName: "Bessie Cooper",
//     customerType: "HNI",
//     addresses: [],
//   },
//   {
//     id: 4,
//     name: "Robert Fox",
//     email: "robert.fox@example.com",
//     contact: "(201) 555-0124",
//     type: "Large Scale",
//     date: "Wed, 25 Dec, 10:15 am",
//     status: "active",
//     avatar: "#9D4EDD",
//     fullName: "Robert Fox",
//     customerType: "Large Scale",
//     addresses: [],
//   },
//   {
//     id: 5,
//     name: "Jacob Jones",
//     email: "jacob.jones@example.com",
//     contact: "(208) 555-0112",
//     type: "Retail",
//     date: "Tue, 24 Dec, 05:42 pm",
//     status: "active",
//     avatar: "#118AB2",
//     fullName: "Jacob Jones",
//     customerType: "Retail",
//     addresses: [],
//   },
//   {
//     id: 6,
//     name: "Jenny Wilson",
//     email: "jenny.wilson@example.com",
//     contact: "(480) 555-0103",
//     type: "SME",
//     date: "Mon, 23 Dec, 09:30 am",
//     status: "disable",
//     avatar: "#06D6A0",
//     fullName: "Jenny Wilson",
//     customerType: "SME",
//     addresses: [],
//   },
// ];

// const UserPage = () => {
//   const [search, setSearch] = useState("");
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [openDisable, setOpenDisable] = useState(false);
//   const [openAddAddress, setOpenAddAddress] = useState(false);
//   const [openEditUser, setOpenEditUser] = useState(false);
//   const [openCreateUser, setOpenCreateUser] = useState(false);
//   const [openUserDetails, setOpenUserDetails] = useState(false);
//   const [openBookingHistory, setOpenBookingHistory] = useState(false);
//   const [openBookingDetails, setOpenBookingDetails] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [addressType, setAddressType] = useState("Home");
//   const [tabValue, setTabValue] = useState(0);
//   const [filterType, setFilterType] = useState("all");
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     address: "",
//     city: "",
//     state: "",
//     zipCode: "",
//   });

//   const typeColor = {
//     HNI: "#FFE4E6",
//     SME: "#E6F4FF",
//     Retail: "#F0F9FF",
//     "Large Scale": "#F0F0F0",
//   };

//   const typeTextColor = {
//     HNI: "#BE123C",
//     SME: "#0369A1",
//     Retail: "#0C4A6E",
//     "Large Scale": "#374151",
//   };

//   const statusColor = {
//     active: "#10B981",
//     inactive: "#EF4444",
//     disable: "#EF4444",
//   };

//   const statusBgColor = {
//     active: "rgba(16, 185, 129, 0.1)",
//     inactive: "rgba(239, 68, 68, 0.1)",
//     disable: "rgba(239, 68, 68, 0.1)",
//   };

//   const bookingStatusColor = {
//     Completed: { bg: "rgba(16, 185, 129, 0.1)", text: "#10B981" },
//     Pending: { bg: "rgba(245, 158, 11, 0.1)", text: "#F59E0B" },
//     Cancelled: { bg: "rgba(239, 68, 68, 0.1)", text: "#EF4444" },
//   };

//   const initials = (name) =>
//     name
//       .split(" ")
//       .map((n) => n[0])
//       .join("");

//   const filteredUsers = users.filter((user) => {
//     const matchesSearch = 
//       user.name.toLowerCase().includes(search.toLowerCase()) ||
//       user.email.toLowerCase().includes(search.toLowerCase()) ||
//       user.contact.includes(search);
//     const matchesType = filterType === "all" || user.type === filterType;
//     const matchesTab = 
//       tabValue === 0 ? true : 
//       tabValue === 1 ? user.status === "active" :
//       tabValue === 2 ? user.status === "disable" || user.status === "inactive" :
//       true;

//     return matchesSearch && matchesType && matchesTab;
//   });

//   const handleAddAddress = () => {
//     if (selectedUser) {
//       const updatedAddresses = [...selectedUser.addresses, {
//         id: selectedUser.addresses.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
//         isPrimary: false,
//       }];

//       setSelectedUser({
//         ...selectedUser,
//         addresses: updatedAddresses,
//       });

//       setNewAddress({
//         type: "Home",
//         address: "",
//         city: "",
//         state: "",
//         zipCode: "",
//       });
//       setOpenAddAddress(false);
//     }
//   };

//   const handleViewBookingDetails = (booking) => {
//     setSelectedBooking(booking);
//     setOpenBookingDetails(true);
//   };

//   return (
//     <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0F172A" }}>
//       {/* SIDEBAR */}
//       <Sidebar />

//       {/* MAIN CONTENT */}
//       <Box sx={{ 
//         flex: 1,
//         p: "24px 32px",
//       }}>
//         {/* HEADER SECTION */}
//         <Box sx={{ 
//           display: "flex", 
//           justifyContent: "space-between", 
//           alignItems: "center", 
//           mb: 3 
//         }}>
//           <Typography sx={{ 
//             fontSize: "24px", 
//             fontWeight: 700, 
//             color: "#FFFFFF",
//             lineHeight: "32px"
//           }}>
//             User
//           </Typography>

//           <Box sx={{ display: "flex", gap: "12px", alignItems: "center" }}>
//             <TextField
//               placeholder="Search"
//               size="small"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               sx={{
//                 width: "240px",
//                 "& .MuiInputBase-root": { 
//                   color: "#FFFFFF", 
//                   bgcolor: "#1E293B",
//                   borderRadius: "8px",
//                   height: "40px",
//                   fontSize: "14px",
//                 },
//                 "& .MuiOutlinedInput-notchedOutline": { 
//                   borderColor: "#334155",
//                   borderWidth: "1px"
//                 },
//                 "&:hover .MuiOutlinedInput-notchedOutline": {
//                   borderColor: "#475569"
//                 },
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start" sx={{ marginRight: "8px" }}>
//                     <Search sx={{ color: "#64748B", fontSize: "20px" }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               variant="outlined"
//               startIcon={<Download sx={{ fontSize: "18px" }} />}
//               sx={{ 
//                 color: "#FFFFFF", 
//                 borderColor: "#334155",
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "8px",
//                 padding: "8px 16px",
//                 minWidth: "auto",
//                 "&:hover": { 
//                   borderColor: "#475569",
//                   bgcolor: "rgba(255, 255, 255, 0.05)"
//                 }
//               }}
//             >
//               Export
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<FilterList sx={{ fontSize: "18px" }} />}
//               sx={{ 
//                 color: "#FFFFFF", 
//                 borderColor: "#334155",
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "8px",
//                 padding: "8px 16px",
//                 minWidth: "auto",
//                 "&:hover": { 
//                   borderColor: "#475569",
//                   bgcolor: "rgba(255, 255, 255, 0.05)"
//                 }
//               }}
//             >
//               Filter
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={<Add sx={{ fontSize: "18px" }} />}
//               sx={{
//                 background: "#D6242F",
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "8px",
//                 padding: "8px 16px",
//                 minWidth: "auto",
//                 "&:hover": { 
//                   background: "#B91C1C",
//                   boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                 },
//                 boxShadow: "none"
//               }}
//               onClick={() => setOpenCreateUser(true)}
//             >
//               Create User
//             </Button>
//           </Box>
//         </Box>

//         {/* FILTER BAR */}
//         <Paper
//           sx={{
//             p: "16px",
//             mb: "24px",
//             bgcolor: "#1E293B",
//             borderRadius: "8px",
//             border: "1px solid #334155",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <Box sx={{ display: "flex", gap: "16px", alignItems: "center" }}>
//             <Tabs
//               value={tabValue}
//               onChange={(e, newValue) => setTabValue(newValue)}
//               sx={{
//                 minHeight: "36px",
//                 "& .MuiTab-root": { 
//                   color: "#94A3B8",
//                   minHeight: "36px",
//                   fontSize: "14px",
//                   fontWeight: 500,
//                   textTransform: "none",
//                   padding: "6px 12px",
//                   minWidth: "auto",
//                   marginRight: "20px",
//                   "&:last-child": {
//                     marginRight: 0
//                   }
//                 },
//                 "& .Mui-selected": { 
//                   color: "#FFFFFF",
//                   fontWeight: 600
//                 },
//                 "& .MuiTabs-indicator": { 
//                   bgcolor: "#D6242F",
//                   height: "2px"
//                 },
//               }}
//             >
//               <Tab label="All Users" />
//               <Tab label="Active" />
//               <Tab label="Inactive" />
//               <Tab label="Top Rated" />
//             </Tabs>

//             <FormControl size="small" sx={{ minWidth: "160px" }}>
//               <Select
//                 value={filterType}
//                 onChange={(e) => setFilterType(e.target.value)}
//                 sx={{
//                   color: "#FFFFFF",
//                   bgcolor: "#0F172A",
//                   height: "36px",
//                   fontSize: "14px",
//                   borderRadius: "6px",
//                   "& .MuiOutlinedInput-notchedOutline": { 
//                     borderColor: "#334155",
//                     borderWidth: "1px"
//                   },
//                   "&:hover .MuiOutlinedInput-notchedOutline": { 
//                     borderColor: "#475569" 
//                   },
//                   "& .MuiSelect-icon": {
//                     color: "#64748B"
//                   }
//                 }}
//               >
//                 <MenuItem value="all" sx={{ fontSize: "14px" }}>All Types</MenuItem>
//                 <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
//                 <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
//                 <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
//                 <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
//               </Select>
//             </FormControl>
//           </Box>
//         </Paper>

//         {/* USER TABLE */}
//         <Card sx={{ 
//           bgcolor: "#1E293B", 
//           borderRadius: "8px",
//           border: "1px solid #334155",
//           color: "#fff",
//           overflow: "hidden",
//           boxShadow: "none"
//         }}>
//           <Box sx={{ 
//             p: "20px 24px", 
//             borderBottom: "1px solid #334155",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between"
//           }}>
//             <Typography sx={{ 
//               fontSize: "18px", 
//               fontWeight: 600, 
//               color: "#FFFFFF",
//               lineHeight: "28px"
//             }}>
//               User List
//             </Typography>
//           </Box>

//           <Table sx={{ minWidth: 650 }}>
//             <TableHead>
//               <TableRow sx={{ 
//                 borderBottom: "1px solid #334155",
//                 "& th": { 
//                   borderBottom: "1px solid #334155" 
//                 }
//               }}>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   pl: "24px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Name
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Contact Number
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Type
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Email Address
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Registered Date
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Status
//                 </TableCell>
//                 <TableCell sx={{ 
//                   color: "#94A3B8", 
//                   fontWeight: 600, 
//                   fontSize: "14px",
//                   py: "16px",
//                   pr: "24px",
//                   borderBottom: "1px solid #334155"
//                 }}>
//                   Action
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredUsers.map((user) => (
//                 <TableRow
//                   key={user.id}
//                   hover
//                   sx={{
//                     "&:hover": { bgcolor: "#2D3748" },
//                     borderBottom: "1px solid #334155",
//                     "&:last-child td": {
//                       borderBottom: "none"
//                     }
//                   }}
//                 >
//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px",
//                     pl: "24px"
//                   }}>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                       <Avatar sx={{ 
//                         bgcolor: user.avatar, 
//                         width: 32, 
//                         height: 32,
//                         fontSize: "12px",
//                         fontWeight: 500
//                       }}>
//                         {initials(user.name)}
//                       </Avatar>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {user.name}
//                       </Typography>
//                     </Box>
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px"
//                   }}>
//                     <Typography sx={{ 
//                       fontSize: "14px",
//                       color: "#E2E8F0"
//                     }}>
//                       {user.contact}
//                     </Typography>
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px"
//                   }}>
//                     <Chip
//                       label={user.type}
//                       size="small"
//                       sx={{
//                         bgcolor: typeColor[user.type],
//                         color: typeTextColor[user.type],
//                         fontWeight: 500,
//                         fontSize: "12px",
//                         height: "24px",
//                         borderRadius: "4px",
//                         "& .MuiChip-label": {
//                           px: "8px"
//                         }
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px"
//                   }}>
//                     <Typography sx={{ 
//                       fontSize: "14px",
//                       color: "#E2E8F0"
//                     }}>
//                       {user.email}
//                     </Typography>
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px"
//                   }}>
//                     <Typography sx={{ 
//                       fontSize: "14px",
//                       color: "#E2E8F0"
//                     }}>
//                       {user.date}
//                     </Typography>
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px"
//                   }}>
//                     <Chip
//                       label={user.status.toUpperCase()}
//                       size="small"
//                       sx={{
//                         bgcolor: statusBgColor[user.status],
//                         color: statusColor[user.status],
//                         fontWeight: 500,
//                         fontSize: "12px",
//                         height: "24px",
//                         borderRadius: "4px",
//                         border: `1px solid ${statusColor[user.status]}`,
//                         "& .MuiChip-label": {
//                           px: "8px"
//                         }
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ 
//                     borderBottom: "1px solid #334155", 
//                     py: "16px",
//                     pr: "24px"
//                   }}>
//                     <Box sx={{ display: "flex", gap: "8px" }}>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "4px",
//                           "&:hover": { 
//                             color: "#3B82F6", 
//                             bgcolor: "rgba(59, 130, 246, 0.1)" 
//                           },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenUserDetails(true);
//                         }}
//                       >
//                         <Visibility sx={{ fontSize: "16px" }} />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "4px",
//                           "&:hover": { 
//                             color: "#10B981", 
//                             bgcolor: "rgba(16, 185, 129, 0.1)" 
//                           },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenEditUser(true);
//                         }}
//                       >
//                         <Edit sx={{ fontSize: "16px" }} />
//                       </IconButton>
//                       <IconButton
//                         size="small"
//                         sx={{
//                           color: "#94A3B8",
//                           width: "32px",
//                           height: "32px",
//                           borderRadius: "4px",
//                           "&:hover": { 
//                             color: "#EF4444", 
//                             bgcolor: "rgba(239, 68, 68, 0.1)" 
//                           },
//                         }}
//                         onClick={() => {
//                           setSelectedUser(user);
//                           setOpenDisable(true);
//                         }}
//                       >
//                         <Delete sx={{ fontSize: "16px" }} />
//                       </IconButton>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </Card>

//         {/* MODALS */}
//         <Dialog
//           open={openDisable}
//           onClose={() => setOpenDisable(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               minWidth: "400px",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px"
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Are you sure you want to disable this user?
//             </Typography>
//           </DialogTitle>
//           <DialogContent sx={{ 
//             py: "20px", 
//             px: "24px"
//           }}>
//             <Typography sx={{ 
//               color: "#94A3B8", 
//               textAlign: "center",
//               fontSize: "14px",
//               lineHeight: "20px"
//             }}>
//               Disabling this user will prevent them from accessing the system.
//             </Typography>
//           </DialogContent>
//           <DialogActions sx={{ 
//             px: "24px", 
//             pb: "24px", 
//             pt: 0, 
//             gap: "12px" 
//           }}>
//             <Button
//               fullWidth
//               variant="outlined"
//               onClick={() => setOpenDisable(false)}
//               sx={{ 
//                 color: "#94A3B8", 
//                 borderColor: "#334155",
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "6px",
//                 "&:hover": { 
//                   borderColor: "#475569",
//                   bgcolor: "rgba(255, 255, 255, 0.05)"
//                 },
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "6px",
//                 "&:hover": { 
//                   bgcolor: "#B91C1C",
//                   boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                 },
//                 boxShadow: "none"
//               }}
//               onClick={() => setOpenDisable(false)}
//             >
//               Disable
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* USER DETAILS MODAL */}
//         <Dialog
//           open={openUserDetails}
//           onClose={() => setOpenUserDetails(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               maxWidth: "600px"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               User Details
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenUserDetails(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             {selectedUser && (
//               <>
//                 {/* PROFILE HEADER */}
//                 <Box sx={{ textAlign: "center", mb: "24px" }}>
//                   <Avatar
//                     sx={{
//                       bgcolor: selectedUser.avatar,
//                       width: 80,
//                       height: 80,
//                       mx: "auto",
//                       mb: "16px",
//                       fontSize: "28px",
//                       fontWeight: 600,
//                     }}
//                   >
//                     {initials(selectedUser.name)}
//                   </Avatar>
//                   <Typography sx={{ 
//                     fontSize: "20px", 
//                     fontWeight: 600, 
//                     color: "#FFFFFF",
//                     mb: "4px"
//                   }}>
//                     {selectedUser.fullName || selectedUser.name}
//                   </Typography>
//                   <Typography sx={{ 
//                     fontSize: "14px",
//                     color: "#94A3B8"
//                   }}>
//                     {selectedUser.email}
//                   </Typography>
//                 </Box>

//                 <Divider sx={{ 
//                   borderColor: "#334155", 
//                   mb: "24px" 
//                 }} />

//                 {/* USER INFO */}
//                 <Grid container spacing={2} mb={3}>
//                   <Grid item xs={6}>
//                     <Paper sx={{ 
//                       p: "16px", 
//                       bgcolor: "#0F172A", 
//                       borderRadius: "8px",
//                       border: "1px solid #334155"
//                     }}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Full Name
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedUser.fullName || selectedUser.name}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ 
//                       p: "16px", 
//                       bgcolor: "#0F172A", 
//                       borderRadius: "8px",
//                       border: "1px solid #334155"
//                     }}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Email Address
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedUser.email}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ 
//                       p: "16px", 
//                       bgcolor: "#0F172A", 
//                       borderRadius: "8px",
//                       border: "1px solid #334155"
//                     }}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Contact Number
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedUser.contact}
//                       </Typography>
//                     </Paper>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Paper sx={{ 
//                       p: "16px", 
//                       bgcolor: "#0F172A", 
//                       borderRadius: "8px",
//                       border: "1px solid #334155"
//                     }}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Customer Type
//                       </Typography>
//                       <Chip
//                         label={selectedUser.customerType || selectedUser.type}
//                         sx={{
//                           bgcolor: typeColor[selectedUser.type],
//                           color: typeTextColor[selectedUser.type],
//                           fontWeight: 500,
//                           fontSize: "12px",
//                           height: "24px",
//                           mt: "4px",
//                           borderRadius: "4px",
//                           "& .MuiChip-label": {
//                             px: "8px"
//                           }
//                         }}
//                       />
//                     </Paper>
//                   </Grid>
//                 </Grid>

//                 <Divider sx={{ 
//                   borderColor: "#334155", 
//                   mb: "24px" 
//                 }} />

//                 {/* USER ADDRESSES */}
//                 <Box mb={4}>
//                   <Box sx={{ 
//                     display: "flex", 
//                     justifyContent: "space-between", 
//                     alignItems: "center", 
//                     mb: "16px" 
//                   }}>
//                     <Typography sx={{ 
//                       fontSize: "16px", 
//                       fontWeight: 600,
//                       color: "#FFFFFF"
//                     }}>
//                       User Addresses
//                     </Typography>
//                     <Button
//                       size="small"
//                       startIcon={<Add sx={{ fontSize: "16px" }} />}
//                       sx={{ 
//                         color: "#D6242F", 
//                         fontSize: "12px",
//                         fontWeight: 500,
//                         textTransform: "none",
//                         borderRadius: "4px",
//                         padding: "4px 12px",
//                         minHeight: "28px",
//                         "&:hover": {
//                           bgcolor: "rgba(214, 36, 47, 0.1)"
//                         }
//                       }}
//                       onClick={() => {
//                         setOpenUserDetails(false);
//                         setOpenAddAddress(true);
//                       }}
//                     >
//                       Add Address
//                     </Button>
//                   </Box>

//                   {selectedUser.addresses && selectedUser.addresses.length > 0 ? (
//                     <Grid container spacing={2}>
//                       {selectedUser.addresses.map((addr) => (
//                         <Grid item xs={12} key={addr.id}>
//                           <Paper sx={{ 
//                             p: "16px", 
//                             bgcolor: "#0F172A", 
//                             borderRadius: "8px",
//                             border: addr.isPrimary ? "1px solid #D6242F" : "1px solid #334155",
//                           }}>
//                             <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: "8px" }}>
//                               {addr.type === "Home" ? 
//                                 <Home sx={{ color: "#94A3B8", fontSize: "16px" }} /> : 
//                                 <Business sx={{ color: "#94A3B8", fontSize: "16px" }} />
//                               }
//                               <Typography sx={{ 
//                                 fontSize: "14px", 
//                                 fontWeight: 500,
//                                 color: "#FFFFFF"
//                               }}>
//                                 {addr.type} {addr.isPrimary && "(Primary)"}
//                               </Typography>
//                             </Box>
//                             <Typography sx={{ 
//                               fontSize: "12px", 
//                               color: "#94A3B8",
//                               lineHeight: "18px"
//                             }}>
//                               {addr.address}
//                             </Typography>
//                           </Paper>
//                         </Grid>
//                       ))}
//                     </Grid>
//                   ) : (
//                     <Paper sx={{ 
//                       p: "24px", 
//                       bgcolor: "#0F172A", 
//                       borderRadius: "8px",
//                       border: "1px solid #334155",
//                       textAlign: "center" 
//                     }}>
//                       <Typography sx={{ 
//                         color: "#94A3B8",
//                         fontSize: "14px"
//                       }}>
//                         No addresses added yet
//                       </Typography>
//                     </Paper>
//                   )}
//                 </Box>

//                 {/* BOOKING HISTORY */}
//                 {selectedUser.bookingHistory && selectedUser.bookingHistory.length > 0 && (
//                   <>
//                     <Divider sx={{ 
//                       borderColor: "#334155", 
//                       mb: "24px" 
//                     }} />

//                     <Box mb={3}>
//                       <Box sx={{ 
//                         display: "flex", 
//                         justifyContent: "space-between", 
//                         alignItems: "center", 
//                         mb: "16px" 
//                       }}>
//                         <Typography sx={{ 
//                           fontSize: "16px", 
//                           fontWeight: 600,
//                           color: "#FFFFFF"
//                         }}>
//                           Booking History
//                         </Typography>
//                         <Button
//                           size="small"
//                           startIcon={<History sx={{ fontSize: "16px" }} />}
//                           sx={{ 
//                             color: "#3B82F6", 
//                             fontSize: "12px",
//                             fontWeight: 500,
//                             textTransform: "none",
//                             borderRadius: "4px",
//                             padding: "4px 12px",
//                             minHeight: "28px",
//                             "&:hover": {
//                               bgcolor: "rgba(59, 130, 246, 0.1)"
//                             }
//                           }}
//                           onClick={() => {
//                             setOpenUserDetails(false);
//                             setOpenBookingHistory(true);
//                           }}
//                         >
//                           View All
//                         </Button>
//                       </Box>

//                       <Paper sx={{ 
//                         bgcolor: "#0F172A", 
//                         borderRadius: "8px",
//                         border: "1px solid #334155",
//                         overflow: "hidden" 
//                       }}>
//                         <Table size="small">
//                           <TableHead>
//                             <TableRow>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 pl: "16px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Booking ID
//                               </TableCell>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Technician
//                               </TableCell>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Service
//                               </TableCell>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Booking Date
//                               </TableCell>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Status
//                               </TableCell>
//                               <TableCell sx={{ 
//                                 color: "#94A3B8", 
//                                 borderColor: "#334155", 
//                                 py: "12px",
//                                 pr: "16px",
//                                 fontSize: "12px",
//                                 fontWeight: 500
//                               }}>
//                                 Action
//                               </TableCell>
//                             </TableRow>
//                           </TableHead>
//                           <TableBody>
//                             {selectedUser.bookingHistory.slice(0, 3).map((booking) => (
//                               <TableRow key={booking.id} hover sx={{ 
//                                 borderColor: "#334155",
//                                 "&:hover": {
//                                   bgcolor: "#1E293B"
//                                 }
//                               }}>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px",
//                                   pl: "16px",
//                                   fontSize: "12px",
//                                   color: "#E2E8F0"
//                                 }}>
//                                   {booking.id}
//                                 </TableCell>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px",
//                                   fontSize: "12px",
//                                   color: "#E2E8F0"
//                                 }}>
//                                   {booking.technician}
//                                 </TableCell>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px",
//                                   fontSize: "12px",
//                                   color: "#E2E8F0"
//                                 }}>
//                                   {booking.service}
//                                 </TableCell>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px",
//                                   fontSize: "12px",
//                                   color: "#E2E8F0"
//                                 }}>
//                                   {booking.bookingDate}
//                                 </TableCell>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px"
//                                 }}>
//                                   <Chip
//                                     label={booking.status}
//                                     size="small"
//                                     sx={{
//                                       bgcolor: bookingStatusColor[booking.status]?.bg,
//                                       color: bookingStatusColor[booking.status]?.text,
//                                       fontWeight: 500,
//                                       fontSize: "10px",
//                                       height: "20px",
//                                       borderRadius: "4px",
//                                       "& .MuiChip-label": {
//                                         px: "6px"
//                                       }
//                                     }}
//                                   />
//                                 </TableCell>
//                                 <TableCell sx={{ 
//                                   borderColor: "#334155", 
//                                   py: "12px",
//                                   pr: "16px"
//                                 }}>
//                                   <Button
//                                     size="small"
//                                     sx={{ 
//                                       color: "#3B82F6", 
//                                       fontSize: "11px",
//                                       fontWeight: 500,
//                                       textTransform: "none",
//                                       padding: "2px 8px",
//                                       minHeight: "24px",
//                                       borderRadius: "4px",
//                                       "&:hover": {
//                                         bgcolor: "rgba(59, 130, 246, 0.1)"
//                                       }
//                                     }}
//                                     onClick={() => handleViewBookingDetails(booking)}
//                                   >
//                                     View
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </Paper>
//                     </Box>
//                   </>
//                 )}

//                 <Divider sx={{ 
//                   borderColor: "#334155", 
//                   mb: "24px" 
//                 }} />

//                 {/* ACTIONS */}
//                 <Box sx={{ display: "flex", gap: "16px" }}>
//                   <Button
//                     fullWidth
//                     variant="contained"
//                     startIcon={<Edit sx={{ fontSize: "18px" }} />}
//                     sx={{
//                       background: "#D6242F",
//                       height: "40px",
//                       fontSize: "14px",
//                       fontWeight: 500,
//                       textTransform: "none",
//                       borderRadius: "6px",
//                       "&:hover": { 
//                         background: "#B91C1C",
//                         boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                       },
//                       boxShadow: "none"
//                     }}
//                     onClick={() => {
//                       setOpenUserDetails(false);
//                       setOpenEditUser(true);
//                     }}
//                   >
//                     Edit User
//                   </Button>
//                 </Box>
//               </>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* BOOKING HISTORY MODAL */}
//         <Dialog
//           open={openBookingHistory}
//           onClose={() => setOpenBookingHistory(false)}
//           maxWidth="lg"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               maxWidth: "1000px"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Booking History
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenBookingHistory(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             {selectedUser && selectedUser.bookingHistory && (
//               <Paper sx={{ 
//                 bgcolor: "#0F172A", 
//                 borderRadius: "8px",
//                 border: "1px solid #334155",
//                 overflow: "hidden" 
//               }}>
//                 <Table>
//                   <TableHead>
//                     <TableRow sx={{ 
//                       borderBottom: "1px solid #334155",
//                       "& th": { 
//                         borderBottom: "1px solid #334155" 
//                       }
//                     }}>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         pl: "24px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Booking ID
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Technician
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Service
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Sub-Branch
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Booking Date
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Status
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: "#94A3B8", 
//                         fontWeight: 600, 
//                         fontSize: "14px",
//                         py: "16px",
//                         pr: "24px",
//                         borderBottom: "1px solid #334155"
//                       }}>
//                         Action
//                       </TableCell>
//                     </TableRow>
//                   </TableHead>

//                   <TableBody>
//                     {selectedUser.bookingHistory.map((booking) => (
//                       <TableRow key={booking.id} hover sx={{ 
//                         borderBottom: "1px solid #334155",
//                         "&:hover": { 
//                           bgcolor: "#1E293B" 
//                         },
//                         "&:last-child td": {
//                           borderBottom: "none"
//                         }
//                       }}>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           pl: "24px",
//                           fontSize: "14px",
//                           color: "#E2E8F0"
//                         }}>
//                           {booking.id}
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           fontSize: "14px",
//                           color: "#E2E8F0"
//                         }}>
//                           {booking.technician}
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           fontSize: "14px",
//                           color: "#E2E8F0"
//                         }}>
//                           {booking.service}
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           fontSize: "14px",
//                           color: "#E2E8F0"
//                         }}>
//                           {booking.subBranch}
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           fontSize: "14px",
//                           color: "#E2E8F0"
//                         }}>
//                           {booking.bookingDate}
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px"
//                         }}>
//                           <Chip
//                             label={booking.status}
//                             size="small"
//                             sx={{
//                               bgcolor: bookingStatusColor[booking.status]?.bg,
//                               color: bookingStatusColor[booking.status]?.text,
//                               fontWeight: 500,
//                               fontSize: "12px",
//                               height: "24px",
//                               borderRadius: "4px",
//                               "& .MuiChip-label": {
//                                 px: "8px"
//                               }
//                             }}
//                           />
//                         </TableCell>
//                         <TableCell sx={{ 
//                           borderColor: "#334155", 
//                           py: "16px",
//                           pr: "24px"
//                         }}>
//                           <Button
//                             size="small"
//                             sx={{ 
//                               color: "#3B82F6", 
//                               fontSize: "13px",
//                               fontWeight: 500,
//                               textTransform: "none",
//                               padding: "4px 12px",
//                               minHeight: "28px",
//                               borderRadius: "4px",
//                               "&:hover": {
//                                 bgcolor: "rgba(59, 130, 246, 0.1)"
//                               }
//                             }}
//                             onClick={() => {
//                               setOpenBookingHistory(false);
//                               handleViewBookingDetails(booking);
//                             }}
//                           >
//                             View Details
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </Paper>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* BOOKING DETAILS MODAL */}
//         <Dialog
//           open={openBookingDetails}
//           onClose={() => setOpenBookingDetails(false)}
//           maxWidth="md"
//           fullWidth
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               maxWidth: "600px"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Booking Details
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenBookingDetails(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             {selectedBooking && selectedBooking.details && (
//               <>
//                 <Typography sx={{ 
//                   fontSize: "16px", 
//                   fontWeight: 600, 
//                   color: "#FFFFFF",
//                   mb: "16px"
//                 }}>
//                   Booking ID: {selectedBooking.details.bookingId}
//                 </Typography>

//                 <Paper sx={{ 
//                   p: "24px", 
//                   bgcolor: "#0F172A", 
//                   borderRadius: "8px",
//                   border: "1px solid #334155", 
//                   mb: "24px" 
//                 }}>
//                   <Typography sx={{ 
//                     color: "#94A3B8", 
//                     fontSize: "12px", 
//                     mb: "4px"
//                   }}>
//                     Booking Date
//                   </Typography>
//                   <Typography sx={{ 
//                     fontWeight: 500, 
//                     fontSize: "14px",
//                     color: "#FFFFFF",
//                     mb: "16px"
//                   }}>
//                     {selectedBooking.details.date}
//                   </Typography>

//                   <Typography sx={{ 
//                     color: "#94A3B8", 
//                     fontSize: "12px", 
//                     mb: "4px"
//                   }}>
//                     Service Type
//                   </Typography>
//                   <Typography sx={{ 
//                     fontWeight: 500, 
//                     fontSize: "14px",
//                     color: "#FFFFFF",
//                     mb: "16px"
//                   }}>
//                     {selectedBooking.details.serviceType}
//                   </Typography>

//                   <Typography sx={{ 
//                     color: "#94A3B8", 
//                     fontSize: "12px", 
//                     mb: "4px"
//                   }}>
//                     Total Amount
//                   </Typography>
//                   <Typography sx={{ 
//                     fontSize: "20px", 
//                     fontWeight: 600, 
//                     color: "#D6242F", 
//                     mb: "16px"
//                   }}>
//                     {selectedBooking.details.amount}
//                   </Typography>

//                   <Divider sx={{ 
//                     borderColor: "#334155", 
//                     my: "16px" 
//                   }} />

//                   <Typography sx={{ 
//                     fontSize: "14px", 
//                     fontWeight: 600, 
//                     color: "#FFFFFF",
//                     mb: "12px"
//                   }}>
//                     Service Items
//                   </Typography>

//                   <Table sx={{ mb: "16px" }}>
//                     <TableHead>
//                       <TableRow>
//                         <TableCell sx={{ 
//                           color: "#94A3B8", 
//                           fontSize: "12px",
//                           py: "8px",
//                           pl: 0,
//                           borderColor: "#334155"
//                         }}>
//                           Name
//                         </TableCell>
//                         <TableCell sx={{ 
//                           color: "#94A3B8", 
//                           fontSize: "12px",
//                           py: "8px",
//                           borderColor: "#334155"
//                         }}>
//                           Quantity
//                         </TableCell>
//                         <TableCell sx={{ 
//                           color: "#94A3B8", 
//                           fontSize: "12px",
//                           py: "8px",
//                           borderColor: "#334155"
//                         }}>
//                           Unit Price
//                         </TableCell>
//                         <TableCell sx={{ 
//                           color: "#94A3B8", 
//                           fontSize: "12px",
//                           py: "8px",
//                           pr: 0,
//                           borderColor: "#334155"
//                         }}>
//                           Total
//                         </TableCell>
//                       </TableRow>
//                     </TableHead>

//                     <TableBody>
//                       {selectedBooking.details.items.map((item, index) => (
//                         <TableRow key={index}>
//                           <TableCell sx={{ 
//                             borderColor: "#334155", 
//                             py: "8px",
//                             pl: 0,
//                             fontSize: "12px",
//                             color: "#E2E8F0"
//                           }}>
//                             {item.name}
//                           </TableCell>
//                           <TableCell sx={{ 
//                             borderColor: "#334155", 
//                             py: "8px",
//                             fontSize: "12px",
//                             color: "#E2E8F0"
//                           }}>
//                             {item.quantity}
//                           </TableCell>
//                           <TableCell sx={{ 
//                             borderColor: "#334155", 
//                             py: "8px",
//                             fontSize: "12px",
//                             color: "#E2E8F0"
//                           }}>
//                             ₹{item.price}
//                           </TableCell>
//                           <TableCell sx={{ 
//                             borderColor: "#334155", 
//                             py: "8px",
//                             pr: 0,
//                             fontSize: "12px",
//                             color: "#E2E8F0"
//                           }}>
//                             ₹{item.total}
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>

//                   <Divider sx={{ 
//                     borderColor: "#334155", 
//                     my: "16px" 
//                   }} />

//                   <Grid container spacing={3}>
//                     <Grid item xs={12} md={6}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         AC Type
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedBooking.details.acType}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Capacity
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedBooking.details.capacity}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Invoice Number
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedBooking.details.invoice}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Rating
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedBooking.details.rating}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} md={6}>
//                       <Typography sx={{ 
//                         color: "#94A3B8", 
//                         fontSize: "12px", 
//                         mb: "4px"
//                       }}>
//                         Number of Visits
//                       </Typography>
//                       <Typography sx={{ 
//                         fontWeight: 500, 
//                         fontSize: "14px",
//                         color: "#FFFFFF"
//                       }}>
//                         {selectedBooking.details.numberOfVisits}
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Paper>
//               </>
//             )}
//           </DialogContent>
//         </Dialog>

//         {/* ADD ADDRESS MODAL */}
//         <Dialog
//           open={openAddAddress}
//           onClose={() => setOpenAddAddress(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               width: "480px",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               mx: "auto"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Add Address
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenAddAddress(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             <FormControl fullWidth sx={{ mb: 3 }}>
//               <FormLabel sx={{ 
//                 color: "#94A3B8", 
//                 mb: "8px",
//                 fontSize: "12px",
//                 fontWeight: 500
//               }}>
//                 Address Type
//               </FormLabel>
//               <RadioGroup
//                 row
//                 value={addressType}
//                 onChange={(e) => {
//                   setAddressType(e.target.value);
//                   setNewAddress({ ...newAddress, type: e.target.value });
//                 }}
//                 sx={{ gap: "24px" }}
//               >
//                 <FormControlLabel 
//                   value="Home" 
//                   control={
//                     <Radio sx={{ 
//                       color: "#64748B", 
//                       '&.Mui-checked': { 
//                         color: "#D6242F" 
//                       },
//                       padding: "4px"
//                     }} />
//                   } 
//                   label={
//                     <Typography sx={{ 
//                       fontSize: "14px",
//                       color: "#FFFFFF"
//                     }}>
//                       Home
//                     </Typography>
//                   }
//                 />
//                 <FormControlLabel 
//                   value="Office" 
//                   control={
//                     <Radio sx={{ 
//                       color: "#64748B", 
//                       '&.Mui-checked': { 
//                         color: "#D6242F" 
//                       },
//                       padding: "4px"
//                     }} />
//                   } 
//                   label={
//                     <Typography sx={{ 
//                       fontSize: "14px",
//                       color: "#FFFFFF"
//                     }}>
//                       Office
//                     </Typography>
//                   }
//                 />
//               </RadioGroup>
//             </FormControl>

//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address"
//                   value={newAddress.address}
//                   onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   value={newAddress.city}
//                   onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   value={newAddress.state}
//                   onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Zip Code"
//                   value={newAddress.zipCode}
//                   onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//             </Grid>
//           </DialogContent>

//           <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "6px",
//                 "&:hover": { 
//                   bgcolor: "#B91C1C",
//                   boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                 },
//                 boxShadow: "none"
//               }}
//               onClick={handleAddAddress}
//             >
//               Add Address
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* EDIT USER MODAL */}
//         <Dialog
//           open={openEditUser}
//           onClose={() => setOpenEditUser(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               width: "480px",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               mx: "auto"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Edit User
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenEditUser(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   defaultValue={selectedUser?.fullName || selectedUser?.name}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   defaultValue={selectedUser?.contact}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Email Address"
//                   defaultValue={selectedUser?.email}
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <FormLabel sx={{ 
//                     color: "#94A3B8", 
//                     mb: "8px",
//                     fontSize: "12px",
//                     fontWeight: 500
//                   }}>
//                     Customer Type
//                   </FormLabel>
//                   <Select
//                     defaultValue={selectedUser?.type}
//                     sx={{
//                       color: "#FFFFFF",
//                       bgcolor: "#0F172A",
//                       fontSize: "14px",
//                       borderRadius: "6px",
//                       "& .MuiOutlinedInput-notchedOutline": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover .MuiOutlinedInput-notchedOutline": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
//                         borderColor: "#D6242F"
//                       },
//                       "& .MuiSelect-icon": {
//                         color: "#64748B"
//                       }
//                     }}
//                   >
//                     <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
//                     <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
//                     <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
//                     <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>

//           <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "6px",
//                 "&:hover": { 
//                   bgcolor: "#B91C1C",
//                   boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                 },
//                 boxShadow: "none"
//               }}
//               onClick={() => setOpenEditUser(false)}
//             >
//               Update User
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* CREATE USER MODAL */}
//         <Dialog
//           open={openCreateUser}
//           onClose={() => setOpenCreateUser(false)}
//           PaperProps={{
//             sx: { 
//               bgcolor: "#1E293B", 
//               color: "#fff",
//               borderRadius: "8px",
//               border: "1px solid #334155",
//               width: "480px",
//               boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
//               mx: "auto"
//             },
//           }}
//         >
//           <DialogTitle sx={{ 
//             borderBottom: "1px solid #334155", 
//             pb: "16px",
//             pt: "24px",
//             px: "24px",
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center" 
//           }}>
//             <Typography sx={{ 
//               fontWeight: 600, 
//               fontSize: "18px",
//               color: "#FFFFFF"
//             }}>
//               Create User
//             </Typography>
//             <IconButton 
//               onClick={() => setOpenCreateUser(false)} 
//               size="small" 
//               sx={{ 
//                 color: "#94A3B8",
//                 "&:hover": {
//                   color: "#FFFFFF",
//                   bgcolor: "rgba(255, 255, 255, 0.1)"
//                 }
//               }}
//             >
//               <Close sx={{ fontSize: "20px" }} />
//             </IconButton>
//           </DialogTitle>

//           <DialogContent sx={{ py: "24px", px: "24px" }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Contact Number"
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Email Address"
//                   sx={{
//                     "& .MuiInputLabel-root": { 
//                       color: "#94A3B8",
//                       fontSize: "14px"
//                     },
//                     "& .MuiOutlinedInput-root": {
//                       color: "#FFFFFF",
//                       fontSize: "14px",
//                       "& fieldset": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover fieldset": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused fieldset": {
//                         borderColor: "#D6242F"
//                       }
//                     },
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <FormControl fullWidth>
//                   <FormLabel sx={{ 
//                     color: "#94A3B8", 
//                     mb: "8px",
//                     fontSize: "12px",
//                     fontWeight: 500
//                   }}>
//                     Customer Type
//                   </FormLabel>
//                   <Select
//                     defaultValue="Retail"
//                     sx={{
//                       color: "#FFFFFF",
//                       bgcolor: "#0F172A",
//                       fontSize: "14px",
//                       borderRadius: "6px",
//                       "& .MuiOutlinedInput-notchedOutline": { 
//                         borderColor: "#334155",
//                         borderWidth: "1px"
//                       },
//                       "&:hover .MuiOutlinedInput-notchedOutline": { 
//                         borderColor: "#475569" 
//                       },
//                       "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
//                         borderColor: "#D6242F"
//                       },
//                       "& .MuiSelect-icon": {
//                         color: "#64748B"
//                       }
//                     }}
//                   >
//                     <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
//                     <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
//                     <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
//                     <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </DialogContent>

//           <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ 
//                 bgcolor: "#D6242F", 
//                 height: "40px",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 textTransform: "none",
//                 borderRadius: "6px",
//                 "&:hover": { 
//                   bgcolor: "#B91C1C",
//                   boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
//                 },
//                 boxShadow: "none"
//               }}
//               onClick={() => setOpenCreateUser(false)}
//             >
//               Create User
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </Box>
//   );
// };

// export default UserPage;


import React, { useState } from "react";
import {
    Box,
    Typography,
    Button,
    TextField,
    InputAdornment,
    IconButton,
    Avatar,
    Chip,
    Card,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    Grid,
    Paper,
    Select,
    MenuItem,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    Divider,
    Tabs,
    Tab,
    Pagination,
    PaginationItem,
    Stack,
} from "@mui/material";
import {
    Search,
    Add,
    Edit,
    Delete,
    Visibility,
    Download,
    FilterList,
    Close,
    // Home,
    // Business,
    // History,
    ArrowBack,
    ArrowForward,
} from "@mui/icons-material";
import Sidebar from "../organisms/Sidebar";

// Mock data matching your image
const users = [
    {
        id: 1,
        name: "Arlene McCoy",
        contact: "(229) 555-0109",
        type: "Retail",
        email: "sara.cruz@example.com",
        date: "Mon, 30 Dec, 04:23 pm",
        status: "Disable",
        avatar: "#FF6B6B",
        fullName: "Arlene McCoy",
        customerType: "Retail",
    },
    {
        id: 2,
        name: "Jane Cooper",
        contact: "(907) 555-0101",
        type: "SME",
        email: "sara.cruz@example.com",
        date: "Sun, 29 Dec, 12:21 pm",
        status: "Disable",
        avatar: "#4ECDC4",
        fullName: "Jane Cooper",
        customerType: "SME",
    },
    {
        id: 3,
        name: "Bessie Cooper",
        contact: "(907) 555-0101",
        type: "HNI",
        email: "sara.cruz@example.com",
        date: "Thu, 26 Dec, 03:26 pm",
        status: "Disable",
        avatar: "#FFD166",
        fullName: "Bessie Cooper",
        customerType: "HNI",
    },
    {
        id: 4,
        name: "Esther Howard",
        contact: "(209) 555-0104",
        type: "Large Scale",
        email: "felicia.reid@example.com",
        date: "Sun, 29 Dec, 12:21 pm",
        status: "Disable",
        avatar: "#9D4EDD",
        fullName: "Esther Howard",
        customerType: "Large Scale",
    },
    {
        id: 5,
        name: "Dianne Russell",
        contact: "(209) 555-0104",
        type: "Large Scale",
        email: "felicia.reid@example.com",
        date: "Thu, 26 Dec, 03:26 pm",
        status: "Disable",
        avatar: "#118AB2",
        fullName: "Dianne Russell",
        customerType: "Large Scale",
    },
    {
        id: 6,
        name: "Jerome Bell",
        contact: "(505) 555-0125",
        type: "Large Scale",
        email: "felicia.reid@example.com",
        date: "Thu, 26 Dec, 03:26 pm",
        status: "Disable",
        avatar: "#06D6A0",
        fullName: "Jerome Bell",
        customerType: "Large Scale",
    },
    // Additional data to show pagination
    {
        id: 7,
        name: "Robert Fox",
        contact: "(201) 555-0124",
        type: "Retail",
        email: "robert.fox@example.com",
        date: "Wed, 25 Dec, 10:15 am",
        status: "Active",
        avatar: "#9D4EDD",
        fullName: "Robert Fox",
        customerType: "Retail",
    },
    {
        id: 8,
        name: "Jacob Jones",
        contact: "(208) 555-0112",
        type: "SME",
        email: "jacob.jones@example.com",
        date: "Tue, 24 Dec, 05:42 pm",
        status: "Active",
        avatar: "#118AB2",
        fullName: "Jacob Jones",
        customerType: "SME",
    },
    {
        id: 9,
        name: "Jenny Wilson",
        contact: "(480) 555-0103",
        type: "HNI",
        email: "jenny.wilson@example.com",
        date: "Mon, 23 Dec, 09:30 am",
        status: "Disable",
        avatar: "#06D6A0",
        fullName: "Jenny Wilson",
        customerType: "HNI",
    },
    {
        id: 10,
        name: "John Doe",
        contact: "(312) 555-0199",
        type: "Large Scale",
        email: "john.doe@example.com",
        date: "Sat, 21 Dec, 02:15 pm",
        status: "Active",
        avatar: "#FF6B6B",
        fullName: "John Doe",
        customerType: "Large Scale",
    },
    {
        id: 11,
        name: "Sarah Smith",
        contact: "(415) 555-0167",
        type: "Retail",
        email: "sarah.smith@example.com",
        date: "Fri, 20 Dec, 11:45 am",
        status: "Active",
        avatar: "#4ECDC4",
        fullName: "Sarah Smith",
        customerType: "Retail",
    },
    {
        id: 12,
        name: "Michael Brown",
        contact: "(617) 555-0188",
        type: "SME",
        email: "michael.brown@example.com",
        date: "Thu, 19 Dec, 03:30 pm",
        status: "Disable",
        avatar: "#FFD166",
        fullName: "Michael Brown",
        customerType: "SME",
    },
];

const UserPage = () => {
    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);
    const [openDisable, setOpenDisable] = useState(false);
    const [openAddAddress, setOpenAddAddress] = useState(false);
    const [openEditUser, setOpenEditUser] = useState(false);
    const [openCreateUser, setOpenCreateUser] = useState(false);
    const [openUserDetails, setOpenUserDetails] = useState(false);
    //const [openBookingHistory, setOpenBookingHistory] = useState(false);
    //const [openBookingDetails, setOpenBookingDetails] = useState(false);
    //const [selectedBooking, setSelectedBooking] = useState(null);
    const [addressType, setAddressType] = useState("Home");
    const [tabValue, setTabValue] = useState(0);
    const [filterType, setFilterType] = useState("all");

    // Pagination state
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const [newAddress, setNewAddress] = useState({
        type: "Home",
        address: "",
        city: "",
        state: "",
        zipCode: "",
    });

    const typeColor = {
        HNI: "#FFE4E6",
        SME: "#E6F4FF",
        Retail: "#F0F9FF",
        "Large Scale": "#F0F0F0",
    };

    const typeTextColor = {
        HNI: "#BE123C",
        SME: "#0369A1",
        Retail: "#0C4A6E",
        "Large Scale": "#374151",
    };

    const statusColor = {
        Active: "#10B981",
        Disable: "#EF4444",
    };

    const statusBgColor = {
        Active: "rgba(16, 185, 129, 0.1)",
        Disable: "rgba(239, 68, 68, 0.1)",
    };

    const initials = (name) =>
        name
            .split(" ")
            .map((n) => n[0])
            .join("");

    // Filter users based on search, type, and tab
    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.contact.includes(search);

        const matchesType = filterType === "all" || user.type === filterType;

        const matchesTab =
            tabValue === 0 ? true :
                tabValue === 1 ? user.status === "Active" :
                    tabValue === 2 ? user.status === "Disable" :
                        true;

        return matchesSearch && matchesType && matchesTab;
    });

    // Pagination calculations
    const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(1);
    };

    const handleAddAddress = () => {
        if (selectedUser) {
            const updatedAddresses = [...selectedUser.addresses, {
                id: selectedUser.addresses.length + 1,
                type: newAddress.type,
                address: `${newAddress.address}, ${newAddress.city}, ${newAddress.state} ${newAddress.zipCode}`,
                isPrimary: false,
            }];

            setSelectedUser({
                ...selectedUser,
                addresses: updatedAddresses,
            });

            setNewAddress({
                type: "Home",
                address: "",
                city: "",
                state: "",
                zipCode: "",
            });
            setOpenAddAddress(false);
        }
    };

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0F172A" }}>
            {/* SIDEBAR */}
            <Sidebar />

            {/* MAIN CONTENT */}
            <Box sx={{
                flex: 1,
                p: "24px 32px",
                overflow: "auto",
            }}>
                {/* HEADER SECTION */}
                <Box sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}>
                    <Typography sx={{
                        fontSize: "24px",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        lineHeight: "32px"
                    }}>
                        User
                    </Typography>

                    <Box sx={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        <TextField
                            placeholder="Search"
                            size="small"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            sx={{
                                width: "240px",
                                "& .MuiInputBase-root": {
                                    color: "#FFFFFF",
                                    bgcolor: "#1E293B",
                                    borderRadius: "8px",
                                    height: "40px",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#334155",
                                    borderWidth: "1px"
                                },
                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#475569"
                                },
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start" sx={{ marginRight: "8px" }}>
                                        <Search sx={{ color: "#64748B", fontSize: "20px" }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            variant="outlined"
                            startIcon={<Download sx={{ fontSize: "18px" }} />}
                            sx={{
                                color: "#FFFFFF",
                                borderColor: "#334155",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "8px",
                                padding: "8px 16px",
                                minWidth: "auto",
                                "&:hover": {
                                    borderColor: "#475569",
                                    bgcolor: "rgba(255, 255, 255, 0.05)"
                                }
                            }}
                        >
                            Export
                        </Button>

                        <Button
                            variant="outlined"
                            startIcon={<FilterList sx={{ fontSize: "18px" }} />}
                            sx={{
                                color: "#FFFFFF",
                                borderColor: "#334155",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "8px",
                                padding: "8px 16px",
                                minWidth: "auto",
                                "&:hover": {
                                    borderColor: "#475569",
                                    bgcolor: "rgba(255, 255, 255, 0.05)"
                                }
                            }}
                        >
                            Filter
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<Add sx={{ fontSize: "18px" }} />}
                            sx={{
                                background: "#D6242F",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "8px",
                                padding: "8px 16px",
                                minWidth: "auto",
                                "&:hover": {
                                    background: "#B91C1C",
                                    boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
                                },
                                boxShadow: "none"
                            }}
                            onClick={() => setOpenCreateUser(true)}
                        >
                            Create User
                        </Button>
                    </Box>
                </Box>

                {/* FILTER BAR */}
                <Paper
                    sx={{
                        p: "16px",
                        mb: "24px",
                        bgcolor: "#1E293B",
                        borderRadius: "8px",
                        border: "1px solid #334155",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Box sx={{ display: "flex", gap: "16px", alignItems: "center" }}>
                        <Tabs
                            value={tabValue}
                            onChange={(e, newValue) => {
                                setTabValue(newValue);
                                setPage(1); // Reset to first page when tab changes
                            }}
                            sx={{
                                minHeight: "36px",
                                "& .MuiTab-root": {
                                    color: "#94A3B8",
                                    minHeight: "36px",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    textTransform: "none",
                                    padding: "6px 12px",
                                    minWidth: "auto",
                                    marginRight: "20px",
                                    "&:last-child": {
                                        marginRight: 0
                                    }
                                },
                                "& .Mui-selected": {
                                    color: "#FFFFFF",
                                    fontWeight: 600
                                },
                                "& .MuiTabs-indicator": {
                                    bgcolor: "#D6242F",
                                    height: "2px"
                                },
                            }}
                        >
                            <Tab label="All Users" />
                            <Tab label="Active" />
                            <Tab label="Inactive" />
                            <Tab label="Top Rated" />
                        </Tabs>

                        <FormControl size="small" sx={{ minWidth: "160px" }}>
                            <Select
                                value={filterType}
                                onChange={(e) => {
                                    setFilterType(e.target.value);
                                    setPage(1); // Reset to first page when filter changes
                                }}
                                sx={{
                                    color: "#FFFFFF",
                                    bgcolor: "#0F172A",
                                    height: "36px",
                                    fontSize: "14px",
                                    borderRadius: "6px",
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#334155",
                                        borderWidth: "1px"
                                    },
                                    "&:hover .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#475569"
                                    },
                                    "& .MuiSelect-icon": {
                                        color: "#64748B"
                                    }
                                }}
                            >
                                <MenuItem value="all" sx={{ fontSize: "14px" }}>All Types</MenuItem>
                                <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
                                <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
                                <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
                                <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    {/* Rows per page selector */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <Typography sx={{ fontSize: "14px", color: "#94A3B8" }}>
                            Show:
                        </Typography>
                        <Select
                            size="small"
                            value={rowsPerPage}
                            onChange={handleRowsPerPageChange}
                            sx={{
                                color: "#FFFFFF",
                                bgcolor: "#0F172A",
                                height: "36px",
                                fontSize: "14px",
                                borderRadius: "6px",
                                minWidth: "80px",
                                "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#334155",
                                    borderWidth: "1px"
                                },
                                "&:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#475569"
                                },
                                "& .MuiSelect-icon": {
                                    color: "#64748B"
                                }
                            }}
                        >
                            <MenuItem value={5} sx={{ fontSize: "14px" }}>5</MenuItem>
                            <MenuItem value={10} sx={{ fontSize: "14px" }}>10</MenuItem>
                            <MenuItem value={25} sx={{ fontSize: "14px" }}>25</MenuItem>
                            <MenuItem value={50} sx={{ fontSize: "14px" }}>50</MenuItem>
                        </Select>
                    </Box>
                </Paper>

                {/* USER TABLE */}
                <Card sx={{
                    bgcolor: "#1E293B",
                    borderRadius: "8px",
                    border: "1px solid #334155",
                    color: "#fff",
                    overflow: "hidden",
                    boxShadow: "none",
                    mb: 3,
                }}>
                    <Box sx={{
                        p: "20px 24px",
                        borderBottom: "1px solid #334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                        <Typography sx={{
                            fontSize: "18px",
                            fontWeight: 600,
                            color: "#FFFFFF",
                            lineHeight: "28px"
                        }}>
                            User List
                        </Typography>

                        <Typography sx={{
                            fontSize: "14px",
                            color: "#94A3B8",
                        }}>
                            Showing {startIndex + 1}-{Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} users
                        </Typography>
                    </Box>

                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow sx={{
                                borderBottom: "1px solid #334155",
                                "& th": {
                                    borderBottom: "1px solid #334155",
                                    whiteSpace: "nowrap"
                                }
                            }}>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    pl: "24px",
                                    width: "20%"
                                }}>
                                    Name
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    width: "15%"
                                }}>
                                    Contact Number
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    width: "15%"
                                }}>
                                    Type
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    width: "20%"
                                }}>
                                    Email Address
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    width: "15%"
                                }}>
                                    Registration Date
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    width: "10%"
                                }}>
                                    Status
                                </TableCell>
                                <TableCell sx={{
                                    color: "#94A3B8",
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    py: "16px",
                                    pr: "24px",
                                    width: "5%",
                                    textAlign: "center"
                                }}>
                                    Action
                                </TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {paginatedUsers.length > 0 ? (
                                paginatedUsers.map((user) => (
                                    <TableRow
                                        key={user.id}
                                        hover
                                        sx={{
                                            "&:hover": { bgcolor: "#2D3748" },
                                            borderBottom: "1px solid #334155",
                                            "&:last-child td": {
                                                borderBottom: "none"
                                            }
                                        }}
                                    >
                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px",
                                            pl: "24px"
                                        }}>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                                <Avatar sx={{
                                                    bgcolor: user.avatar,
                                                    width: 32,
                                                    height: 32,
                                                    fontSize: "12px",
                                                    fontWeight: 500
                                                }}>
                                                    {initials(user.name)}
                                                </Avatar>
                                                <Typography sx={{
                                                    fontWeight: 500,
                                                    fontSize: "14px",
                                                    color: "#FFFFFF"
                                                }}>
                                                    {user.name}
                                                </Typography>
                                            </Box>
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px"
                                        }}>
                                            <Typography sx={{
                                                fontSize: "14px",
                                                color: "#E2E8F0"
                                            }}>
                                                {user.contact}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px"
                                        }}>
                                            <Chip
                                                label={user.type}
                                                size="small"
                                                sx={{
                                                    bgcolor: typeColor[user.type],
                                                    color: typeTextColor[user.type],
                                                    fontWeight: 500,
                                                    fontSize: "12px",
                                                    height: "24px",
                                                    borderRadius: "4px",
                                                    "& .MuiChip-label": {
                                                        px: "8px"
                                                    }
                                                }}
                                            />
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px"
                                        }}>
                                            <Typography sx={{
                                                fontSize: "14px",
                                                color: "#E2E8F0"
                                            }}>
                                                {user.email}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px"
                                        }}>
                                            <Typography sx={{
                                                fontSize: "14px",
                                                color: "#E2E8F0"
                                            }}>
                                                {user.date}
                                            </Typography>
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px"
                                        }}>
                                            <Chip
                                                label={user.status.toUpperCase()}
                                                size="small"
                                                sx={{
                                                    bgcolor: statusBgColor[user.status],
                                                    color: statusColor[user.status],
                                                    fontWeight: 500,
                                                    fontSize: "12px",
                                                    height: "24px",
                                                    borderRadius: "4px",
                                                    border: `1px solid ${statusColor[user.status]}`,
                                                    "& .MuiChip-label": {
                                                        px: "8px"
                                                    }
                                                }}
                                            />
                                        </TableCell>

                                        <TableCell sx={{
                                            borderBottom: "1px solid #334155",
                                            py: "16px",
                                            pr: "24px"
                                        }}>
                                            <Box sx={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        color: "#94A3B8",
                                                        width: "32px",
                                                        height: "32px",
                                                        borderRadius: "4px",
                                                        "&:hover": {
                                                            color: "#3B82F6",
                                                            bgcolor: "rgba(59, 130, 246, 0.1)"
                                                        },
                                                    }}
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setOpenUserDetails(true);
                                                    }}
                                                >
                                                    <Visibility sx={{ fontSize: "16px" }} />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        color: "#94A3B8",
                                                        width: "32px",
                                                        height: "32px",
                                                        borderRadius: "4px",
                                                        "&:hover": {
                                                            color: "#10B981",
                                                            bgcolor: "rgba(16, 185, 129, 0.1)"
                                                        },
                                                    }}
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setOpenEditUser(true);
                                                    }}
                                                >
                                                    <Edit sx={{ fontSize: "16px" }} />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        color: "#94A3B8",
                                                        width: "32px",
                                                        height: "32px",
                                                        borderRadius: "4px",
                                                        "&:hover": {
                                                            color: "#EF4444",
                                                            bgcolor: "rgba(239, 68, 68, 0.1)"
                                                        },
                                                    }}
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setOpenDisable(true);
                                                    }}
                                                >
                                                    <Delete sx={{ fontSize: "16px" }} />
                                                </IconButton>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} sx={{
                                        textAlign: "center",
                                        py: "40px",
                                        borderBottom: "none"
                                    }}>
                                        <Typography sx={{
                                            color: "#94A3B8",
                                            fontSize: "16px"
                                        }}>
                                            No users found
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    {/* PAGINATION */}
                    {filteredUsers.length > 0 && (
                        <Box sx={{
                            p: "20px 24px",
                            borderTop: "1px solid #334155",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 2
                        }}>
                            <Typography sx={{
                                fontSize: "14px",
                                color: "#94A3B8",
                            }}>
                                Showing {startIndex + 1}-{Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} entries
                            </Typography>

                            <Stack spacing={2}>
                                <Pagination
                                    count={totalPages}
                                    page={page}
                                    onChange={handlePageChange}
                                    color="primary"
                                    shape="rounded"
                                    sx={{
                                        "& .MuiPaginationItem-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px",
                                            minWidth: "32px",
                                            height: "32px",
                                            "&:hover": {
                                                bgcolor: "#334155",
                                            },
                                            "&.Mui-selected": {
                                                bgcolor: "#D6242F",
                                                color: "#FFFFFF",
                                                "&:hover": {
                                                    bgcolor: "#B91C1C",
                                                }
                                            },
                                        },
                                        "& .MuiPaginationItem-ellipsis": {
                                            color: "#94A3B8",
                                        },
                                    }}
                                    renderItem={(item) => (
                                        <PaginationItem
                                            slots={{ previous: ArrowBack, next: ArrowForward }}
                                            {...item}
                                        />
                                    )}
                                />
                            </Stack>

                            {/* Page navigation buttons */}
                            <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    disabled={page === 1}
                                    onClick={() => setPage(page - 1)}
                                    sx={{
                                        color: "#94A3B8",
                                        borderColor: "#334155",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                        textTransform: "none",
                                        borderRadius: "6px",
                                        minWidth: "auto",
                                        padding: "6px 12px",
                                        "&:hover": {
                                            borderColor: "#475569",
                                            bgcolor: "rgba(255, 255, 255, 0.05)"
                                        },
                                        "&.Mui-disabled": {
                                            color: "#475569",
                                            borderColor: "#334155"
                                        }
                                    }}
                                    startIcon={<ArrowBack sx={{ fontSize: "18px" }} />}
                                >
                                    Previous
                                </Button>

                                <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .filter(p => p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1))
                                        .map((p, index, array) => (
                                            <React.Fragment key={p}>
                                                {index > 0 && array[index - 1] !== p - 1 && (
                                                    <Typography sx={{ color: "#94A3B8", px: 1 }}>...</Typography>
                                                )}
                                                <Button
                                                    size="small"
                                                    onClick={() => setPage(p)}
                                                    sx={{
                                                        minWidth: "32px",
                                                        height: "32px",
                                                        fontSize: "14px",
                                                        fontWeight: p === page ? 600 : 500,
                                                        color: p === page ? "#FFFFFF" : "#94A3B8",
                                                        bgcolor: p === page ? "#D6242F" : "transparent",
                                                        borderRadius: "6px",
                                                        "&:hover": {
                                                            bgcolor: p === page ? "#B91C1C" : "#334155",
                                                        }
                                                    }}
                                                >
                                                    {p}
                                                </Button>
                                            </React.Fragment>
                                        ))}
                                </Box>

                                <Button
                                    variant="outlined"
                                    size="small"
                                    disabled={page === totalPages}
                                    onClick={() => setPage(page + 1)}
                                    sx={{
                                        color: "#94A3B8",
                                        borderColor: "#334155",
                                        fontSize: "14px",
                                        fontWeight: 500,
                                        textTransform: "none",
                                        borderRadius: "6px",
                                        minWidth: "auto",
                                        padding: "6px 12px",
                                        "&:hover": {
                                            borderColor: "#475569",
                                            bgcolor: "rgba(255, 255, 255, 0.05)"
                                        },
                                        "&.Mui-disabled": {
                                            color: "#475569",
                                            borderColor: "#334155"
                                        }
                                    }}
                                    endIcon={<ArrowForward sx={{ fontSize: "18px" }} />}
                                >
                                    Next
                                </Button>
                            </Box>
                        </Box>
                    )}
                </Card>

                {/* MODALS - Keep all your existing modal code here */}
                {/* Disable User Modal */}
                <Dialog
                    open={openDisable}
                    onClose={() => setOpenDisable(false)}
                    PaperProps={{
                        sx: {
                            bgcolor: "#1E293B",
                            color: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #334155",
                            minWidth: "400px",
                            boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)"
                        },
                    }}
                >
                    <DialogTitle sx={{
                        borderBottom: "1px solid #334155",
                        pb: "16px",
                        pt: "24px",
                        px: "24px"
                    }}>
                        <Typography sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#FFFFFF"
                        }}>
                            Are you sure you want to disable this user?
                        </Typography>
                    </DialogTitle>
                    <DialogContent sx={{
                        py: "20px",
                        px: "24px"
                    }}>
                        <Typography sx={{
                            color: "#94A3B8",
                            textAlign: "center",
                            fontSize: "14px",
                            lineHeight: "20px"
                        }}>
                            Disabling this user will prevent them from accessing the system.
                        </Typography>
                    </DialogContent>
                    <DialogActions sx={{
                        px: "24px",
                        pb: "24px",
                        pt: 0,
                        gap: "12px"
                    }}>
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => setOpenDisable(false)}
                            sx={{
                                color: "#94A3B8",
                                borderColor: "#334155",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "6px",
                                "&:hover": {
                                    borderColor: "#475569",
                                    bgcolor: "rgba(255, 255, 255, 0.05)"
                                },
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{
                                bgcolor: "#D6242F",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "6px",
                                "&:hover": {
                                    bgcolor: "#B91C1C",
                                    boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
                                },
                                boxShadow: "none"
                            }}
                            onClick={() => setOpenDisable(false)}
                        >
                            Disable
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* USER DETAILS MODAL */}
                <Dialog
                    open={openUserDetails}
                    onClose={() => setOpenUserDetails(false)}
                    maxWidth="md"
                    fullWidth
                    PaperProps={{
                        sx: {
                            bgcolor: "#1E293B",
                            color: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #334155",
                            boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
                            maxWidth: "600px"
                        },
                    }}
                >
                    <DialogTitle sx={{
                        borderBottom: "1px solid #334155",
                        pb: "16px",
                        pt: "24px",
                        px: "24px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#FFFFFF"
                        }}>
                            User Details
                        </Typography>
                        <IconButton
                            onClick={() => setOpenUserDetails(false)}
                            size="small"
                            sx={{
                                color: "#94A3B8",
                                "&:hover": {
                                    color: "#FFFFFF",
                                    bgcolor: "rgba(255, 255, 255, 0.1)"
                                }
                            }}
                        >
                            <Close sx={{ fontSize: "20px" }} />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent sx={{ py: "24px", px: "24px" }}>
                        {selectedUser && (
                            <>
                                {/* PROFILE HEADER */}
                                <Box sx={{ textAlign: "center", mb: "24px" }}>
                                    <Avatar
                                        sx={{
                                            bgcolor: selectedUser.avatar,
                                            width: 80,
                                            height: 80,
                                            mx: "auto",
                                            mb: "16px",
                                            fontSize: "28px",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {initials(selectedUser.name)}
                                    </Avatar>
                                    <Typography sx={{
                                        fontSize: "20px",
                                        fontWeight: 600,
                                        color: "#FFFFFF",
                                        mb: "4px"
                                    }}>
                                        {selectedUser.fullName || selectedUser.name}
                                    </Typography>
                                    <Typography sx={{
                                        fontSize: "14px",
                                        color: "#94A3B8"
                                    }}>
                                        {selectedUser.email}
                                    </Typography>
                                </Box>

                                <Divider sx={{
                                    borderColor: "#334155",
                                    mb: "24px"
                                }} />

                                {/* USER INFO */}
                                <Grid container spacing={2} mb={3}>
                                    <Grid item xs={6}>
                                        <Paper sx={{
                                            p: "16px",
                                            bgcolor: "#0F172A",
                                            borderRadius: "8px",
                                            border: "1px solid #334155"
                                        }}>
                                            <Typography sx={{
                                                color: "#94A3B8",
                                                fontSize: "12px",
                                                mb: "4px"
                                            }}>
                                                Full Name
                                            </Typography>
                                            <Typography sx={{
                                                fontWeight: 500,
                                                fontSize: "14px",
                                                color: "#FFFFFF"
                                            }}>
                                                {selectedUser.fullName || selectedUser.name}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Paper sx={{
                                            p: "16px",
                                            bgcolor: "#0F172A",
                                            borderRadius: "8px",
                                            border: "1px solid #334155"
                                        }}>
                                            <Typography sx={{
                                                color: "#94A3B8",
                                                fontSize: "12px",
                                                mb: "4px"
                                            }}>
                                                Email Address
                                            </Typography>
                                            <Typography sx={{
                                                fontWeight: 500,
                                                fontSize: "14px",
                                                color: "#FFFFFF"
                                            }}>
                                                {selectedUser.email}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Paper sx={{
                                            p: "16px",
                                            bgcolor: "#0F172A",
                                            borderRadius: "8px",
                                            border: "1px solid #334155"
                                        }}>
                                            <Typography sx={{
                                                color: "#94A3B8",
                                                fontSize: "12px",
                                                mb: "4px"
                                            }}>
                                                Contact Number
                                            </Typography>
                                            <Typography sx={{
                                                fontWeight: 500,
                                                fontSize: "14px",
                                                color: "#FFFFFF"
                                            }}>
                                                {selectedUser.contact}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Paper sx={{
                                            p: "16px",
                                            bgcolor: "#0F172A",
                                            borderRadius: "8px",
                                            border: "1px solid #334155"
                                        }}>
                                            <Typography sx={{
                                                color: "#94A3B8",
                                                fontSize: "12px",
                                                mb: "4px"
                                            }}>
                                                Customer Type
                                            </Typography>
                                            <Chip
                                                label={selectedUser.customerType || selectedUser.type}
                                                sx={{
                                                    bgcolor: typeColor[selectedUser.type],
                                                    color: typeTextColor[selectedUser.type],
                                                    fontWeight: 500,
                                                    fontSize: "12px",
                                                    height: "24px",
                                                    mt: "4px",
                                                    borderRadius: "4px",
                                                    "& .MuiChip-label": {
                                                        px: "8px"
                                                    }
                                                }}
                                            />
                                        </Paper>
                                    </Grid>
                                </Grid>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                {/* ADD ADDRESS MODAL */}
                <Dialog
                    open={openAddAddress}
                    onClose={() => setOpenAddAddress(false)}
                    PaperProps={{
                        sx: {
                            bgcolor: "#1E293B",
                            color: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #334155",
                            width: "480px",
                            boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
                            mx: "auto"
                        },
                    }}
                >
                    <DialogTitle sx={{
                        borderBottom: "1px solid #334155",
                        pb: "16px",
                        pt: "24px",
                        px: "24px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#FFFFFF"
                        }}>
                            Add Address
                        </Typography>
                        <IconButton
                            onClick={() => setOpenAddAddress(false)}
                            size="small"
                            sx={{
                                color: "#94A3B8",
                                "&:hover": {
                                    color: "#FFFFFF",
                                    bgcolor: "rgba(255, 255, 255, 0.1)"
                                }
                            }}
                        >
                            <Close sx={{ fontSize: "20px" }} />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent sx={{ py: "24px", px: "24px" }}>
                        <FormControl fullWidth sx={{ mb: 3 }}>
                            <FormLabel sx={{
                                color: "#94A3B8",
                                mb: "8px",
                                fontSize: "12px",
                                fontWeight: 500
                            }}>
                                Address Type
                            </FormLabel>
                            <RadioGroup
                                row
                                value={addressType}
                                onChange={(e) => {
                                    setAddressType(e.target.value);
                                    setNewAddress({ ...newAddress, type: e.target.value });
                                }}
                                sx={{ gap: "24px" }}
                            >
                                <FormControlLabel
                                    value="Home"
                                    control={
                                        <Radio sx={{
                                            color: "#64748B",
                                            '&.Mui-checked': {
                                                color: "#D6242F"
                                            },
                                            padding: "4px"
                                        }} />
                                    }
                                    label={
                                        <Typography sx={{
                                            fontSize: "14px",
                                            color: "#FFFFFF"
                                        }}>
                                            Home
                                        </Typography>
                                    }
                                />
                                <FormControlLabel
                                    value="Office"
                                    control={
                                        <Radio sx={{
                                            color: "#64748B",
                                            '&.Mui-checked': {
                                                color: "#D6242F"
                                            },
                                            padding: "4px"
                                        }} />
                                    }
                                    label={
                                        <Typography sx={{
                                            fontSize: "14px",
                                            color: "#FFFFFF"
                                        }}>
                                            Office
                                        </Typography>
                                    }
                                />
                            </RadioGroup>
                        </FormControl>

                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Address"
                                    value={newAddress.address}
                                    onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField
                                    fullWidth
                                    label="City"
                                    value={newAddress.city}
                                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <TextField
                                    fullWidth
                                    label="State"
                                    value={newAddress.state}
                                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Zip Code"
                                    value={newAddress.zipCode}
                                    onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </DialogContent>

                    <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{
                                bgcolor: "#D6242F",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "6px",
                                "&:hover": {
                                    bgcolor: "#B91C1C",
                                    boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
                                },
                                boxShadow: "none"
                            }}
                            onClick={handleAddAddress}
                        >
                            Add Address
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* EDIT USER MODAL */}
                <Dialog
                    open={openEditUser}
                    onClose={() => setOpenEditUser(false)}
                    PaperProps={{
                        sx: {
                            bgcolor: "#1E293B",
                            color: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #334155",
                            width: "480px",
                            boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
                            mx: "auto"
                        },
                    }}
                >
                    <DialogTitle sx={{
                        borderBottom: "1px solid #334155",
                        pb: "16px",
                        pt: "24px",
                        px: "24px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#FFFFFF"
                        }}>
                            Edit User
                        </Typography>
                        <IconButton
                            onClick={() => setOpenEditUser(false)}
                            size="small"
                            sx={{
                                color: "#94A3B8",
                                "&:hover": {
                                    color: "#FFFFFF",
                                    bgcolor: "rgba(255, 255, 255, 0.1)"
                                }
                            }}
                        >
                            <Close sx={{ fontSize: "20px" }} />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent sx={{ py: "24px", px: "24px" }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    defaultValue={selectedUser?.fullName || selectedUser?.name}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Contact Number"
                                    defaultValue={selectedUser?.contact}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    defaultValue={selectedUser?.email}
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <FormLabel sx={{
                                        color: "#94A3B8",
                                        mb: "8px",
                                        fontSize: "12px",
                                        fontWeight: 500
                                    }}>
                                        Customer Type
                                    </FormLabel>
                                    <Select
                                        defaultValue={selectedUser?.type}
                                        sx={{
                                            color: "#FFFFFF",
                                            bgcolor: "#0F172A",
                                            fontSize: "14px",
                                            borderRadius: "6px",
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#D6242F"
                                            },
                                            "& .MuiSelect-icon": {
                                                color: "#64748B"
                                            }
                                        }}
                                    >
                                        <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
                                        <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
                                        <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
                                        <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </DialogContent>

                    <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{
                                bgcolor: "#D6242F",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "6px",
                                "&:hover": {
                                    bgcolor: "#B91C1C",
                                    boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
                                },
                                boxShadow: "none"
                            }}
                            onClick={() => setOpenEditUser(false)}
                        >
                            Update User
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* CREATE USER MODAL */}
                <Dialog
                    open={openCreateUser}
                    onClose={() => setOpenCreateUser(false)}
                    PaperProps={{
                        sx: {
                            bgcolor: "#1E293B",
                            color: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #334155",
                            width: "480px",
                            boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.32)",
                            mx: "auto"
                        },
                    }}
                >
                    <DialogTitle sx={{
                        borderBottom: "1px solid #334155",
                        pb: "16px",
                        pt: "24px",
                        px: "24px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#FFFFFF"
                        }}>
                            Create User
                        </Typography>
                        <IconButton
                            onClick={() => setOpenCreateUser(false)}
                            size="small"
                            sx={{
                                color: "#94A3B8",
                                "&:hover": {
                                    color: "#FFFFFF",
                                    bgcolor: "rgba(255, 255, 255, 0.1)"
                                }
                            }}
                        >
                            <Close sx={{ fontSize: "20px" }} />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent sx={{ py: "24px", px: "24px" }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Contact Number"
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    sx={{
                                        "& .MuiInputLabel-root": {
                                            color: "#94A3B8",
                                            fontSize: "14px"
                                        },
                                        "& .MuiOutlinedInput-root": {
                                            color: "#FFFFFF",
                                            fontSize: "14px",
                                            "& fieldset": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover fieldset": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused fieldset": {
                                                borderColor: "#D6242F"
                                            }
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <FormLabel sx={{
                                        color: "#94A3B8",
                                        mb: "8px",
                                        fontSize: "12px",
                                        fontWeight: 500
                                    }}>
                                        Customer Type
                                    </FormLabel>
                                    <Select
                                        defaultValue="Retail"
                                        sx={{
                                            color: "#FFFFFF",
                                            bgcolor: "#0F172A",
                                            fontSize: "14px",
                                            borderRadius: "6px",
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#334155",
                                                borderWidth: "1px"
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#475569"
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#D6242F"
                                            },
                                            "& .MuiSelect-icon": {
                                                color: "#64748B"
                                            }
                                        }}
                                    >
                                        <MenuItem value="Retail" sx={{ fontSize: "14px" }}>Retail</MenuItem>
                                        <MenuItem value="SME" sx={{ fontSize: "14px" }}>SME</MenuItem>
                                        <MenuItem value="HNI" sx={{ fontSize: "14px" }}>HNI</MenuItem>
                                        <MenuItem value="Large Scale" sx={{ fontSize: "14px" }}>Large Scale</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </DialogContent>

                    <DialogActions sx={{ px: "24px", pb: "24px", pt: 0 }}>
                        <Button
                            fullWidth
                            variant="contained"
                            sx={{
                                bgcolor: "#D6242F",
                                height: "40px",
                                fontSize: "14px",
                                fontWeight: 500,
                                textTransform: "none",
                                borderRadius: "6px",
                                "&:hover": {
                                    bgcolor: "#B91C1C",
                                    boxShadow: "0px 4px 12px rgba(214, 36, 47, 0.3)"
                                },
                                boxShadow: "none"
                            }}
                            onClick={() => setOpenCreateUser(false)}
                        >
                            Create User
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </Box>
    );
};

export default UserPage;
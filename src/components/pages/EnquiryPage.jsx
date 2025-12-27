// import React from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   IconButton,
//   TextField,
//   InputAdornment,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Paper,
//   Tabs,
//   Tab,
// } from "@mui/material";

// import SearchIcon from "@mui/icons-material/Search";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonIcon from "@mui/icons-material/Person";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// import DashboardTemplate from "../templates/DashboardTemplate";

// const tabStyle = {
//   color: "#fff",
//   textTransform: "none",
//   fontSize: 14,
//   fontWeight: 500,
// };

// const enquiryData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Darrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const EnquiryPage = () => {
//   return (
//     <DashboardTemplate>
//       <Box sx={{ p: 3 }}>
//         {/* Page Title */}
//         <Typography
//           sx={{
//             color: "#fff",
//             fontSize: 26,
//             fontWeight: 700,
//             mb: 3,
//           }}
//         >
//           Enquirers
//         </Typography>

//         {/* Top Bar */}
//         <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
//           {/* Tabs */}
//           <Tabs
//             value={0}
//             sx={{
//               "& .MuiTabs-indicator": { backgroundColor: "transparent" },
//             }}
//           >
//             <Tab label="All Enquirers" sx={{ ...tabStyle, background: "#E11D48", borderRadius: 8, px: 3 }} />
//             <Tab label="New Enquirers" sx={tabStyle} />
//             <Tab label="Technician Assigned" sx={tabStyle} />
//             <Tab label="In Progress" sx={tabStyle} />
//             <Tab label="Open Call" sx={tabStyle} />
//           </Tabs>

//           {/* Search + Add */}
//           <Box sx={{ display: "flex", gap: 2 }}>
//             <TextField
//               placeholder="Search anything"
//               size="small"
//               sx={{
//                 input: { color: "#fff" },
//                 background: "#0F172A",
//                 borderRadius: "8px",
//                 width: 260,
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <SearchIcon sx={{ color: "#64748B" }} />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Button
//               sx={{
//                 background: "#E11D48",
//                 textTransform: "none",
//                 color: "#fff",
//                 fontWeight: 600,
//                 px: 3,
//               }}
//             >
//               + Add Booking
//             </Button>
//           </Box>
//         </Box>

//         {/* Table */}
//         <Paper
//           sx={{
//             background: "#0F1724",
//             borderRadius: "12px",
//             overflow: "hidden",
//           }}
//         >
//           <Table>
//             <TableHead>
//               <TableRow sx={{ background: "#1E293B" }}>
//                 {[
//                   "Booking ID",
//                   "User Name",
//                   "Technician Name",
//                   "User Contact",
//                   "Booking Slot",
//                   "Status",
//                   "Action",
//                 ].map((h) => (
//                   <TableCell
//                     key={h}
//                     sx={{
//                       color: "#fff",
//                       fontWeight: 600,
//                       borderBottom: "1px solid #1E293B",
//                     }}
//                   >
//                     {h}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {enquiryData.map((item, index) => (
//                 <TableRow
//                   key={index}
//                   sx={{
//                     "&:hover": { background: "#1E293B50" },
//                     borderBottom: "1px solid #1E293B",
//                   }}
//                 >
//                   <TableCell sx={{ color: "#fff" }}>{item.bookingId}</TableCell>
//                   <TableCell sx={{ color: "#fff" }}>{item.userName}</TableCell>
//                   <TableCell sx={{ color: "#fff" }}>{item.technicianName}</TableCell>
//                   <TableCell sx={{ color: "#fff" }}>{item.userContact}</TableCell>
//                   <TableCell sx={{ color: "#fff" }}>{item.bookingSlot}</TableCell>
//                   <TableCell sx={{ color: "#E11D48", fontWeight: 600 }}>
//                     {item.status}
//                   </TableCell>
//                   <TableCell>
//                     <IconButton sx={{ color: "#E11D48" }}>
//                       <VisibilityIcon />
//                     </IconButton>
//                     <IconButton sx={{ color: "#E11D48" }}>
//                       <EditIcon />
//                     </IconButton>
//                     <IconButton sx={{ color: "#E11D48" }}>
//                       <PersonIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </Paper>

//         {/* Pagination */}
//         <Box sx={{ display: "flex", justifyContent: "center", mt: 3, gap: 1 }}>
//           <IconButton sx={{ color: "#fff", background: "#1E293B" }}>
//             <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
//           </IconButton>

//           {[1, 2, 3, 4].map((p) => (
//             <Button
//               key={p}
//               sx={{
//                 color: p === 4 ? "#fff" : "#64748B",
//                 background: p === 4 ? "#E11D48" : "#1E293B",
//                 minWidth: 40,
//                 borderRadius: 2,
//               }}
//             >
//               {p}
//             </Button>
//           ))}

//           <IconButton sx={{ color: "#fff", background: "#1E293B" }}>
//             <ArrowForwardIosIcon sx={{ fontSize: 16 }} />
//           </IconButton>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquiryPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
//   Card
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", value: "350", color: "#3B82F6", active: true },
//   { label: "New Enquirers", value: "81", color: "#EF4444", active: false },
//   { label: "Technician Assigned", value: "62", color: "#F59E0B", active: false },
//   { label: "In Progress", value: "45", color: "#22C55E", active: false },
//   { label: "Open Call", value: "22", color: "#A855F7", active: false },
// ];

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <AppBar 
//           position="static" 
//           sx={{ 
//             background: "#0F1724", 
//             boxShadow: "none",
//             borderBottom: "1px solid #1E293B",
//             flexShrink: 0
//           }}
//         >
//           <Toolbar sx={{ 
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center",
//             px: 3,
//             py: 2
//           }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ 
//               display: "flex", 
//               alignItems: "center", 
//               gap: 3 
//             }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 sx={{
//                   width: 300,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "10px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 3,
//                   py: 1,
//                   fontSize: 14,
//                   fontWeight: 500,
//                   borderRadius: "8px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "8px",
//                 width: 40,
//                 height: 40
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Toolbar>
//         </AppBar>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1, 
//           overflow: "auto",
//           p: 3,
//           background: "#0F1724"
//         }}>
//           {/* Stats Cards Section - Now Clickable like Buttons */}
//           <Box sx={{ mb: 4 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2, 
//               overflowX: "auto",
//               pb: 1,
//               '&::-webkit-scrollbar': {
//                 height: '6px',
//               },
//               '&::-webkit-scrollbar-track': {
//                 background: '#1E293B',
//                 borderRadius: '3px',
//               },
//               '&::-webkit-scrollbar-thumb': {
//                 background: '#641A89',
//                 borderRadius: '3px',
//               }
//             }}>
//               {statsData.map((stat, index) => (
//                 <Card 
//                   key={index} 
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "rgba(100, 26, 137, 0.1)" : cardBg, 
//                     borderRadius: "12px", 
//                     p: 2.5,
//                     minWidth: "180px",
//                     flex: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                     border: stat.active ? "2px solid #641A89" : border,
//                     boxShadow: stat.active ? "0px 0px 0px 2px rgba(100, 26, 137, 0.3)" : "none",
//                     cursor: "pointer",
//                     transition: "all 0.2s ease",
//                     '&:hover': {
//                       background: "rgba(100, 26, 137, 0.05)",
//                       border: "2px solid rgba(100, 26, 137, 0.5)",
//                       transform: "translateY(-2px)"
//                     }
//                   }}
//                 >
//                   <Box>
//                     <Typography sx={{ 
//                       color: textSecondary, 
//                       fontSize: 13, 
//                       fontWeight: 500,
//                       mb: 0.5
//                     }}>
//                       {stat.label}
//                     </Typography>
//                     <Typography sx={{ 
//                       color: textPrimary, 
//                       fontSize: 28, 
//                       fontWeight: 700,
//                       lineHeight: 1
//                     }}>
//                       {stat.value}
//                     </Typography>
//                   </Box>
//                   <Box sx={{ 
//                     width: "100%", 
//                     height: 3, 
//                     borderRadius: 1.5, 
//                     background: stat.color,
//                     mt: 2,
//                     opacity: stat.active ? 1 : 0.7
//                   }} />
//                 </Card>
//               ))}
//             </Box>
//           </Box>

//           {/* Content Section that changes based on active stat */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "20px", 
//             p: 3,
//             border,
//             minHeight: "400px"
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 20, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Content based on active stat */}
//             <Box sx={{ p: 2 }}>
//               {activeStat === 0 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing all 350 enquiries. This includes new, assigned, in-progress, and open calls.
//                 </Typography>
//               )}
//               {activeStat === 1 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing 81 new enquiries that require immediate attention.
//                 </Typography>
//               )}
//               {activeStat === 2 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing 62 enquiries where technicians have been assigned.
//                 </Typography>
//               )}
//               {activeStat === 3 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing 45 enquiries currently in progress.
//                 </Typography>
//               )}
//               {activeStat === 4 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing 22 open calls that need follow-up.
//                 </Typography>
//               )}

//               {/* Placeholder for table/data grid */}
//               <Box sx={{ 
//                 mt: 3, 
//                 p: 3, 
//                 background: "rgba(30, 41, 59, 0.3)", 
//                 borderRadius: "12px",
//                 border: "1px dashed #1E293B",
//                 textAlign: "center"
//               }}>
//                 <Typography sx={{ color: "#64748B", fontSize: 14 }}>
//                   Data table for {statsData[activeStat].label} will appear here
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <AppBar 
//           position="static" 
//           sx={{ 
//             background: "#0F1724", 
//             boxShadow: "none",
//             borderBottom: "1px solid #1E293B",
//             flexShrink: 0
//           }}
//         >
//           <Toolbar sx={{ 
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center",
//             px: 3,
//             py: 2
//           }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ 
//               display: "flex", 
//               alignItems: "center", 
//               gap: 3 
//             }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 sx={{
//                   width: 300,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "10px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 3,
//                   py: 1,
//                   fontSize: 14,
//                   fontWeight: 500,
//                   borderRadius: "8px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "8px",
//                 width: 40,
//                 height: 40
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Toolbar>
//         </AppBar>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1, 
//           overflow: "auto",
//           p: 3,
//           background: "#0F1724"
//         }}>
//           {/* Stats Cards Section - Now as Small Buttons in a Single Line */}
//           <Box sx={{ mb: 4 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               flexWrap: "nowrap",
//               overflowX: "auto",
//               pb: 1,
//               '&::-webkit-scrollbar': {
//                 height: '6px',
//               },
//               '&::-webkit-scrollbar-track': {
//                 background: '#1E293B',
//                 borderRadius: '3px',
//               },
//               '&::-webkit-scrollbar-thumb': {
//                 background: '#641A89',
//                 borderRadius: '3px',
//               }
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "#000000", // Black background by default, purple when active
//                     color: textPrimary,
//                     borderRadius: "8px",
//                     px: 3,
//                     py: 1.5,
//                     minWidth: "auto",
//                     whiteSpace: "nowrap",
//                     fontSize: 14,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : border,
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "#1E293B",
//                       boxShadow: "none",
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>

//           {/* Content Section that changes based on active stat */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "20px", 
//             p: 3,
//             border,
//             minHeight: "400px"
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 20, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Content based on active stat */}
//             <Box sx={{ p: 2 }}>
//               {activeStat === 0 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing all enquiries. This includes new, assigned, in-progress, and open calls.
//                 </Typography>
//               )}
//               {activeStat === 1 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing new enquiries that require immediate attention.
//                 </Typography>
//               )}
//               {activeStat === 2 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing enquiries where technicians have been assigned.
//                 </Typography>
//               )}
//               {activeStat === 3 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing enquiries currently in progress.
//                 </Typography>
//               )}
//               {activeStat === 4 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing open calls that need follow-up.
//                 </Typography>
//               )}

//               {/* Placeholder for table/data grid */}
//               <Box sx={{ 
//                 mt: 3, 
//                 p: 3, 
//                 background: "rgba(30, 41, 59, 0.3)", 
//                 borderRadius: "12px",
//                 border: "1px dashed #1E293B",
//                 textAlign: "center"
//               }}>
//                 <Typography sx={{ color: "#64748B", fontSize: 14 }}>
//                   Data table for {statsData[activeStat].label} will appear here
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <AppBar 
//           position="static" 
//           sx={{ 
//             background: "#0F1724", 
//             boxShadow: "none",
//             borderBottom: "1px solid #1E293B",
//             flexShrink: 0
//           }}
//         >
//           <Toolbar sx={{ 
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center",
//             px: 3,
//             py: 2
//           }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ 
//               display: "flex", 
//               alignItems: "center", 
//               gap: 3 
//             }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 sx={{
//                   width: 300,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "10px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 3,
//                   py: 1,
//                   fontSize: 14,
//                   fontWeight: 500,
//                   borderRadius: "8px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "8px",
//                 width: 40,
//                 height: 40
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Toolbar>
//         </AppBar>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1, 
//           overflow: "auto",
//           p: 3,
//           background: "#0F1724"
//         }}>
//           {/* Stats Table Section - Centered on Page */}
//           <Box 
//             sx={{ 
//               mb: 4,
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               width: "100%"
//             }}
//           >
//             <TableContainer 
//               sx={{ 
//                 maxWidth: "fit-content",
//                 borderRadius: "8px",
//                 background: "transparent",
//               }}
//             >
//               <Table sx={{ borderCollapse: "separate", borderSpacing: "8px" }}>
//                 <TableBody>
//                   <TableRow>
//                     {statsData.map((stat, index) => (
//                       <TableCell 
//                         key={index}
//                         sx={{ 
//                           padding: "8px",
//                           border: "none",
//                           textAlign: "center"
//                         }}
//                       >
//                         <Button
//                           onClick={() => handleStatClick(index)}
//                           sx={{ 
//                             background: stat.active ? "#641A89" : "#000000",
//                             color: textPrimary,
//                             borderRadius: "8px",
//                             px: 3,
//                             py: 1.5,
//                             minWidth: "160px",
//                             whiteSpace: "nowrap",
//                             fontSize: 14,
//                             fontWeight: 500,
//                             textTransform: "none",
//                             border: stat.active ? "1px solid #641A89" : border,
//                             boxShadow: "none",
//                             '&:hover': {
//                               background: stat.active ? "#7B2CBF" : "#1E293B",
//                               boxShadow: "none",
//                             }
//                           }}
//                         >
//                           {stat.label}
//                         </Button>
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>

//           {/* Content Section that changes based on active stat */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "20px", 
//             p: 3,
//             border,
//             minHeight: "400px"
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 20, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Content based on active stat */}
//             <Box sx={{ p: 2 }}>
//               {activeStat === 0 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing all enquiries. This includes new, assigned, in-progress, and open calls.
//                 </Typography>
//               )}
//               {activeStat === 1 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing new enquiries that require immediate attention.
//                 </Typography>
//               )}
//               {activeStat === 2 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing enquiries where technicians have been assigned.
//                 </Typography>
//               )}
//               {activeStat === 3 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing enquiries currently in progress.
//                 </Typography>
//               )}
//               {activeStat === 4 && (
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Showing open calls that need follow-up.
//                 </Typography>
//               )}

//               {/* Placeholder for table/data grid */}
//               <Box sx={{ 
//                 mt: 3, 
//                 p: 3, 
//                 background: "rgba(30, 41, 59, 0.3)", 
//                 borderRadius: "12px",
//                 border: "1px dashed #1E293B",
//                 textAlign: "center"
//               }}>
//                 <Typography sx={{ color: "#64748B", fontSize: 14 }}>
//                   Data table for {statsData[activeStat].label} will appear here
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AssignmentIcon from "@mui/icons-material/Assignment";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Table data based on the image
// const tableData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Darrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <AppBar 
//           position="static" 
//           sx={{ 
//             background: "#0F1724", 
//             boxShadow: "none",
//             borderBottom: "1px solid #1E293B",
//             flexShrink: 0
//           }}
//         >
//           <Toolbar sx={{ 
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center",
//             px: 3,
//             py: 2
//           }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ 
//               display: "flex", 
//               alignItems: "center", 
//               gap: 3 
//             }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 sx={{
//                   width: 300,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "10px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 3,
//                   py: 1,
//                   fontSize: 14,
//                   fontWeight: 500,
//                   borderRadius: "8px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "8px",
//                 width: 40,
//                 height: 40
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Toolbar>
//         </AppBar>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1, 
//           overflow: "auto",
//           p: 3,
//           background: "#0F1724"
//         }}>
//           {/* Stats Table Section - Centered on Page */}
//           <Box 
//             sx={{ 
//               mb: 4,
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               width: "100%"
//             }}
//           >
//             <TableContainer 
//               sx={{ 
//                 maxWidth: "fit-content",
//                 borderRadius: "8px",
//                 background: "transparent",
//               }}
//             >
//               <Table sx={{ borderCollapse: "separate", borderSpacing: "8px" }}>
//                 <TableBody>
//                   <TableRow>
//                     {statsData.map((stat, index) => (
//                       <TableCell 
//                         key={index}
//                         sx={{ 
//                           padding: "8px",
//                           border: "none",
//                           textAlign: "center"
//                         }}
//                       >
//                         <Button
//                           onClick={() => handleStatClick(index)}
//                           sx={{ 
//                             background: stat.active ? "#641A89" : "#000000",
//                             color: textPrimary,
//                             borderRadius: "8px",
//                             px: 3,
//                             py: 1.5,
//                             minWidth: "160px",
//                             whiteSpace: "nowrap",
//                             fontSize: 14,
//                             fontWeight: 500,
//                             textTransform: "none",
//                             border: stat.active ? "1px solid #641A89" : border,
//                             boxShadow: "none",
//                             '&:hover': {
//                               background: stat.active ? "#7B2CBF" : "#1E293B",
//                               boxShadow: "none",
//                             }
//                           }}
//                         >
//                           {stat.label}
//                         </Button>
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>

//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "20px", 
//             p: 3,
//             border,
//             minHeight: "400px"
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 20, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "12px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto"
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ borderBottom: "1px solid #1E293B" }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {tableData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== tableData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: getStatusColor(row.status) + "20", // 20 = 12% opacity
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "6px",
//                             minWidth: "80px"
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton size="small" sx={{ color: "#3B82F6", background: "rgba(59, 130, 246, 0.1)" }}>
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#22C55E", background: "rgba(34, 197, 94, 0.1)" }}>
//                             <EditIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#F59E0B", background: "rgba(245, 158, 11, 0.1)" }}>
//                             <AssignmentIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#EF4444", background: "rgba(239, 68, 68, 0.1)" }}>
//                             <DeleteIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Table Footer - Pagination or Info */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                 Showing {tableData.length} of {tableData.length} entries
//               </Typography>
//               <Box sx={{ display: "flex", gap: 1 }}>
//                 <Button
//                   size="small"
//                   sx={{
//                     color: textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     minWidth: "32px",
//                     minHeight: "32px"
//                   }}
//                 >
//                   1
//                 </Button>
//                 <Button
//                   size="small"
//                   sx={{
//                     color: textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     minWidth: "32px",
//                     minHeight: "32px"
//                   }}
//                 >
//                   2
//                 </Button>
//                 <Button
//                   size="small"
//                   sx={{
//                     color: textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     minWidth: "32px",
//                     minHeight: "32px"
//                   }}
//                 >
//                   3
//                 </Button>
//                 <Button
//                   size="small"
//                   sx={{
//                     color: textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     minWidth: "32px",
//                     minHeight: "32px"
//                   }}
//                 >
//                   Next
//                 </Button>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Table data based on the image
// const tableData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Darrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     action: ["view", "edit", "assign", "delete"]
//   },
// ];

// // Page numbers for the small table
// const pageNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < pageNumbers.length) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <AppBar 
//           position="static" 
//           sx={{ 
//             background: "#0F1724", 
//             boxShadow: "none",
//             borderBottom: "1px solid #1E293B",
//             flexShrink: 0
//           }}
//         >
//           <Toolbar sx={{ 
//             display: "flex", 
//             justifyContent: "space-between", 
//             alignItems: "center",
//             px: 3,
//             py: 2
//           }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ 
//               display: "flex", 
//               alignItems: "center", 
//               gap: 3 
//             }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 sx={{
//                   width: 300,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "10px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 3,
//                   py: 1,
//                   fontSize: 14,
//                   fontWeight: 500,
//                   borderRadius: "8px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "8px",
//                 width: 40,
//                 height: 40
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Toolbar>
//         </AppBar>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1, 
//           overflow: "auto",
//           p: 3,
//           background: "#0F1724",
//           display: "flex",
//           flexDirection: "column"
//         }}>
//           {/* Stats Table Section - Centered on Page */}
//           <Box 
//             sx={{ 
//               mb: 4,
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               width: "100%"
//             }}
//           >
//             <TableContainer 
//               sx={{ 
//                 maxWidth: "fit-content",
//                 borderRadius: "8px",
//                 background: "transparent",
//               }}
//             >
//               <Table sx={{ borderCollapse: "separate", borderSpacing: "8px" }}>
//                 <TableBody>
//                   <TableRow>
//                     {statsData.map((stat, index) => (
//                       <TableCell 
//                         key={index}
//                         sx={{ 
//                           padding: "8px",
//                           border: "none",
//                           textAlign: "center"
//                         }}
//                       >
//                         <Button
//                           onClick={() => handleStatClick(index)}
//                           sx={{ 
//                             background: stat.active ? "#641A89" : "#000000",
//                             color: textPrimary,
//                             borderRadius: "8px",
//                             px: 3,
//                             py: 1.5,
//                             minWidth: "160px",
//                             whiteSpace: "nowrap",
//                             fontSize: 14,
//                             fontWeight: 500,
//                             textTransform: "none",
//                             border: stat.active ? "1px solid #641A89" : border,
//                             boxShadow: "none",
//                             '&:hover': {
//                               background: stat.active ? "#7B2CBF" : "#1E293B",
//                               boxShadow: "none",
//                             }
//                           }}
//                         >
//                           {stat.label}
//                         </Button>
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>

//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "20px", 
//             p: 3,
//             border,
//             flex: 1,
//             display: "flex",
//             flexDirection: "column"
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 20, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "12px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 flex: 1,
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ borderBottom: "1px solid #1E293B" }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 14, borderBottom: "1px solid #1E293B", py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {tableData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== tableData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 14, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: getStatusColor(row.status) + "20", // 20 = 12% opacity
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "6px",
//                             minWidth: "80px"
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton size="small" sx={{ color: "#3B82F6", background: "rgba(59, 130, 246, 0.1)" }}>
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#22C55E", background: "rgba(34, 197, 94, 0.1)" }}>
//                             <EditIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#F59E0B", background: "rgba(245, 158, 11, 0.1)" }}>
//                             <AssignmentIcon fontSize="small" />
//                           </IconButton>
//                           <IconButton size="small" sx={{ color: "#EF4444", background: "rgba(239, 68, 68, 0.1)" }}>
//                             <DeleteIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Small Pagination Table with Previous/Next Buttons */}
//             <Box 
//               sx={{ 
//                 display: "flex", 
//                 justifyContent: "center", 
//                 alignItems: "center",
//                 mt: 2,
//                 gap: 2
//               }}
//             >
//               {/* Previous Button */}
//               <Button
//                 variant="outlined"
//                 startIcon={<ChevronLeftIcon />}
//                 onClick={handlePrevious}
//                 disabled={currentPage === 1}
//                 sx={{
//                   color: textSecondary,
//                   borderColor: "#1E293B",
//                   textTransform: "none",
//                   '&:hover': {
//                     borderColor: "#641A89",
//                     color: "#641A89"
//                   },
//                   '&.Mui-disabled': {
//                     color: "#64748B",
//                     borderColor: "#1E293B"
//                   }
//                 }}
//               >
//                 Previous
//               </Button>

//               {/* Small Page Number Table */}
//               <TableContainer 
//                 sx={{ 
//                   maxWidth: "fit-content",
//                   background: "transparent",
//                   border: "1px solid #1E293B",
//                   borderRadius: "8px",
//                 }}
//               >
//                 <Table size="small">
//                   <TableBody>
//                     <TableRow>
//                       {pageNumbers.map((number) => (
//                         <TableCell 
//                           key={number}
//                           sx={{ 
//                             padding: "4px 8px",
//                             border: "none",
//                             textAlign: "center",
//                             cursor: "pointer",
//                             background: number === currentPage ? "#641A89" : "transparent",
//                             '&:hover': {
//                               background: number === currentPage ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)"
//                             }
//                           }}
//                           onClick={() => handlePageClick(number)}
//                         >
//                           <Typography 
//                             sx={{ 
//                               color: number === currentPage ? textPrimary : textSecondary,
//                               fontSize: 14,
//                               fontWeight: number === currentPage ? 600 : 400,
//                               minWidth: "24px"
//                             }}
//                           >
//                             {number}
//                           </Typography>
//                         </TableCell>
//                       ))}
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </TableContainer>

//               {/* Next Button */}
//               <Button
//                 variant="outlined"
//                 endIcon={<ChevronRightIcon />}
//                 onClick={handleNext}
//                 disabled={currentPage === pageNumbers.length}
//                 sx={{
//                   color: textSecondary,
//                   borderColor: "#1E293B",
//                   textTransform: "none",
//                   '&:hover': {
//                     borderColor: "#641A89",
//                     color: "#641A89"
//                   },
//                   '&.Mui-disabled': {
//                     color: "#64748B",
//                     borderColor: "#1E293B"
//                   }
//                 }}
//               >
//                 Next
//               </Button>
//             </Box>

//             {/* Showing entries info */}
//             <Typography 
//               sx={{ 
//                 color: textSecondary, 
//                 fontSize: 14,
//                 textAlign: "center",
//                 mt: 2
//               }}
//             >
//               Showing {tableData.length} of {tableData.length} entries
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   AppBar,
//   Toolbar,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Table data based on the image
// const tableData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Darrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(6);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < Math.ceil(tableData.length / rowsPerPage)) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const totalPages = Math.ceil(tableData.length / rowsPerPage);
//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar - Exactly like image */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             {/* Left: Page Title */}
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             {/* Right: Search and Icons */}
//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               {/* Search Bar */}
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Add Booking Button */}
//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               {/* Profile Icon */}
//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - Exactly like image */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       Booking ID
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       User Name
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       Technician Name
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       User Contact
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       Booking Slot
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       Status
//                     </TableCell>
//                     <TableCell sx={{ 
//                       color: textSecondary, 
//                       fontWeight: 600, 
//                       fontSize: 13, 
//                       borderBottom: "1px solid #1E293B", 
//                       py: 1.5 
//                     }}>
//                       Action
//                     </TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {tableData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== tableData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ 
//                         color: textPrimary, 
//                         fontSize: 13, 
//                         py: 1.5,
//                         fontWeight: 500 
//                       }}>
//                         {row.bookingId}
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: textPrimary, 
//                         fontSize: 13, 
//                         py: 1.5 
//                       }}>
//                         {row.userName}
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: textPrimary, 
//                         fontSize: 13, 
//                         py: 1.5 
//                       }}>
//                         {row.technicianName}
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: textPrimary, 
//                         fontSize: 13, 
//                         py: 1.5 
//                       }}>
//                         {row.userContact}
//                       </TableCell>
//                       <TableCell sx={{ 
//                         color: textPrimary, 
//                         fontSize: 13, 
//                         py: 1.5 
//                       }}>
//                         {row.bookingSlot}
//                       </TableCell>
//                       <TableCell sx={{ py: 1.5 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: getStatusColor(row.status) + "15",
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "75px",
//                             height: "24px"
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 1.5 }}>
//                         <IconButton 
//                           size="small" 
//                           sx={{ 
//                             color: textSecondary,
//                             background: "rgba(148, 163, 184, 0.1)",
//                             borderRadius: "4px",
//                             '&:hover': {
//                               background: "rgba(148, 163, 184, 0.2)"
//                             }
//                           }}
//                         >
//                           <MoreVertIcon fontSize="small" />
//                         </IconButton>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer - Exactly like image */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               {/* Left: Show entries */}
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   Show
//                 </Typography>
//                 <FormControl size="small" sx={{ minWidth: 70 }}>
//                   <Select
//                     value={rowsPerPage}
//                     onChange={handleRowsPerPageChange}
//                     sx={{
//                       color: textPrimary,
//                       fontSize: 13,
//                       background: "#1E2533",
//                       border: "1px solid #1E293B",
//                       borderRadius: "4px",
//                       '& .MuiSelect-icon': {
//                         color: textSecondary
//                       }
//                     }}
//                   >
//                     <MenuItem value={6}>6</MenuItem>
//                     <MenuItem value={10}>10</MenuItem>
//                     <MenuItem value={25}>25</MenuItem>
//                     <MenuItem value={50}>50</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   entries
//                 </Typography>
//               </Box>

//               {/* Center: Pagination */}
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 {/* Previous Button */}
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                     '&:hover': {
//                       background: currentPage === 1 ? "rgba(148, 163, 184, 0.1)" : "rgba(148, 163, 184, 0.2)"
//                     },
//                     '&.Mui-disabled': {
//                       background: "rgba(148, 163, 184, 0.05)"
//                     }
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 {/* Page Numbers */}
//                 <Box sx={{ display: "flex", gap: 0.5 }}>
//                   {pageNumbers.map((number) => (
//                     <Button
//                       key={number}
//                       size="small"
//                       onClick={() => handlePageClick(number)}
//                       sx={{
//                         minWidth: "32px",
//                         minHeight: "32px",
//                         color: number === currentPage ? textPrimary : textSecondary,
//                         background: number === currentPage ? "#641A89" : "transparent",
//                         fontSize: 13,
//                         fontWeight: number === currentPage ? 600 : 400,
//                         borderRadius: "4px",
//                         border: number === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                         '&:hover': {
//                           background: number === currentPage ? "#7B2CBF" : "rgba(148, 163, 184, 0.1)"
//                         }
//                       }}
//                     >
//                       {number}
//                     </Button>
//                   ))}
//                 </Box>

//                 {/* Next Button */}
//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   sx={{
//                     color: currentPage === totalPages ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                     '&:hover': {
//                       background: currentPage === totalPages ? "rgba(148, 163, 184, 0.1)" : "rgba(148, 163, 184, 0.2)"
//                     },
//                     '&.Mui-disabled': {
//                       background: "rgba(148, 163, 184, 0.05)"
//                     }
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>

//               {/* Right: Showing entries info */}
//               <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                 Showing {(currentPage - 1) * rowsPerPage + 1} to {Math.min(currentPage * rowsPerPage, tableData.length)} of {tableData.length} entries
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;



// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different table data for each button based on the exact image data
// const tableDataByStat = {
//   "All Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "New Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "N/A",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//   ],
//   "Technician Assigned": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "In Progress": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//   ],
//   "Open Call": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Ball",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//   ],
// };

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     case "Open Call": return "#A855F7"; // Purple
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(6);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//     setCurrentPage(1); // Reset to first page when changing tabs
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     const currentData = tableDataByStat[statsData[activeStat].label];
//     if (currentPage < Math.ceil(currentData.length / rowsPerPage)) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   // Get current table data based on active stat
//   const currentTableData = tableDataByStat[statsData[activeStat].label];
//   const totalPages = Math.ceil(currentTableData.length / rowsPerPage);
//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   // Get paginated data
//   const paginatedData = currentTableData.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - Changes based on active button */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 1.5 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 1.5, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 1.5 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 1.5 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 1.5 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 1.5 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 1.5 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: getStatusColor(row.status) + "15",
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "75px",
//                             height: "24px"
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 1.5 }}>
//                         <Box sx={{ display: "flex", gap: 0.5 }}>
//                           {/* Image में जैसे 💶 💷 💸 हैं वैसे ही MoreVertIcon रखा है */}
//                           <IconButton 
//                             size="small" 
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 28,
//                               height: 28,
//                             }}
//                           >
//                             <MoreVertIcon fontSize="small" />
//                           </IconButton>

//                           <IconButton 
//                             size="small" 
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 28,
//                               height: 28,
//                             }}
//                           >
//                             <MoreVertIcon fontSize="small" />
//                           </IconButton>

//                           <IconButton 
//                             size="small" 
//                             sx={{ 
//                               color: "#EF4444",
//                               background: "rgba(239, 68, 68, 0.1)",
//                               borderRadius: "4px",
//                               width: 28,
//                               height: 28,
//                             }}
//                           >
//                             <MoreVertIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   Show
//                 </Typography>
//                 <FormControl size="small" sx={{ minWidth: 70 }}>
//                   <Select
//                     value={rowsPerPage}
//                     onChange={handleRowsPerPageChange}
//                     sx={{
//                       color: textPrimary,
//                       fontSize: 13,
//                       background: "#1E2533",
//                       border: "1px solid #1E293B",
//                       borderRadius: "4px",
//                       '& .MuiSelect-icon': {
//                         color: textSecondary
//                       }
//                     }}
//                   >
//                     <MenuItem value={6}>6</MenuItem>
//                     <MenuItem value={10}>10</MenuItem>
//                     <MenuItem value={25}>25</MenuItem>
//                     <MenuItem value={50}>50</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   entries
//                 </Typography>
//               </Box>

//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5 }}>
//                   {pageNumbers.map((number) => (
//                     <Button
//                       key={number}
//                       size="small"
//                       onClick={() => handlePageClick(number)}
//                       sx={{
//                         minWidth: "32px",
//                         minHeight: "32px",
//                         color: number === currentPage ? textPrimary : textSecondary,
//                         background: number === currentPage ? "#641A89" : "transparent",
//                         fontSize: 13,
//                         fontWeight: number === currentPage ? 600 : 400,
//                         borderRadius: "4px",
//                         border: number === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                       }}
//                     >
//                       {number}
//                     </Button>
//                   ))}
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   sx={{
//                     color: currentPage === totalPages ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>

//               <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                 Showing {(currentPage - 1) * rowsPerPage + 1} to {Math.min(currentPage * rowsPerPage, currentTableData.length)} of {currentTableData.length} entries
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   Menu,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import AssignmentIcon from "@mui/icons-material/Assignment";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Image के अनुसार सटीक डेटा
// const tableDataByStat = {
//   "All Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "New Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "N/A",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//   ],
//   "Technician Assigned": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "In Progress": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//   ],
//   "Open Call": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Darrell Steward",
//       userContact: "(907) 555-0401",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dionne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//   ],
// };

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(6);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [activeRowIndex, setActiveRowIndex] = useState(null);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//     setCurrentPage(1);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     const currentData = tableDataByStat[statsData[activeStat].label];
//     if (currentPage < Math.ceil(currentData.length / rowsPerPage)) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const handleActionClick = (event, rowIndex) => {
//     setAnchorEl(event.currentTarget);
//     setActiveRowIndex(rowIndex);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setActiveRowIndex(null);
//   };

//   const handleMenuAction = (action) => {
//     console.log(`Action: ${action} for row ${activeRowIndex}`);
//     handleMenuClose();
//   };

//   // Get current table data based on active stat
//   const currentTableData = tableDataByStat[statsData[activeStat].label];
//   const totalPages = Math.ceil(currentTableData.length / rowsPerPage);
//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   // Get paginated data
//   const paginatedData = currentTableData.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - Changes based on active button */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         {/* Image के अनुसार ड्रॉपडाउन बटन */}
//                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                           {/* View Icon (eye) */}
//                           <IconButton 
//                             size="small"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleMenuAction("view");
//                             }}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>

//                           {/* Three dots dropdown */}
//                           <IconButton 
//                             size="small" 
//                             onClick={(e) => handleActionClick(e, index)}
//                             sx={{ 
//                               color: textSecondary,
//                               background: "rgba(148, 163, 184, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(148, 163, 184, 0.2)"
//                               }
//                             }}
//                           >
//                             <MoreVertIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Action Menu (Three dots dropdown) */}
//             <Menu
//               anchorEl={anchorEl}
//               open={Boolean(anchorEl)}
//               onClose={handleMenuClose}
//               PaperProps={{
//                 sx: {
//                   background: cardBg,
//                   border: border,
//                   borderRadius: "8px",
//                   minWidth: "160px",
//                   boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.3)"
//                 }
//               }}
//             >
//               <MenuItem 
//                 onClick={() => handleMenuAction("edit")}
//                 sx={{ 
//                   color: textPrimary,
//                   fontSize: "13px",
//                   py: 1,
//                   '&:hover': {
//                     background: "rgba(34, 197, 94, 0.1)"
//                   }
//                 }}
//               >
//                 <EditIcon sx={{ fontSize: "16px", mr: 1.5, color: "#22C55E" }} />
//                 Edit
//               </MenuItem>
//               <MenuItem 
//                 onClick={() => handleMenuAction("assign")}
//                 sx={{ 
//                   color: textPrimary,
//                   fontSize: "13px",
//                   py: 1,
//                   '&:hover': {
//                     background: "rgba(245, 158, 11, 0.1)"
//                   }
//                 }}
//               >
//                 <AssignmentIcon sx={{ fontSize: "16px", mr: 1.5, color: "#F59E0B" }} />
//                 Assign
//               </MenuItem>
//               <MenuItem 
//                 onClick={() => handleMenuAction("delete")}
//                 sx={{ 
//                   color: textPrimary,
//                   fontSize: "13px",
//                   py: 1,
//                   '&:hover': {
//                     background: "rgba(239, 68, 68, 0.1)"
//                   }
//                 }}
//               >
//                 <DeleteIcon sx={{ fontSize: "16px", mr: 1.5, color: "#EF4444" }} />
//                 Delete
//               </MenuItem>
//             </Menu>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   Show
//                 </Typography>
//                 <FormControl size="small" sx={{ minWidth: 70 }}>
//                   <Select
//                     value={rowsPerPage}
//                     onChange={handleRowsPerPageChange}
//                     sx={{
//                       color: textPrimary,
//                       fontSize: 13,
//                       background: "#1E2533",
//                       border: "1px solid #1E293B",
//                       borderRadius: "4px",
//                       '& .MuiSelect-icon': {
//                         color: textSecondary
//                       }
//                     }}
//                   >
//                     <MenuItem value={6}>6</MenuItem>
//                     <MenuItem value={10}>10</MenuItem>
//                     <MenuItem value={25}>25</MenuItem>
//                     <MenuItem value={50}>50</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   entries
//                 </Typography>
//               </Box>

//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5 }}>
//                   {pageNumbers.map((number) => (
//                     <Button
//                       key={number}
//                       size="small"
//                       onClick={() => handlePageClick(number)}
//                       sx={{
//                         minWidth: "32px",
//                         minHeight: "32px",
//                         color: number === currentPage ? textPrimary : textSecondary,
//                         background: number === currentPage ? "#641A89" : "transparent",
//                         fontSize: 13,
//                         fontWeight: number === currentPage ? 600 : 400,
//                         borderRadius: "4px",
//                         border: number === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                       }}
//                     >
//                       {number}
//                     </Button>
//                   ))}
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   sx={{
//                     color: currentPage === totalPages ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>

//               <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                 Showing {(currentPage - 1) * rowsPerPage + 1} to {Math.min(currentPage * rowsPerPage, currentTableData.length)} of {currentTableData.length} entries
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React from "react";
// import {
//   Box,
//   Typography,
//   Grid,
//   Card,
//   Chip,
//   Button,
//   IconButton,
//   TextField,
//   InputAdornment,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Pagination,
// } from "@mui/material";

// import DashboardTemplate from "../templates/DashboardTemplate";
// import SearchIcon from "@mui/icons-material/Search";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import BorderColorIcon from "@mui/icons-material/BorderColor";
// import PersonIcon from "@mui/icons-material/Person";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// // TOP STATS
// const tabs = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers" },
//   { label: "Technician Assigned" },
//   { label: "In Progress" },
//   { label: "Open Call" },
// ];

// // TABLE DATA
// const enquiryData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     statusColor: "#3B82F6",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     statusColor: "#F59E0B",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Darrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     statusColor: "#F59E0B",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     statusColor: "#22C55E",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     statusColor: "#22C55E",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     statusColor: "#22C55E",
//   },
// ];

// const EnquiryPage = () => {
//   return (
//     <DashboardTemplate>
//       <Box sx={{ p: 3 }}>

//         {/* PAGE HEADER */}
//         <Typography sx={{ color: textPrimary, fontSize: 26, fontWeight: 700, mb: 3 }}>
//           Enquirers
//         </Typography>

//         {/* SEARCH + ADD BOOKING */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             mb: 3,
//           }}
//         >
//           <TextField
//             placeholder="Search anything"
//             sx={{
//               width: 300,
//               "& .MuiInputBase-root": {
//                 background: cardBg,
//                 color: textPrimary,
//                 borderRadius: "10px",
//                 paddingLeft: 1,
//               },
//             }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon sx={{ color: textSecondary }} />
//                 </InputAdornment>
//               ),
//             }}
//           />

//           <Button
//             variant="contained"
//             sx={{
//               background: "#EF4444",
//               color: "#fff",
//               textTransform: "none",
//               fontWeight: 600,
//               px: 3,
//               borderRadius: "10px",
//               "&:hover": { background: "#DC2626" },
//             }}
//           >
//             + Add Booking
//           </Button>
//         </Box>

//         {/* TABS */}
//         <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
//           {tabs.map((tab) => (
//             <Button
//               key={tab.label}
//               variant={tab.active ? "contained" : "text"}
//               sx={{
//                 background: tab.active ? "#EF4444" : "transparent",
//                 color: tab.active ? "#fff" : textSecondary,
//                 borderRadius: "10px",
//                 fontWeight: 600,
//                 textTransform: "none",
//                 "&:hover": {
//                   background: tab.active ? "#DC2626" : "#1E293B",
//                 },
//               }}
//             >
//               {tab.label}
//             </Button>
//           ))}
//         </Box>

//         {/* TABLE */}
//         <TableContainer
//           component={Paper}
//           sx={{
//             background: cardBg,
//             borderRadius: "12px",
//             border,
//           }}
//         >
//           <Table>
//             <TableHead>
//               <TableRow>
//                 {[
//                   "Booking ID",
//                   "User Name",
//                   "Technician Name",
//                   "User Contact",
//                   "Booking Slot",
//                   "Status",
//                   "Action",
//                 ].map((h) => (
//                   <TableCell
//                     key={h}
//                     sx={{
//                       color: textSecondary,
//                       fontWeight: 600,
//                       fontSize: 13,
//                       borderBottom: border,
//                     }}
//                   >
//                     {h}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {enquiryData.map((row, i) => (
//                 <TableRow key={i} hover sx={{ "&:hover": { background: "#1E293B" } }}>
//                   <TableCell sx={{ color: textPrimary }}>{row.bookingId}</TableCell>
//                   <TableCell sx={{ color: textPrimary }}>{row.userName}</TableCell>
//                   <TableCell sx={{ color: textPrimary }}>{row.technicianName}</TableCell>
//                   <TableCell sx={{ color: textPrimary }}>{row.userContact}</TableCell>
//                   <TableCell sx={{ color: textPrimary }}>{row.bookingSlot}</TableCell>

//                   <TableCell>
//                     <Chip
//                       label={row.status}
//                       size="small"
//                       sx={{
//                         background: `${row.statusColor}22`,
//                         color: row.statusColor,
//                         fontWeight: 600,
//                       }}
//                     />
//                   </TableCell>

//                   <TableCell>
//                     <Box sx={{ display: "flex", gap: 1 }}>
//                       <IconButton sx={{ color: "#EF4444" }}>
//                         <VisibilityIcon />
//                       </IconButton>
//                       <IconButton sx={{ color: "#F59E0B" }}>
//                         <BorderColorIcon />
//                       </IconButton>
//                       <IconButton sx={{ color: "#22C55E" }}>
//                         <PersonIcon />
//                       </IconButton>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* PAGINATION */}
//         <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
//           <Pagination
//             count={60}
//             page={4}
//             color="primary"
//             sx={{
//               "& .MuiPaginationItem-root": {
//                 color: textSecondary,
//                 background: "#1E293B",
//                 borderRadius: "6px",
//               },
//               "& .Mui-selected": {
//                 background: "#EF4444 !important",
//                 color: "#fff !important",
//               },
//             }}
//           />
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquiryPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Image के exact data के अनुसार
// const tableDataByStat = {
//   "All Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "New Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "N/A",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//   ],
//   "Technician Assigned": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "In Progress": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//   ],
//   "Open Call": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//   ],
// };

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     case "Open Call": return "#A855F7"; // Purple
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(6);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//     setCurrentPage(1);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     const currentData = tableDataByStat[statsData[activeStat].label];
//     if (currentPage < Math.ceil(currentData.length / rowsPerPage)) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const handleActionClick = (action, rowIndex) => {
//     console.log(`Action: ${action} for row ${rowIndex}`);
//     // Action logic here
//   };

//   // Get current table data based on active stat
//   const currentTableData = tableDataByStat[statsData[activeStat].label];
//   const totalPages = Math.ceil(currentTableData.length / rowsPerPage);
//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   // Get paginated data
//   const paginatedData = currentTableData.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - EXACTLY LIKE IMAGE */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         {/* EXACTLY LIKE IMAGE: 3 ICONS */}
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           {/* 1. Eye Icon (View) */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>

//                           {/* 2. Edit/Pencil Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>

//                           {/* 3. Person/Profile Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   Show
//                 </Typography>
//                 <FormControl size="small" sx={{ minWidth: 70 }}>
//                   <Select
//                     value={rowsPerPage}
//                     onChange={handleRowsPerPageChange}
//                     sx={{
//                       color: textPrimary,
//                       fontSize: 13,
//                       background: "#1E2533",
//                       border: "1px solid #1E293B",
//                       borderRadius: "4px",
//                       '& .MuiSelect-icon': {
//                         color: textSecondary
//                       }
//                     }}
//                   >
//                     <MenuItem value={6}>6</MenuItem>
//                     <MenuItem value={10}>10</MenuItem>
//                     <MenuItem value={25}>25</MenuItem>
//                     <MenuItem value={50}>50</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   entries
//                 </Typography>
//               </Box>

//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5 }}>
//                   {pageNumbers.map((number) => (
//                     <Button
//                       key={number}
//                       size="small"
//                       onClick={() => handlePageClick(number)}
//                       sx={{
//                         minWidth: "32px",
//                         minHeight: "32px",
//                         color: number === currentPage ? textPrimary : textSecondary,
//                         background: number === currentPage ? "#641A89" : "transparent",
//                         fontSize: 13,
//                         fontWeight: number === currentPage ? 600 : 400,
//                         borderRadius: "4px",
//                         border: number === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                       }}
//                     >
//                       {number}
//                     </Button>
//                   ))}
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   sx={{
//                     color: currentPage === totalPages ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>

//               <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                 Showing {(currentPage - 1) * rowsPerPage + 1} to {Math.min(currentPage * rowsPerPage, currentTableData.length)} of {currentTableData.length} entries
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Image के exact data के अनुसार
// const tableDataByStat = {
//   "All Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "New Enquirers": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "N/A",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "N/A",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Booking",
//     },
//   ],
//   "Technician Assigned": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Assigned",
//     },
//   ],
//   "In Progress": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "In Progress",
//     },
//   ],
//   "Open Call": [
//     {
//       bookingId: "ACDOC1234",
//       userName: "Arlene McCoy",
//       technicianName: "N/A",
//       userContact: "(229) 555-0109",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jane Cooper",
//       technicianName: "N/A",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Bessie Cooper",
//       technicianName: "Derrell Steward",
//       userContact: "(907) 555-0101",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Esther Howard",
//       technicianName: "Floyd Miles",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 1st",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Dianne Russell",
//       technicianName: "Arlene McCoy",
//       userContact: "(209) 555-0104",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//     {
//       bookingId: "ACDOC1234",
//       userName: "Jerome Bell",
//       technicianName: "Robert Fox",
//       userContact: "(505) 555-0125",
//       bookingSlot: "04/01/2025 - 2nd",
//       status: "Open Call",
//     },
//   ],
// };

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     case "Open Call": return "#A855F7"; // Purple
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(6);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//     setCurrentPage(1);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     const currentData = tableDataByStat[statsData[activeStat].label];
//     if (currentPage < Math.ceil(currentData.length / rowsPerPage)) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const handleActionClick = (action, rowIndex) => {
//     console.log(`Action: ${action} for row ${rowIndex}`);
//     // Action logic here
//   };

//   // Get current table data based on active stat
//   const currentTableData = tableDataByStat[statsData[activeStat].label];
//   const totalPages = Math.ceil(currentTableData.length / rowsPerPage);
//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   // Get paginated data
//   const paginatedData = currentTableData.slice(
//     (currentPage - 1) * rowsPerPage,
//     currentPage * rowsPerPage
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - EXACTLY LIKE IMAGE */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         {/* EXACTLY LIKE IMAGE: 3 ICONS */}
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           {/* 1. Eye Icon (View) */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>

//                           {/* 2. Edit/Pencil Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>

//                           {/* 3. Person/Profile Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer - EXACTLY LIKE IMAGE */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "space-between", 
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   Show
//                 </Typography>
//                 <FormControl size="small" sx={{ minWidth: 70 }}>
//                   <Select
//                     value={rowsPerPage}
//                     onChange={handleRowsPerPageChange}
//                     sx={{
//                       color: textPrimary,
//                       fontSize: 13,
//                       background: "#1E2533",
//                       border: "1px solid #1E293B",
//                       borderRadius: "4px",
//                       '& .MuiSelect-icon': {
//                         color: textSecondary
//                       }
//                     }}
//                   >
//                     <MenuItem value={6}>6</MenuItem>
//                     <MenuItem value={10}>10</MenuItem>
//                     <MenuItem value={25}>25</MenuItem>
//                     <MenuItem value={50}>50</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                   entries
//                 </Typography>
//               </Box>

//               {/* Pagination Numbers - EXACTLY LIKE IMAGE */}
//               <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 {/* Page Numbers */}
//                 <Box sx={{ display: "flex", gap: 0.5 }}>
//                   {/* Always show first few pages */}
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>

//                   {/* Ellipsis */}
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>

//                   {/* Last page */}
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>

//               {/* REMOVED "Showing X to Y of Z entries" text - NOT IN IMAGE */}
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Image के exact data के अनुसार - सभी tabs के लिए same data
// const tableData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   // Extra data for pagination testing
//   {
//     bookingId: "ACDOC1235",
//     userName: "Alex Johnson",
//     technicianName: "N/A",
//     userContact: "(555) 555-0101",
//     bookingSlot: "04/02/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1236",
//     userName: "Sarah Miller",
//     technicianName: "John Doe",
//     userContact: "(555) 555-0102",
//     bookingSlot: "04/02/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1237",
//     userName: "Mike Wilson",
//     technicianName: "Jane Smith",
//     userContact: "(555) 555-0103",
//     bookingSlot: "04/03/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1238",
//     userName: "Emma Davis",
//     technicianName: "N/A",
//     userContact: "(555) 555-0104",
//     bookingSlot: "04/03/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1239",
//     userName: "David Brown",
//     technicianName: "Tom Harris",
//     userContact: "(555) 555-0105",
//     bookingSlot: "04/04/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1240",
//     userName: "Lisa Taylor",
//     technicianName: "N/A",
//     userContact: "(555) 555-0106",
//     bookingSlot: "04/04/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     case "Open Call": return "#A855F7"; // Purple
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4); // Image में page 4 selected है
//   const [rowsPerPage, setRowsPerPage] = useState(6);

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//     // Page reset नहीं कर रहे हैं - same page पर रहना है
//   };

//   const handlePageClick = (pageNumber) => {
//     console.log(`Changing to page: ${pageNumber}`);
//     setCurrentPage(pageNumber);
//     // यहाँ page change होगा लेकिन table data same रहेगा
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       console.log(`Previous page: ${currentPage - 1}`);
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) { // Image में 60 pages हैं
//       console.log(`Next page: ${currentPage + 1}`);
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const handleActionClick = (action, rowIndex) => {
//     console.log(`Action: ${action} for row ${rowIndex}`);
//     // Action logic here
//   };

//   // Get paginated data - हमेशा same data show करेंगे
//   const paginatedData = tableData.slice(
//     (currentPage - 1) % 2 === 0 ? 0 : 0, // Always show same data
//     6
//   );

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{
//               color: textPrimary,
//               fontSize: 24,
//               fontWeight: 700
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{
//               display: "flex",
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{
//             background: cardBg,
//             borderRadius: "12px",
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{
//               color: textPrimary,
//               fontSize: 18,
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>

//             {/* Main Data Table - EXACTLY LIKE IMAGE */}
//             <TableContainer
//               component={Paper}
//               sx={{
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow
//                       key={index}
//                       sx={{
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         {/* EXACTLY LIKE IMAGE: 3 ICONS */}
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           {/* 1. Eye Icon (View) */}
//                           <IconButton
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>

//                           {/* 2. Edit/Pencil Icon */}
//                           <IconButton
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>

//                           {/* 3. Person/Profile Icon */}
//                           <IconButton
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer - CENTERED LIKE IMAGE */}
//             <Box sx={{
//               display: "flex",
//               justifyContent: "center", // Center align कर दिया
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               {/* Left Side - Show entries (Remove kiya क्योंकि image में नहीं है) */}

//               {/* Center - Pagination Numbers - EXACTLY LIKE IMAGE */}
//               <Box sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 {/* Page Numbers - EXACTLY LIKE IMAGE */}
//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   {/* Always show first few pages */}
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>

//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>

//                   {/* Ellipsis */}
//                   <Typography sx={{
//                     color: textSecondary,
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>

//                   {/* Last page */}
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Image के exact data के अनुसार - सभी tabs के लिए same data
// const tableData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2024 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicolson Islands - 463020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2024 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2024 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2024 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2024 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2024 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B"; // Yellow
//     case "In Progress": return "#3B82F6"; // Blue
//     case "Assigned": return "#22C55E"; // Green
//     case "Open Call": return "#A855F7"; // Purple
//     default: return "#94A3B8"; // Gray
//   }
// };

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [rowsPerPage, setRowsPerPage] = useState(6);
//   const [editOpen, setEditOpen] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     contactNumber: "",
//     emailAddress: "",
//     customerType: "",
//     bookingDate: "",
//     bookingSlot: "",
//     serviceAddress: ""
//   });

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     console.log(`Changing to page: ${pageNumber}`);
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       console.log(`Previous page: ${currentPage - 1}`);
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       console.log(`Next page: ${currentPage + 1}`);
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleRowsPerPageChange = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setCurrentPage(1);
//   };

//   const handleActionClick = (action, rowIndex) => {
//     console.log(`Action: ${action} for row ${rowIndex}`);
    
//     if (action === "edit") {
//       const selectedRow = tableData[rowIndex];
//       setEditData(selectedRow);
      
//       // Parse the address from the row data
//       const addressParts = selectedRow.address ? selectedRow.address.split('\n') : [];
//       const serviceAddress = addressParts.length > 0 
//         ? `${addressParts[0]}\n${addressParts[1]}\n${addressParts[2] || ''}`
//         : "";
      
//       // Parse booking slot
//       const [bookingDate, slot] = selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ') : ['', ''];
//       const bookingSlot = slot === '1st' ? 'First Half' : slot === '2nd' ? 'Second Half' : '';
      
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: bookingDate || "",
//         bookingSlot: bookingSlot || "",
//         serviceAddress: serviceAddress || ""
//       });
      
//       setEditOpen(true);
//     }
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//     setEditData(null);
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSave = () => {
//     console.log("Saving edited data:", formData);
//     // यहाँ आप API call या state update कर सकते हैं
//     // For now, just log and close
//     handleEditClose();
//   };

//   // Get paginated data - हमेशा same data show करेंगे
//   const paginatedData = tableData.slice(0, 6);

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       {/* Edit Booking Modal - EXACTLY LIKE THE IMAGE */}
//       <Dialog
//         open={editOpen}
//         onClose={handleEditClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Edit booking
//           </Typography>
//           <IconButton 
//             onClick={handleEditClose}
//             sx={{ color: textSecondary }}
//           >
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             {/* First Row: Full Name and Contact Number */}
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="contactNumber"
//                   value={formData.contactNumber}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//             </Box>
            
//             {/* Second Row: Email Address and Customer Type */}
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="emailAddress"
//                   value={formData.emailAddress}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <FormControl fullWidth>
//                   <Select
//                     name="customerType"
//                     value={formData.customerType}
//                     onChange={handleFormChange}
//                     sx={{
//                       height: "40px",
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "6px",
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569'
//                       },
//                     }}
//                   >
//                     <MenuItem value="Regular">Regular</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="VIP">VIP</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>
//             </Box>
            
//             {/* All Services Section */}
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 All Services
//               </Typography>
//               <Box sx={{ 
//                 display: "grid", 
//                 gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", 
//                 gap: 1,
//                 mb: 2
//               }}>
//                 {editData?.services?.map((service, index) => (
//                   <Chip
//                     key={index}
//                     label={service}
//                     sx={{
//                       background: "rgba(100, 26, 137, 0.2)",
//                       color: "#C084FC",
//                       border: "1px solid rgba(100, 26, 137, 0.5)",
//                       borderRadius: "4px",
//                       '& .MuiChip-deleteIcon': {
//                         color: '#C084FC'
//                       }
//                     }}
//                   />
//                 ))}
//               </Box>
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1
//                 }}
//               >
//                 + Add Services
//               </Button>
//             </Box>
            
//             {/* Booking Date and Slot */}
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="bookingDate"
//                   value={formData.bookingDate}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Slot
//                 </Typography>
//                 <RadioGroup
//                   row
//                   name="bookingSlot"
//                   value={formData.bookingSlot}
//                   onChange={handleFormChange}
//                 >
//                   <FormControlLabel
//                     value="First Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="First Half"
//                     sx={{ color: textSecondary, mr: 3 }}
//                   />
//                   <FormControlLabel
//                     value="Second Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="Second Half"
//                     sx={{ color: textSecondary }}
//                   />
//                 </RadioGroup>
//               </Box>
//             </Box>
            
//             {/* Service Address */}
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Service Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="serviceAddress"
//                 value={formData.serviceAddress}
//                 onChange={handleFormChange}
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//               />
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1,
//                   mt: 2
//                 }}
//               >
//                 + Add Address
//               </Button>
//             </Box>
//           </Box>
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           borderTop: "1px solid #334155",
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={handleEditClose}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderColor: textSecondary
//               }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleSave}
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
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PendingIcon from "@mui/icons-material/Pending";
// import WorkIcon from "@mui/icons-material/Work";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ReceiptIcon from "@mui/icons-material/Receipt";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different data for different tabs as per image
// const allEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const newEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const technicianAssignedData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const inProgressData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
// ];

// const openCallData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B";
//     case "In Progress": return "#3B82F6";
//     case "Assigned": return "#22C55E";
//     case "Open Call": return "#A855F7";
//     default: return "#94A3B8";
//   }
// };

// const techniciansList = [
//   { name: "Jane Cooper", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
// ];

// const invoiceItems = [
//   { description: "Water Leakage Repair", quantity: 1, unitPrice: 3000.00, total: 3000.00 },
//   { description: "Gas Topup", quantity: 1, unitPrice: 9000.00, total: 9000.00 },
//   { description: "PCB Fault Repair", quantity: 1, unitPrice: 4000.00, total: 4000.00 },
// ];

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [editOpen, setEditOpen] = useState(false);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [assignOpen, setAssignOpen] = useState(false);
//   const [currentView, setCurrentView] = useState("booking"); // booking, assigned, inProgress, payment, invoice
//   const [selectedTechnician, setSelectedTechnician] = useState(null);
  
//   const [formData, setFormData] = useState({
//     fullName: "",
//     contactNumber: "",
//     emailAddress: "",
//     customerType: "",
//     bookingDate: "",
//     bookingSlot: "",
//     serviceAddress: ""
//   });

//   const getCurrentData = () => {
//     switch(activeStat) {
//       case 0: return allEnquirersData;
//       case 1: return newEnquirersData;
//       case 2: return technicianAssignedData;
//       case 3: return inProgressData;
//       case 4: return openCallData;
//       default: return allEnquirersData;
//     }
//   };

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleActionClick = (action, rowIndex) => {
//     const selectedRow = getCurrentData()[rowIndex];
    
//     if (action === "view") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//     } else if (action === "edit") {
//       const addressParts = selectedRow.address ? selectedRow.address.split('\n') : [];
//       const serviceAddress = addressParts.length > 0 
//         ? `${addressParts[0]}\n${addressParts[1]}\n${addressParts[2] || ''}`
//         : "";
      
//       const [bookingDate, slot] = selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ') : ['', ''];
//       const bookingSlot = slot === '1st' ? 'First Half' : slot === '2nd' ? 'Second Half' : '';
      
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: bookingDate || "",
//         bookingSlot: bookingSlot || "",
//         serviceAddress: serviceAddress || ""
//       });
//       setEditOpen(true);
//     } else if (action === "assign") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//       setTimeout(() => {
//         setCurrentView("assigned");
//       }, 100);
//     }
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//   };

//   const handleViewClose = () => {
//     setViewOpen(false);
//     setCurrentView("booking");
//   };

//   const handleAssignClose = () => {
//     setAssignOpen(false);
//     setSelectedTechnician(null);
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSave = () => {
//     console.log("Saving edited data:", formData);
//     handleEditClose();
//   };

//   const handleAssignTechnician = () => {
//     setViewOpen(false);
//     setAssignOpen(true);
//   };

//   const handleMarkInProgress = () => {
//     setCurrentView("inProgress");
//   };

//   const handlePaymentPending = () => {
//     setCurrentView("payment");
//   };

//   const handleCreateInvoice = () => {
//     setCurrentView("invoice");
//   };

//   const handleAssign = (techIndex) => {
//     setSelectedTechnician(techIndex);
//     setTimeout(() => {
//       setAssignOpen(false);
//       setViewOpen(true);
//       setCurrentView("assignedSuccess");
//     }, 500);
//   };

//   const paginatedData = getCurrentData();

//   const renderViewModal = () => {
//     switch(currentView) {
//       case "booking":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                 Booking Detail
//               </Typography>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Booking</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleAssignTechnician}
//                 startIcon={<PersonOutlineIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Assign Technician
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "assigned":
//       case "assignedSuccess":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("booking")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {currentView === "assignedSuccess" && (
//                   <Box sx={{ 
//                     background: "rgba(34, 197, 94, 0.1)", 
//                     border: "1px solid rgba(34, 197, 94, 0.3)",
//                     borderRadius: "8px",
//                     p: 3,
//                     textAlign: "center"
//                   }}>
//                     <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 48, mb: 2 }} />
//                     <Typography sx={{ color: textPrimary, fontSize: 16, mb: 1 }}>
//                       Technician is assigned and will assist you shortly.
//                     </Typography>
//                   </Box>
//                 )}
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#22C55E" }}>Assigned</span>
//                 </Typography>
//               </Box>
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 {currentView === "assigned" ? (
//                   <Button
//                     onClick={handleAssignTechnician}
//                     startIcon={<AssignmentIcon />}
//                     sx={{
//                       background: "#641A89",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#7B2CBF"
//                       }
//                     }}
//                   >
//                     Assign Technician
//                   </Button>
//                 ) : (
//                   <Button
//                     onClick={handleMarkInProgress}
//                     startIcon={<WorkIcon />}
//                     sx={{
//                       background: "#3B82F6",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#2563EB"
//                       }
//                     }}
//                   >
//                     Mark In Progress
//                   </Button>
//                 )}
//               </Box>
//             </DialogActions>
//           </>
//         );
      
//       case "inProgress":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("assigned")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               {/* Same content as assigned view */}
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info - Same as above */}
//                 {/* ... */}
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#3B82F6" }}>In Progress</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handlePaymentPending}
//                 startIcon={<PendingIcon />}
//                 sx={{
//                   background: "#F59E0B",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#D97706"
//                   }
//                 }}
//               >
//                 Payment Pending
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "payment":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("inProgress")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Same customer info as above */}
//                 {/* ... */}
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Payment Pending</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleCreateInvoice}
//                 startIcon={<ReceiptIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Create Invoice
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "invoice":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("payment")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 {/* Invoice Section */}
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Invoice
//                   </Typography>
//                   <Box sx={{ 
//                     background: "#0F172A", 
//                     borderRadius: "8px", 
//                     p: 3,
//                     border: "1px solid #334155"
//                   }}>
//                     <Box sx={{ mb: 3 }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 1 }}>
//                         Mr. Rajesh Kumar
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Phone: +91 98767 76834
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Invoice ID: #ACDOCK0098
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Date: 12-Nov-2024
//                       </Typography>
//                     </Box>
                    
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Description
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Quantity
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Unit Price
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Total
//                             </TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {invoiceItems.map((item, index) => (
//                             <TableRow key={index}>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.description}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.quantity}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.unitPrice.toFixed(2)}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.total.toFixed(2)}
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                           <TableRow>
//                             <TableCell colSpan={3} sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155",
//                               textAlign: "right"
//                             }}>
//                               Total:
//                             </TableCell>
//                             <TableCell sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155"
//                             }}>
//                               ₹16,000.00
//                             </TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </TableContainer>
                    
//                     <Button
//                       startIcon={<AddIcon />}
//                       sx={{
//                         color: "#C084FC",
//                         border: "1px dashed #C084FC",
//                         borderRadius: "6px",
//                         textTransform: "none",
//                         fontSize: 14,
//                         px: 2,
//                         py: 1,
//                         mt: 3
//                       }}
//                     >
//                       Add More
//                     </Button>
//                   </Box>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#A855F7" }}>Invoice Generated</span>
//                 </Typography>
//               </Box>
//               <Button
//                 sx={{
//                   background: "#22C55E",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#16A34A"
//                   }
//                 }}
//               >
//                 Mark as Paid
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       default:
//         return null;
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       {/* Edit Booking Modal */}
//       <Dialog
//         open={editOpen}
//         onClose={handleEditClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Edit booking
//           </Typography>
//           <IconButton onClick={handleEditClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="contactNumber"
//                   value={formData.contactNumber}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="emailAddress"
//                   value={formData.emailAddress}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <FormControl fullWidth>
//                   <Select
//                     name="customerType"
//                     value={formData.customerType}
//                     onChange={handleFormChange}
//                     sx={{
//                       height: "40px",
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "6px",
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569'
//                       },
//                     }}
//                   >
//                     <MenuItem value="Regular">Regular</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="VIP">VIP</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 All Services
//               </Typography>
//               <Box sx={{ 
//                 display: "grid", 
//                 gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", 
//                 gap: 1,
//                 mb: 2
//               }}>
//                 <Chip
//                   label="Window AC - 2"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Vrv/vrf AC - 1"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Tower AC - 4"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Split AC - 5"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Ducted AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Cassette AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//               </Box>
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1
//                 }}
//               >
//                 + Add Services
//               </Button>
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="bookingDate"
//                   value={formData.bookingDate}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Slot
//                 </Typography>
//                 <RadioGroup
//                   row
//                   name="bookingSlot"
//                   value={formData.bookingSlot}
//                   onChange={handleFormChange}
//                 >
//                   <FormControlLabel
//                     value="First Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="First Half"
//                     sx={{ color: textSecondary, mr: 3 }}
//                   />
//                   <FormControlLabel
//                     value="Second Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="Second Half"
//                     sx={{ color: textSecondary }}
//                   />
//                 </RadioGroup>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Service Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="serviceAddress"
//                 value={formData.serviceAddress}
//                 onChange={handleFormChange}
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//               />
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1,
//                   mt: 2
//                 }}
//               >
//                 + Add Address
//               </Button>
//             </Box>
//           </Box>
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           borderTop: "1px solid #334155",
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={handleEditClose}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderColor: textSecondary
//               }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleSave}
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
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* View/Assign Technician Modal */}
//       <Dialog
//         open={viewOpen}
//         onClose={handleViewClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh"
//           }
//         }}
//       >
//         {renderViewModal()}
//       </Dialog>

//       {/* Assign Technician Selection Modal */}
//       <Dialog
//         open={assignOpen}
//         onClose={handleAssignClose}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Assign Technician
//           </Typography>
//           <IconButton onClick={handleAssignClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Full Name
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Courtney Henry"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Contact Number
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="(319) 555-0115"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Email Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="curtis.weaver@example.com"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Customer Type
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Select"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Search Technician
//               </Typography>
//               <TextField
//                 fullWidth
//                 placeholder="Search Technician"
//                 sx={{
//                   mb: 3,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                   sx: { height: "40px" }
//                 }}
//               />
              
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//                 {techniciansList.map((tech, index) => (
//                   <Box 
//                     key={index}
//                     sx={{ 
//                       display: "flex", 
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       p: 2,
//                       background: selectedTechnician === index ? "rgba(100, 26, 137, 0.2)" : "transparent",
//                       border: selectedTechnician === index ? "1px solid #641A89" : "1px solid #334155",
//                       borderRadius: "6px",
//                       cursor: "pointer",
//                       '&:hover': {
//                         background: "rgba(100, 26, 137, 0.1)"
//                       }
//                     }}
//                     onClick={() => handleAssign(index)}
//                   >
//                     <Box>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {tech.name}
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         {tech.contact} • {tech.type}
//                       </Typography>
//                     </Box>
//                     <Button
//                       size="small"
//                       sx={{
//                         background: "#641A89",
//                         color: textPrimary,
//                         borderRadius: "4px",
//                         textTransform: "none",
//                         fontSize: 12,
//                         px: 2,
//                         py: 0.5,
//                         '&:hover': {
//                           background: "#7B2CBF"
//                         }
//                       }}
//                     >
//                       Assign
//                     </Button>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </DialogContent>
//       </Dialog>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
//   Tabs,
//   Tab,
//   Stepper,
//   Step,
//   StepLabel,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Switch,
//   Badge,
// } from "@mui/material";
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PendingIcon from "@mui/icons-material/Pending";
// import WorkIcon from "@mui/icons-material/Work";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import ScheduleIcon from "@mui/icons-material/Schedule";
// import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// import CommentIcon from "@mui/icons-material/Comment";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import HomeIcon from "@mui/icons-material/Home";
// import BusinessIcon from "@mui/icons-material/Business";
// import ApartmentIcon from "@mui/icons-material/Apartment";
// import CheckIcon from "@mui/icons-material/Check";
// import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// import ExpandMore from "@mui/icons-material/ExpandMore";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different data for different tabs as per image
// const allEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const newEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const technicianAssignedData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const inProgressData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
// ];

// const openCallData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B";
//     case "In Progress": return "#3B82F6";
//     case "Assigned": return "#22C55E";
//     case "Open Call": return "#A855F7";
//     default: return "#94A3B8";
//   }
// };

// const techniciansList = [
//   { name: "Jane Cooper", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
// ];

// const invoiceItems = [
//   { description: "Water Leakage Repair", quantity: 1, unitPrice: 3000.00, total: 3000.00 },
//   { description: "Gas Topup", quantity: 1, unitPrice: 9000.00, total: 9000.00 },
//   { description: "PCB Fault Repair", quantity: 1, unitPrice: 4000.00, total: 4000.00 },
// ];

// // Create Booking Data Structures
// const acTypes = [
//   { id: 1, name: "SPLIT AC", count: 0 },
//   { id: 2, name: "VRV/VRF AC", count: 0 },
//   { id: 3, name: "WINDOW AC", count: 0 },
//   { id: 4, name: "DUCTED AC", count: 0 },
//   { id: 5, name: "CASSETTE AC", count: 0 },
//   { id: 6, name: "TOWER AC", count: 0 },
//   { id: 7, name: "CONCEALED AC", count: 0 },
// ];

// const serviceCategories = [
//   { 
//     id: 1, 
//     name: "All Services", 
//     services: [
//       { id: 1, name: "AC Repair", price: 500, selected: false },
//       { id: 2, name: "AC Installation", price: 1500, selected: false },
//       { id: 3, name: "Gas Charging", price: 800, selected: false },
//       { id: 4, name: "Sterilization", price: 300, selected: false },
//       { id: 5, name: "Compressor Repair", price: 2000, selected: false },
//     ]
//   },
//   { 
//     id: 2, 
//     name: "Commercial AC", 
//     services: [
//       { id: 6, name: "VRF System Maintenance", price: 3000, selected: false },
//       { id: 7, name: "Chiller Service", price: 4000, selected: false },
//     ]
//   },
//   { 
//     id: 3, 
//     name: "AMC", 
//     services: [
//       { id: 8, name: "Annual Maintenance Contract", price: 5000, selected: false },
//       { id: 9, name: "Quarterly Maintenance", price: 2000, selected: false },
//     ]
//   },
//   { 
//     id: 4, 
//     name: "Copper Piping", 
//     services: [
//       { id: 10, name: "Copper Pipe Installation", price: 1200, selected: false },
//       { id: 11, name: "Pipe Repair", price: 800, selected: false },
//     ]
//   },
//   { 
//     id: 5, 
//     name: "Others", 
//     services: [
//       { id: 12, name: "Electrical Work", price: 600, selected: false },
//       { id: 13, name: "Duct Cleaning", price: 900, selected: false },
//     ]
//   },
// ];

// const usersList = [
//   { id: 1, name: "Jessica Alba", phone: "+91 98765 43210", email: "jessica@example.com", type: "Regular" },
//   { id: 2, name: "Robert Fox", phone: "+91 98765 43211", email: "robert@example.com", type: "HNI" },
//   { id: 3, name: "Arlene McCoy", phone: "+91 98765 43212", email: "arlene@example.com", type: "VIP" },
//   { id: 4, name: "Jane Cooper", phone: "+91 98765 43213", email: "jane@example.com", type: "Regular" },
// ];

// const addressList = [
//   { 
//     id: 1, 
//     type: "Home", 
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020" 
//   },
//   { 
//     id: 2, 
//     type: "Office", 
//     address: "202, MG Road, Mumbai\nLandmark: Near Station\nMaharashtra - 400001" 
//   },
//   { 
//     id: 3, 
//     type: "Other", 
//     address: "303, Connaught Place, Delhi\nLandmark: Central Park\nDelhi - 110001" 
//   },
// ];

// const EnquirersPage = () => {
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [editOpen, setEditOpen] = useState(false);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [assignOpen, setAssignOpen] = useState(false);
//   const [createBookingOpen, setCreateBookingOpen] = useState(false);
//   const [currentView, setCurrentView] = useState("booking");
//   const [selectedTechnician, setSelectedTechnician] = useState(null);
  
//   const [formData, setFormData] = useState({
//     fullName: "",
//     contactNumber: "",
//     emailAddress: "",
//     customerType: "",
//     bookingDate: "",
//     bookingSlot: "",
//     serviceAddress: ""
//   });

//   // Create Booking States
//   const [activeStep, setActiveStep] = useState(0);
//   const [userType, setUserType] = useState("existing"); // "existing" or "new"
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [newUserData, setNewUserData] = useState({
//     fullName: "",
//     phone: "",
//     email: "",
//     userType: "Regular"
//   });
//   const [acCounts, setAcCounts] = useState(acTypes);
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     houseNumber: "",
//     street: "",
//     landmark: "",
//     city: "",
//     state: "",
//     zipCode: ""
//   });
//   const [bookingDetails, setBookingDetails] = useState({
//     date: "12 November 2024",
//     slot: "First Half",
//     comments: "",
//     coupon: ""
//   });
//   const [expandedServiceCategory, setExpandedServiceCategory] = useState(null);
//   const [showAddAddressForm, setShowAddAddressForm] = useState(false);

//   const steps = ["User", "AC Details", "Services", "Payment", "Booking"];

//   const getCurrentData = () => {
//     switch(activeStat) {
//       case 0: return allEnquirersData;
//       case 1: return newEnquirersData;
//       case 2: return technicianAssignedData;
//       case 3: return inProgressData;
//       case 4: return openCallData;
//       default: return allEnquirersData;
//     }
//   };

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleActionClick = (action, rowIndex) => {
//     const selectedRow = getCurrentData()[rowIndex];
    
//     if (action === "view") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//     } else if (action === "edit") {
//       const addressParts = selectedRow.address ? selectedRow.address.split('\n') : [];
//       const serviceAddress = addressParts.length > 0 
//         ? `${addressParts[0]}\n${addressParts[1]}\n${addressParts[2] || ''}`
//         : "";
      
//       const [bookingDate, slot] = selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ') : ['', ''];
//       const bookingSlot = slot === '1st' ? 'First Half' : slot === '2nd' ? 'Second Half' : '';
      
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: bookingDate || "",
//         bookingSlot: bookingSlot || "",
//         serviceAddress: serviceAddress || ""
//       });
//       setEditOpen(true);
//     } else if (action === "assign") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//       setTimeout(() => {
//         setCurrentView("assigned");
//       }, 100);
//     }
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//   };

//   const handleViewClose = () => {
//     setViewOpen(false);
//     setCurrentView("booking");
//   };

//   const handleAssignClose = () => {
//     setAssignOpen(false);
//     setSelectedTechnician(null);
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSave = () => {
//     console.log("Saving edited data:", formData);
//     handleEditClose();
//   };

//   const handleAssignTechnician = () => {
//     setViewOpen(false);
//     setAssignOpen(true);
//   };

//   const handleMarkInProgress = () => {
//     setCurrentView("inProgress");
//   };

//   const handlePaymentPending = () => {
//     setCurrentView("payment");
//   };

//   const handleCreateInvoice = () => {
//     setCurrentView("invoice");
//   };

//   const handleAssign = (techIndex) => {
//     setSelectedTechnician(techIndex);
//     setTimeout(() => {
//       setAssignOpen(false);
//       setViewOpen(true);
//       setCurrentView("assignedSuccess");
//     }, 500);
//   };

//   // Create Booking Handlers
//   const handleCreateBookingOpen = () => {
//     setCreateBookingOpen(true);
//     setActiveStep(0);
//     setUserType("existing");
//     setSelectedUser(null);
//     setNewUserData({
//       fullName: "",
//       phone: "",
//       email: "",
//       userType: "Regular"
//     });
//     setAcCounts(acTypes.map(ac => ({ ...ac, count: 0 })));
//     setSelectedServices([]);
//     setSelectedAddress(null);
//     setNewAddress({
//       type: "Home",
//       houseNumber: "",
//       street: "",
//       landmark: "",
//       city: "",
//       state: "",
//       zipCode: ""
//     });
//     setBookingDetails({
//       date: "12 November 2024",
//       slot: "First Half",
//       comments: "",
//       coupon: ""
//     });
//   };

//   const handleCreateBookingClose = () => {
//     setCreateBookingOpen(false);
//   };

//   const handleNextStep = () => {
//     if (activeStep < steps.length - 1) {
//       setActiveStep(activeStep + 1);
//     }
//   };

//   const handlePrevStep = () => {
//     if (activeStep > 0) {
//       setActiveStep(activeStep - 1);
//     }
//   };

//   const handleUserTypeChange = (type) => {
//     setUserType(type);
//     if (type === "new") {
//       setSelectedUser(null);
//     }
//   };

//   const handleUserSelect = (user) => {
//     setSelectedUser(user);
//   };

//   const handleNewUserChange = (e) => {
//     const { name, value } = e.target;
//     setNewUserData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleAcCountChange = (id, increment) => {
//     setAcCounts(prev => prev.map(ac => {
//       if (ac.id === id) {
//         const newCount = increment ? ac.count + 1 : Math.max(0, ac.count - 1);
//         return { ...ac, count: newCount };
//       }
//       return ac;
//     }));
//   };

//   const handleServiceToggle = (categoryId, serviceId) => {
//     setSelectedServices(prev => {
//       const serviceIndex = prev.findIndex(s => s.id === serviceId);
//       if (serviceIndex > -1) {
//         return prev.filter(s => s.id !== serviceId);
//       } else {
//         const category = serviceCategories.find(c => c.id === categoryId);
//         const service = category.services.find(s => s.id === serviceId);
//         return [...prev, { ...service, categoryId }];
//       }
//     });
//   };

//   const handleAddressSelect = (address) => {
//     setSelectedAddress(address);
//   };

//   const handleNewAddressChange = (e) => {
//     const { name, value } = e.target;
//     setNewAddress(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleBookingDetailChange = (e) => {
//     const { name, value } = e.target;
//     setBookingDetails(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleServiceCategoryToggle = (categoryId) => {
//     setExpandedServiceCategory(expandedServiceCategory === categoryId ? null : categoryId);
//   };

//   const handleAddAddress = () => {
//     if (newAddress.houseNumber && newAddress.street && newAddress.city && newAddress.zipCode) {
//       const newAddr = {
//         id: addressList.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.houseNumber}, ${newAddress.street}\nLandmark: ${newAddress.landmark}\n${newAddress.city}, ${newAddress.state} - ${newAddress.zipCode}`
//       };
//       setSelectedAddress(newAddr);
//       setShowAddAddressForm(false);
//       setNewAddress({
//         type: "Home",
//         houseNumber: "",
//         street: "",
//         landmark: "",
//         city: "",
//         state: "",
//         zipCode: ""
//       });
//     }
//   };

//   const handleCompleteBooking = () => {
//     console.log("Booking completed:", {
//       user: userType === "existing" ? selectedUser : newUserData,
//       acCounts,
//       selectedServices,
//       address: selectedAddress,
//       bookingDetails
//     });
//     handleCreateBookingClose();
//   };

//   const renderStepContent = () => {
//     switch (activeStep) {
//       case 0: // User Selection
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               User Selection
//             </Typography>
            
//             {/* User Type Tabs */}
//             <Box sx={{ mb: 4 }}>
//               <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//                 <Tabs 
//                   value={userType} 
//                   onChange={(e, newValue) => handleUserTypeChange(newValue)}
//                   sx={{
//                     '& .MuiTab-root': {
//                       color: textSecondary,
//                       textTransform: 'none',
//                       fontSize: 14,
//                       minHeight: 48,
//                       '&.Mui-selected': {
//                         color: '#C084FC',
//                       }
//                     },
//                     '& .MuiTabs-indicator': {
//                       backgroundColor: '#C084FC',
//                     }
//                   }}
//                 >
//                   <Tab label="Existing User" value="existing" />
//                   <Tab label="New User" value="new" />
//                 </Tabs>
//               </Box>
              
//               {/* Existing User Selection */}
//               {userType === "existing" && (
//                 <Box sx={{ mt: 3 }}>
//                   <TextField
//                     fullWidth
//                     placeholder="Search user..."
//                     sx={{
//                       mb: 3,
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "6px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <SearchIcon sx={{ color: textSecondary }} />
//                         </InputAdornment>
//                       ),
//                       sx: { height: "40px" }
//                     }}
//                   />
                  
//                   <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
//                     {usersList.map((user) => (
//                       <Box
//                         key={user.id}
//                         onClick={() => handleUserSelect(user)}
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           p: 2,
//                           mb: 1,
//                           background: selectedUser?.id === user.id ? 'rgba(100, 26, 137, 0.2)' : 'transparent',
//                           border: selectedUser?.id === user.id ? '1px solid #641A89' : '1px solid #334155',
//                           borderRadius: '8px',
//                           cursor: 'pointer',
//                           '&:hover': {
//                             background: 'rgba(100, 26, 137, 0.1)'
//                           }
//                         }}
//                       >
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar sx={{ width: 40, height: 40, bgcolor: '#641A89' }}>
//                             <PersonIcon />
//                           </Avatar>
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                               {user.name}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                               {user.phone} • {user.type}
//                             </Typography>
//                           </Box>
//                         </Box>
//                         {selectedUser?.id === user.id && (
//                           <CheckIcon sx={{ color: '#22C55E' }} />
//                         )}
//                       </Box>
//                     ))}
//                   </Box>
//                 </Box>
//               )}
              
//               {/* New User Form */}
//               {userType === "new" && (
//                 <Box sx={{ mt: 3 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Full Name
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="fullName"
//                         value={newUserData.fullName}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter full name"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <AccountCircleIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Phone Number
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="phone"
//                         value={newUserData.phone}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter phone number"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <PhoneIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Email Address
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="email"
//                         value={newUserData.email}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter email address"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <EmailIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         User Type
//                       </Typography>
//                       <FormControl fullWidth>
//                         <Select
//                           name="userType"
//                           value={newUserData.userType}
//                           onChange={handleNewUserChange}
//                           sx={{
//                             height: "40px",
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#475569'
//                             },
//                           }}
//                         >
//                           <MenuItem value="Regular">Regular</MenuItem>
//                           <MenuItem value="HNI">HNI</MenuItem>
//                           <MenuItem value="VIP">VIP</MenuItem>
//                           <MenuItem value="SME">SME</MenuItem>
//                         </Select>
//                       </FormControl>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               )}
//             </Box>
//           </Box>
//         );

//       case 1: // AC Details
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               AC Details
//             </Typography>
            
//             <Grid container spacing={2}>
//               {acCounts.map((ac) => (
//                 <Grid item xs={12} sm={6} key={ac.id}>
//                   <Box sx={{ 
//                     background: "#0F172A",
//                     border: "1px solid #334155",
//                     borderRadius: "8px",
//                     p: 2
//                   }}>
//                     <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {ac.name}
//                       </Typography>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <IconButton
//                           size="small"
//                           onClick={() => handleAcCountChange(ac.id, false)}
//                           sx={{
//                             color: textSecondary,
//                             background: 'rgba(148, 163, 184, 0.1)',
//                             width: 24,
//                             height: 24
//                           }}
//                         >
//                           <Typography sx={{ fontSize: 14 }}>-</Typography>
//                         </IconButton>
//                         <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
//                           {ac.count}
//                         </Typography>
//                         <IconButton
//                           size="small"
//                           onClick={() => handleAcCountChange(ac.id, true)}
//                           sx={{
//                             color: textSecondary,
//                             background: 'rgba(148, 163, 184, 0.1)',
//                             width: 24,
//                             height: 24
//                           }}
//                         >
//                           <Typography sx={{ fontSize: 14 }}>+</Typography>
//                         </IconButton>
//                       </Box>
//                     </Box>
//                     <Button
//                       fullWidth
//                       size="small"
//                       startIcon={<ExpandMoreIcon />}
//                       sx={{
//                         color: '#C084FC',
//                         border: '1px dashed #C084FC',
//                         borderRadius: '4px',
//                         textTransform: 'none',
//                         fontSize: 12
//                       }}
//                     >
//                       Manage
//                     </Button>
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
            
//             <Box sx={{ mt: 3 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Total ACs: {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//               </Typography>
//             </Box>
//           </Box>
//         );

//       case 2: // Services
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Services
//             </Typography>
            
//             <Box sx={{ mb: 3 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Select Service Category
//               </Typography>
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                 {serviceCategories.map((category) => (
//                   <Chip
//                     key={category.id}
//                     label={category.name}
//                     onClick={() => handleServiceCategoryToggle(category.id)}
//                     sx={{
//                       background: expandedServiceCategory === category.id ? '#641A89' : 'rgba(100, 26, 137, 0.1)',
//                       color: expandedServiceCategory === category.id ? textPrimary : '#C084FC',
//                       border: '1px solid rgba(100, 26, 137, 0.5)',
//                       borderRadius: '4px',
//                       '&:hover': {
//                         background: '#641A89'
//                       }
//                     }}
//                   />
//                 ))}
//               </Box>
//             </Box>
            
//             {/* Services List */}
//             {expandedServiceCategory && (
//               <Box sx={{ 
//                 background: '#0F172A',
//                 border: '1px solid #334155',
//                 borderRadius: '8px',
//                 p: 2,
//                 mb: 3
//               }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                     {serviceCategories.find(c => c.id === expandedServiceCategory)?.name}
//                   </Typography>
//                   <IconButton
//                     size="small"
//                     onClick={() => setExpandedServiceCategory(null)}
//                     sx={{ color: textSecondary }}
//                   >
//                     <CloseIcon fontSize="small" />
//                   </IconButton>
//                 </Box>
                
//                 <Grid container spacing={2}>
//                   {serviceCategories
//                     .find(c => c.id === expandedServiceCategory)
//                     ?.services.map((service) => (
//                       <Grid item xs={12} sm={6} key={service.id}>
//                         <Box
//                           onClick={() => handleServiceToggle(expandedServiceCategory, service.id)}
//                           sx={{
//                             display: 'flex',
//                             justifyContent: 'space-between',
//                             alignItems: 'center',
//                             p: 2,
//                             background: selectedServices.some(s => s.id === service.id) 
//                               ? 'rgba(100, 26, 137, 0.2)' 
//                               : 'transparent',
//                             border: selectedServices.some(s => s.id === service.id)
//                               ? '1px solid #641A89'
//                               : '1px solid #334155',
//                             borderRadius: '6px',
//                             cursor: 'pointer',
//                             '&:hover': {
//                               background: 'rgba(100, 26, 137, 0.1)'
//                             }
//                           }}
//                         >
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                               {service.name}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                               ₹{service.price}
//                             </Typography>
//                           </Box>
//                           {selectedServices.some(s => s.id === service.id) && (
//                             <CheckIcon sx={{ color: '#22C55E' }} />
//                           )}
//                         </Box>
//                       </Grid>
//                     ))}
//                 </Grid>
//               </Box>
//             )}
            
//             {/* Selected Services Summary */}
//             {selectedServices.length > 0 && (
//               <Box sx={{ 
//                 background: '#0F172A',
//                 border: '1px solid #334155',
//                 borderRadius: '8px',
//                 p: 2
//               }}>
//                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 2 }}>
//                   Selected Services ({selectedServices.length})
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                   {selectedServices.map((service) => (
//                     <Chip
//                       key={service.id}
//                       label={`${service.name} - ₹${service.price}`}
//                       onDelete={() => handleServiceToggle(service.categoryId, service.id)}
//                       sx={{
//                         background: 'rgba(100, 26, 137, 0.2)',
//                         color: '#C084FC',
//                         border: '1px solid rgba(100, 26, 137, 0.5)',
//                         borderRadius: '4px',
//                       }}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             )}
//           </Box>
//         );

//       case 3: // Payment & Address
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Payment & Address
//             </Typography>
            
//             {/* Address Selection */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Service Address
//               </Typography>
              
//               {/* Address List */}
//               {!showAddAddressForm ? (
//                 <>
//                   <Box sx={{ mb: 2 }}>
//                     {addressList.map((address) => (
//                       <Box
//                         key={address.id}
//                         onClick={() => handleAddressSelect(address)}
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           p: 2,
//                           mb: 1,
//                           background: selectedAddress?.id === address.id 
//                             ? 'rgba(100, 26, 137, 0.2)' 
//                             : 'transparent',
//                           border: selectedAddress?.id === address.id
//                             ? '1px solid #641A89'
//                             : '1px solid #334155',
//                           borderRadius: '8px',
//                           cursor: 'pointer',
//                           '&:hover': {
//                             background: 'rgba(100, 26, 137, 0.1)'
//                           }
//                         }}
//                       >
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           {address.type === "Home" && <HomeIcon sx={{ color: textSecondary }} />}
//                           {address.type === "Office" && <BusinessIcon sx={{ color: textSecondary }} />}
//                           {address.type === "Other" && <ApartmentIcon sx={{ color: textSecondary }} />}
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500, mb: 0.5 }}>
//                               {address.type}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12, whiteSpace: 'pre-line' }}>
//                               {address.address}
//                             </Typography>
//                           </Box>
//                         </Box>
//                         {selectedAddress?.id === address.id && (
//                           <CheckIcon sx={{ color: '#22C55E' }} />
//                         )}
//                       </Box>
//                     ))}
//                   </Box>
                  
//                   <Button
//                     fullWidth
//                     startIcon={<AddIcon />}
//                     onClick={() => setShowAddAddressForm(true)}
//                     sx={{
//                       color: '#C084FC',
//                       border: '1px dashed #C084FC',
//                       borderRadius: '6px',
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1
//                     }}
//                   >
//                     Add Address
//                   </Button>
//                 </>
//               ) : (
//                 <Box sx={{ 
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 3
//                 }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       Add New Address
//                     </Typography>
//                     <IconButton
//                       size="small"
//                       onClick={() => setShowAddAddressForm(false)}
//                       sx={{ color: textSecondary }}
//                     >
//                       <CloseIcon fontSize="small" />
//                     </IconButton>
//                   </Box>
                  
//                   <Grid container spacing={2}>
//                     <Grid item xs={12}>
//                       <FormControl fullWidth>
//                         <InputLabel sx={{ color: textSecondary, fontSize: 14 }}>Address Type</InputLabel>
//                         <Select
//                           name="type"
//                           value={newAddress.type}
//                           onChange={handleNewAddressChange}
//                           sx={{
//                             height: "40px",
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#475569'
//                             },
//                           }}
//                         >
//                           <MenuItem value="Home">Home</MenuItem>
//                           <MenuItem value="Office">Office</MenuItem>
//                           <MenuItem value="Other">Other</MenuItem>
//                         </Select>
//                       </FormControl>
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="houseNumber"
//                         value={newAddress.houseNumber}
//                         onChange={handleNewAddressChange}
//                         placeholder="House Number"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="street"
//                         value={newAddress.street}
//                         onChange={handleNewAddressChange}
//                         placeholder="Street"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <TextField
//                         fullWidth
//                         name="landmark"
//                         value={newAddress.landmark}
//                         onChange={handleNewAddressChange}
//                         placeholder="Landmark"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="city"
//                         value={newAddress.city}
//                         onChange={handleNewAddressChange}
//                         placeholder="City"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="state"
//                         value={newAddress.state}
//                         onChange={handleNewAddressChange}
//                         placeholder="State"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <TextField
//                         fullWidth
//                         name="zipCode"
//                         value={newAddress.zipCode}
//                         onChange={handleNewAddressChange}
//                         placeholder="Zip Code"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                         <Button
//                           onClick={() => setShowAddAddressForm(false)}
//                           sx={{
//                             color: textSecondary,
//                             border: '1px solid #475569',
//                             borderRadius: '6px',
//                             textTransform: 'none',
//                             fontSize: 14,
//                             px: 3,
//                             py: 1
//                           }}
//                         >
//                           Cancel
//                         </Button>
//                         <Button
//                           onClick={handleAddAddress}
//                           sx={{
//                             background: '#641A89',
//                             color: textPrimary,
//                             borderRadius: '6px',
//                             textTransform: 'none',
//                             fontSize: 14,
//                             px: 3,
//                             py: 1,
//                             '&:hover': {
//                               background: '#7B2CBF'
//                             }
//                           }}
//                         >
//                           Save Address
//                         </Button>
//                       </Box>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               )}
//             </Box>
            
//             {/* Payment Summary */}
//             <Box sx={{ 
//               background: '#0F172A',
//               border: '1px solid #334155',
//               borderRadius: '8px',
//               p: 3
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 3 }}>
//                 Payment Summary
//               </Typography>
              
//               <Box sx={{ mb: 2 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     AC Count
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                   </Typography>
//                 </Box>
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     Services Selected
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedServices.length}
//                   </Typography>
//                 </Box>
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     Service Charges
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Box>
                
//                 <Divider sx={{ borderColor: '#334155', my: 2 }} />
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                     Total Amount
//                   </Typography>
//                   <Typography sx={{ color: '#C084FC', fontSize: 16, fontWeight: 700 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Box>
//               </Box>
              
//               {/* Coupon Code */}
//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Apply Coupon
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="coupon"
//                   value={bookingDetails.coupon}
//                   onChange={handleBookingDetailChange}
//                   placeholder="Enter coupon code"
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <LocalOfferIcon sx={{ color: textSecondary }} />
//                       </InputAdornment>
//                     ),
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Box>
//           </Box>
//         );

//       case 4: // Booking Details
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Booking Details
//             </Typography>
            
//             {/* Booking Date & Time */}
//             <Box sx={{ mb: 4 }}>
//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Date
//                   </Typography>
//                   <TextField
//                     fullWidth
//                     name="date"
//                     value={bookingDetails.date}
//                     onChange={handleBookingDetailChange}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "6px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <CalendarTodayIcon sx={{ color: textSecondary }} />
//                         </InputAdornment>
//                       ),
//                       sx: { height: "40px" }
//                     }}
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <RadioGroup
//                     row
//                     name="slot"
//                     value={bookingDetails.slot}
//                     onChange={handleBookingDetailChange}
//                     sx={{ mt: 1 }}
//                   >
//                     <FormControlLabel
//                       value="First Half"
//                       control={
//                         <Radio 
//                           sx={{ 
//                             color: '#475569',
//                             '&.Mui-checked': {
//                               color: '#C084FC'
//                             }
//                           }} 
//                         />
//                       }
//                       label="First Half"
//                       sx={{ color: textSecondary, mr: 3 }}
//                     />
//                     <FormControlLabel
//                       value="Second Half"
//                       control={
//                         <Radio 
//                           sx={{ 
//                             color: '#475569',
//                             '&.Mui-checked': {
//                               color: '#C084FC'
//                             }
//                           }} 
//                         />
//                       }
//                       label="Second Half"
//                       sx={{ color: textSecondary }}
//                     />
//                   </RadioGroup>
//                 </Grid>
//               </Grid>
//             </Box>
            
//             {/* Comments */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Comments (Optional)
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="comments"
//                 value={bookingDetails.comments}
//                 onChange={handleBookingDetailChange}
//                 placeholder="Add any special instructions or comments..."
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
//                       <CommentIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />
//             </Box>
            
//             {/* Summary Card */}
//             <Box sx={{ 
//               background: '#0F172A',
//               border: '1px solid #334155',
//               borderRadius: '8px',
//               p: 3
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 3 }}>
//                 Booking Summary
//               </Typography>
              
//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Customer
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {userType === 'existing' 
//                       ? selectedUser?.name || 'Not selected'
//                       : newUserData.fullName || 'New customer'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Contact
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {userType === 'existing' 
//                       ? selectedUser?.phone || '-'
//                       : newUserData.phone || '-'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Total ACs
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Services
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedServices.length} selected
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedAddress?.type || 'Not selected'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Booking Date
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {bookingDetails.date}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {bookingDetails.slot}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Total Amount
//                   </Typography>
//                   <Typography sx={{ color: '#C084FC', fontSize: 14, fontWeight: 700 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Grid>
//               </Grid>
//             </Box>
//           </Box>
//         );

//       default:
//         return null;
//     }
//   };

//   const renderViewModal = () => {
//     switch(currentView) {
//       case "booking":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                 Booking Detail
//               </Typography>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Booking</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleAssignTechnician}
//                 startIcon={<PersonOutlineIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Assign Technician
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "assigned":
//       case "assignedSuccess":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("booking")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {currentView === "assignedSuccess" && (
//                   <Box sx={{ 
//                     background: "rgba(34, 197, 94, 0.1)", 
//                     border: "1px solid rgba(34, 197, 94, 0.3)",
//                     borderRadius: "8px",
//                     p: 3,
//                     textAlign: "center"
//                   }}>
//                     <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 48, mb: 2 }} />
//                     <Typography sx={{ color: textPrimary, fontSize: 16, mb: 1 }}>
//                       Technician is assigned and will assist you shortly.
//                     </Typography>
//                   </Box>
//                 )}
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#22C55E" }}>Assigned</span>
//                 </Typography>
//               </Box>
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 {currentView === "assigned" ? (
//                   <Button
//                     onClick={handleAssignTechnician}
//                     startIcon={<AssignmentIcon />}
//                     sx={{
//                       background: "#641A89",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#7B2CBF"
//                       }
//                     }}
//                   >
//                     Assign Technician
//                   </Button>
//                 ) : (
//                   <Button
//                     onClick={handleMarkInProgress}
//                     startIcon={<WorkIcon />}
//                     sx={{
//                       background: "#3B82F6",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#2563EB"
//                       }
//                     }}
//                   >
//                     Mark In Progress
//                   </Button>
//                 )}
//               </Box>
//             </DialogActions>
//           </>
//         );
      
//       case "inProgress":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("assigned")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#3B82F6" }}>In Progress</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handlePaymentPending}
//                 startIcon={<PendingIcon />}
//                 sx={{
//                   background: "#F59E0B",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#D97706"
//                   }
//                 }}
//               >
//                 Payment Pending
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "payment":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("inProgress")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Payment Pending</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleCreateInvoice}
//                 startIcon={<ReceiptIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Create Invoice
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "invoice":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("payment")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 {/* Invoice Section */}
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Invoice
//                   </Typography>
//                   <Box sx={{ 
//                     background: "#0F172A", 
//                     borderRadius: "8px", 
//                     p: 3,
//                     border: "1px solid #334155"
//                   }}>
//                     <Box sx={{ mb: 3 }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 1 }}>
//                         Mr. Rajesh Kumar
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Phone: +91 98767 76834
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Invoice ID: #ACDOCK0098
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Date: 12-Nov-2024
//                       </Typography>
//                     </Box>
                    
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Description
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Quantity
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Unit Price
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Total
//                             </TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {invoiceItems.map((item, index) => (
//                             <TableRow key={index}>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.description}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.quantity}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.unitPrice.toFixed(2)}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.total.toFixed(2)}
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                           <TableRow>
//                             <TableCell colSpan={3} sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155",
//                               textAlign: "right"
//                             }}>
//                               Total:
//                             </TableCell>
//                             <TableCell sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155"
//                             }}>
//                               ₹16,000.00
//                             </TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </TableContainer>
                    
//                     <Button
//                       startIcon={<AddIcon />}
//                       sx={{
//                         color: "#C084FC",
//                         border: "1px dashed #C084FC",
//                         borderRadius: "6px",
//                         textTransform: "none",
//                         fontSize: 14,
//                         px: 2,
//                         py: 1,
//                         mt: 3
//                       }}
//                     >
//                       Add More
//                     </Button>
//                   </Box>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#A855F7" }}>Invoice Generated</span>
//                 </Typography>
//               </Box>
//               <Button
//                 sx={{
//                   background: "#22C55E",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#16A34A"
//                   }
//                 }}
//               >
//                 Mark as Paid
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       default:
//         return null;
//     }
//   };

//   const paginatedData = getCurrentData();

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 onClick={handleCreateBookingOpen}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       {/* Edit Booking Modal */}
//       <Dialog
//         open={editOpen}
//         onClose={handleEditClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Edit booking
//           </Typography>
//           <IconButton onClick={handleEditClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="contactNumber"
//                   value={formData.contactNumber}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="emailAddress"
//                   value={formData.emailAddress}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <FormControl fullWidth>
//                   <Select
//                     name="customerType"
//                     value={formData.customerType}
//                     onChange={handleFormChange}
//                     sx={{
//                       height: "40px",
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "6px",
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569'
//                       },
//                     }}
//                   >
//                     <MenuItem value="Regular">Regular</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="VIP">VIP</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 All Services
//               </Typography>
//               <Box sx={{ 
//                 display: "grid", 
//                 gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", 
//                 gap: 1,
//                 mb: 2
//               }}>
//                 <Chip
//                   label="Window AC - 2"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Vrv/vrf AC - 1"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Tower AC - 4"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Split AC - 5"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Ducted AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Cassette AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//               </Box>
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1
//                 }}
//               >
//                 + Add Services
//               </Button>
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="bookingDate"
//                   value={formData.bookingDate}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Slot
//                 </Typography>
//                 <RadioGroup
//                   row
//                   name="bookingSlot"
//                   value={formData.bookingSlot}
//                   onChange={handleFormChange}
//                 >
//                   <FormControlLabel
//                     value="First Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="First Half"
//                     sx={{ color: textSecondary, mr: 3 }}
//                   />
//                   <FormControlLabel
//                     value="Second Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="Second Half"
//                     sx={{ color: textSecondary }}
//                   />
//                 </RadioGroup>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Service Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="serviceAddress"
//                 value={formData.serviceAddress}
//                 onChange={handleFormChange}
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//               />
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1,
//                   mt: 2
//                 }}
//               >
//                 + Add Address
//               </Button>
//             </Box>
//           </Box>
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           borderTop: "1px solid #334155",
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={handleEditClose}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderColor: textSecondary
//               }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleSave}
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
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* View/Assign Technician Modal */}
//       <Dialog
//         open={viewOpen}
//         onClose={handleViewClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh"
//           }
//         }}
//       >
//         {renderViewModal()}
//       </Dialog>

//       {/* Assign Technician Selection Modal */}
//       <Dialog
//         open={assignOpen}
//         onClose={handleAssignClose}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Assign Technician
//           </Typography>
//           <IconButton onClick={handleAssignClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Full Name
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Courtney Henry"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Contact Number
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="(319) 555-0115"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Email Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="curtis.weaver@example.com"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Customer Type
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Select"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Search Technician
//               </Typography>
//               <TextField
//                 fullWidth
//                 placeholder="Search Technician"
//                 sx={{
//                   mb: 3,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                   sx: { height: "40px" }
//                 }}
//               />
              
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//                 {techniciansList.map((tech, index) => (
//                   <Box 
//                     key={index}
//                     sx={{ 
//                       display: "flex", 
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       p: 2,
//                       background: selectedTechnician === index ? "rgba(100, 26, 137, 0.2)" : "transparent",
//                       border: selectedTechnician === index ? "1px solid #641A89" : "1px solid #334155",
//                       borderRadius: "6px",
//                       cursor: "pointer",
//                       '&:hover': {
//                         background: "rgba(100, 26, 137, 0.1)"
//                       }
//                     }}
//                     onClick={() => handleAssign(index)}
//                   >
//                     <Box>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {tech.name}
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         {tech.contact} • {tech.type}
//                       </Typography>
//                     </Box>
//                     <Button
//                       size="small"
//                       sx={{
//                         background: "#641A89",
//                         color: textPrimary,
//                         borderRadius: "4px",
//                         textTransform: "none",
//                         fontSize: 12,
//                         px: 2,
//                         py: 0.5,
//                         '&:hover': {
//                           background: "#7B2CBF"
//                         }
//                       }}
//                     >
//                       Assign
//                     </Button>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </DialogContent>
//       </Dialog>

//       {/* Create Booking Modal */}
//       <Dialog
//         open={createBookingOpen}
//         onClose={handleCreateBookingClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh",
//             overflow: 'hidden'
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Create Booking
//           </Typography>
//           <IconButton onClick={handleCreateBookingClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         {/* Stepper */}
//         <Box sx={{ px: 3, pt: 2, borderBottom: "1px solid #334155" }}>
//           <Stepper 
//             activeStep={activeStep} 
//             alternativeLabel
//             sx={{
//               '& .MuiStepLabel-root .Mui-completed': {
//                 color: '#22C55E',
//               },
//               '& .MuiStepLabel-root .Mui-active': {
//                 color: '#C084FC',
//               },
//               '& .MuiStepLabel-root .Mui-disabled': {
//                 color: textSecondary,
//               },
//               '& .MuiStepConnector-line': {
//                 borderColor: '#334155',
//               },
//             }}
//           >
//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel 
//                   sx={{
//                     '& .MuiStepLabel-label': {
//                       color: textSecondary,
//                       fontSize: 12,
//                       '&.Mui-active': {
//                         color: '#C084FC',
//                         fontWeight: 600
//                       },
//                       '&.Mui-completed': {
//                         color: textSecondary
//                       }
//                     }
//                   }}
//                 >
//                   {label}
//                 </StepLabel>
//               </Step>
//             ))}
//           </Stepper>
//         </Box>
        
//         {/* Step Content */}
//         <DialogContent sx={{ p: 0, overflow: 'auto' }}>
//           {renderStepContent()}
//         </DialogContent>
        
//         {/* Navigation Buttons */}
//         <DialogActions sx={{ 
//           p: 3, 
//           borderTop: "1px solid #334155",
//           justifyContent: "space-between"
//         }}>
//           <Button
//             onClick={handlePrevStep}
//             disabled={activeStep === 0}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderColor: textSecondary
//               },
//               '&.Mui-disabled': {
//                 color: '#64748B',
//                 borderColor: '#334155'
//               }
//             }}
//           >
//             Previous
//           </Button>
          
//           {activeStep === steps.length - 1 ? (
//             <Button
//               onClick={handleCompleteBooking}
//               sx={{
//                 background: "#22C55E",
//                 color: textPrimary,
//                 borderRadius: "6px",
//                 textTransform: "none",
//                 fontSize: 14,
//                 px: 3,
//                 py: 1,
//                 '&:hover': {
//                   background: "#16A34A"
//                 }
//               }}
//             >
//               Complete Booking
//             </Button>
//           ) : (
//             <Button
//               onClick={handleNextStep}
//               sx={{
//                 background: "#641A89",
//                 color: textPrimary,
//                 borderRadius: "6px",
//                 textTransform: "none",
//                 fontSize: 14,
//                 px: 3,
//                 py: 1,
//                 '&:hover': {
//                   background: "#7B2CBF"
//                 }
//               }}
//             >
//               Next
//             </Button>
//           )}
//         </DialogActions>
//       </Dialog>
//     </DashboardTemplate>
//   );
// };

// export default EnquirersPage;


// // components/pages/EnquiryPage.jsx
// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
//   Tabs,
//   Tab,
//   Stepper,
//   Step,
//   StepLabel,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Switch,
//   Badge,
// } from "@mui/material";
// import { Navigate } from 'react-router-dom';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PendingIcon from "@mui/icons-material/Pending";
// import WorkIcon from "@mui/icons-material/Work";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import ScheduleIcon from "@mui/icons-material/Schedule";
// import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// import CommentIcon from "@mui/icons-material/Comment";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import HomeIcon from "@mui/icons-material/Home";
// import BusinessIcon from "@mui/icons-material/Business";
// import ApartmentIcon from "@mui/icons-material/Apartment";
// import CheckIcon from "@mui/icons-material/Check";
// import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// import ExpandMore from "@mui/icons-material/ExpandMore";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different data for different tabs as per image
// const allEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const newEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const technicianAssignedData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const inProgressData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
// ];

// const openCallData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B";
//     case "In Progress": return "#3B82F6";
//     case "Assigned": return "#22C55E";
//     case "Open Call": return "#A855F7";
//     default: return "#94A3B8";
//   }
// };

// const techniciansList = [
//   { name: "Jane Cooper", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
//   { name: "Arlene McCoy", contact: "(229) 555-0109", type: "Trainee" },
// ];

// const invoiceItems = [
//   { description: "Water Leakage Repair", quantity: 1, unitPrice: 3000.00, total: 3000.00 },
//   { description: "Gas Topup", quantity: 1, unitPrice: 9000.00, total: 9000.00 },
//   { description: "PCB Fault Repair", quantity: 1, unitPrice: 4000.00, total: 4000.00 },
// ];

// // Create Booking Data Structures
// const acTypes = [
//   { id: 1, name: "SPLIT AC", count: 0 },
//   { id: 2, name: "VRV/VRF AC", count: 0 },
//   { id: 3, name: "WINDOW AC", count: 0 },
//   { id: 4, name: "DUCTED AC", count: 0 },
//   { id: 5, name: "CASSETTE AC", count: 0 },
//   { id: 6, name: "TOWER AC", count: 0 },
//   { id: 7, name: "CONCEALED AC", count: 0 },
// ];

// const serviceCategories = [
//   { 
//     id: 1, 
//     name: "All Services", 
//     services: [
//       { id: 1, name: "AC Repair", price: 500, selected: false },
//       { id: 2, name: "AC Installation", price: 1500, selected: false },
//       { id: 3, name: "Gas Charging", price: 800, selected: false },
//       { id: 4, name: "Sterilization", price: 300, selected: false },
//       { id: 5, name: "Compressor Repair", price: 2000, selected: false },
//     ]
//   },
//   { 
//     id: 2, 
//     name: "Commercial AC", 
//     services: [
//       { id: 6, name: "VRF System Maintenance", price: 3000, selected: false },
//       { id: 7, name: "Chiller Service", price: 4000, selected: false },
//     ]
//   },
//   { 
//     id: 3, 
//     name: "AMC", 
//     services: [
//       { id: 8, name: "Annual Maintenance Contract", price: 5000, selected: false },
//       { id: 9, name: "Quarterly Maintenance", price: 2000, selected: false },
//     ]
//   },
//   { 
//     id: 4, 
//     name: "Copper Piping", 
//     services: [
//       { id: 10, name: "Copper Pipe Installation", price: 1200, selected: false },
//       { id: 11, name: "Pipe Repair", price: 800, selected: false },
//     ]
//   },
//   { 
//     id: 5, 
//     name: "Others", 
//     services: [
//       { id: 12, name: "Electrical Work", price: 600, selected: false },
//       { id: 13, name: "Duct Cleaning", price: 900, selected: false },
//     ]
//   },
// ];

// const usersList = [
//   { id: 1, name: "Jessica Alba", phone: "+91 98765 43210", email: "jessica@example.com", type: "Regular" },
//   { id: 2, name: "Robert Fox", phone: "+91 98765 43211", email: "robert@example.com", type: "HNI" },
//   { id: 3, name: "Arlene McCoy", phone: "+91 98765 43212", email: "arlene@example.com", type: "VIP" },
//   { id: 4, name: "Jane Cooper", phone: "+91 98765 43213", email: "jane@example.com", type: "Regular" },
// ];

// const addressList = [
//   { 
//     id: 1, 
//     type: "Home", 
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020" 
//   },
//   { 
//     id: 2, 
//     type: "Office", 
//     address: "202, MG Road, Mumbai\nLandmark: Near Station\nMaharashtra - 400001" 
//   },
//   { 
//     id: 3, 
//     type: "Other", 
//     address: "303, Connaught Place, Delhi\nLandmark: Central Park\nDelhi - 110001" 
//   },
// ];

// const EnquiryPage = () => {
//   const [redirectToBooking, setRedirectToBooking] = useState(false);
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [editOpen, setEditOpen] = useState(false);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [assignOpen, setAssignOpen] = useState(false);
//   const [createBookingOpen, setCreateBookingOpen] = useState(false);
//   const [currentView, setCurrentView] = useState("booking");
//   const [selectedTechnician, setSelectedTechnician] = useState(null);
  
//   const [formData, setFormData] = useState({
//     fullName: "",
//     contactNumber: "",
//     emailAddress: "",
//     customerType: "",
//     bookingDate: "",
//     bookingSlot: "",
//     serviceAddress: ""
//   });

//   // Create Booking States
//   const [activeStep, setActiveStep] = useState(0);
//   const [userType, setUserType] = useState("existing"); // "existing" or "new"
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [newUserData, setNewUserData] = useState({
//     fullName: "",
//     phone: "",
//     email: "",
//     userType: "Regular"
//   });
//   const [acCounts, setAcCounts] = useState(acTypes);
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [newAddress, setNewAddress] = useState({
//     type: "Home",
//     houseNumber: "",
//     street: "",
//     landmark: "",
//     city: "",
//     state: "",
//     zipCode: ""
//   });
//   const [bookingDetails, setBookingDetails] = useState({
//     date: "12 November 2024",
//     slot: "First Half",
//     comments: "",
//     coupon: ""
//   });
//   const [expandedServiceCategory, setExpandedServiceCategory] = useState(null);
//   const [showAddAddressForm, setShowAddAddressForm] = useState(false);

//   const steps = ["User", "AC Details", "Services", "Payment", "Booking"];

//   // Redirect logic
//   if (redirectToBooking) {
//     return <Navigate to="/bookings?create=true" />;
//   }

//   const handleCreateBookingOpen = () => {
//     setRedirectToBooking(true);
//   };

//   const getCurrentData = () => {
//     switch(activeStat) {
//       case 0: return allEnquirersData;
//       case 1: return newEnquirersData;
//       case 2: return technicianAssignedData;
//       case 3: return inProgressData;
//       case 4: return openCallData;
//       default: return allEnquirersData;
//     }
//   };

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleActionClick = (action, rowIndex) => {
//     const selectedRow = getCurrentData()[rowIndex];
    
//     if (action === "view") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//     } else if (action === "edit") {
//       const addressParts = selectedRow.address ? selectedRow.address.split('\n') : [];
//       const serviceAddress = addressParts.length > 0 
//         ? `${addressParts[0]}\n${addressParts[1]}\n${addressParts[2] || ''}`
//         : "";
      
//       const [bookingDate, slot] = selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ') : ['', ''];
//       const bookingSlot = slot === '1st' ? 'First Half' : slot === '2nd' ? 'Second Half' : '';
      
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: bookingDate || "",
//         bookingSlot: bookingSlot || "",
//         serviceAddress: serviceAddress || ""
//       });
//       setEditOpen(true);
//     } else if (action === "assign") {
//       setFormData({
//         fullName: selectedRow.userName || "",
//         contactNumber: selectedRow.userContact || "",
//         emailAddress: selectedRow.email || "",
//         customerType: selectedRow.customerType || "",
//         bookingDate: selectedRow.bookingSlot ? selectedRow.bookingSlot.split(' - ')[0] : "",
//         bookingSlot: selectedRow.bookingSlot ? (selectedRow.bookingSlot.includes('2nd') ? "Second Half" : "First Half") : "",
//         serviceAddress: selectedRow.address || ""
//       });
//       setViewOpen(true);
//       setCurrentView("booking");
//       setTimeout(() => {
//         setCurrentView("assigned");
//       }, 100);
//     }
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//   };

//   const handleViewClose = () => {
//     setViewOpen(false);
//     setCurrentView("booking");
//   };

//   const handleAssignClose = () => {
//     setAssignOpen(false);
//     setSelectedTechnician(null);
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSave = () => {
//     console.log("Saving edited data:", formData);
//     handleEditClose();
//   };

//   const handleAssignTechnician = () => {
//     setViewOpen(false);
//     setAssignOpen(true);
//   };

//   const handleMarkInProgress = () => {
//     setCurrentView("inProgress");
//   };

//   const handlePaymentPending = () => {
//     setCurrentView("payment");
//   };

//   const handleCreateInvoice = () => {
//     setCurrentView("invoice");
//   };

//   const handleAssign = (techIndex) => {
//     setSelectedTechnician(techIndex);
//     setTimeout(() => {
//       setAssignOpen(false);
//       setViewOpen(true);
//       setCurrentView("assignedSuccess");
//     }, 500);
//   };

//   // Remove old create booking handlers since we're redirecting now
//   const handleCreateBookingClose = () => {
//     setCreateBookingOpen(false);
//   };

//   const handleNextStep = () => {
//     if (activeStep < steps.length - 1) {
//       setActiveStep(activeStep + 1);
//     }
//   };

//   const handlePrevStep = () => {
//     if (activeStep > 0) {
//       setActiveStep(activeStep - 1);
//     }
//   };

//   const handleUserTypeChange = (type) => {
//     setUserType(type);
//     if (type === "new") {
//       setSelectedUser(null);
//     }
//   };

//   const handleUserSelect = (user) => {
//     setSelectedUser(user);
//   };

//   const handleNewUserChange = (e) => {
//     const { name, value } = e.target;
//     setNewUserData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleAcCountChange = (id, increment) => {
//     setAcCounts(prev => prev.map(ac => {
//       if (ac.id === id) {
//         const newCount = increment ? ac.count + 1 : Math.max(0, ac.count - 1);
//         return { ...ac, count: newCount };
//       }
//       return ac;
//     }));
//   };

//   const handleServiceToggle = (categoryId, serviceId) => {
//     setSelectedServices(prev => {
//       const serviceIndex = prev.findIndex(s => s.id === serviceId);
//       if (serviceIndex > -1) {
//         return prev.filter(s => s.id !== serviceId);
//       } else {
//         const category = serviceCategories.find(c => c.id === categoryId);
//         const service = category.services.find(s => s.id === serviceId);
//         return [...prev, { ...service, categoryId }];
//       }
//     });
//   };

//   const handleAddressSelect = (address) => {
//     setSelectedAddress(address);
//   };

//   const handleNewAddressChange = (e) => {
//     const { name, value } = e.target;
//     setNewAddress(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleBookingDetailChange = (e) => {
//     const { name, value } = e.target;
//     setBookingDetails(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleServiceCategoryToggle = (categoryId) => {
//     setExpandedServiceCategory(expandedServiceCategory === categoryId ? null : categoryId);
//   };

//   const handleAddAddress = () => {
//     if (newAddress.houseNumber && newAddress.street && newAddress.city && newAddress.zipCode) {
//       const newAddr = {
//         id: addressList.length + 1,
//         type: newAddress.type,
//         address: `${newAddress.houseNumber}, ${newAddress.street}\nLandmark: ${newAddress.landmark}\n${newAddress.city}, ${newAddress.state} - ${newAddress.zipCode}`
//       };
//       setSelectedAddress(newAddr);
//       setShowAddAddressForm(false);
//       setNewAddress({
//         type: "Home",
//         houseNumber: "",
//         street: "",
//         landmark: "",
//         city: "",
//         state: "",
//         zipCode: ""
//       });
//     }
//   };

//   const handleCompleteBooking = () => {
//     console.log("Booking completed:", {
//       user: userType === "existing" ? selectedUser : newUserData,
//       acCounts,
//       selectedServices,
//       address: selectedAddress,
//       bookingDetails
//     });
//     handleCreateBookingClose();
//   };

//   const renderStepContent = () => {
//     switch (activeStep) {
//       case 0: // User Selection
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               User Selection
//             </Typography>
            
//             {/* User Type Tabs */}
//             <Box sx={{ mb: 4 }}>
//               <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//                 <Tabs 
//                   value={userType} 
//                   onChange={(e, newValue) => handleUserTypeChange(newValue)}
//                   sx={{
//                     '& .MuiTab-root': {
//                       color: textSecondary,
//                       textTransform: 'none',
//                       fontSize: 14,
//                       minHeight: 48,
//                       '&.Mui-selected': {
//                         color: '#C084FC',
//                       }
//                     },
//                     '& .MuiTabs-indicator': {
//                       backgroundColor: '#C084FC',
//                     }
//                   }}
//                 >
//                   <Tab label="Existing User" value="existing" />
//                   <Tab label="New User" value="new" />
//                 </Tabs>
//               </Box>
              
//               {/* Existing User Selection */}
//               {userType === "existing" && (
//                 <Box sx={{ mt: 3 }}>
//                   <TextField
//                     fullWidth
//                     placeholder="Search user..."
//                     sx={{
//                       mb: 3,
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "6px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <SearchIcon sx={{ color: textSecondary }} />
//                         </InputAdornment>
//                       ),
//                       sx: { height: "40px" }
//                     }}
//                   />
                  
//                   <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
//                     {usersList.map((user) => (
//                       <Box
//                         key={user.id}
//                         onClick={() => handleUserSelect(user)}
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           p: 2,
//                           mb: 1,
//                           background: selectedUser?.id === user.id ? 'rgba(100, 26, 137, 0.2)' : 'transparent',
//                           border: selectedUser?.id === user.id ? '1px solid #641A89' : '1px solid #334155',
//                           borderRadius: '8px',
//                           cursor: 'pointer',
//                           '&:hover': {
//                             background: 'rgba(100, 26, 137, 0.1)'
//                           }
//                         }}
//                       >
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar sx={{ width: 40, height: 40, bgcolor: '#641A89' }}>
//                             <PersonIcon />
//                           </Avatar>
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                               {user.name}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                               {user.phone} • {user.type}
//                             </Typography>
//                           </Box>
//                         </Box>
//                         {selectedUser?.id === user.id && (
//                           <CheckIcon sx={{ color: '#22C55E' }} />
//                         )}
//                       </Box>
//                     ))}
//                   </Box>
//                 </Box>
//               )}
              
//               {/* New User Form */}
//               {userType === "new" && (
//                 <Box sx={{ mt: 3 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Full Name
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="fullName"
//                         value={newUserData.fullName}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter full name"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <AccountCircleIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Phone Number
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="phone"
//                         value={newUserData.phone}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter phone number"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <PhoneIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         Email Address
//                       </Typography>
//                       <TextField
//                         fullWidth
//                         name="email"
//                         value={newUserData.email}
//                         onChange={handleNewUserChange}
//                         placeholder="Enter email address"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <EmailIcon sx={{ color: textSecondary }} />
//                             </InputAdornment>
//                           ),
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                         User Type
//                       </Typography>
//                       <FormControl fullWidth>
//                         <Select
//                           name="userType"
//                           value={newUserData.userType}
//                           onChange={handleNewUserChange}
//                           sx={{
//                             height: "40px",
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#475569'
//                             },
//                           }}
//                         >
//                           <MenuItem value="Regular">Regular</MenuItem>
//                           <MenuItem value="HNI">HNI</MenuItem>
//                           <MenuItem value="VIP">VIP</MenuItem>
//                           <MenuItem value="SME">SME</MenuItem>
//                         </Select>
//                       </FormControl>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               )}
//             </Box>
//           </Box>
//         );

//       case 1: // AC Details
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               AC Details
//             </Typography>
            
//             <Grid container spacing={2}>
//               {acCounts.map((ac) => (
//                 <Grid item xs={12} sm={6} key={ac.id}>
//                   <Box sx={{ 
//                     background: "#0F172A",
//                     border: "1px solid #334155",
//                     borderRadius: "8px",
//                     p: 2
//                   }}>
//                     <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {ac.name}
//                       </Typography>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <IconButton
//                           size="small"
//                           onClick={() => handleAcCountChange(ac.id, false)}
//                           sx={{
//                             color: textSecondary,
//                             background: 'rgba(148, 163, 184, 0.1)',
//                             width: 24,
//                             height: 24
//                           }}
//                         >
//                           <Typography sx={{ fontSize: 14 }}>-</Typography>
//                         </IconButton>
//                         <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
//                           {ac.count}
//                         </Typography>
//                         <IconButton
//                           size="small"
//                           onClick={() => handleAcCountChange(ac.id, true)}
//                           sx={{
//                             color: textSecondary,
//                             background: 'rgba(148, 163, 184, 0.1)',
//                             width: 24,
//                             height: 24
//                           }}
//                         >
//                           <Typography sx={{ fontSize: 14 }}>+</Typography>
//                         </IconButton>
//                       </Box>
//                     </Box>
//                     <Button
//                       fullWidth
//                       size="small"
//                       startIcon={<ExpandMoreIcon />}
//                       sx={{
//                         color: '#C084FC',
//                         border: '1px dashed #C084FC',
//                         borderRadius: '4px',
//                         textTransform: 'none',
//                         fontSize: 12
//                       }}
//                     >
//                       Manage
//                     </Button>
//                   </Box>
//                 </Grid>
//               ))}
//             </Grid>
            
//             <Box sx={{ mt: 3 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Total ACs: {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//               </Typography>
//             </Box>
//           </Box>
//         );

//       case 2: // Services
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Services
//             </Typography>
            
//             <Box sx={{ mb: 3 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Select Service Category
//               </Typography>
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                 {serviceCategories.map((category) => (
//                   <Chip
//                     key={category.id}
//                     label={category.name}
//                     onClick={() => handleServiceCategoryToggle(category.id)}
//                     sx={{
//                       background: expandedServiceCategory === category.id ? '#641A89' : 'rgba(100, 26, 137, 0.1)',
//                       color: expandedServiceCategory === category.id ? textPrimary : '#C084FC',
//                       border: '1px solid rgba(100, 26, 137, 0.5)',
//                       borderRadius: '4px',
//                       '&:hover': {
//                         background: '#641A89'
//                       }
//                     }}
//                   />
//                 ))}
//               </Box>
//             </Box>
            
//             {/* Services List */}
//             {expandedServiceCategory && (
//               <Box sx={{ 
//                 background: '#0F172A',
//                 border: '1px solid #334155',
//                 borderRadius: '8px',
//                 p: 2,
//                 mb: 3
//               }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                     {serviceCategories.find(c => c.id === expandedServiceCategory)?.name}
//                   </Typography>
//                   <IconButton
//                     size="small"
//                     onClick={() => setExpandedServiceCategory(null)}
//                     sx={{ color: textSecondary }}
//                   >
//                     <CloseIcon fontSize="small" />
//                   </IconButton>
//                 </Box>
                
//                 <Grid container spacing={2}>
//                   {serviceCategories
//                     .find(c => c.id === expandedServiceCategory)
//                     ?.services.map((service) => (
//                       <Grid item xs={12} sm={6} key={service.id}>
//                         <Box
//                           onClick={() => handleServiceToggle(expandedServiceCategory, service.id)}
//                           sx={{
//                             display: 'flex',
//                             justifyContent: 'space-between',
//                             alignItems: 'center',
//                             p: 2,
//                             background: selectedServices.some(s => s.id === service.id) 
//                               ? 'rgba(100, 26, 137, 0.2)' 
//                               : 'transparent',
//                             border: selectedServices.some(s => s.id === service.id)
//                               ? '1px solid #641A89'
//                               : '1px solid #334155',
//                             borderRadius: '6px',
//                             cursor: 'pointer',
//                             '&:hover': {
//                               background: 'rgba(100, 26, 137, 0.1)'
//                             }
//                           }}
//                         >
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                               {service.name}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                               ₹{service.price}
//                             </Typography>
//                           </Box>
//                           {selectedServices.some(s => s.id === service.id) && (
//                             <CheckIcon sx={{ color: '#22C55E' }} />
//                           )}
//                         </Box>
//                       </Grid>
//                     ))}
//                 </Grid>
//               </Box>
//             )}
            
//             {/* Selected Services Summary */}
//             {selectedServices.length > 0 && (
//               <Box sx={{ 
//                 background: '#0F172A',
//                 border: '1px solid #334155',
//                 borderRadius: '8px',
//                 p: 2
//               }}>
//                 <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 2 }}>
//                   Selected Services ({selectedServices.length})
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                   {selectedServices.map((service) => (
//                     <Chip
//                       key={service.id}
//                       label={`${service.name} - ₹${service.price}`}
//                       onDelete={() => handleServiceToggle(service.categoryId, service.id)}
//                       sx={{
//                         background: 'rgba(100, 26, 137, 0.2)',
//                         color: '#C084FC',
//                         border: '1px solid rgba(100, 26, 137, 0.5)',
//                         borderRadius: '4px',
//                       }}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             )}
//           </Box>
//         );

//       case 3: // Payment & Address
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Payment & Address
//             </Typography>
            
//             {/* Address Selection */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Service Address
//               </Typography>
              
//               {/* Address List */}
//               {!showAddAddressForm ? (
//                 <>
//                   <Box sx={{ mb: 2 }}>
//                     {addressList.map((address) => (
//                       <Box
//                         key={address.id}
//                         onClick={() => handleAddressSelect(address)}
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           p: 2,
//                           mb: 1,
//                           background: selectedAddress?.id === address.id 
//                             ? 'rgba(100, 26, 137, 0.2)' 
//                             : 'transparent',
//                           border: selectedAddress?.id === address.id
//                             ? '1px solid #641A89'
//                             : '1px solid #334155',
//                           borderRadius: '8px',
//                           cursor: 'pointer',
//                           '&:hover': {
//                             background: 'rgba(100, 26, 137, 0.1)'
//                           }
//                         }}
//                       >
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           {address.type === "Home" && <HomeIcon sx={{ color: textSecondary }} />}
//                           {address.type === "Office" && <BusinessIcon sx={{ color: textSecondary }} />}
//                           {address.type === "Other" && <ApartmentIcon sx={{ color: textSecondary }} />}
//                           <Box>
//                             <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500, mb: 0.5 }}>
//                               {address.type}
//                             </Typography>
//                             <Typography sx={{ color: textSecondary, fontSize: 12, whiteSpace: 'pre-line' }}>
//                               {address.address}
//                             </Typography>
//                           </Box>
//                         </Box>
//                         {selectedAddress?.id === address.id && (
//                           <CheckIcon sx={{ color: '#22C55E' }} />
//                         )}
//                       </Box>
//                     ))}
//                   </Box>
                  
//                   <Button
//                     fullWidth
//                     startIcon={<AddIcon />}
//                     onClick={() => setShowAddAddressForm(true)}
//                     sx={{
//                       color: '#C084FC',
//                       border: '1px dashed #C084FC',
//                       borderRadius: '6px',
//                       textTransform: 'none',
//                       fontSize: 14,
//                       py: 1
//                     }}
//                   >
//                     Add Address
//                   </Button>
//                 </>
//               ) : (
//                 <Box sx={{ 
//                   background: '#0F172A',
//                   border: '1px solid #334155',
//                   borderRadius: '8px',
//                   p: 3
//                 }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                     <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                       Add New Address
//                     </Typography>
//                     <IconButton
//                       size="small"
//                       onClick={() => setShowAddAddressForm(false)}
//                       sx={{ color: textSecondary }}
//                     >
//                       <CloseIcon fontSize="small" />
//                     </IconButton>
//                   </Box>
                  
//                   <Grid container spacing={2}>
//                     <Grid item xs={12}>
//                       <FormControl fullWidth>
//                         <InputLabel sx={{ color: textSecondary, fontSize: 14 }}>Address Type</InputLabel>
//                         <Select
//                           name="type"
//                           value={newAddress.type}
//                           onChange={handleNewAddressChange}
//                           sx={{
//                             height: "40px",
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover .MuiOutlinedInput-notchedOutline': {
//                               borderColor: '#475569'
//                             },
//                           }}
//                         >
//                           <MenuItem value="Home">Home</MenuItem>
//                           <MenuItem value="Office">Office</MenuItem>
//                           <MenuItem value="Other">Other</MenuItem>
//                         </Select>
//                       </FormControl>
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="houseNumber"
//                         value={newAddress.houseNumber}
//                         onChange={handleNewAddressChange}
//                         placeholder="House Number"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="street"
//                         value={newAddress.street}
//                         onChange={handleNewAddressChange}
//                         placeholder="Street"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <TextField
//                         fullWidth
//                         name="landmark"
//                         value={newAddress.landmark}
//                         onChange={handleNewAddressChange}
//                         placeholder="Landmark"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="city"
//                         value={newAddress.city}
//                         onChange={handleNewAddressChange}
//                         placeholder="City"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12} sm={6}>
//                       <TextField
//                         fullWidth
//                         name="state"
//                         value={newAddress.state}
//                         onChange={handleNewAddressChange}
//                         placeholder="State"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <TextField
//                         fullWidth
//                         name="zipCode"
//                         value={newAddress.zipCode}
//                         onChange={handleNewAddressChange}
//                         placeholder="Zip Code"
//                         sx={{
//                           '& .MuiOutlinedInput-root': {
//                             color: textPrimary,
//                             background: "#0F172A",
//                             borderRadius: "6px",
//                             '& fieldset': {
//                               borderColor: '#334155'
//                             },
//                             '&:hover fieldset': {
//                               borderColor: '#475569'
//                             },
//                           },
//                         }}
//                         InputProps={{
//                           sx: { height: "40px" }
//                         }}
//                       />
//                     </Grid>
                    
//                     <Grid item xs={12}>
//                       <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//                         <Button
//                           onClick={() => setShowAddAddressForm(false)}
//                           sx={{
//                             color: textSecondary,
//                             border: '1px solid #475569',
//                             borderRadius: '6px',
//                             textTransform: 'none',
//                             fontSize: 14,
//                             px: 3,
//                             py: 1
//                           }}
//                         >
//                           Cancel
//                         </Button>
//                         <Button
//                           onClick={handleAddAddress}
//                           sx={{
//                             background: '#641A89',
//                             color: textPrimary,
//                             borderRadius: '6px',
//                             textTransform: 'none',
//                             fontSize: 14,
//                             px: 3,
//                             py: 1,
//                             '&:hover': {
//                               background: '#7B2CBF'
//                             }
//                           }}
//                         >
//                           Save Address
//                         </Button>
//                       </Box>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               )}
//             </Box>
            
//             {/* Payment Summary */}
//             <Box sx={{ 
//               background: '#0F172A',
//               border: '1px solid #334155',
//               borderRadius: '8px',
//               p: 3
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 3 }}>
//                 Payment Summary
//               </Typography>
              
//               <Box sx={{ mb: 2 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     AC Count
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                   </Typography>
//                 </Box>
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     Services Selected
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedServices.length}
//                   </Typography>
//                 </Box>
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 13 }}>
//                     Service Charges
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Box>
                
//                 <Divider sx={{ borderColor: '#334155', my: 2 }} />
                
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600 }}>
//                     Total Amount
//                   </Typography>
//                   <Typography sx={{ color: '#C084FC', fontSize: 16, fontWeight: 700 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Box>
//               </Box>
              
//               {/* Coupon Code */}
//               <Box sx={{ mt: 3 }}>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Apply Coupon
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="coupon"
//                   value={bookingDetails.coupon}
//                   onChange={handleBookingDetailChange}
//                   placeholder="Enter coupon code"
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <LocalOfferIcon sx={{ color: textSecondary }} />
//                       </InputAdornment>
//                     ),
//                     sx: { height: "40px" }
//                   }}
//                 />
//               </Box>
//             </Box>
//           </Box>
//         );

//       case 4: // Booking Details
//         return (
//           <Box sx={{ p: 3 }}>
//             <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 3 }}>
//               Booking Details
//             </Typography>
            
//             {/* Booking Date & Time */}
//             <Box sx={{ mb: 4 }}>
//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Date
//                   </Typography>
//                   <TextField
//                     fullWidth
//                     name="date"
//                     value={bookingDetails.date}
//                     onChange={handleBookingDetailChange}
//                     sx={{
//                       '& .MuiOutlinedInput-root': {
//                         color: textPrimary,
//                         background: "#0F172A",
//                         borderRadius: "6px",
//                         '& fieldset': {
//                           borderColor: '#334155'
//                         },
//                         '&:hover fieldset': {
//                           borderColor: '#475569'
//                         },
//                       },
//                     }}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <CalendarTodayIcon sx={{ color: textSecondary }} />
//                         </InputAdornment>
//                       ),
//                       sx: { height: "40px" }
//                     }}
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <RadioGroup
//                     row
//                     name="slot"
//                     value={bookingDetails.slot}
//                     onChange={handleBookingDetailChange}
//                     sx={{ mt: 1 }}
//                   >
//                     <FormControlLabel
//                       value="First Half"
//                       control={
//                         <Radio 
//                           sx={{ 
//                             color: '#475569',
//                             '&.Mui-checked': {
//                               color: '#C084FC'
//                             }
//                           }} 
//                         />
//                       }
//                       label="First Half"
//                       sx={{ color: textSecondary, mr: 3 }}
//                     />
//                     <FormControlLabel
//                       value="Second Half"
//                       control={
//                         <Radio 
//                           sx={{ 
//                             color: '#475569',
//                             '&.Mui-checked': {
//                               color: '#C084FC'
//                             }
//                           }} 
//                         />
//                       }
//                       label="Second Half"
//                       sx={{ color: textSecondary }}
//                     />
//                   </RadioGroup>
//                 </Grid>
//               </Grid>
//             </Box>
            
//             {/* Comments */}
//             <Box sx={{ mb: 4 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Comments (Optional)
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="comments"
//                 value={bookingDetails.comments}
//                 onChange={handleBookingDetailChange}
//                 placeholder="Add any special instructions or comments..."
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
//                       <CommentIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />
//             </Box>
            
//             {/* Summary Card */}
//             <Box sx={{ 
//               background: '#0F172A',
//               border: '1px solid #334155',
//               borderRadius: '8px',
//               p: 3
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 600, mb: 3 }}>
//                 Booking Summary
//               </Typography>
              
//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Customer
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {userType === 'existing' 
//                       ? selectedUser?.name || 'Not selected'
//                       : newUserData.fullName || 'New customer'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Contact
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {userType === 'existing' 
//                       ? selectedUser?.phone || '-'
//                       : newUserData.phone || '-'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Total ACs
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {acCounts.reduce((sum, ac) => sum + ac.count, 0)}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Services
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedServices.length} selected
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {selectedAddress?.type || 'Not selected'}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Booking Date
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {bookingDetails.date}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 13, fontWeight: 500 }}>
//                     {bookingDetails.slot}
//                   </Typography>
//                 </Grid>
                
//                 <Grid item xs={12} sm={6}>
//                   <Typography sx={{ color: textSecondary, fontSize: 12, mb: 0.5 }}>
//                     Total Amount
//                   </Typography>
//                   <Typography sx={{ color: '#C084FC', fontSize: 14, fontWeight: 700 }}>
//                     ₹{selectedServices.reduce((sum, service) => sum + service.price, 0)}
//                   </Typography>
//                 </Grid>
//               </Grid>
//             </Box>
//           </Box>
//         );

//       default:
//         return null;
//     }
//   };

//   const renderViewModal = () => {
//     switch(currentView) {
//       case "booking":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                 Booking Detail
//               </Typography>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Booking</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleAssignTechnician}
//                 startIcon={<PersonOutlineIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Assign Technician
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "assigned":
//       case "assignedSuccess":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("booking")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Booking Slot
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                     {formData.bookingSlot}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                     Address
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 14, whiteSpace: 'pre-line' }}>
//                     {formData.serviceAddress}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {currentView === "assignedSuccess" && (
//                   <Box sx={{ 
//                     background: "rgba(34, 197, 94, 0.1)", 
//                     border: "1px solid rgba(34, 197, 94, 0.3)",
//                     borderRadius: "8px",
//                     p: 3,
//                     textAlign: "center"
//                   }}>
//                     <CheckCircleIcon sx={{ color: "#22C55E", fontSize: 48, mb: 2 }} />
//                     <Typography sx={{ color: textPrimary, fontSize: 16, mb: 1 }}>
//                       Technician is assigned and will assist you shortly.
//                     </Typography>
//                   </Box>
//                 )}
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#22C55E" }}>Assigned</span>
//                 </Typography>
//               </Box>
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 {currentView === "assigned" ? (
//                   <Button
//                     onClick={handleAssignTechnician}
//                     startIcon={<AssignmentIcon />}
//                     sx={{
//                       background: "#641A89",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#7B2CBF"
//                       }
//                     }}
//                   >
//                     Assign Technician
//                   </Button>
//                 ) : (
//                   <Button
//                     onClick={handleMarkInProgress}
//                     startIcon={<WorkIcon />}
//                     sx={{
//                       background: "#3B82F6",
//                       color: textPrimary,
//                       borderRadius: "6px",
//                       textTransform: "none",
//                       fontSize: 14,
//                       px: 3,
//                       py: 1,
//                       '&:hover': {
//                         background: "#2563EB"
//                       }
//                     }}
//                   >
//                     Mark In Progress
//                   </Button>
//                 )}
//               </Box>
//             </DialogActions>
//           </>
//         );
      
//       case "inProgress":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("assigned")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#3B82F6" }}>In Progress</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handlePaymentPending}
//                 startIcon={<PendingIcon />}
//                 sx={{
//                   background: "#F59E0B",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#D97706"
//                   }
//                 }}
//               >
//                 Payment Pending
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "payment":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("inProgress")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Service Detail
//                   </Typography>
//                   <Grid container spacing={2}>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Window AC - 2
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Vrv/vrf AC - 1
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Tower AC - 4
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Split AC - 5
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, mb: 1 }}>
//                         Ducted AC - 3
//                       </Typography>
//                       <Typography sx={{ color: textPrimary, fontSize: 14 }}>
//                         Cassette AC - 3
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#F59E0B" }}>Payment Pending</span>
//                 </Typography>
//               </Box>
//               <Button
//                 onClick={handleCreateInvoice}
//                 startIcon={<ReceiptIcon />}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Create Invoice
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       case "invoice":
//         return (
//           <>
//             <DialogTitle sx={{ 
//               p: 3, 
//               borderBottom: "1px solid #334155",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center"
//             }}>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <IconButton onClick={() => setCurrentView("payment")} sx={{ color: textSecondary }}>
//                   <ArrowBackIcon />
//                 </IconButton>
//                 <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//                   Assign Technician
//                 </Typography>
//               </Box>
//               <IconButton onClick={handleViewClose} sx={{ color: textSecondary }}>
//                 <CloseIcon />
//               </IconButton>
//             </DialogTitle>
            
//             <DialogContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//                 {/* Customer Info */}
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Full Name
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.fullName}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Contact Number
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.contactNumber}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Customer Type
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.customerType}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                       Booking Date
//                     </Typography>
//                     <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 500 }}>
//                       {formData.bookingDate}
//                     </Typography>
//                   </Box>
//                 </Box>
                
//                 {/* Invoice Section */}
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                     Invoice
//                   </Typography>
//                   <Box sx={{ 
//                     background: "#0F172A", 
//                     borderRadius: "8px", 
//                     p: 3,
//                     border: "1px solid #334155"
//                   }}>
//                     <Box sx={{ mb: 3 }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 16, fontWeight: 600, mb: 1 }}>
//                         Mr. Rajesh Kumar
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Phone: +91 98767 76834
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Invoice ID: #ACDOCK0098
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                         Date: 12-Nov-2024
//                       </Typography>
//                     </Box>
                    
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Description
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Quantity
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Unit Price
//                             </TableCell>
//                             <TableCell sx={{ color: textSecondary, fontSize: 12, borderColor: "#334155" }}>
//                               Total
//                             </TableCell>
//                           </TableRow>
//                         </TableHead>
//                         <TableBody>
//                           {invoiceItems.map((item, index) => (
//                             <TableRow key={index}>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.description}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 {item.quantity}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.unitPrice.toFixed(2)}
//                               </TableCell>
//                               <TableCell sx={{ color: textPrimary, fontSize: 12, borderColor: "#334155" }}>
//                                 ₹{item.total.toFixed(2)}
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                           <TableRow>
//                             <TableCell colSpan={3} sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155",
//                               textAlign: "right"
//                             }}>
//                               Total:
//                             </TableCell>
//                             <TableCell sx={{ 
//                               color: textPrimary, 
//                               fontSize: 14, 
//                               fontWeight: 600,
//                               borderColor: "#334155"
//                             }}>
//                               ₹16,000.00
//                             </TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </TableContainer>
                    
//                     <Button
//                       startIcon={<AddIcon />}
//                       sx={{
//                         color: "#C084FC",
//                         border: "1px dashed #C084FC",
//                         borderRadius: "6px",
//                         textTransform: "none",
//                         fontSize: 14,
//                         px: 2,
//                         py: 1,
//                         mt: 3
//                       }}
//                     >
//                       Add More
//                     </Button>
//                   </Box>
//                 </Box>
//               </Box>
//             </DialogContent>
            
//             <DialogActions sx={{ 
//               p: 3, 
//               borderTop: "1px solid #334155",
//               justifyContent: "space-between"
//             }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14 }}>
//                   Status: <span style={{ color: "#A855F7" }}>Invoice Generated</span>
//                 </Typography>
//               </Box>
//               <Button
//                 sx={{
//                   background: "#22C55E",
//                   color: textPrimary,
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 3,
//                   py: 1,
//                   '&:hover': {
//                     background: "#16A34A"
//                   }
//                 }}
//               >
//                 Mark as Paid
//               </Button>
//             </DialogActions>
//           </>
//         );
      
//       default:
//         return null;
//     }
//   };

//   const paginatedData = getCurrentData();

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 onClick={handleCreateBookingOpen}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleActionClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       {/* Edit Booking Modal */}
//       <Dialog
//         open={editOpen}
//         onClose={handleEditClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Edit booking
//           </Typography>
//           <IconButton onClick={handleEditClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Full Name
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Contact Number
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="contactNumber"
//                   value={formData.contactNumber}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Email Address
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="emailAddress"
//                   value={formData.emailAddress}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Customer Type
//                 </Typography>
//                 <FormControl fullWidth>
//                   <Select
//                     name="customerType"
//                     value={formData.customerType}
//                     onChange={handleFormChange}
//                     sx={{
//                       height: "40px",
//                       color: textPrimary,
//                       background: "#0F172A",
//                       borderRadius: "6px",
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#334155'
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#475569'
//                       },
//                     }}
//                   >
//                     <MenuItem value="Regular">Regular</MenuItem>
//                     <MenuItem value="HNI">HNI</MenuItem>
//                     <MenuItem value="VIP">VIP</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 All Services
//               </Typography>
//               <Box sx={{ 
//                 display: "grid", 
//                 gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", 
//                 gap: 1,
//                 mb: 2
//               }}>
//                 <Chip
//                   label="Window AC - 2"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Vrv/vrf AC - 1"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Tower AC - 4"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Split AC - 5"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Ducted AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//                 <Chip
//                   label="Cassette AC - 3"
//                   sx={{
//                     background: "rgba(100, 26, 137, 0.2)",
//                     color: "#C084FC",
//                     border: "1px solid rgba(100, 26, 137, 0.5)",
//                     borderRadius: "4px",
//                   }}
//                 />
//               </Box>
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1
//                 }}
//               >
//                 + Add Services
//               </Button>
//             </Box>
            
//             <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Date
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   name="bookingDate"
//                   value={formData.bookingDate}
//                   onChange={handleFormChange}
//                   sx={{
//                     '& .MuiOutlinedInput-root': {
//                       color: textPrimary,
//                       background: "#0F172A",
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
              
//               <Box>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                   Booking Slot
//                 </Typography>
//                 <RadioGroup
//                   row
//                   name="bookingSlot"
//                   value={formData.bookingSlot}
//                   onChange={handleFormChange}
//                 >
//                   <FormControlLabel
//                     value="First Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="First Half"
//                     sx={{ color: textSecondary, mr: 3 }}
//                   />
//                   <FormControlLabel
//                     value="Second Half"
//                     control={
//                       <Radio 
//                         sx={{ 
//                           color: '#475569',
//                           '&.Mui-checked': {
//                             color: '#C084FC'
//                           }
//                         }} 
//                       />
//                     }
//                     label="Second Half"
//                     sx={{ color: textSecondary }}
//                   />
//                 </RadioGroup>
//               </Box>
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Service Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 name="serviceAddress"
//                 value={formData.serviceAddress}
//                 onChange={handleFormChange}
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//               />
//               <Button
//                 startIcon={<AddIcon />}
//                 sx={{
//                   color: "#C084FC",
//                   border: "1px dashed #C084FC",
//                   borderRadius: "6px",
//                   textTransform: "none",
//                   fontSize: 14,
//                   px: 2,
//                   py: 1,
//                   mt: 2
//                 }}
//               >
//                 + Add Address
//               </Button>
//             </Box>
//           </Box>
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           borderTop: "1px solid #334155",
//           justifyContent: "flex-end",
//           gap: 2
//         }}>
//           <Button
//             onClick={handleEditClose}
//             sx={{
//               color: textSecondary,
//               border: "1px solid #475569",
//               borderRadius: "6px",
//               textTransform: "none",
//               fontSize: 14,
//               px: 3,
//               py: 1,
//               '&:hover': {
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderColor: textSecondary
//               }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleSave}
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
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* View/Assign Technician Modal */}
//       <Dialog
//         open={viewOpen}
//         onClose={handleViewClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155",
//             maxHeight: "90vh"
//           }
//         }}
//       >
//         {renderViewModal()}
//       </Dialog>

//       {/* Assign Technician Selection Modal */}
//       <Dialog
//         open={assignOpen}
//         onClose={handleAssignClose}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{
//           sx: {
//             background: "#1E293B",
//             borderRadius: "12px",
//             color: textPrimary,
//             border: "1px solid #334155"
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
//           <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
//             Assign Technician
//           </Typography>
//           <IconButton onClick={handleAssignClose} sx={{ color: textSecondary }}>
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 3 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Full Name
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Courtney Henry"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Contact Number
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="(319) 555-0115"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Email Address
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="curtis.weaver@example.com"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 1 }}>
//                 Customer Type
//               </Typography>
//               <TextField
//                 fullWidth
//                 value="Select"
//                 sx={{
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   sx: { height: "40px" }
//                 }}
//               />
//             </Box>
            
//             <Box>
//               <Typography sx={{ color: textSecondary, fontSize: 14, mb: 2 }}>
//                 Search Technician
//               </Typography>
//               <TextField
//                 fullWidth
//                 placeholder="Search Technician"
//                 sx={{
//                   mb: 3,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#0F172A",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#334155'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#475569'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary }} />
//                     </InputAdornment>
//                   ),
//                   sx: { height: "40px" }
//                 }}
//               />
              
//               <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//                 {techniciansList.map((tech, index) => (
//                   <Box 
//                     key={index}
//                     sx={{ 
//                       display: "flex", 
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       p: 2,
//                       background: selectedTechnician === index ? "rgba(100, 26, 137, 0.2)" : "transparent",
//                       border: selectedTechnician === index ? "1px solid #641A89" : "1px solid #334155",
//                       borderRadius: "6px",
//                       cursor: "pointer",
//                       '&:hover': {
//                         background: "rgba(100, 26, 137, 0.1)"
//                       }
//                     }}
//                     onClick={() => handleAssign(index)}
//                   >
//                     <Box>
//                       <Typography sx={{ color: textPrimary, fontSize: 14, fontWeight: 500 }}>
//                         {tech.name}
//                       </Typography>
//                       <Typography sx={{ color: textSecondary, fontSize: 12 }}>
//                         {tech.contact} • {tech.type}
//                       </Typography>
//                     </Box>
//                     <Button
//                       size="small"
//                       sx={{
//                         background: "#641A89",
//                         color: textPrimary,
//                         borderRadius: "4px",
//                         textTransform: "none",
//                         fontSize: 12,
//                         px: 2,
//                         py: 0.5,
//                         '&:hover': {
//                           background: "#7B2CBF"
//                         }
//                       }}
//                     >
//                       Assign
//                     </Button>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </DialogContent>
//       </Dialog>
//     </DashboardTemplate>
//   );
// };

// export default EnquiryPage;


// // components/pages/EnquiryPage.jsx
// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
//   Tabs,
//   Tab,
//   Stepper,
//   Step,
//   StepLabel,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Switch,
//   Badge,
// } from "@mui/material";
// import { useNavigate } from 'react-router-dom';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PendingIcon from "@mui/icons-material/Pending";
// import WorkIcon from "@mui/icons-material/Work";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import ScheduleIcon from "@mui/icons-material/Schedule";
// import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// import CommentIcon from "@mui/icons-material/Comment";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import HomeIcon from "@mui/icons-material/Home";
// import BusinessIcon from "@mui/icons-material/Business";
// import ApartmentIcon from "@mui/icons-material/Apartment";
// import CheckIcon from "@mui/icons-material/Check";
// import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// import ExpandMore from "@mui/icons-material/ExpandMore";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different data for different tabs as per image
// const allEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const newEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const technicianAssignedData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const inProgressData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
// ];

// const openCallData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B";
//     case "In Progress": return "#3B82F6";
//     case "Assigned": return "#22C55E";
//     case "Open Call": return "#A855F7";
//     default: return "#94A3B8";
//   }
// };

// const EnquiryPage = () => {
//   const navigate = useNavigate();
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [editOpen, setEditOpen] = useState(false);
  
//   // State for passing data to booking page
//   const [bookingDataToPass, setBookingDataToPass] = useState(null);
//   const [actionType, setActionType] = useState(null); // 'view', 'edit', 'assign'

//   const getCurrentData = () => {
//     switch(activeStat) {
//       case 0: return allEnquirersData;
//       case 1: return newEnquirersData;
//       case 2: return technicianAssignedData;
//       case 3: return inProgressData;
//       case 4: return openCallData;
//       default: return allEnquirersData;
//     }
//   };

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   // Handle icon clicks - redirect to booking page with data
//   const handleIconClick = (action, rowIndex) => {
//     const selectedRow = getCurrentData()[rowIndex];
//     const rowData = {
//       ...selectedRow,
//       originalIndex: rowIndex,
//       tabType: activeStat
//     };
    
//     // Set the data and action type
//     setBookingDataToPass(rowData);
//     setActionType(action);
    
//     // Navigate to booking page with state
//     navigate('/bookings', { 
//       state: { 
//         enquiryData: rowData,
//         action: action,
//         fromEnquiryPage: true
//       }
//     });
//   };

//   // Handle Add Booking button click
//   const handleAddBookingClick = () => {
//     navigate('/bookings', { 
//       state: { 
//         createNew: true,
//         fromEnquiryPage: true
//       }
//     });
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//   };

//   const paginatedData = getCurrentData();

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 onClick={handleAddBookingClick}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           {/* View Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           {/* Edit Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           {/* Assign Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquiryPage;


// // components/pages/EnquiryPage.jsx
// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   RadioGroup,
//   Radio,
//   Divider,
//   Card,
//   CardContent,
//   Grid,
//   Avatar,
//   Checkbox,
//   List,
//   ListItem,
//   ListItemText,
//   Tabs,
//   Tab,
//   Stepper,
//   Step,
//   StepLabel,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Switch,
//   Badge,
// } from "@mui/material";
// import { useNavigate } from 'react-router-dom';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import SearchIcon from "@mui/icons-material/Search";
// import PersonIcon from "@mui/icons-material/Person";
// import AddIcon from "@mui/icons-material/Add";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PendingIcon from "@mui/icons-material/Pending";
// import WorkIcon from "@mui/icons-material/Work";
// import AssignmentIcon from "@mui/icons-material/Assignment";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import ScheduleIcon from "@mui/icons-material/Schedule";
// import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// import CommentIcon from "@mui/icons-material/Comment";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import HomeIcon from "@mui/icons-material/Home";
// import BusinessIcon from "@mui/icons-material/Business";
// import ApartmentIcon from "@mui/icons-material/Apartment";
// import CheckIcon from "@mui/icons-material/Check";
// import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// import ExpandMore from "@mui/icons-material/ExpandMore";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";
// const border = "1px solid #1E293B";

// const stats = [
//   { label: "All Enquirers", active: true },
//   { label: "New Enquirers", active: false },
//   { label: "Technician Assigned", active: false },
//   { label: "In Progress", active: false },
//   { label: "Open Call", active: false },
// ];

// // Different data for different tabs as per image
// const allEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//     email: "arlene@example.com",
//     customerType: "Regular",
//     services: ["AC Service", "Refrigerator Repair"],
//     address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "jane@example.com",
//     customerType: "HNI",
//     services: ["AC Installation"],
//     address: "202, MG Road, Mumbai"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Derrell Steward",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//     email: "bessie@example.com",
//     customerType: "Regular",
//     services: ["Washing Machine Repair"],
//     address: "303, Connaught Place, Delhi"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Floyd Miles",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//     email: "esther@example.com",
//     customerType: "HNI",
//     services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
//     address: "404, Brigade Road, Bangalore"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "Arlene McCoy",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "dianne@example.com",
//     customerType: "Regular",
//     services: ["TV Repair"],
//     address: "505, Park Street, Kolkata"
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Robert Fox",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//     email: "jerome@example.com",
//     customerType: "HNI",
//     services: ["AC Service"],
//     address: "606, Charminar Road, Hyderabad"
//   },
// ];

// const newEnquirersData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const technicianAssignedData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Assigned",
//   },
// ];

// const inProgressData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "Derrell Steward",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "Floyd Miles",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "Arlene McCoy",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "Robert Fox",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "John Doe",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "Jane Smith",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "In Progress",
//   },
// ];

// const openCallData = [
//   {
//     bookingId: "ACDOC1234",
//     userName: "Arlene McCoy",
//     technicianName: "N/A",
//     userContact: "(229) 555-0109",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jane Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Bessie Cooper",
//     technicianName: "N/A",
//     userContact: "(907) 555-0101",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Esther Howard",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 1st",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Dianne Russell",
//     technicianName: "N/A",
//     userContact: "(209) 555-0104",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
//   {
//     bookingId: "ACDOC1234",
//     userName: "Jerome Bell",
//     technicianName: "N/A",
//     userContact: "(505) 555-0125",
//     bookingSlot: "04/01/2025 - 2nd",
//     status: "Booking",
//   },
// ];

// const getStatusColor = (status) => {
//   switch (status) {
//     case "Booking": return "#F59E0B";
//     case "In Progress": return "#3B82F6";
//     case "Assigned": return "#22C55E";
//     case "Open Call": return "#A855F7";
//     default: return "#94A3B8";
//   }
// };

// const EnquiryPage = () => {
//   const navigate = useNavigate();
//   const [activeStat, setActiveStat] = useState(0);
//   const [statsData, setStatsData] = useState(stats);
//   const [currentPage, setCurrentPage] = useState(4);
//   const [editOpen, setEditOpen] = useState(false);
  
//   // State for passing data to booking page
//   const [bookingDataToPass, setBookingDataToPass] = useState(null);
//   const [actionType, setActionType] = useState(null); // 'view', 'edit', 'assign'

//   const getCurrentData = () => {
//     switch(activeStat) {
//       case 0: return allEnquirersData;
//       case 1: return newEnquirersData;
//       case 2: return technicianAssignedData;
//       case 3: return inProgressData;
//       case 4: return openCallData;
//       default: return allEnquirersData;
//     }
//   };

//   const handleStatClick = (index) => {
//     setActiveStat(index);
//     const updatedStats = statsData.map((stat, i) => ({
//       ...stat,
//       active: i === index
//     }));
//     setStatsData(updatedStats);
//   };

//   const handlePageClick = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handlePrevious = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < 60) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   // Handle icon clicks - redirect to booking page with data
//   const handleIconClick = (action, rowIndex) => {
//     const selectedRow = getCurrentData()[rowIndex];
//     const rowData = {
//       ...selectedRow,
//       originalIndex: rowIndex,
//       tabType: activeStat
//     };
    
//     // Set the data and action type
//     setBookingDataToPass(rowData);
//     setActionType(action);
    
//     // Navigate to booking page with state
//     navigate('/bookings', { 
//       state: { 
//         enquiryData: rowData,
//         action: action,
//         fromEnquiryPage: true
//       }
//     });
//   };

//   // Handle Add Booking button click
//   const handleAddBookingClick = () => {
//     navigate('/bookings', { 
//       state: { 
//         createNew: true,
//         fromEnquiryPage: true
//       }
//     });
//   };

//   const handleEditClose = () => {
//     setEditOpen(false);
//   };

//   const paginatedData = getCurrentData();

//   return (
//     <DashboardTemplate>
//       <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//         {/* Top Navigation Bar */}
//         <Box
//           sx={{
//             background: cardBg,
//             borderBottom: border,
//             px: 3,
//             py: 2,
//           }}
//         >
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 24, 
//               fontWeight: 700 
//             }}>
//               Enquirers
//             </Typography>

//             <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//               <TextField
//                 placeholder="Search anything"
//                 size="small"
//                 sx={{
//                   width: 250,
//                   '& .MuiOutlinedInput-root': {
//                     color: textPrimary,
//                     background: "#1E2533",
//                     borderRadius: "6px",
//                     '& fieldset': {
//                       borderColor: '#1E293B'
//                     },
//                     '&:hover fieldset': {
//                       borderColor: '#641A89'
//                     },
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 startIcon={<AddIcon />}
//                 onClick={handleAddBookingClick}
//                 sx={{
//                   background: "#641A89",
//                   color: textPrimary,
//                   textTransform: "none",
//                   px: 2,
//                   py: 0.75,
//                   fontSize: 13,
//                   fontWeight: 500,
//                   borderRadius: "6px",
//                   '&:hover': {
//                     background: "#7B2CBF"
//                   }
//                 }}
//               >
//                 Add Booking
//               </Button>

//               <IconButton sx={{ 
//                 color: textSecondary,
//                 background: "rgba(148, 163, 184, 0.1)",
//                 borderRadius: "6px",
//                 width: 36,
//                 height: 36
//               }}>
//                 <PersonIcon />
//               </IconButton>
//             </Box>
//           </Box>

//           {/* Stats Buttons - Centered */}
//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
//             <Box sx={{ 
//               display: "flex", 
//               gap: 2,
//               background: "#000000",
//               borderRadius: "8px",
//               p: 1,
//               border: "1px solid #1E293B"
//             }}>
//               {statsData.map((stat, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => handleStatClick(index)}
//                   sx={{ 
//                     background: stat.active ? "#641A89" : "transparent",
//                     color: textPrimary,
//                     borderRadius: "6px",
//                     px: 2,
//                     py: 1,
//                     minWidth: "140px",
//                     whiteSpace: "nowrap",
//                     fontSize: 13,
//                     fontWeight: 500,
//                     textTransform: "none",
//                     border: stat.active ? "1px solid #641A89" : "1px solid transparent",
//                     boxShadow: "none",
//                     '&:hover': {
//                       background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
//                       border: "1px solid rgba(100, 26, 137, 0.3)"
//                     }
//                   }}
//                 >
//                   {stat.label}
//                 </Button>
//               ))}
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content Area */}
//         <Box sx={{ 
//           flex: 1,
//           p: 3,
//           background: "#0F1724",
//         }}>
//           {/* Main Table Section */}
//           <Box sx={{ 
//             background: cardBg, 
//             borderRadius: "12px", 
//             p: 3,
//             border,
//           }}>
//             <Typography sx={{ 
//               color: textPrimary, 
//               fontSize: 18, 
//               fontWeight: 600,
//               mb: 3
//             }}>
//               {statsData[activeStat].label} - Details
//             </Typography>
            
//             {/* Main Data Table */}
//             <TableContainer 
//               component={Paper}
//               sx={{ 
//                 background: "transparent",
//                 boxShadow: "none",
//                 borderRadius: "8px",
//                 border: "1px solid #1E293B",
//                 overflow: "auto",
//                 mb: 3
//               }}
//             >
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     borderBottom: "1px solid #1E293B",
//                     background: "rgba(30, 41, 59, 0.3)"
//                   }}>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
//                     <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {paginatedData.map((row, index) => (
//                     <TableRow 
//                       key={index}
//                       sx={{ 
//                         borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
//                         '&:hover': {
//                           backgroundColor: "rgba(30, 41, 59, 0.3)"
//                         }
//                       }}
//                     >
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
//                       <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Chip
//                           label={row.status}
//                           size="small"
//                           sx={{
//                             backgroundColor: `${getStatusColor(row.status)}20`,
//                             color: getStatusColor(row.status),
//                             fontWeight: 500,
//                             fontSize: 12,
//                             borderRadius: "4px",
//                             minWidth: "90px",
//                             height: "26px",
//                             border: `1px solid ${getStatusColor(row.status)}40`
//                           }}
//                         />
//                       </TableCell>
//                       <TableCell sx={{ py: 2 }}>
//                         <Box sx={{ display: "flex", gap: 1 }}>
//                           {/* View Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("view", index)}
//                             sx={{ 
//                               color: "#3B82F6",
//                               background: "rgba(59, 130, 246, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(59, 130, 246, 0.2)"
//                               }
//                             }}
//                           >
//                             <VisibilityIcon fontSize="small" />
//                           </IconButton>
                          
//                           {/* Edit Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("edit", index)}
//                             sx={{ 
//                               color: "#F59E0B",
//                               background: "rgba(245, 158, 11, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(245, 158, 11, 0.2)"
//                               }
//                             }}
//                           >
//                             <EditIcon fontSize="small" />
//                           </IconButton>
                          
//                           {/* Assign Icon */}
//                           <IconButton 
//                             size="small"
//                             onClick={() => handleIconClick("assign", index)}
//                             sx={{ 
//                               color: "#22C55E",
//                               background: "rgba(34, 197, 94, 0.1)",
//                               borderRadius: "4px",
//                               width: 30,
//                               height: 30,
//                               '&:hover': {
//                                 background: "rgba(34, 197, 94, 0.2)"
//                               }
//                             }}
//                           >
//                             <PersonOutlineIcon fontSize="small" />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination Footer */}
//             <Box sx={{ 
//               display: "flex", 
//               justifyContent: "center",
//               alignItems: "center",
//               mt: 3,
//               pt: 2,
//               borderTop: "1px solid #1E293B"
//             }}>
//               <Box sx={{ 
//                 display: "flex", 
//                 alignItems: "center", 
//                 gap: 0.5,
//                 justifyContent: "center",
//                 width: "100%"
//               }}>
//                 <IconButton
//                   size="small"
//                   onClick={handlePrevious}
//                   disabled={currentPage === 1}
//                   sx={{
//                     color: currentPage === 1 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronLeftIcon fontSize="small" />
//                 </IconButton>

//                 <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(1)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 1 === currentPage ? textPrimary : textSecondary,
//                       background: 1 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 1 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     1
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(2)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 2 === currentPage ? textPrimary : textSecondary,
//                       background: 2 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 2 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     2
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(3)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 3 === currentPage ? textPrimary : textSecondary,
//                       background: 3 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 3 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     3
//                   </Button>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(4)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 4 === currentPage ? textPrimary : textSecondary,
//                       background: 4 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 4 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     4
//                   </Button>
                  
//                   <Typography sx={{ 
//                     color: textSecondary, 
//                     fontSize: 13,
//                     display: "flex",
//                     alignItems: "center",
//                     px: 1
//                   }}>
//                     ...
//                   </Typography>
                  
//                   <Button
//                     size="small"
//                     onClick={() => handlePageClick(60)}
//                     sx={{
//                       minWidth: "32px",
//                       minHeight: "32px",
//                       color: 60 === currentPage ? textPrimary : textSecondary,
//                       background: 60 === currentPage ? "#641A89" : "transparent",
//                       fontSize: 13,
//                       fontWeight: 60 === currentPage ? 600 : 400,
//                       borderRadius: "4px",
//                       border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
//                     }}
//                   >
//                     60
//                   </Button>
//                 </Box>

//                 <IconButton
//                   size="small"
//                   onClick={handleNext}
//                   disabled={currentPage === 60}
//                   sx={{
//                     color: currentPage === 60 ? "#64748B" : textSecondary,
//                     background: "rgba(148, 163, 184, 0.1)",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <ChevronRightIcon fontSize="small" />
//                 </IconButton>
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default EnquiryPage;


// components/pages/EnquiryPage.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  RadioGroup,
  Radio,
  Divider,
  Card,
  CardContent,
  Grid,
  Avatar,
  Checkbox,
  List,
  ListItem,
  ListItemText,
  Tabs,
  Tab,
  Stepper,
  Step,
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Switch,
  Badge,
} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import DashboardTemplate from '../templates/DashboardTemplate';
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import WorkIcon from "@mui/icons-material/Work";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CommentIcon from "@mui/icons-material/Comment";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import HomeIcon from "@mui/icons-material/Home";
import BusinessIcon from "@mui/icons-material/Business";
import ApartmentIcon from "@mui/icons-material/Apartment";
import CheckIcon from "@mui/icons-material/Check";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const cardBg = "#0F1724";
const textPrimary = "#fff";
const textSecondary = "#94A3B8";
const border = "1px solid #1E293B";

const stats = [
  { label: "All Enquirers", active: true },
  { label: "New Enquirers", active: false },
  { label: "Technician Assigned", active: false },
  { label: "In Progress", active: false },
  { label: "Open Call", active: false },
];

// Different data for different tabs as per image
const allEnquirersData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "N/A",
    userContact: "(229) 555-0109",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
    email: "arlene@example.com",
    customerType: "Regular",
    services: ["AC Service", "Refrigerator Repair"],
    address: "101, Rajwada, Indore\nLandmark: Near Market\nAndaman and Nicobar Islands - 452020"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "N/A",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "In Progress",
    email: "jane@example.com",
    customerType: "HNI",
    services: ["AC Installation"],
    address: "202, MG Road, Mumbai"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "Derrell Steward",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "In Progress",
    email: "bessie@example.com",
    customerType: "Regular",
    services: ["Washing Machine Repair"],
    address: "303, Connaught Place, Delhi"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "Floyd Miles",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 1st",
    status: "Assigned",
    email: "esther@example.com",
    customerType: "HNI",
    services: ["AC Service", "Refrigerator Repair", "Washing Machine Service"],
    address: "404, Brigade Road, Bangalore"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Dianne Russell",
    technicianName: "Arlene McCoy",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Assigned",
    email: "dianne@example.com",
    customerType: "Regular",
    services: ["TV Repair"],
    address: "505, Park Street, Kolkata"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jerome Bell",
    technicianName: "Robert Fox",
    userContact: "(505) 555-0125",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Assigned",
    email: "jerome@example.com",
    customerType: "HNI",
    services: ["AC Service"],
    address: "606, Charminar Road, Hyderabad"
  },
];

const newEnquirersData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "N/A",
    userContact: "(229) 555-0109",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "N/A",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "N/A",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "N/A",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Dianne Russell",
    technicianName: "N/A",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jerome Bell",
    technicianName: "N/A",
    userContact: "(505) 555-0125",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
];

const technicianAssignedData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "Derrell Steward",
    userContact: "(229) 555-0109",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Assigned",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "Floyd Miles",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Assigned",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "Arlene McCoy",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Assigned",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "Robert Fox",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 1st",
    status: "Assigned",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Dianne Russell",
    technicianName: "John Doe",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Assigned",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jerome Bell",
    technicianName: "Jane Smith",
    userContact: "(505) 555-0125",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Assigned",
  },
];

const inProgressData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "Derrell Steward",
    userContact: "(229) 555-0109",
    bookingSlot: "04/01/2025 - 2nd",
    status: "In Progress",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "Floyd Miles",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "In Progress",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "Arlene McCoy",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "In Progress",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "Robert Fox",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 1st",
    status: "In Progress",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Dianne Russell",
    technicianName: "John Doe",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 2nd",
    status: "In Progress",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jerome Bell",
    technicianName: "Jane Smith",
    userContact: "(505) 555-0125",
    bookingSlot: "04/01/2025 - 2nd",
    status: "In Progress",
  },
];

const openCallData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "N/A",
    userContact: "(229) 555-0109",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "N/A",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "N/A",
    userContact: "(907) 555-0101",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "N/A",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 1st",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Dianne Russell",
    technicianName: "N/A",
    userContact: "(209) 555-0104",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jerome Bell",
    technicianName: "N/A",
    userContact: "(505) 555-0125",
    bookingSlot: "04/01/2025 - 2nd",
    status: "Booking",
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case "Booking": return "#F59E0B";
    case "In Progress": return "#3B82F6";
    case "Assigned": return "#22C55E";
    case "Open Call": return "#A855F7";
    default: return "#94A3B8";
  }
};

const EnquiryPage = () => {
  const navigate = useNavigate();
  const [activeStat, setActiveStat] = useState(0);
  const [statsData, setStatsData] = useState(stats);
  const [currentPage, setCurrentPage] = useState(4);
  const [editOpen, setEditOpen] = useState(false);
  
  // State for passing data to booking page
  const [bookingDataToPass, setBookingDataToPass] = useState(null);
  const [actionType, setActionType] = useState(null); // 'view', 'edit', 'assign'

  const getCurrentData = () => {
    switch(activeStat) {
      case 0: return allEnquirersData;
      case 1: return newEnquirersData;
      case 2: return technicianAssignedData;
      case 3: return inProgressData;
      case 4: return openCallData;
      default: return allEnquirersData;
    }
  };

  const handleStatClick = (index) => {
    setActiveStat(index);
    const updatedStats = statsData.map((stat, i) => ({
      ...stat,
      active: i === index
    }));
    setStatsData(updatedStats);
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < 60) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Handle icon clicks - redirect to booking page with data
  const handleIconClick = (action, rowIndex) => {
    const selectedRow = getCurrentData()[rowIndex];
    const rowData = {
      ...selectedRow,
      originalIndex: rowIndex,
      tabType: activeStat
    };
    
    // Set the data and action type
    setBookingDataToPass(rowData);
    setActionType(action);
    
    // Navigate to booking page with state
    navigate('/bookings', { 
      state: { 
        enquiryData: rowData,
        action: action,
        fromEnquiryPage: true
      }
    });
  };

  // Handle Add Booking button click
  const handleAddBookingClick = () => {
    navigate('/bookings', { 
      state: { 
        createNew: true,
        fromEnquiryPage: true
      }
    });
  };

  const handleEditClose = () => {
    setEditOpen(false);
  };

  const paginatedData = getCurrentData();

  return (
    <DashboardTemplate>
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Top Navigation Bar */}
        <Box
          sx={{
            background: cardBg,
            borderBottom: border,
            px: 3,
            py: 2,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ 
              color: textPrimary, 
              fontSize: 24, 
              fontWeight: 700 
            }}>
              Enquirers
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <TextField
                placeholder="Search anything"
                size="small"
                sx={{
                  width: 250,
                  '& .MuiOutlinedInput-root': {
                    color: textPrimary,
                    background: "#1E2533",
                    borderRadius: "6px",
                    '& fieldset': {
                      borderColor: '#1E293B'
                    },
                    '&:hover fieldset': {
                      borderColor: '#641A89'
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: textSecondary, fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddBookingClick}
                sx={{
                  background: "#641A89",
                  color: textPrimary,
                  textTransform: "none",
                  px: 2,
                  py: 0.75,
                  fontSize: 13,
                  fontWeight: 500,
                  borderRadius: "6px",
                  '&:hover': {
                    background: "#7B2CBF"
                  }
                }}
              >
                Add Booking
              </Button>

              <IconButton sx={{ 
                color: textSecondary,
                background: "rgba(148, 163, 184, 0.1)",
                borderRadius: "6px",
                width: 36,
                height: 36
              }}>
                <PersonIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Stats Buttons - Centered */}
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 1 }}>
            <Box sx={{ 
              display: "flex", 
              gap: 2,
              background: "#000000",
              borderRadius: "8px",
              p: 1,
              border: "1px solid #1E293B"
            }}>
              {statsData.map((stat, index) => (
                <Button
                  key={index}
                  onClick={() => handleStatClick(index)}
                  sx={{ 
                    background: stat.active ? "#641A89" : "transparent",
                    color: textPrimary,
                    borderRadius: "6px",
                    px: 2,
                    py: 1,
                    minWidth: "140px",
                    whiteSpace: "nowrap",
                    fontSize: 13,
                    fontWeight: 500,
                    textTransform: "none",
                    border: stat.active ? "1px solid #641A89" : "1px solid transparent",
                    boxShadow: "none",
                    '&:hover': {
                      background: stat.active ? "#7B2CBF" : "rgba(100, 26, 137, 0.1)",
                      border: "1px solid rgba(100, 26, 137, 0.3)"
                    }
                  }}
                >
                  {stat.label}
                </Button>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Main Content Area */}
        <Box sx={{ 
          flex: 1,
          p: 3,
          background: "#0F1724",
        }}>
          {/* Main Table Section */}
          <Box sx={{ 
            background: cardBg, 
            borderRadius: "12px", 
            p: 3,
            border,
          }}>
            <Typography sx={{ 
              color: textPrimary, 
              fontSize: 18, 
              fontWeight: 600,
              mb: 3
            }}>
              {statsData[activeStat].label} - Details
            </Typography>
            
            {/* Main Data Table */}
            <TableContainer 
              component={Paper}
              sx={{ 
                background: "transparent",
                boxShadow: "none",
                borderRadius: "8px",
                border: "1px solid #1E293B",
                overflow: "auto",
                mb: 3
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ 
                    borderBottom: "1px solid #1E293B",
                    background: "rgba(30, 41, 59, 0.3)"
                  }}>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking ID</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Name</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Technician Name</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>User Contact</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Booking Slot</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Status</TableCell>
                    <TableCell sx={{ color: textSecondary, fontWeight: 600, fontSize: 13, py: 2 }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedData.map((row, index) => (
                    <TableRow 
                      key={index}
                      sx={{ 
                        borderBottom: index !== paginatedData.length - 1 ? "1px solid #1E293B" : "none",
                        '&:hover': {
                          backgroundColor: "rgba(30, 41, 59, 0.3)"
                        }
                      }}
                    >
                      <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2, fontWeight: 500 }}>{row.bookingId}</TableCell>
                      <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userName}</TableCell>
                      <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.technicianName}</TableCell>
                      <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.userContact}</TableCell>
                      <TableCell sx={{ color: textPrimary, fontSize: 13, py: 2 }}>{row.bookingSlot}</TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Typography sx={{ 
                          color: getStatusColor(row.status),
                          fontSize: 13,
                          fontWeight: 600
                        }}>
                          {row.status}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          {/* View Button */}
                          <Button
                            size="small"
                            onClick={() => handleIconClick("view", index)}
                            sx={{ 
                              color: "#3B82F6",
                              background: "rgba(59, 130, 246, 0.1)",
                              borderRadius: "4px",
                              textTransform: "none",
                              fontSize: 12,
                              px: 1.5,
                              py: 0.5,
                              minWidth: "60px",
                              '&:hover': {
                                background: "rgba(59, 130, 246, 0.2)"
                              }
                            }}
                          >
                            View
                          </Button>
                          
                          {/* Edit Button */}
                          <Button
                            size="small"
                            onClick={() => handleIconClick("edit", index)}
                            sx={{ 
                              color: "#F59E0B",
                              background: "rgba(245, 158, 11, 0.1)",
                              borderRadius: "4px",
                              textTransform: "none",
                              fontSize: 12,
                              px: 1.5,
                              py: 0.5,
                              minWidth: "60px",
                              '&:hover': {
                                background: "rgba(245, 158, 11, 0.2)"
                              }
                            }}
                          >
                            Edit
                          </Button>
                          
                          {/* Assign Button */}
                          <Button
                            size="small"
                            onClick={() => handleIconClick("assign", index)}
                            sx={{ 
                              color: "#22C55E",
                              background: "rgba(34, 197, 94, 0.1)",
                              borderRadius: "4px",
                              textTransform: "none",
                              fontSize: 12,
                              px: 1.5,
                              py: 0.5,
                              minWidth: "60px",
                              '&:hover': {
                                background: "rgba(34, 197, 94, 0.2)"
                              }
                            }}
                          >
                            Assign
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination Footer */}
            <Box sx={{ 
              display: "flex", 
              justifyContent: "center",
              alignItems: "center",
              mt: 3,
              pt: 2,
              borderTop: "1px solid #1E293B"
            }}>
              <Box sx={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 0.5,
                justifyContent: "center",
                width: "100%"
              }}>
                <IconButton
                  size="small"
                  onClick={handlePrevious}
                  disabled={currentPage === 1}
                  sx={{
                    color: currentPage === 1 ? "#64748B" : textSecondary,
                    background: "rgba(148, 163, 184, 0.1)",
                    borderRadius: "4px",
                  }}
                >
                  <ChevronLeftIcon fontSize="small" />
                </IconButton>

                <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
                  <Button
                    size="small"
                    onClick={() => handlePageClick(1)}
                    sx={{
                      minWidth: "32px",
                      minHeight: "32px",
                      color: 1 === currentPage ? textPrimary : textSecondary,
                      background: 1 === currentPage ? "#641A89" : "transparent",
                      fontSize: 13,
                      fontWeight: 1 === currentPage ? 600 : 400,
                      borderRadius: "4px",
                      border: 1 === currentPage ? "1px solid #641A89" : "1px solid transparent",
                    }}
                  >
                    1
                  </Button>
                  
                  <Button
                    size="small"
                    onClick={() => handlePageClick(2)}
                    sx={{
                      minWidth: "32px",
                      minHeight: "32px",
                      color: 2 === currentPage ? textPrimary : textSecondary,
                      background: 2 === currentPage ? "#641A89" : "transparent",
                      fontSize: 13,
                      fontWeight: 2 === currentPage ? 600 : 400,
                      borderRadius: "4px",
                      border: 2 === currentPage ? "1px solid #641A89" : "1px solid transparent",
                    }}
                  >
                    2
                  </Button>
                  
                  <Button
                    size="small"
                    onClick={() => handlePageClick(3)}
                    sx={{
                      minWidth: "32px",
                      minHeight: "32px",
                      color: 3 === currentPage ? textPrimary : textSecondary,
                      background: 3 === currentPage ? "#641A89" : "transparent",
                      fontSize: 13,
                      fontWeight: 3 === currentPage ? 600 : 400,
                      borderRadius: "4px",
                      border: 3 === currentPage ? "1px solid #641A89" : "1px solid transparent",
                    }}
                  >
                    3
                  </Button>
                  
                  <Button
                    size="small"
                    onClick={() => handlePageClick(4)}
                    sx={{
                      minWidth: "32px",
                      minHeight: "32px",
                      color: 4 === currentPage ? textPrimary : textSecondary,
                      background: 4 === currentPage ? "#641A89" : "transparent",
                      fontSize: 13,
                      fontWeight: 4 === currentPage ? 600 : 400,
                      borderRadius: "4px",
                      border: 4 === currentPage ? "1px solid #641A89" : "1px solid transparent",
                    }}
                  >
                    4
                  </Button>
                  
                  <Typography sx={{ 
                    color: textSecondary, 
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    px: 1
                  }}>
                    ...
                  </Typography>
                  
                  <Button
                    size="small"
                    onClick={() => handlePageClick(60)}
                    sx={{
                      minWidth: "32px",
                      minHeight: "32px",
                      color: 60 === currentPage ? textPrimary : textSecondary,
                      background: 60 === currentPage ? "#641A89" : "transparent",
                      fontSize: 13,
                      fontWeight: 60 === currentPage ? 600 : 400,
                      borderRadius: "4px",
                      border: 60 === currentPage ? "1px solid #641A89" : "1px solid transparent",
                    }}
                  >
                    60
                  </Button>
                </Box>

                <IconButton
                  size="small"
                  onClick={handleNext}
                  disabled={currentPage === 60}
                  sx={{
                    color: currentPage === 60 ? "#64748B" : textSecondary,
                    background: "rgba(148, 163, 184, 0.1)",
                    borderRadius: "4px",
                  }}
                >
                  <ChevronRightIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </DashboardTemplate>
  );
};

export default EnquiryPage;
// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Paper,
//   TextField,
//   InputAdornment,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
// } from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";

// const FreeConsultancyPage = () => {
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const rows = []; // API se data aayega

//   return (
//     <Box sx={{ p: 3, background: "#0B0F14", minHeight: "100vh" }}>
//       {/* Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//         }}
//       >
//         <Typography variant="h5" sx={{ color: "#E5E7EB", fontWeight: 600 }}>
//           Free Consultancy
//         </Typography>

//         <TextField
//           placeholder="Search..."
//           size="small"
//           sx={{
//             width: 260,
//             background: "#2A2A2A",
//             borderRadius: 1,
//             input: { color: "#fff" },
//           }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon sx={{ color: "#9CA3AF" }} />
//               </InputAdornment>
//             ),
//           }}
//         />
//       </Box>

//       {/* Table */}
//       <Paper
//         sx={{
//           background: "#1C1C1C",
//           borderRadius: 2,
//           overflow: "hidden",
//         }}
//       >
//         <TableContainer>
//           <Table>
//             <TableHead>
//               <TableRow sx={{ background: "#2A2A2A" }}>
//                 {[
//                   "Requestid",
//                   "Place",
//                   "Brand",
//                   "Customer Name",
//                   "Customer Phone",
//                   "Attachment",
//                   "Createdat",
//                 ].map((head) => (
//                   <TableCell
//                     key={head}
//                     sx={{ color: "#FFFFFF", fontWeight: 600 }}
//                   >
//                     {head}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {rows.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
//                     <Typography sx={{ color: "#9CA3AF" }}>
//                       No Requests Found
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 rows.map((row, index) => (
//                   <TableRow key={index}>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.requestId}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.place}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.brand}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.customerName}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.customerPhone}
//                     </TableCell>
//                     <TableCell sx={{ color: "#3B82F6" }}>
//                       View
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.createdAt}
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Pagination */}
//         <TablePagination
//           component="div"
//           count={rows.length}
//           page={page}
//           onPageChange={(e, newPage) => setPage(newPage)}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={(e) => {
//             setRowsPerPage(parseInt(e.target.value, 10));
//             setPage(0);
//           }}
//           sx={{ color: "#E5E7EB" }}
//         />
//       </Paper>
//     </Box>
//   );
// };

// export default FreeConsultancyPage;


// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Paper,
//   TextField,
//   InputAdornment,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
// } from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";

// const SIDEBAR_WIDTH = 260; // 👈 apne sidebar ke hisaab se change kar sakte ho

// const FreeConsultancyPage = () => {
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const rows = []; // API se data aayega

//   return (
//     <Box
//       sx={{
//         ml: `${SIDEBAR_WIDTH}px`, // 🔥 sidebar ke liye jagah
//         p: 3,
//         background: "#0B0F14",
//         minHeight: "100vh",
//         width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
//       }}
//     >
//       {/* Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//         }}
//       >
//         <Typography
//           variant="h5"
//           sx={{ color: "#E5E7EB", fontWeight: 600 }}
//         >
//           Free Consultancy
//         </Typography>

//         <TextField
//           placeholder="Search..."
//           size="small"
//           sx={{
//             width: 260,
//             background: "#2A2A2A",
//             borderRadius: 1,
//             input: { color: "#fff" },
//           }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon sx={{ color: "#9CA3AF" }} />
//               </InputAdornment>
//             ),
//           }}
//         />
//       </Box>

//       {/* Table */}
//       <Paper
//         sx={{
//           background: "#1C1C1C",
//           borderRadius: 2,
//           overflow: "hidden",
//         }}
//       >
//         <TableContainer>
//           <Table>
//             <TableHead>
//               <TableRow sx={{ background: "#2A2A2A" }}>
//                 {[
//                   "Request ID",
//                   "Place",
//                   "Brand",
//                   "Customer Name",
//                   "Customer Phone",
//                   "Attachment",
//                   "Created At",
//                 ].map((head) => (
//                   <TableCell
//                     key={head}
//                     sx={{
//                       color: "#FFFFFF",
//                       fontWeight: 600,
//                       borderBottom: "1px solid #333",
//                     }}
//                   >
//                     {head}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {rows.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={7} align="center" sx={{ py: 10 }}>
//                     <Typography sx={{ color: "#9CA3AF" }}>
//                       No Requests Found
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 rows.map((row, index) => (
//                   <TableRow
//                     key={index}
//                     sx={{
//                       "&:hover": {
//                         background: "#242424",
//                       },
//                     }}
//                   >
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.requestId}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.place}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.brand}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.customerName}
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.customerPhone}
//                     </TableCell>
//                     <TableCell
//                       sx={{
//                         color: "#3B82F6",
//                         cursor: "pointer",
//                         fontWeight: 500,
//                       }}
//                     >
//                       View
//                     </TableCell>
//                     <TableCell sx={{ color: "#E5E7EB" }}>
//                       {row.createdAt}
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Pagination */}
//         <TablePagination
//           component="div"
//           count={rows.length}
//           page={page}
//           onPageChange={(e, newPage) => setPage(newPage)}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={(e) => {
//             setRowsPerPage(parseInt(e.target.value, 10));
//             setPage(0);
//           }}
//           sx={{
//             color: "#E5E7EB",
//             borderTop: "1px solid #333",
//           }}
//         />
//       </Paper>
//     </Box>
//   );
// };

// export default FreeConsultancyPage;

// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Paper,
//   TextField,
//   InputAdornment,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
//   useTheme,
//   useMediaQuery,
// } from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";


// // Agar Sidebar context nahi hai toh yeh props accept karega
// const FreeConsultancyPage = ({ sidebarWidth = 240, sidebarCollapsed = false }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Dynamic sidebar width calculation
//   const getSidebarWidth = () => {
//     if (isMobile) return 0; // Mobile pe sidebar hidden hai
//     return sidebarCollapsed ? 64 : 240; // Aapki sidebar ke hisaab se
//   };

//   const currentSidebarWidth = getSidebarWidth();

//   const rows = []; // API se data aayega

//   return (
//     <Box
//       sx={{
//         ml: { 
//           xs: 0, // Mobile pe no margin
//           sm: `${currentSidebarWidth}px` 
//         },
//         p: { xs: 2, sm: 3 },
//         background: "#0B0F14",
//         minHeight: "100vh",
//         width: { 
//           xs: "100%", // Mobile pe full width
//           sm: `calc(100% - ${currentSidebarWidth}px)` 
//         },
//         transition: theme.transitions.create(['margin', 'width'], {
//           easing: theme.transitions.easing.sharp,
//           duration: theme.transitions.duration.leavingScreen,
//         }),
//       }}
//     >
//       {/* Header */}
//       <Box
//         sx={{
//           display: "flex",
//           flexDirection: { xs: "column", sm: "row" },
//           justifyContent: "space-between",
//           alignItems: { xs: "stretch", sm: "center" },
//           mb: 3,
//           gap: 2,
//         }}
//       >
//         <Typography
//           variant="h5"
//           sx={{ 
//             color: "#E5E7EB", 
//             fontWeight: 600,
//             textAlign: { xs: "center", sm: "left" }
//           }}
//         >
//           Free Consultancy
//         </Typography>

//         <TextField
//           placeholder="Search..."
//           size="small"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           sx={{
//             width: { xs: "100%", sm: 260 },
//             background: "#2A2A2A",
//             borderRadius: 1,
//             "& .MuiOutlinedInput-root": {
//               "& fieldset": {
//                 borderColor: "#444",
//               },
//               "&:hover fieldset": {
//                 borderColor: "#666",
//               },
//               "&.Mui-focused fieldset": {
//                 borderColor: theme.palette.primary.main,
//               },
//             },
//             input: { 
//               color: "#fff",
//               py: 1,
//             },
//           }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon sx={{ color: "#9CA3AF" }} />
//               </InputAdornment>
//             ),
//           }}
//         />
//       </Box>

//       {/* Table */}
//       <Paper
//         sx={{
//           background: "#1C1C1C",
//           borderRadius: 2,
//           overflow: "hidden",
//           boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
//         }}
//       >
//         <TableContainer sx={{ maxHeight: 600 }}>
//           <Table stickyHeader>
//             <TableHead>
//               <TableRow sx={{ background: "#2A2A2A" }}>
//                 {[
//                   "Request ID",
//                   "Place",
//                   "Brand",
//                   "Customer Name",
//                   "Customer Phone",
//                   "Attachment",
//                   "Created At",
//                   "Actions",
//                 ].map((head) => (
//                   <TableCell
//                     key={head}
//                     sx={{
//                       color: "#FFFFFF",
//                       fontWeight: 600,
//                       borderBottom: "1px solid #333",
//                       py: 2,
//                       fontSize: 14,
//                     }}
//                   >
//                     {head}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {rows.length === 0 ? (
//                 <TableRow>
//                   <TableCell 
//                     colSpan={8} 
//                     align="center" 
//                     sx={{ 
//                       py: 10,
//                       color: "#9CA3AF"
//                     }}
//                   >
//                     <Box sx={{ textAlign: 'center' }}>
//                       <Typography variant="h6" sx={{ mb: 1 }}>
//                         No Requests Found
//                       </Typography>
//                       <Typography variant="body2">
//                         No free consultancy requests available at the moment
//                       </Typography>
//                     </Box>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 rows
//                   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                   .map((row, index) => (
//                     <TableRow
//                       key={index}
//                       sx={{
//                         "&:hover": {
//                           background: "#242424",
//                         },
//                         "&:last-child td": {
//                           borderBottom: 0,
//                         },
//                       }}
//                     >
//                       <TableCell sx={{ color: "#E5E7EB", fontWeight: 500 }}>
//                         #{row.requestId}
//                       </TableCell>
//                       <TableCell sx={{ color: "#E5E7EB" }}>
//                         {row.place}
//                       </TableCell>
//                       <TableCell sx={{ color: "#E5E7EB" }}>
//                         {row.brand}
//                       </TableCell>
//                       <TableCell sx={{ color: "#E5E7EB" }}>
//                         {row.customerName}
//                       </TableCell>
//                       <TableCell sx={{ color: "#E5E7EB" }}>
//                         {row.customerPhone}
//                       </TableCell>
//                       <TableCell>
//                         {row.attachment ? (
//                           <Typography
//                             sx={{
//                               color: "#3B82F6",
//                               cursor: "pointer",
//                               fontWeight: 500,
//                               "&:hover": {
//                                 textDecoration: "underline",
//                               },
//                             }}
//                             onClick={() => {/* View attachment logic */}}
//                           >
//                             View
//                           </Typography>
//                         ) : (
//                           <Typography sx={{ color: "#9CA3AF" }}>
//                             No attachment
//                           </Typography>
//                         )}
//                       </TableCell>
//                       <TableCell sx={{ color: "#E5E7EB" }}>
//                         {row.createdAt}
//                       </TableCell>
//                       <TableCell>
//                         <Box sx={{ display: 'flex', gap: 1 }}>
//                           <Typography
//                             sx={{
//                               color: "#10B981",
//                               cursor: "pointer",
//                               fontWeight: 500,
//                               fontSize: 14,
//                               "&:hover": {
//                                 textDecoration: "underline",
//                               },
//                             }}
//                             onClick={() => {/* Accept logic */}}
//                           >
//                             Accept
//                           </Typography>
//                           <Typography
//                             sx={{
//                               color: "#EF4444",
//                               cursor: "pointer",
//                               fontWeight: 500,
//                               fontSize: 14,
//                               "&:hover": {
//                                 textDecoration: "underline",
//                               },
//                             }}
//                             onClick={() => {/* Reject logic */}}
//                           >
//                             Reject
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Pagination */}
//         <TablePagination
//           component="div"
//           count={rows.length}
//           page={page}
//           onPageChange={(e, newPage) => setPage(newPage)}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={(e) => {
//             setRowsPerPage(parseInt(e.target.value, 10));
//             setPage(0);
//           }}
//           rowsPerPageOptions={[5, 10, 25]}
//           sx={{
//             color: "#E5E7EB",
//             borderTop: "1px solid #333",
//             "& .MuiTablePagination-selectIcon": {
//               color: "#E5E7EB",
//             },
//             "& .MuiTablePagination-actions button": {
//               color: "#E5E7EB",
//             },
//             "& .MuiTablePagination-select": {
//               color: "#E5E7EB",
//             },
//           }}
//         />
//       </Paper>
//     </Box>
//   );
// };

// export default FreeConsultancyPage;


// FreeConsultancyPage.jsx
import React, { useState } from "react";
import {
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
    Box,
    IconButton,
    Menu,
    MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DownloadIcon from "@mui/icons-material/Download";
import FilterListIcon from "@mui/icons-material/FilterList";
import DashboardTemplate from '../templates/DashboardTemplate';

// Sample data (API se replace karna hai)
const sampleData = [
    {
        id: 1,
        requestId: "REQ-001",
        place: "Mumbai",
        brand: "LG",
        customerName: "Rahul Sharma",
        customerPhone: "+91 9876543210",
        attachment: true,
        createdAt: "2024-01-15 10:30 AM",
        status: "Pending",
    },
    {
        id: 2,
        requestId: "REQ-002",
        place: "Delhi",
        brand: "Samsung",
        customerName: "Priya Patel",
        customerPhone: "+91 9876543211",
        attachment: false,
        createdAt: "2024-01-14 02:45 PM",
        status: "Accepted",
    },
    {
        id: 3,
        requestId: "REQ-003",
        place: "Bangalore",
        brand: "Whirlpool",
        customerName: "Amit Kumar",
        customerPhone: "+91 9876543212",
        attachment: true,
        createdAt: "2024-01-13 09:15 AM",
        status: "Rejected",
    },
];

const FreeConsultancyPage = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState("");
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedRow, setSelectedRow] = useState(null);

    // Filtered rows based on search
    const filteredRows = sampleData.filter(row =>
        row.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.requestId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.place.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleMenuOpen = (event, row) => {
        setAnchorEl(event.currentTarget);
        setSelectedRow(row);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedRow(null);
    };

    const handleAction = (action) => {
        console.log(`${action} clicked for:`, selectedRow);
        // Yahan API call ya state update karein
        handleMenuClose();
    };

    return (
        <DashboardTemplate>
            {/* Header Section */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ color: "#E5E7EB", fontWeight: 600, mb: 1 }}>
                    Free Consultancy
                </Typography>
                <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
                    Manage and respond to free consultancy requests from customers
                </Typography>
            </Box>

            {/* Search and Filters */}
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
                <TextField
                    placeholder="Search by name, request ID, or place..."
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
                                <SearchIcon sx={{ color: "#9CA3AF" }} />
                            </InputAdornment>
                        ),
                    }}
                />

                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton
                        sx={{
                            bgcolor: '#1F2937',
                            color: '#9CA3AF',
                            '&:hover': { bgcolor: '#374151' }
                        }}
                        title="Export"
                    >
                        <DownloadIcon />
                    </IconButton>
                    <IconButton
                        sx={{
                            bgcolor: '#1F2937',
                            color: '#9CA3AF',
                            '&:hover': { bgcolor: '#374151' }
                        }}
                        title="Filter"
                    >
                        <FilterListIcon />
                    </IconButton>
                </Box>
            </Box>

            {/* Stats Cards */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                <Paper sx={{
                    p: 2,
                    flex: 1,
                    minWidth: 200,
                    bgcolor: '#111827',
                    border: '1px solid #374151',
                }}>
                    <Typography variant="body2" sx={{ color: '#9CA3AF' }}>Total Requests</Typography>
                    <Typography variant="h4" sx={{ color: '#E5E7EB' }}>{sampleData.length}</Typography>
                </Paper>
                <Paper sx={{
                    p: 2,
                    flex: 1,
                    minWidth: 200,
                    bgcolor: '#111827',
                    border: '1px solid #374151',
                }}>
                    <Typography variant="body2" sx={{ color: '#9CA3AF' }}>Pending</Typography>
                    <Typography variant="h4" sx={{ color: '#FBBF24' }}>1</Typography>
                </Paper>
                <Paper sx={{
                    p: 2,
                    flex: 1,
                    minWidth: 200,
                    bgcolor: '#111827',
                    border: '1px solid #374151',
                }}>
                    <Typography variant="body2" sx={{ color: '#9CA3AF' }}>Completed</Typography>
                    <Typography variant="h4" sx={{ color: '#10B981' }}>2</Typography>
                </Paper>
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
                            {filteredRows.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={9}
                                        align="center"
                                        sx={{
                                            py: 10,
                                            color: "#9CA3AF"
                                        }}
                                    >
                                        <Box sx={{ textAlign: 'center' }}>
                                            <Typography variant="h6" sx={{ mb: 1 }}>
                                                No Requests Found
                                            </Typography>
                                            <Typography variant="body2">
                                                Try adjusting your search or filter
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredRows
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((row) => (
                                        <TableRow
                                            key={row.id}
                                            sx={{
                                                "&:hover": {
                                                    background: "#1F2937",
                                                },
                                                "&:last-child td": {
                                                    borderBottom: 0,
                                                },
                                            }}
                                        >
                                            <TableCell sx={{ color: "#E5E7EB", fontWeight: 500 }}>
                                                #{row.requestId}
                                            </TableCell>
                                            <TableCell sx={{ color: "#E5E7EB" }}>
                                                {row.place}
                                            </TableCell>
                                            <TableCell sx={{ color: "#E5E7EB" }}>
                                                {row.brand}
                                            </TableCell>
                                            <TableCell sx={{ color: "#E5E7EB" }}>
                                                {row.customerName}
                                            </TableCell>
                                            <TableCell sx={{ color: "#E5E7EB" }}>
                                                {row.customerPhone}
                                            </TableCell>
                                            <TableCell>
                                                {row.attachment ? (
                                                    <Typography
                                                        sx={{
                                                            color: "#3B82F6",
                                                            cursor: "pointer",
                                                            fontWeight: 500,
                                                            "&:hover": {
                                                                textDecoration: "underline",
                                                            },
                                                        }}
                                                    >
                                                        View
                                                    </Typography>
                                                ) : (
                                                    <Typography sx={{ color: "#9CA3AF" }}>
                                                        No attachment
                                                    </Typography>
                                                )}
                                            </TableCell>
                                            <TableCell sx={{ color: "#E5E7EB" }}>
                                                {row.createdAt}
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'inline-block',
                                                        px: 1.5,
                                                        py: 0.5,
                                                        borderRadius: 1,
                                                        fontSize: 12,
                                                        fontWeight: 500,
                                                        backgroundColor:
                                                            row.status === 'Accepted' ? '#10B98120' :
                                                                row.status === 'Rejected' ? '#EF444420' :
                                                                    '#FBBF2420',
                                                        color:
                                                            row.status === 'Accepted' ? '#10B981' :
                                                                row.status === 'Rejected' ? '#EF4444' :
                                                                    '#FBBF24',
                                                    }}
                                                >
                                                    {row.status}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <IconButton
                                                    size="small"
                                                    onClick={(e) => handleMenuOpen(e, row)}
                                                    sx={{ color: '#9CA3AF' }}
                                                >
                                                    <MoreVertIcon />
                                                </IconButton>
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
                    count={filteredRows.length}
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
                    }
                }}
            >
                <MenuItem onClick={() => handleAction('View Details')}>View Details</MenuItem>
                <MenuItem onClick={() => handleAction('Accept')}>Accept Request</MenuItem>
                <MenuItem onClick={() => handleAction('Reject')}>Reject Request</MenuItem>
                <MenuItem onClick={() => handleAction('Contact')}>Contact Customer</MenuItem>
            </Menu>
        </DashboardTemplate>
    );
};

export default FreeConsultancyPage;
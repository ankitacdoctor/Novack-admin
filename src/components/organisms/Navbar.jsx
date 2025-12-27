// import React from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Box,
//   IconButton,
//   Menu,
//   MenuItem,
//   Avatar,
//   Divider,
// } from '@mui/material';
// import { Menu as MenuIcon, Logout } from '@mui/icons-material';
// import { useAuth } from '../../context/AuthContext';

// const Navbar = ({ onMenuClick }) => {
//   const { user, logout } = useAuth();
//   const [anchorEl, setAnchorEl] = React.useState(null);

//   const handleMenuOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   const handleLogout = () => {
//     handleMenuClose();
//     logout();
//   };

//   return (
//     <AppBar
//       position="fixed"
//       sx={{
//         width: { sm: `calc(100% - 240px)` },
//         ml: { sm: '240px' },
//       }}
//     >
//       <Toolbar>
//         <IconButton
//           color="inherit"
//           edge="start"
//           onClick={onMenuClick}
//           sx={{ mr: 2, display: { sm: 'none' } }}
//         >
//           <MenuIcon />
//         </IconButton>
//         <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
//           Dashboard
//         </Typography>
//         <Box display="flex" alignItems="center">
//           <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
//             <Avatar sx={{ bgcolor: 'primary.main' }}>
//               {user?.name?.charAt(0) || 'A'}
//             </Avatar>
//           </IconButton>
//           <Menu
//             anchorEl={anchorEl}
//             open={Boolean(anchorEl)}
//             onClose={handleMenuClose}
//           >
//             <MenuItem disabled>
//               <Typography variant="body2">{user?.email}</Typography>
//             </MenuItem>
//             <Divider />
//             <MenuItem onClick={handleLogout}>
//               <Logout sx={{ mr: 1 }} />
//               Logout
//             </MenuItem>
//           </Menu>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;


// import React, { useState } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Box,
//   IconButton,
//   Menu,
//   MenuItem,
//   Avatar,
//   Divider,
//   useTheme,
//   useMediaQuery,
//   Badge,
// } from '@mui/material';
// import { 
//   Menu as MenuIcon, 
//   Logout, 
//   Notifications as NotificationsIcon,
//   AccountCircle,
// } from '@mui/icons-material';
// import { useAuth } from '../../context/AuthContext';

// const Navbar = ({ 
//   isSidebarCollapsed, 
//   onSidebarToggle,
//   sidebarWidth 
// }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const { user, logout } = useAuth();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [notificationsAnchorEl, setNotificationsAnchorEl] = useState(null);

//   // Calculate dynamic width based on sidebar state
//   const getContentWidth = () => {
//     if (isMobile) {
//       return '100%';
//     }
//     return isSidebarCollapsed ? `calc(100% - 64px)` : `calc(100% - ${sidebarWidth}px)`;
//   };

//   const getMarginLeft = () => {
//     if (isMobile) {
//       return 0;
//     }
//     return isSidebarCollapsed ? '64px' : `${sidebarWidth}px`;
//   };

//   const handleMenuOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   const handleNotificationsOpen = (event) => {
//     setNotificationsAnchorEl(event.currentTarget);
//   };

//   const handleNotificationsClose = () => {
//     setNotificationsAnchorEl(null);
//   };

//   const handleLogout = () => {
//     handleMenuClose();
//     logout();
//   };

//   return (
//     <>
//       <AppBar
//         position="fixed"
//         sx={{
//           width: getContentWidth(),
//           ml: getMarginLeft(),
//           transition: theme.transitions.create(['width', 'margin'], {
//             easing: theme.transitions.easing.sharp,
//             duration: theme.transitions.duration.leavingScreen,
//           }),
//           boxShadow: 'none',
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           backgroundColor: theme.palette.background.paper,
//           color: theme.palette.text.primary,
//         }}
//       >
//         <Toolbar>
//           {/* Mobile menu button */}
//           {isMobile && (
//             <IconButton
//               color="inherit"
//               edge="start"
//               onClick={onSidebarToggle}
//               sx={{ mr: 2 }}
//             >
//               <MenuIcon />
//             </IconButton>
//           )}

//           {/* Desktop collapse button */}
//           {!isMobile && (
//             <IconButton
//               color="inherit"
//               edge="start"
//               onClick={onSidebarToggle}
//               sx={{ mr: 2 }}
//             >
//               <MenuIcon />
//             </IconButton>
//           )}

//           {/* Page Title - Dynamic based on route */}
//           <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
//             Dashboard
//           </Typography>

//           {/* Right side actions */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             {/* Notifications */}
//             <IconButton 
//               color="inherit" 
//               onClick={handleNotificationsOpen}
//               size="small"
//             >
//               <Badge badgeContent={3} color="error">
//                 <NotificationsIcon />
//               </Badge>
//             </IconButton>

//             {/* User menu */}
//             <IconButton 
//               onClick={handleMenuOpen} 
//               sx={{ p: 0 }}
//               size="small"
//             >
//               <Avatar 
//                 sx={{ 
//                   width: 32, 
//                   height: 32,
//                   bgcolor: theme.palette.primary.main,
//                 }}
//               >
//                 {user?.name?.charAt(0) || 'A'}
//               </Avatar>
//             </IconButton>
//           </Box>

//           {/* User Menu */}
//           <Menu
//             anchorEl={anchorEl}
//             open={Boolean(anchorEl)}
//             onClose={handleMenuClose}
//             PaperProps={{
//               elevation: 3,
//               sx: {
//                 mt: 1.5,
//                 minWidth: 200,
//               },
//             }}
//           >
//             <MenuItem disabled>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <AccountCircle fontSize="small" />
//                 <Box>
//                   <Typography variant="body2" fontWeight="bold">
//                     {user?.name || 'Admin User'}
//                   </Typography>
//                   <Typography variant="caption" color="textSecondary">
//                     {user?.email || 'admin@novac.com'}
//                   </Typography>
//                 </Box>
//               </Box>
//             </MenuItem>
//             <Divider />
//             <MenuItem onClick={handleLogout}>
//               <Logout fontSize="small" sx={{ mr: 1 }} />
//               Logout
//             </MenuItem>
//           </Menu>

//           {/* Notifications Menu */}
//           <Menu
//             anchorEl={notificationsAnchorEl}
//             open={Boolean(notificationsAnchorEl)}
//             onClose={handleNotificationsClose}
//             PaperProps={{
//               elevation: 3,
//               sx: {
//                 mt: 1.5,
//                 minWidth: 300,
//                 maxHeight: 400,
//               },
//             }}
//           >
//             <MenuItem disabled>
//               <Typography variant="subtitle2" fontWeight="bold">
//                 Notifications (3)
//               </Typography>
//             </MenuItem>
//             <Divider />
//             <MenuItem>
//               <Typography variant="body2">
//                 New booking request received
//               </Typography>
//             </MenuItem>
//             <MenuItem>
//               <Typography variant="body2">
//                 Technician assigned to service
//               </Typography>
//             </MenuItem>
//             <MenuItem>
//               <Typography variant="body2">
//                 Payment received for booking #1234
//               </Typography>
//             </MenuItem>
//           </Menu>
//         </Toolbar>
//       </AppBar>
//     </>
//   );
// };

// export default Navbar;


// import React, { useState } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Box,
//   IconButton,
//   Menu,
//   MenuItem,
//   Avatar,
//   Divider,
//   useTheme,
//   useMediaQuery,
// } from '@mui/material';
// import { Menu as MenuIcon, Logout, Notifications as NotificationsIcon } from '@mui/icons-material';
// import { useAuth } from '../../context/AuthContext';

// const Navbar = ({ isSidebarCollapsed, onSidebarToggle, sidebarWidth }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const { user, logout } = useAuth();
//   const [anchorEl, setAnchorEl] = useState(null);

//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);
//   const handleLogout = () => {
//     handleMenuClose();
//     logout();
//   };

//   return (
//     <AppBar
//       position="fixed"
//       sx={{
//         width: { sm: `calc(100% - ${isSidebarCollapsed ? 64 : sidebarWidth}px)` },
//         ml: { sm: `${isSidebarCollapsed ? 64 : sidebarWidth}px` },
//         zIndex: theme.zIndex.drawer + 1,
//       }}
//     >
//       <Toolbar>
//         <IconButton
//           color="inherit"
//           edge="start"
//           onClick={onSidebarToggle}
//           sx={{ mr: 2 }}
//         >
//           <MenuIcon />
//         </IconButton>

//         <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
//           Dashboard
//         </Typography>

//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//           <IconButton color="inherit" size="small">
//             <NotificationsIcon />
//           </IconButton>

//           <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
//             <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
//               {user?.name?.charAt(0) || 'A'}
//             </Avatar>
//           </IconButton>
//         </Box>

//         <Menu
//           anchorEl={anchorEl}
//           open={Boolean(anchorEl)}
//           onClose={handleMenuClose}
//         >
//           <MenuItem disabled>
//             <Typography variant="body2">{user?.email}</Typography>
//           </MenuItem>
//           <Divider />
//           <MenuItem onClick={handleLogout}>
//             <Logout sx={{ mr: 1 }} />
//             Logout
//           </MenuItem>
//         </Menu>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;

// import React, { useState } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Box,
//   IconButton,
//   Menu,
//   MenuItem,
//   Avatar,
//   Divider,
//   Badge,
//   useTheme,
//   useMediaQuery,
//   InputBase,
//   alpha,
// } from '@mui/material';
// import { 
//   Menu as MenuIcon, 
//   Logout, 

//   Search as SearchIcon,
//   Settings as SettingsIcon,
//   KeyboardArrowDown as KeyboardArrowDownIcon
// } from '@mui/icons-material';
// import { useAuth } from '../../context/AuthContext';

// const Navbar = ({ isSidebarCollapsed, onSidebarToggle, sidebarWidth }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const { user, logout } = useAuth();
//   const [anchorEl, setAnchorEl] = useState(null);

//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);
//   const handleLogout = () => {
//     handleMenuClose();
//     logout();
//   };

//   // Profile image URL (using a placeholder from Google)
//   const profileImage = "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80";

//   return (
//     <AppBar
//       position="fixed"
//       sx={{
//         width: { sm: `calc(100% - ${isSidebarCollapsed ? 64 : sidebarWidth}px)` },
//         ml: { sm: `${isSidebarCollapsed ? 64 : sidebarWidth}px` },
//         zIndex: theme.zIndex.drawer + 1,
//         backgroundColor: '#000000', // Pure black background
//         color: '#ffffff', // White text
//         boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
//       }}
//     >
//       <Toolbar sx={{ minHeight: 64 }}>
//         {/* Menu Toggle Button */}
//         <IconButton
//           color="inherit"
//           edge="start"
//           onClick={onSidebarToggle}
//           sx={{ 
//             mr: 2,
//             '&:hover': {
//               backgroundColor: alpha('#ffffff', 0.1),
//             }
//           }}
//         >
//           <MenuIcon />
//         </IconButton>

//         {/* Welcome Text - Left side */}
//         <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
//           <Typography variant="h6" noWrap sx={{ fontWeight: 600, fontSize: '20px' }}>
//             Hi Jessica
//           </Typography>
//           <Typography variant="caption" sx={{ color: alpha('#ffffff', 0.7), fontSize: '12px' }}>
//             Welcome Back
//           </Typography>
//         </Box>

//         {/* Right side icons and profile */}
//         <Box sx={{ 
//           display: 'flex', 
//           alignItems: 'center', 
//           gap: 2,
//           '& .MuiIconButton-root': {
//             '&:hover': {
//               backgroundColor: alpha('#ffffff', 0.1),
//             }
//           }
//         }}>
//           {/* Search Bar */}
//           <Box
//             sx={{
//               position: 'relative',
//               borderRadius: 1,
//               backgroundColor: alpha('#ffffff', 0.1),
//               '&:hover': {
//                 backgroundColor: alpha('#ffffff', 0.15),
//               },
//               width: 200,
//               display: { xs: 'none', md: 'block' }
//             }}
//           >
//             <Box
//               sx={{
//                 padding: theme.spacing(0, 2),
//                 height: '100%',
//                 position: 'absolute',
//                 pointerEvents: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//               }}
//             >
//               <SearchIcon sx={{ color: alpha('#ffffff', 0.5), fontSize: 20 }} />
//             </Box>
//             <InputBase
//               placeholder="Search anything..."
//               sx={{
//                 color: 'inherit',
//                 width: '100%',
//                 '& .MuiInputBase-input': {
//                   padding: theme.spacing(1, 1, 1, 0),
//                   paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//                   transition: theme.transitions.create('width'),
//                   color: '#ffffff',
//                   fontSize: '14px',
//                 },
//               }}
//             />
//           </Box>



//           {/* Profile Section */}
//           <Box 
//             sx={{ 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: 1,
//               cursor: 'pointer',
//               padding: '4px 8px',
//               borderRadius: 1,
//               '&:hover': {
//                 backgroundColor: alpha('#ffffff', 0.1),
//               }
//             }}
//             onClick={handleMenuOpen}
//           >
//             {/* Profile Avatar with Image */}
//             <Avatar 
//               sx={{ 
//                 width: 36, 
//                 height: 36,
//                 border: '2px solid #ffffff',
//               }}
//               src={profileImage}
//               alt="Jessica Profile"
//             >
//               J
//             </Avatar>

//             {/* Profile Name and Dropdown */}
//             <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column' }}>
//               <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '14px' }}>
//                 Jessica Alba
//               </Typography>
//               <Typography variant="caption" sx={{ color: alpha('#ffffff', 0.7), fontSize: '11px' }}>
//                 Admin
//               </Typography>
//             </Box>

//             <KeyboardArrowDownIcon sx={{ fontSize: 20, color: alpha('#ffffff', 0.7) }} />
//           </Box>
//         </Box>

//         {/* Profile Dropdown Menu */}
//         <Menu
//           anchorEl={anchorEl}
//           open={Boolean(anchorEl)}
//           onClose={handleMenuClose}
//           PaperProps={{
//             elevation: 3,
//             sx: {
//               mt: 1.5,
//               minWidth: 200,
//               borderRadius: 1,
//               overflow: 'visible',
//               '&:before': {
//                 content: '""',
//                 display: 'block',
//                 position: 'absolute',
//                 top: 0,
//                 right: 14,
//                 width: 10,
//                 height: 10,
//                 bgcolor: 'background.paper',
//                 transform: 'translateY(-50%) rotate(45deg)',
//                 zIndex: 0,
//               },
//             },
//           }}
//           transformOrigin={{ horizontal: 'right', vertical: 'top' }}
//           anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
//         >
//           <MenuItem disabled>
//             <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//               <Typography variant="body2" sx={{ fontWeight: 500 }}>
//                 Jessica
//               </Typography>
//               <Typography variant="caption" color="text.secondary">
//                 jessica@example.com
//               </Typography>
//             </Box>
//           </MenuItem>
//           <Divider />
//           <MenuItem onClick={handleLogout}>
//             <Logout sx={{ mr: 1.5, fontSize: 20 }} />
//             <Typography variant="body2">Logout</Typography>
//           </MenuItem>
//         </Menu>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;

// import React, { useState } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Box,
//   Menu,
//   MenuItem,
//   Avatar,
//   Divider,
//   useTheme,
//   useMediaQuery,
//   alpha,
// } from '@mui/material';
// import {
//   KeyboardArrowDown as KeyboardArrowDownIcon,
//   Email as EmailIcon,
// } from '@mui/icons-material';

// const Navbar = ({ isSidebarCollapsed, sidebarWidth }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const [anchorEl, setAnchorEl] = useState(null);

//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);

//   // Demo profile image (Jessica Alba)
//   const profileImage = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80";

//   return (
//     <AppBar
//       position="fixed"
//       sx={{
//         width: { sm: `calc(100% - ${isSidebarCollapsed ? 64 : sidebarWidth}px)` },
//         ml: { sm: `${isSidebarCollapsed ? 64 : sidebarWidth}px` },
//         zIndex: theme.zIndex.drawer + 1,
//         backgroundColor: '#000000',
//         color: '#ffffff',
//         boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
//       }}
//     >
//       <Toolbar sx={{
//         minHeight: 64,
//         justifyContent: 'space-between',
//         px: { xs: 2, md: 3 }
//       }}>
//         {/* Left Side - Welcome Text */}
//         <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
//             <Typography variant="caption" sx={{
//               color: alpha('#ffffff', 0.7),
//               fontSize: { xs: '11px', md: '12px' },
//               lineHeight: 1.2
//             }}>
//               Hi Jessica
//             </Typography>
//           </Box>
//           <Typography variant="h6" noWrap sx={{
//             fontWeight: 600,
//             fontSize: { xs: '18px', md: '20px' },
//             lineHeight: 1.2
//           }}>
//             Welcome Back
//           </Typography>
//         </Box>

//         {/* Right Side - Profile Section */}
//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 1,
//             cursor: 'pointer',
//             padding: '4px 8px',
//             borderRadius: 1,
//             '&:hover': {
//               backgroundColor: alpha('#ffffff', 0.1),
//             }
//           }}
//           onClick={handleMenuOpen}
//         >
//           {/* Profile Avatar with Image */}
//           <Avatar
//             sx={{
//               width: 40,
//               height: 40,
//               border: '2px solid #ffffff',
//             }}
//             src={profileImage}
//             alt="Jessica Alba"
//           >
//             JA
//           </Avatar>

//           {/* Profile Info */}
//           <Box sx={{
//             display: { xs: 'none', md: 'flex' },
//             flexDirection: 'column',
//             alignItems: 'flex-end'
//           }}>
//             <Typography variant="body2" sx={{
//               fontWeight: 500,
//               fontSize: '14px',
//               lineHeight: 1.2
//             }}>
//               Jessica Alba
//             </Typography>
//             <Typography variant="caption" sx={{
//               color: alpha('#ffffff', 0.7),
//               fontSize: '11px',
//               lineHeight: 1.2
//             }}>
//               jessica@example.com
//             </Typography>
//           </Box>

//           {/* Down Arrow Icon */}
//           <KeyboardArrowDownIcon sx={{
//             fontSize: 20,
//             color: alpha('#ffffff', 0.7),
//             ml: 0.5
//           }} />
//         </Box>

//         {/* Profile Dropdown Menu */}
//         <Menu
//           anchorEl={anchorEl}
//           open={Boolean(anchorEl)}
//           onClose={handleMenuClose}
//           PaperProps={{
//             elevation: 3,
//             sx: {
//               mt: 1.5,
//               minWidth: 220,
//               borderRadius: 1,
//               overflow: 'visible',
//               '&:before': {
//                 content: '""',
//                 display: 'block',
//                 position: 'absolute',
//                 top: 0,
//                 right: 14,
//                 width: 10,
//                 height: 10,
//                 bgcolor: 'background.paper',
//                 transform: 'translateY(-50%) rotate(45deg)',
//                 zIndex: 0,
//               },
//             },
//           }}
//           transformOrigin={{ horizontal: 'right', vertical: 'top' }}
//           anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
//         >
//           {/* Profile Info in Dropdown */}
//           <MenuItem disabled sx={{ py: 1.5 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               <Avatar
//                 sx={{ width: 40, height: 40 }}
//                 src={profileImage}
//                 alt="Jessica"
//               />
//               <Box sx={{ display: 'flex', flexDirection: 'column' }}>
//                 <Typography variant="body2" sx={{ fontWeight: 500 }}>
//                   Jessica Alba
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                   <EmailIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
//                   <Typography variant="caption" color="text.secondary">
//                     jessica@example.com
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           </MenuItem>

//           <Divider />

//           {/* Account Settings */}
//           <MenuItem onClick={handleMenuClose}>
//             <Box sx={{ width: '100%', py: 1 }}>
//               <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
//                 Account Settings
//               </Typography>
//               <Typography variant="caption" color="text.secondary">
//                 Manage your account preferences
//               </Typography>
//             </Box>
//           </MenuItem>
//         </Menu>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;


import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
  alpha,
} from '@mui/material';
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ isSidebarCollapsed, sidebarWidth, admin }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    handleMenuClose();
    navigate('/login');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${isSidebarCollapsed ? 64 : sidebarWidth}px)` },
        ml: { sm: `${isSidebarCollapsed ? 64 : sidebarWidth}px` },
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: '#000000',
        color: '#ffffff',
      }}
    >
      <Toolbar
        sx={{
          minHeight: 64,
          justifyContent: 'space-between',
          px: { xs: 2, md: 3 },
        }}
      >
        {/* LEFT SIDE */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: alpha('#fff', 0.7) }}
          >
            Hi Admin
          </Typography>
          <Typography variant="h6" fontWeight={600}>
            Welcome Back
          </Typography>
        </Box>

        {/* RIGHT SIDE */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer',
            px: 1,
            py: 0.5,
            borderRadius: 1,
            '&:hover': {
              backgroundColor: alpha('#ffffff', 0.1),
            },
          }}
          onClick={handleMenuOpen}
        >
          <Avatar sx={{ width: 38, height: 38 }}>
            <PersonIcon />
          </Avatar>

          {!isMobile && (
            <Typography variant="body2" fontWeight={500}>
              {admin?.name || 'Admin'}
            </Typography>
          )}

          <KeyboardArrowDownIcon fontSize="small" />
        </Box>

        {/* DROPDOWN MENU */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          PaperProps={{
            sx: {
              mt: 1,
              minWidth: 200,
              borderRadius: 1,
            },
          }}
        >
          {/* ADMIN INFO */}
          <MenuItem disabled>
            <Box>
              <Typography fontWeight={600}>
                {admin?.name || 'Admin'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {admin?.mobile || 'Admin Panel'}
              </Typography>
            </Box>
          </MenuItem>

          <Divider />

          {/* LOGOUT */}
          <MenuItem onClick={handleLogout}>
            <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

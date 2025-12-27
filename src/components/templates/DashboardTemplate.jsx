// import React, { useState, useEffect } from 'react';
// import { Box, CssBaseline, Container, useTheme, useMediaQuery } from '@mui/material';
// import Sidebar from '../organisms/Sidebar';
// import Navbar from '../organisms/Navbar';

// const drawerWidth = 240;
// const collapsedWidth = 64;

// const DashboardTemplate = ({ children }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const handleDrawerToggle = () => {
//     if (isMobile) {
//       setMobileOpen(!mobileOpen);
//     } else {
//       setIsCollapsed(!isCollapsed);
//     }
//   };

//   const handleMobileClose = () => {
//     setMobileOpen(false);
//   };

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh' }}>
//       <CssBaseline />

//       <Navbar
//         isSidebarCollapsed={isCollapsed}
//         onSidebarToggle={handleDrawerToggle}
//         sidebarWidth={isCollapsed ? collapsedWidth : drawerWidth}
//       />

//       <Sidebar
//         isCollapsed={isCollapsed}
//         onCollapseToggle={handleDrawerToggle}
//         isMobileOpen={mobileOpen}
//         onMobileClose={handleMobileClose}
//       />

//       {/* Main Content - NO GAP VERSION */}
//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           width: { sm: `calc(100% - ${isCollapsed ? collapsedWidth : drawerWidth}px)` },
//           ml: { sm: `${isCollapsed ? collapsedWidth : drawerWidth}px` },
//           mt: '64px', // Navbar height
//           p: 3,
//           minHeight: 'calc(100vh - 64px)',
//         }}
//       >
//         <Container maxWidth="xl" sx={{ p: 0 }}>
//           {children}
//         </Container>
//       </Box>
//     </Box>
//   );
// };

// export default DashboardTemplate;

import React, { useState } from 'react';
import { Box } from '@mui/material';
import Navbar from '../organisms/Navbar';
import Sidebar from '../organisms/Sidebar';

const drawerWidth = 240;

const DashboardTemplate = ({ children }) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleSidebarToggle = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    const handleMobileToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <Box sx={{ display: 'flex' }}>
            <Navbar
                isSidebarCollapsed={isSidebarCollapsed}
                onSidebarToggle={handleMobileToggle}
                sidebarWidth={drawerWidth}
            />

            <Sidebar
                isCollapsed={isSidebarCollapsed}
                onCollapseToggle={handleSidebarToggle}
                isMobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
            />

            {/* MAIN CONTENT - YEH IMPORTANT HAI */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { sm: `calc(100% - ${isSidebarCollapsed ? 64 : drawerWidth}px)` },
                    mt: '64px', // Navbar ki height
                    minHeight: 'calc(100vh - 64px)',
                    backgroundColor: (theme) => theme.palette.background.default,
                }}
            >
                {children}
            </Box>
        </Box>
    );
};

export default DashboardTemplate;
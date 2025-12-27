// import React, { useState, useEffect } from 'react';
// import {
//   Drawer,
//   Box,
//   List,
//   Divider,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   useTheme,
//   useMediaQuery,
//   Button,
//   Tooltip,
// } from '@mui/material';
// import {
//   Dashboard,
//   People,
//   Handyman,
//   DesignServices,
//   BookOnline,
//   QuestionAnswer,
//   Payment,
//   Campaign,
//   Settings,
//   LocalOffer,
//   Error,
//   Image,
//   Assignment,
//   Build,
//   Plumbing,
//   SupportAgent,
//   Logout,
//   Leaderboard,
//   BuildCircle,
//   Compare,
//   Calculate,
//   ExpandLess,
//   ExpandMore,
// } from '@mui/icons-material';
// import { useNavigate, useLocation } from 'react-router-dom';

// import Logo from '../../assets/images/NOUVAK.svg';
// import IconLogo from '../../assets/images/nouvakicon.svg';

// const drawerWidth = 240;
// const collapsedWidth = 64;

// const menuItems = [
//   { title: 'Dashboard', icon: <Dashboard />, path: '/', exact: true },
//   { title: 'Enquiries', icon: <QuestionAnswer />, path: '/enquiries' },
//   { title: 'Users', icon: <People />, path: '/users' },
//   { title: 'Technicians', icon: <Handyman />, path: '/technicians' },
//   { title: 'Payment', icon: <Payment />, path: '/payment' },
//   { title: 'Bookings', icon: <BookOnline />, path: '/bookings' },

//   {
//     title: 'Leads',
//     icon: <Leaderboard />,
//     path: '#',
//     children: [
//       { title: 'All Leads', icon: <Leaderboard />, path: '/leads' },
//       { title: 'New Leads', icon: <Leaderboard />, path: '/leads/new' },
//       { title: 'Converted Leads', icon: <Leaderboard />, path: '/leads/converted' },
//     ],
//   },

//   {
//     title: 'Manage',
//     icon: <Settings />,
//     path: '#',
//     children: [
//       { title: 'Services', icon: <DesignServices />, path: '/services' },
//       { title: 'Coupons', icon: <LocalOffer />, path: '/coupons' },
//       { title: 'Banners', icon: <Image />, path: '/banners' },
//     ],
//   },

//   {
//     title: 'Requests',
//     icon: <Assignment />,
//     path: '#',
//     children: [
//       { title: 'AMC', icon: <Build />, path: '/amc' },
//       { title: 'Copper Piping', icon: <Plumbing />, path: '/copper-piping' },
//       { title: 'Promotion', icon: <Campaign />, path: '/promotion' },
//     ],
//   },

//   {
//     title: 'Utility',
//     icon: <BuildCircle />,
//     path: '#',
//     children: [
//       { title: 'Free Consultancy', icon: <SupportAgent />, path: '/utility/free-consultancy' },
//       { title: 'Error Code', icon: <Error />, path: '/utility/error-code' },
//       { title: 'Tanage Calculator', icon: <Calculate />, path: '/utility/tanage-calculator' },
//       { title: 'Comparison', icon: <Compare />, path: '/utility/comparison' },
//     ],
//   },
// ];

// // SidebarItem component
// const SidebarItem = ({ item, isCollapsed, isExpanded, onExpand, onClick }) => {
//   const theme = useTheme();
//   const location = useLocation();

//   const hasChildren = Boolean(item.children?.length);

//   const isActive = item.exact
//     ? location.pathname === item.path
//     : item.path !== '#' && location.pathname.startsWith(item.path);

//   const isChildActive =
//     hasChildren &&
//     item.children.some(child =>
//       location.pathname.startsWith(child.path)
//     );

//   const handleClick = () => {
//     if (hasChildren) {
//       onExpand(item.title);
//     } else {
//       onClick(item.path);
//     }
//   };

//   return (
//     <>
//       <Tooltip
//         title={isCollapsed ? item.title : ''}
//         placement="right"
//         arrow
//       >
//         <ListItem disablePadding sx={{ mb: 0.5 }}>
//           <ListItemButton
//             onClick={handleClick}
//             sx={{
//               minHeight: 48,
//               px: isCollapsed ? 2 : 2.5,
//               borderRadius: 1,
//               mx: 1,
//               backgroundColor:
//                 isActive || isChildActive
//                   ? theme.palette.action.selected
//                   : 'transparent',
//               '&:hover': {
//                 backgroundColor: theme.palette.action.hover,
//               },
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: isCollapsed ? 0 : 2,
//                 justifyContent: 'center',
//                 color:
//                   isActive || isChildActive
//                     ? theme.palette.primary.main
//                     : theme.palette.text.secondary,
//               }}
//             >
//               {item.icon}
//             </ListItemIcon>

//             {!isCollapsed && (
//               <>
//                 <ListItemText
//                   primary={item.title}
//                   sx={{
//                     '& .MuiTypography-root': {
//                       fontSize: 14,
//                       fontWeight:
//                         isActive || isChildActive ? 600 : 400,
//                     },
//                   }}
//                 />
//                 {hasChildren &&
//                   (isExpanded ? <ExpandLess /> : <ExpandMore />)}
//               </>
//             )}
//           </ListItemButton>
//         </ListItem>
//       </Tooltip>

//       {hasChildren && !isCollapsed && (
//         <Collapse in={isExpanded} timeout="auto" unmountOnExit>
//           <List disablePadding>
//             {item.children.map(child => {
//               const active = location.pathname.startsWith(child.path);

//               return (
//                 <ListItemButton
//                   key={child.path}
//                   sx={{
//                     pl: 4,
//                     py: 1,
//                     mx: 1,
//                     mb: 0.5,
//                     borderRadius: 1,
//                     backgroundColor: active
//                       ? theme.palette.action.selected
//                       : 'transparent',
//                     '&:hover': {
//                       backgroundColor: theme.palette.action.hover,
//                     },
//                   }}
//                   onClick={() => onClick(child.path)}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 0,
//                       mr: 2,
//                       color: active
//                         ? theme.palette.primary.main
//                         : theme.palette.text.secondary,
//                     }}
//                   >
//                     {child.icon}
//                   </ListItemIcon>

//                   <ListItemText
//                     primary={child.title}
//                     sx={{
//                       '& .MuiTypography-root': {
//                         fontSize: 13,
//                         fontWeight: active ? 600 : 400,
//                       },
//                     }}
//                   />
//                 </ListItemButton>
//               );
//             })}
//           </List>
//         </Collapse>
//       )}
//     </>
//   );
// };

// const Sidebar = ({ isCollapsed, onCollapseToggle, isMobileOpen, onMobileClose }) => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [openDropdown, setOpenDropdown] = useState(null);

//   // Auto-open dropdown if child route active
//   useEffect(() => {
//     const activeParent = menuItems.find(item =>
//       item.children?.some(child =>
//         location.pathname.startsWith(child.path)
//       )
//     );
//     setOpenDropdown(activeParent?.title || null);
//   }, [location.pathname]);

//   const handleExpand = title => {
//     setOpenDropdown(prev => (prev === title ? null : title));
//   };

//   const handleClick = path => {
//     if (!path || path === '#') return;
//     navigate(path);
//     if (isMobile) onMobileClose();
//   };

//   const drawerContent = (
//     <>
//       {/* Logo Section - Fixed */}
//       <Box
//         sx={{
//           height: 64,
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           cursor: 'pointer',
//           position: 'relative',
//           overflow: 'hidden',
//         }}
//         onClick={onCollapseToggle}
//       >
//         <Box
//           sx={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             width: '100%',
//             height: '100%',
//             transition: 'all 0.3s ease',
//           }}
//         >
//           {isCollapsed ? (
//             <img
//               src={IconLogo}
//               alt="Logo"
//               style={{
//                 height: 32,
//                 width: 32,
//                 objectFit: 'contain',
//               }}
//             />
//           ) : (
//             <img
//               src={Logo}
//               alt="Logo"
//               style={{
//                 height: 'auto',
//                 maxHeight: 40,
//                 width: '80%',
//                 objectFit: 'contain',
//                 padding: '0 16px',
//               }}
//             />
//           )}
//         </Box>
//       </Box>

//       <Divider />

//       <List sx={{ px: 1, overflow: 'auto' }}>
//         {menuItems.map(item => (
//           <SidebarItem
//             key={item.title}
//             item={item}
//             isCollapsed={isCollapsed}
//             isExpanded={openDropdown === item.title}
//             onExpand={handleExpand}
//             onClick={handleClick}
//           />
//         ))}
//       </List>

//       <Divider />

//       <Box sx={{ p: 1, mt: 'auto' }}>
//         <Button 
//           fullWidth 
//           startIcon={<Logout />}
//           sx={{ 
//             justifyContent: isCollapsed ? 'center' : 'flex-start',
//             px: isCollapsed ? 0 : 2,
//             minWidth: 0
//           }}
//         >
//           {!isCollapsed && 'Logout'}
//         </Button>
//       </Box>
//     </>
//   );

//   return (
//     <Drawer
//       variant={isMobile ? 'temporary' : 'permanent'}
//       open={isMobile ? isMobileOpen : true}
//       onClose={onMobileClose}
//       sx={{
//         width: isCollapsed ? collapsedWidth : drawerWidth,
//         flexShrink: 0,
//         '& .MuiDrawer-paper': {
//           width: isCollapsed ? collapsedWidth : drawerWidth,
//           boxSizing: 'border-box',
//           transition: theme.transitions.create('width', {
//             easing: theme.transitions.easing.sharp,
//             duration: theme.transitions.duration.enteringScreen,
//           }),
//           overflowX: 'hidden',
//           display: 'flex',
//           flexDirection: 'column',
//         },
//       }}
//     >
//       {drawerContent}
//     </Drawer>
//   );
// };

// export default Sidebar;



import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  List,
  Divider,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  useTheme,
  useMediaQuery,
  Button,
  Tooltip,
} from '@mui/material';
import {
  Dashboard,
  People,
  Handyman,
  DesignServices,
  BookOnline,
  QuestionAnswer,
  Payment,
  Campaign,
  Settings,
  LocalOffer,
  Error,
  Image,
  Assignment,
  Build,
  Plumbing,
  SupportAgent,
  Logout,
  Leaderboard,
  BuildCircle,
  Compare,
  Calculate,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

import Logo from '../../assets/images/NOUVAK.svg';
import IconLogo from '../../assets/images/nouvakicon.svg';

// Sidebar width constants
const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 64;

// Menu items configuration
const menuItems = [
  { 
    title: 'Dashboard', 
    icon: <Dashboard />, 
    path: '/', 
    exact: true 
  },
  { 
    title: 'Enquiries', 
    icon: <QuestionAnswer />, 
    path: '/enquiries' 
  },
  { 
    title: 'Users', 
    icon: <People />, 
    path: '/users' 
  },
  { 
    title: 'Technicians', 
    icon: <Handyman />, 
    path: '/technicians' 
  },
  { 
    title: 'Payment', 
    icon: <Payment />, 
    path: '/payment' 
  },
  { 
    title: 'Bookings', 
    icon: <BookOnline />, 
    path: '/bookings' 
  },
  {
    title: 'Leads',
    icon: <Leaderboard />,
    path: '#',
    children: [
      { 
        title: 'All Leads', 
        icon: <Leaderboard />, 
        path: '/leads' 
      },
      { 
        title: 'New Leads', 
        icon: <Leaderboard />, 
        path: '/leads/new' 
      },
      { 
        title: 'Converted Leads', 
        icon: <Leaderboard />, 
        path: '/leads/converted' 
      },
    ],
  },
  {
    title: 'Manage',
    icon: <Settings />,
    path: '#',
    children: [
      { 
        title: 'Services', 
        icon: <DesignServices />, 
        path: '/services' 
      },
      { 
        title: 'Coupons', 
        icon: <LocalOffer />, 
        path: '/coupons' 
      },
      { 
        title: 'Banners', 
        icon: <Image />, 
        path: '/banners' 
      },
    ],
  },
  {
    title: 'Requests',
    icon: <Assignment />,
    path: '#',
    children: [
      { 
        title: 'AMC', 
        icon: <Build />, 
        path: '/amc' 
      },
      { 
        title: 'Copper Piping', 
        icon: <Plumbing />, 
        path: '/copper-piping' 
      },
      { 
        title: 'Promotion', 
        icon: <Campaign />, 
        path: '/promotion' 
      },
    ],
  },
  {
    title: 'Utility',
    icon: <BuildCircle />,
    path: '#',
    children: [
      { 
        title: 'Free Consultancy', 
        icon: <SupportAgent />, 
        path: '/utility/free-consultancy' 
      },
      { 
        title: 'Error Code', 
        icon: <Error />, 
        path: '/utility/error-code' 
      },
      { 
        title: 'Tanage Calculator', 
        icon: <Calculate />, 
        path: '/utility/tanage-calculator' 
      },
      { 
        title: 'Comparison', 
        icon: <Compare />, 
        path: '/utility/comparison' 
      },
    ],
  },
];

// Individual menu item component
const MenuItem = ({ item, isCollapsed, isExpanded, onExpand, onClick }) => {
  const theme = useTheme();
  const location = useLocation();
  
  const hasChildren = item.children && item.children.length > 0;
  
  // Check if current item is active
  let isActive = false;
  if (item.exact) {
    isActive = location.pathname === item.path;
  } else if (item.path !== '#') {
    isActive = location.pathname.startsWith(item.path);
  }
  
  // Check if any child is active
  let isChildActive = false;
  if (hasChildren) {
    isChildActive = item.children.some(child => 
      location.pathname.startsWith(child.path)
    );
  }
  
  // Handle click on menu item
  const handleItemClick = () => {
    if (hasChildren) {
      onExpand(item.title);
    } else if (item.path !== '#') {
      onClick(item.path);
    }
  };
  
  return (
    <>
      <Tooltip 
        title={isCollapsed ? item.title : ''} 
        placement="right"
        arrow
      >
        <ListItem disablePadding sx={{ marginBottom: '4px' }}>
          <ListItemButton
            onClick={handleItemClick}
            sx={{
              minHeight: 48,
              paddingLeft: isCollapsed ? '16px' : '20px',
              borderRadius: 1,
              marginX: '8px',
              backgroundColor: isActive || isChildActive 
                ? theme.palette.action.selected 
                : 'transparent',
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                marginRight: isCollapsed ? 0 : 2,
                justifyContent: 'center',
                color: isActive || isChildActive
                  ? theme.palette.primary.main
                  : theme.palette.text.secondary,
              }}
            >
              {item.icon}
            </ListItemIcon>
            
            {!isCollapsed && (
              <>
                <ListItemText
                  primary={item.title}
                  sx={{
                    '& .MuiTypography-root': {
                      fontSize: 14,
                      fontWeight: isActive || isChildActive ? 600 : 400,
                    },
                  }}
                />
                {hasChildren && (
                  isExpanded ? <ExpandLess /> : <ExpandMore />
                )}
              </>
            )}
          </ListItemButton>
        </ListItem>
      </Tooltip>
      
      {/* Child items */}
      {hasChildren && !isCollapsed && (
        <Collapse 
          in={isExpanded} 
          timeout="auto" 
          unmountOnExit
        >
          <List disablePadding>
            {item.children.map(child => {
              const childActive = location.pathname.startsWith(child.path);
              
              return (
                <ListItemButton
                  key={child.path}
                  sx={{
                    paddingLeft: 4,
                    paddingY: 1,
                    marginX: '8px',
                    marginBottom: '4px',
                    borderRadius: 1,
                    backgroundColor: childActive
                      ? theme.palette.action.selected
                      : 'transparent',
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },
                  }}
                  onClick={() => onClick(child.path)}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      marginRight: 2,
                      color: childActive
                        ? theme.palette.primary.main
                        : theme.palette.text.secondary,
                    }}
                  >
                    {child.icon}
                  </ListItemIcon>
                  
                  <ListItemText
                    primary={child.title}
                    sx={{
                      '& .MuiTypography-root': {
                        fontSize: 13,
                        fontWeight: childActive ? 600 : 400,
                      },
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>
        </Collapse>
      )}
    </>
  );
};

// Main Sidebar component
const Sidebar = ({ 
  isCollapsed, 
  onCollapseToggle, 
  isMobileOpen, 
  onMobileClose 
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [openDropdown, setOpenDropdown] = useState(null);
  
  // Automatically open dropdown if child route is active
  useEffect(() => {
    const activeParent = menuItems.find(item =>
      item.children?.some(child =>
        location.pathname.startsWith(child.path)
      )
    );
    
    if (activeParent) {
      setOpenDropdown(activeParent.title);
    }
  }, [location.pathname]);
  
  // Handle dropdown expand/collapse
  const toggleDropdown = (title) => {
    setOpenDropdown(current => current === title ? null : title);
  };
  
  // Handle navigation
  const handleNavigation = (path) => {
    if (!path || path === '#') return;
    
    navigate(path);
    
    // Close mobile drawer after navigation
    if (isMobile) {
      onMobileClose();
    }
  };
  
  // Drawer content
  const drawerContent = (
    <>
      {/* Logo section */}
      <Box
        sx={{
          height: 64,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
        }}
        onClick={onCollapseToggle}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            transition: 'all 0.3s ease',
          }}
        >
          {isCollapsed ? (
            <img
              src={IconLogo}
              alt="App Icon"
              style={{
                height: 32,
                width: 32,
                objectFit: 'contain',
              }}
            />
          ) : (
            <img
              src={Logo}
              alt="App Logo"
              style={{
                height: 'auto',
                maxHeight: 40,
                width: '80%',
                objectFit: 'contain',
                padding: '0 16px',
              }}
            />
          )}
        </Box>
      </Box>
      
      <Divider />
      
      {/* Menu items */}
      <List sx={{ paddingX: 1, overflow: 'auto' }}>
        {menuItems.map(item => (
          <MenuItem
            key={item.title}
            item={item}
            isCollapsed={isCollapsed}
            isExpanded={openDropdown === item.title}
            onExpand={toggleDropdown}
            onClick={handleNavigation}
          />
        ))}
      </List>
      
      <Divider />
      
      {/* Logout button */}
      <Box sx={{ padding: 1, marginTop: 'auto' }}>
        <Button 
          fullWidth 
          startIcon={<Logout />}
          sx={{ 
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            paddingX: isCollapsed ? 0 : 2,
            minWidth: 0
          }}
        >
          {!isCollapsed && 'Logout'}
        </Button>
      </Box>
    </>
  );
  
  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? isMobileOpen : true}
      onClose={onMobileClose}
      sx={{
        width: isCollapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: isCollapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
          boxSizing: 'border-box',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;
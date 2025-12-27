// import React, { useState, useEffect } from 'react';
// import {
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   List,
//   Tooltip,
//   useTheme,
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';
// import { useLocation } from 'react-router-dom';

// const SidebarItem = ({ 
//   item, 
//   isCollapsed, 
//   isExpanded,
//   onExpand,
//   onClick,
//   currentPath 
// }) => {
//   const theme = useTheme();
//   const location = useLocation();
//   const [localExpanded, setLocalExpanded] = useState(false);

//   const hasChildren = item.children && item.children.length > 0;
//   const isActive = item.exact 
//     ? location.pathname === item.path
//     : location.pathname.startsWith(item.path);

//   // Use controlled expanded state if provided
//   const expanded = isExpanded !== undefined ? isExpanded : localExpanded;

//   useEffect(() => {
//     // Auto-expand parent if child is active
//     if (hasChildren && !isCollapsed) {
//       const childActive = item.children?.some(child => 
//         location.pathname.startsWith(child.path)
//       );
//       if (childActive && onExpand) {
//         onExpand(item.title, true);
//       }
//     }
//   }, [location.pathname, hasChildren, item.children, item.title, onExpand, isCollapsed]);

//   const handleClick = () => {
//     if (hasChildren) {
//       const newExpanded = !expanded;
//       setLocalExpanded(newExpanded);
//       if (onExpand) {
//         onExpand(item.title, newExpanded);
//       }
//     } else {
//       onClick?.(item.path);
//     }
//   };

//   // Tooltip content for collapsed state
//   const tooltipTitle = isCollapsed ? item.title : '';

//   return (
//     <>
//       <Tooltip title={tooltipTitle} placement="right" arrow>
//         <ListItem 
//           disablePadding 
//           sx={{ 
//             display: 'block',
//             '&:hover': {
//               backgroundColor: theme.palette.action.hover,
//             },
//           }}
//         >
//           <ListItemButton
//             onClick={handleClick}
//             sx={{
//               minHeight: 48,
//               justifyContent: isCollapsed ? 'center' : 'initial',
//               px: 2.5,
//               backgroundColor: isActive ? theme.palette.action.selected : 'transparent',
//               '&:hover': {
//                 backgroundColor: isActive 
//                   ? theme.palette.action.selected 
//                   : theme.palette.action.hover,
//               },
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: isCollapsed ? 0 : 3,
//                 justifyContent: 'center',
//                 color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
//               }}
//             >
//               {item.icon}
//             </ListItemIcon>

//             {!isCollapsed && (
//               <>
//                 <ListItemText 
//                   primary={item.title} 
//                   sx={{ 
//                     color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
//                     '& .MuiTypography-root': {
//                       fontWeight: isActive ? 600 : 400,
//                     },
//                   }}
//                 />
//                 {hasChildren && (expanded ? <ExpandLess /> : <ExpandMore />)}
//               </>
//             )}
//           </ListItemButton>
//         </ListItem>
//       </Tooltip>

//       {hasChildren && !isCollapsed && (
//         <Collapse in={expanded} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             {item.children.map((child) => {
//               const isChildActive = location.pathname.startsWith(child.path);
//               return (
//                 <ListItemButton
//                   key={child.path}
//                   sx={{ 
//                     pl: 4,
//                     backgroundColor: isChildActive ? theme.palette.action.selected : 'transparent',
//                     '&:hover': {
//                       backgroundColor: isChildActive 
//                         ? theme.palette.action.selected 
//                         : theme.palette.action.hover,
//                     },
//                   }}
//                   onClick={() => onClick?.(child.path)}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 0,
//                       mr: 2,
//                       color: isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                     }}
//                   >
//                     {child.icon}
//                   </ListItemIcon>
//                   <ListItemText 
//                     primary={child.title} 
//                     sx={{ 
//                       color: isChildActive ? theme.palette.primary.main : theme.palette.text.primary,
//                       '& .MuiTypography-root': {
//                         fontWeight: isChildActive ? 600 : 400,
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

// export default SidebarItem;

// import React, { useState, useEffect } from 'react';
// import {
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   List,
//   Tooltip,
//   useTheme,
//   Badge,
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';
// import { useLocation } from 'react-router-dom';

// const SidebarItem = ({ 
//   item, 
//   isCollapsed, 
//   isExpanded,
//   onExpand,
//   onClick,
//   currentPath,
//   badge
// }) => {
//   const theme = useTheme();
//   const location = useLocation();
//   const [localExpanded, setLocalExpanded] = useState(false);

//   const hasChildren = item.children && item.children.length > 0;
//   const isActive = item.exact 
//     ? location.pathname === item.path
//     : location.pathname.startsWith(item.path);

//   // Use controlled expanded state if provided
//   const expanded = isExpanded !== undefined ? isExpanded : localExpanded;

//   // Auto-expand parent if child is active
//   useEffect(() => {
//     if (hasChildren && !isCollapsed) {
//       const childActive = item.children?.some(child => 
//         location.pathname.startsWith(child.path)
//       );
//       if (childActive) {
//         setLocalExpanded(true);
//         if (onExpand) {
//           onExpand(item.title, true);
//         }
//       }
//     }
//   }, [location.pathname, hasChildren, item.children, item.title, onExpand, isCollapsed]);

//   const handleClick = () => {
//     if (hasChildren) {
//       const newExpanded = !expanded;
//       setLocalExpanded(newExpanded);
//       if (onExpand) {
//         onExpand(item.title, newExpanded);
//       }
//     } else {
//       onClick?.(item.path);
//     }
//   };

//   const tooltipTitle = isCollapsed ? item.title : '';

//   return (
//     <>
//       <Tooltip title={tooltipTitle} placement="right" arrow>
//         <ListItem 
//           disablePadding 
//           sx={{ 
//             display: 'block',
//             mb: 0.5,
//           }}
//         >
//           <ListItemButton
//             onClick={handleClick}
//             sx={{
//               minHeight: 48,
//               justifyContent: isCollapsed ? 'center' : 'initial',
//               px: isCollapsed ? 2 : 2.5,
//               py: 1.25,
//               borderRadius: 1,
//               mx: isCollapsed ? 1 : 1.5,
//               backgroundColor: isActive ? theme.palette.action.selected : 'transparent',
//               '&:hover': {
//                 backgroundColor: isActive 
//                   ? theme.palette.action.selected 
//                   : theme.palette.action.hover,
//               },
//               transition: 'all 0.2s',
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: isCollapsed ? 0 : 2,
//                 justifyContent: 'center',
//                 color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                 position: 'relative',
//               }}
//             >
//               {badge && !isCollapsed ? (
//                 <Badge badgeContent={badge} color="error" variant="dot">
//                   {item.icon}
//                 </Badge>
//               ) : item.icon}
//             </ListItemIcon>

//             {!isCollapsed && (
//               <>
//                 <ListItemText 
//                   primary={item.title} 
//                   sx={{ 
//                     opacity: 1,
//                     '& .MuiTypography-root': {
//                       fontWeight: isActive ? 600 : 400,
//                       fontSize: '0.875rem',
//                     },
//                   }}
//                 />
//                 {hasChildren && (expanded ? <ExpandLess /> : <ExpandMore />)}
//                 {badge && isCollapsed && (
//                   <Badge 
//                     badgeContent={badge} 
//                     color="error" 
//                     sx={{
//                       position: 'absolute',
//                       right: 8,
//                       top: 12,
//                     }}
//                   />
//                 )}
//               </>
//             )}
//           </ListItemButton>
//         </ListItem>
//       </Tooltip>

//       {hasChildren && !isCollapsed && (
//         <Collapse in={expanded} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             {item.children.map((child) => {
//               const isChildActive = location.pathname.startsWith(child.path);
//               return (
//                 <ListItemButton
//                   key={child.path}
//                   sx={{ 
//                     pl: 4,
//                     py: 1,
//                     mx: 1.5,
//                     borderRadius: 1,
//                     mb: 0.5,
//                     backgroundColor: isChildActive ? theme.palette.action.selected : 'transparent',
//                     '&:hover': {
//                       backgroundColor: isChildActive 
//                         ? theme.palette.action.selected 
//                         : theme.palette.action.hover,
//                     },
//                   }}
//                   onClick={() => onClick?.(child.path)}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 0,
//                       mr: 2,
//                       color: isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                     }}
//                   >
//                     {child.icon}
//                   </ListItemIcon>
//                   <ListItemText 
//                     primary={child.title} 
//                     sx={{ 
//                       '& .MuiTypography-root': {
//                         fontWeight: isChildActive ? 600 : 400,
//                         fontSize: '0.875rem',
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

// export default SidebarItem;

// import React, { useEffect } from 'react';
// import {
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   List,
//   Tooltip,
//   useTheme,
//   Badge,
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';
// import { useLocation } from 'react-router-dom';

// const SidebarItem = ({ 
//   item, 
//   isCollapsed, 
//   isExpanded,
//   onExpand,
//   onClick,
//   currentPath,
//   badge
// }) => {
//   const theme = useTheme();
//   const location = useLocation();

//   const hasChildren = item.children && item.children.length > 0;

//   // Check if current item or any child is active
//   const isActive = item.exact 
//     ? location.pathname === item.path
//     : item.path !== '#' && location.pathname.startsWith(item.path);

//   // Check if any child is active
//   const isChildActive = hasChildren && item.children?.some(child => 
//     location.pathname.startsWith(child.path)
//   );

//   // Handle expansion
//   const handleClick = () => {
//     if (hasChildren) {
//       const newExpanded = !isExpanded;
//       onExpand?.(item.title, newExpanded);
//     } else {
//       onClick?.(item.path);
//     }
//   };

//   // Auto-expand if child is active
//   useEffect(() => {
//     if (hasChildren && isChildActive && !isExpanded && !isCollapsed) {
//       onExpand?.(item.title, true);
//     }
//   }, [hasChildren, isChildActive, isExpanded, isCollapsed, item.title, onExpand]);

//   const tooltipTitle = isCollapsed ? item.title : '';

//   return (
//     <>
//       <Tooltip title={tooltipTitle} placement="right" arrow>
//         <ListItem 
//           disablePadding 
//           sx={{ 
//             display: 'block',
//             mb: 0.5,
//           }}
//         >
//           <ListItemButton
//             onClick={handleClick}
//             sx={{
//               minHeight: 48,
//               justifyContent: isCollapsed ? 'center' : 'initial',
//               px: isCollapsed ? 2 : 2.5,
//               py: 1.25,
//               borderRadius: 1,
//               mx: isCollapsed ? 1 : 1.5,
//               backgroundColor: isActive || isChildActive ? theme.palette.action.selected : 'transparent',
//               '&:hover': {
//                 backgroundColor: isActive || isChildActive 
//                   ? theme.palette.action.selected 
//                   : theme.palette.action.hover,
//               },
//               transition: 'all 0.2s',
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: isCollapsed ? 0 : 2,
//                 justifyContent: 'center',
//                 color: isActive || isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                 position: 'relative',
//               }}
//             >
//               {badge && !isCollapsed ? (
//                 <Badge badgeContent={badge} color="error" variant="dot">
//                   {item.icon}
//                 </Badge>
//               ) : item.icon}
//             </ListItemIcon>

//             {!isCollapsed && (
//               <>
//                 <ListItemText 
//                   primary={item.title} 
//                   sx={{ 
//                     opacity: 1,
//                     '& .MuiTypography-root': {
//                       fontWeight: isActive || isChildActive ? 600 : 400,
//                       fontSize: '0.875rem',
//                     },
//                   }}
//                 />
//                 {hasChildren && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
//                 {badge && isCollapsed && (
//                   <Badge 
//                     badgeContent={badge} 
//                     color="error" 
//                     sx={{
//                       position: 'absolute',
//                       right: 8,
//                       top: 12,
//                     }}
//                   />
//                 )}
//               </>
//             )}
//           </ListItemButton>
//         </ListItem>
//       </Tooltip>

//       {hasChildren && !isCollapsed && (
//         <Collapse in={isExpanded} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             {item.children.map((child) => {
//               const isChildActive = location.pathname.startsWith(child.path);
//               return (
//                 <ListItemButton
//                   key={child.path}
//                   sx={{ 
//                     pl: 4,
//                     py: 1,
//                     mx: 1.5,
//                     borderRadius: 1,
//                     mb: 0.5,
//                     backgroundColor: isChildActive ? theme.palette.action.selected : 'transparent',
//                     '&:hover': {
//                       backgroundColor: isChildActive 
//                         ? theme.palette.action.selected 
//                         : theme.palette.action.hover,
//                     },
//                   }}
//                   onClick={() => onClick?.(child.path)}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 0,
//                       mr: 2,
//                       color: isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                     }}
//                   >
//                     {child.icon}
//                   </ListItemIcon>
//                   <ListItemText 
//                     primary={child.title} 
//                     sx={{ 
//                       '& .MuiTypography-root': {
//                         fontWeight: isChildActive ? 600 : 400,
//                         fontSize: '0.875rem',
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

// export default SidebarItem;

// import React, { useEffect } from 'react';
// import {
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   List,
//   Tooltip,
//   useTheme,
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';
// import { useLocation } from 'react-router-dom';

// const SidebarItem = ({ 
//   item, 
//   isCollapsed, 
//   isExpanded,
//   onExpand,
//   onClick,
//   currentPath
// }) => {
//   const theme = useTheme();
//   const location = useLocation();

//   const hasChildren = item.children && item.children.length > 0;

//   // Check if current item or any child is active
//   const isActive = item.exact 
//     ? location.pathname === item.path
//     : item.path !== '#' && location.pathname.startsWith(item.path);

//   // Check if any child is active
//   const isChildActive = hasChildren && item.children?.some(child => 
//     location.pathname.startsWith(child.path)
//   );

//   // Handle click
//   const handleClick = () => {
//     if (hasChildren) {
//       const newExpanded = !isExpanded;
//       onExpand?.(item.title, newExpanded);
//     } else {
//       onClick?.(item.path);
//     }
//   };

//   // Auto-expand if child is active
//   useEffect(() => {
//     if (hasChildren && isChildActive && !isExpanded && !isCollapsed && onExpand) {
//       onExpand(item.title, true);
//     }
//   }, [hasChildren, isChildActive, isExpanded, isCollapsed, item.title, onExpand]);

//   const tooltipTitle = isCollapsed ? item.title : '';

//   return (
//     <>
//       <Tooltip title={tooltipTitle} placement="right" arrow>
//         <ListItem disablePadding sx={{ display: 'block', mb: 0.5 }}>
//           <ListItemButton
//             onClick={handleClick}
//             sx={{
//               minHeight: 48,
//               justifyContent: isCollapsed ? 'center' : 'initial',
//               px: isCollapsed ? 2 : 2.5,
//               py: 1.25,
//               borderRadius: 1,
//               mx: isCollapsed ? 1 : 1.5,
//               backgroundColor: isActive || isChildActive ? theme.palette.action.selected : 'transparent',
//               '&:hover': {
//                 backgroundColor: isActive || isChildActive 
//                   ? theme.palette.action.selected 
//                   : theme.palette.action.hover,
//               },
//               transition: 'all 0.2s',
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: isCollapsed ? 0 : 2,
//                 justifyContent: 'center',
//                 color: isActive || isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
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
//                       fontWeight: isActive || isChildActive ? 600 : 400,
//                       fontSize: '0.875rem',
//                     },
//                   }}
//                 />
//                 {hasChildren && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
//               </>
//             )}
//           </ListItemButton>
//         </ListItem>
//       </Tooltip>

//       {hasChildren && !isCollapsed && (
//         <Collapse in={isExpanded} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             {item.children.map((child) => {
//               const isChildActive = location.pathname.startsWith(child.path);
//               return (
//                 <ListItemButton
//                   key={child.path}
//                   sx={{ 
//                     pl: 4,
//                     py: 1,
//                     mx: 1.5,
//                     borderRadius: 1,
//                     mb: 0.5,
//                     backgroundColor: isChildActive ? theme.palette.action.selected : 'transparent',
//                     '&:hover': {
//                       backgroundColor: isChildActive 
//                         ? theme.palette.action.selected 
//                         : theme.palette.action.hover,
//                     },
//                   }}
//                   onClick={() => onClick?.(child.path)}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 0,
//                       mr: 2,
//                       color: isChildActive ? theme.palette.primary.main : theme.palette.text.secondary,
//                     }}
//                   >
//                     {child.icon}
//                   </ListItemIcon>
//                   <ListItemText 
//                     primary={child.title} 
//                     sx={{ 
//                       '& .MuiTypography-root': {
//                         fontWeight: isChildActive ? 600 : 400,
//                         fontSize: '0.875rem',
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

// export default SidebarItem;



// import React from 'react';
// import {
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   List,
//   Tooltip,
//   useTheme,
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';
// import { useLocation } from 'react-router-dom';

// const SidebarItem = ({
//   item,
//   isCollapsed,
//   isExpanded,
//   onExpand,
//   onClick,
// }) => {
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

// export default SidebarItem;


import React from 'react';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  List,
  Tooltip,
  useTheme,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';

const SidebarItem = ({
  item,
  isCollapsed,
  isExpanded,
  onExpand,
  onClick,
}) => {
  const theme = useTheme();
  const location = useLocation();

  const hasChildren = Boolean(item.children?.length);

  const isActive = item.exact
    ? location.pathname === item.path
    : item.path !== '#' && location.pathname.startsWith(item.path);

  const isChildActive =
    hasChildren &&
    item.children.some(child =>
      location.pathname.startsWith(child.path)
    );

  const handleClick = () => {
    if (hasChildren) {
      onExpand(item.title);
    } else {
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
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            onClick={handleClick}
            sx={{
              minHeight: 48,
              px: isCollapsed ? 2 : 2.5,
              borderRadius: 1,
              mx: 1,
              backgroundColor:
                isActive || isChildActive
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
                mr: isCollapsed ? 0 : 2,
                justifyContent: 'center',
                color:
                  isActive || isChildActive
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
                      fontWeight:
                        isActive || isChildActive ? 600 : 400,
                    },
                  }}
                />
                {hasChildren &&
                  (isExpanded ? <ExpandLess /> : <ExpandMore />)}
              </>
            )}
          </ListItemButton>
        </ListItem>
      </Tooltip>

      {hasChildren && !isCollapsed && (
        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {item.children.map(child => {
              const active = location.pathname.startsWith(child.path);

              return (
                <ListItemButton
                  key={child.path}
                  sx={{
                    pl: 4,
                    py: 1,
                    mx: 1,
                    mb: 0.5,
                    borderRadius: 1,
                    backgroundColor: active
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
                      mr: 2,
                      color: active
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
                        fontWeight: active ? 600 : 400,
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

export default SidebarItem;
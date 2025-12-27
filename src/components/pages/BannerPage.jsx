// // import React, { useState } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   Card,
// //   CardContent,
// //   TextField,
// //   Button,
// //   IconButton,
// //   Grid,
// //   Paper,
// //   Divider,
// //   Alert,
// //   CircularProgress
// // } from '@mui/material';
// // import DeleteIcon from '@mui/icons-material/Delete';
// // import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// // import DashboardTemplate from '../templates/DashboardTemplate';

// // const BannerPage = () => {
// //   const [banners, setBanners] = useState([
// //     {
// //       id: 1,
// //       title: "AC Doctor Warranty",
// //       subtitle: "Piece of mind Guarantee!",
// //       destination: "Ad",
// //       data: "Prod",
// //       imageUrl: ""
// //     },
// //     {
// //       id: 2,
// //       title: "Banner 2",
// //       subtitle: "Subtitle 2",
// //       destination: "Ad",
// //       data: "Prod",
// //       imageUrl: ""
// //     },
// //     {
// //       id: 3,
// //       title: "Banner 3",
// //       subtitle: "Subtitle 3",
// //       destination: "Ad",
// //       data: "Prod",
// //       imageUrl: ""
// //     }
// //   ]);

// //   const [newBanner, setNewBanner] = useState({
// //     title: "",
// //     subtitle: "",
// //     destination: "Ad",
// //     data: "Prod"
// //   });

// //   const [uploading, setUploading] = useState(false);
// //   const [uploadSuccess, setUploadSuccess] = useState(false);
// //   const [imagePreview, setImagePreview] = useState(null);

// //   const handleDelete = (id) => {
// //     setBanners(banners.filter(banner => banner.id !== id));
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setNewBanner(prev => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   const handleImageUpload = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       // In production, you would upload to your server here
// //       setUploading(true);
      
// //       // Simulate upload process
// //       setTimeout(() => {
// //         const reader = new FileReader();
// //         reader.onloadend = () => {
// //           setImagePreview(reader.result);
// //           setUploading(false);
// //           setUploadSuccess(true);
// //           setTimeout(() => setUploadSuccess(false), 3000);
// //         };
// //         reader.readAsDataURL(file);
// //       }, 1000);
// //     }
// //   };

// //   const handleAddBanner = () => {
// //     if (newBanner.title && imagePreview) {
// //       const newBannerObj = {
// //         id: banners.length + 1,
// //         ...newBanner,
// //         imageUrl: imagePreview
// //       };
      
// //       setBanners([...banners, newBannerObj]);
      
// //       // Reset form
// //       setNewBanner({
// //         title: "",
// //         subtitle: "",
// //         destination: "Ad",
// //         data: "Prod"
// //       });
// //       setImagePreview(null);
// //       setUploadSuccess(false);
// //     }
// //   };

// //   const triggerFileInput = () => {
// //     document.getElementById('banner-upload').click();
// //   };

// //   return (
// //     <DashboardTemplate>
// //       <Box sx={{ p: 3 }}>
// //         <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
// //           Banner Management
// //         </Typography>

// //         {/* Upload Banner Section */}
// //         <Paper elevation={2} sx={{ p: 3, mb: 4, bgcolor: '#f5f5f5' }}>
// //           <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
// //             Upload New Banner
// //           </Typography>
          
// //           <Grid container spacing={3}>
// //             <Grid item xs={12} md={6}>
// //               <TextField
// //                 fullWidth
// //                 label="Banner Title"
// //                 name="title"
// //                 value={newBanner.title}
// //                 onChange={handleInputChange}
// //                 variant="outlined"
// //                 sx={{ mb: 2 }}
// //               />
// //               <TextField
// //                 fullWidth
// //                 label="Subtitle"
// //                 name="subtitle"
// //                 value={newBanner.subtitle}
// //                 onChange={handleInputChange}
// //                 variant="outlined"
// //                 sx={{ mb: 2 }}
// //               />
// //               <Grid container spacing={2}>
// //                 <Grid item xs={6}>
// //                   <TextField
// //                     fullWidth
// //                     label="Destination"
// //                     name="destination"
// //                     value={newBanner.destination}
// //                     onChange={handleInputChange}
// //                     variant="outlined"
// //                     select
// //                     SelectProps={{ native: true }}
// //                   >
// //                     <option value="Ad">Ad</option>
// //                     <option value="Promotion">Promotion</option>
// //                     <option value="Campaign">Campaign</option>
// //                   </TextField>
// //                 </Grid>
// //                 <Grid item xs={6}>
// //                   <TextField
// //                     fullWidth
// //                     label="Data"
// //                     name="data"
// //                     value={newBanner.data}
// //                     onChange={handleInputChange}
// //                     variant="outlined"
// //                     select
// //                     SelectProps={{ native: true }}
// //                   >
// //                     <option value="Prod">Prod</option>
// //                     <option value="Test">Test</option>
// //                     <option value="Dev">Dev</option>
// //                   </TextField>
// //                 </Grid>
// //               </Grid>
// //             </Grid>

// //             <Grid item xs={12} md={6}>
// //               <Box
// //                 sx={{
// //                   border: '2px dashed #ccc',
// //                   borderRadius: 2,
// //                   p: 3,
// //                   textAlign: 'center',
// //                   bgcolor: 'white',
// //                   height: '100%',
// //                   display: 'flex',
// //                   flexDirection: 'column',
// //                   justifyContent: 'center',
// //                   alignItems: 'center'
// //                 }}
// //               >
// //                 <input
// //                   type="file"
// //                   id="banner-upload"
// //                   accept="image/*"
// //                   style={{ display: 'none' }}
// //                   onChange={handleImageUpload}
// //                 />
                
// //                 {uploading ? (
// //                   <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
// //                     <CircularProgress sx={{ mb: 2 }} />
// //                     <Typography>Uploading...</Typography>
// //                   </Box>
// //                 ) : imagePreview ? (
// //                   <Box sx={{ textAlign: 'center' }}>
// //                     <img
// //                       src={imagePreview}
// //                       alt="Preview"
// //                       style={{
// //                         maxWidth: '100%',
// //                         maxHeight: '150px',
// //                         marginBottom: '16px',
// //                         borderRadius: '8px'
// //                       }}
// //                     />
// //                     <Button
// //                       variant="outlined"
// //                       onClick={triggerFileInput}
// //                       startIcon={<CloudUploadIcon />}
// //                     >
// //                       Change Image
// //                     </Button>
// //                   </Box>
// //                 ) : (
// //                   <>
// //                     <CloudUploadIcon sx={{ fontSize: 48, color: '#666', mb: 2 }} />
// //                     <Button
// //                       variant="contained"
// //                       onClick={triggerFileInput}
// //                       startIcon={<CloudUploadIcon />}
// //                       sx={{ mb: 2 }}
// //                     >
// //                       Upload Banner Image
// //                     </Button>
// //                     <Typography variant="caption" color="text.secondary">
// //                       PNG, JPG, GIF up to 5MB
// //                     </Typography>
// //                   </>
// //                 )}
// //               </Box>
// //             </Grid>
// //           </Grid>

// //           {uploadSuccess && (
// //             <Alert severity="success" sx={{ mt: 2 }}>
// //               Image uploaded successfully!
// //             </Alert>
// //           )}

// //           <Box sx={{ mt: 3, textAlign: 'right' }}>
// //             <Button
// //               variant="contained"
// //               color="primary"
// //               onClick={handleAddBanner}
// //               disabled={!newBanner.title || !imagePreview || uploading}
// //               sx={{ px: 4 }}
// //             >
// //               Upload Banner
// //             </Button>
// //           </Box>
// //         </Paper>

// //         {/* Existing Banners Section */}
// //         <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
// //           Existing Banners
// //         </Typography>

// //         <Grid container spacing={3}>
// //           {banners.map((banner) => (
// //             <Grid item xs={12} md={4} key={banner.id}>
// //               <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
// //                 <CardContent sx={{ flexGrow: 1 }}>
// //                   <Box sx={{ 
// //                     bgcolor: '#e0e0e0', 
// //                     height: '150px', 
// //                     borderRadius: 1, 
// //                     mb: 2,
// //                     display: 'flex',
// //                     alignItems: 'center',
// //                     justifyContent: 'center'
// //                   }}>
// //                     {banner.imageUrl ? (
// //                       <img
// //                         src={banner.imageUrl}
// //                         alt={banner.title}
// //                         style={{ 
// //                           maxWidth: '100%', 
// //                           maxHeight: '100%',
// //                           objectFit: 'cover',
// //                           borderRadius: '4px'
// //                         }}
// //                       />
// //                     ) : (
// //                       <Typography color="text.secondary">
// //                         No Image
// //                       </Typography>
// //                     )}
// //                   </Box>
                  
// //                   <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
// //                     {banner.title}
// //                   </Typography>
// //                   <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
// //                     {banner.subtitle}
// //                   </Typography>
                  
// //                   <Divider sx={{ my: 2 }} />
                  
// //                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
// //                     <Box>
// //                       <Typography variant="caption" color="text.secondary">Destination</Typography>
// //                       <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
// //                         {banner.destination}
// //                       </Typography>
// //                     </Box>
// //                     <Box>
// //                       <Typography variant="caption" color="text.secondary">Data</Typography>
// //                       <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
// //                         {banner.data}
// //                       </Typography>
// //                     </Box>
// //                   </Box>
// //                 </CardContent>
                
// //                 <Box sx={{ p: 2, pt: 0, textAlign: 'right' }}>
// //                   <IconButton
// //                     color="error"
// //                     onClick={() => handleDelete(banner.id)}
// //                     aria-label="delete"
// //                   >
// //                     <DeleteIcon />
// //                   </IconButton>
// //                 </Box>
// //               </Card>
// //             </Grid>
// //           ))}
// //         </Grid>
// //       </Box>
// //     </DashboardTemplate>
// //   );
// // };

// // export default BannerPage;


// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Select,
//   MenuItem,
//   Button,
//   IconButton,
//   Grid,
//   Divider
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import DashboardTemplate from '../templates/DashboardTemplate';

// const BannerPage = () => {
//   const [banners, setBanners] = useState([
//     {
//       id: 1,
//       title: "AC Doctor Warranty",
//       subtitle: "Piece of mind Guarantee!",
//       destination: "Ad",
//       data: "Prod"
//     },
//     {
//       id: 2,
//       title: "Banner 2",
//       subtitle: "Subtitle 2",
//       destination: "Ad",
//       data: "Test"
//     },
//     {
//       id: 3,
//       title: "Banner 3",
//       subtitle: "Subtitle 3",
//       destination: "Coupon",
//       data: "Dev"
//     }
//   ]);

//   const [newBanners, setNewBanners] = useState([
//     { id: 1, destination: "Ad", data: "Prod" },
//     { id: 2, destination: "Ad", data: "Test" },
//     { id: 3, destination: "Ad", data: "Dev" }
//   ]);

//   const handleDelete = (id) => {
//     setBanners(banners.filter(banner => banner.id !== id));
//   };

//   const handleDestinationChange = (id, value) => {
//     setNewBanners(newBanners.map(banner => 
//       banner.id === id ? { ...banner, destination: value } : banner
//     ));
//   };

//   const handleDataChange = (id, value) => {
//     setNewBanners(newBanners.map(banner => 
//       banner.id === id ? { ...banner, data: value } : banner
//     ));
//   };

//   const handleUploadBanner = (id) => {
//     // Trigger file input for specific banner
//     document.getElementById(`file-upload-${id}`).click();
//   };

//   const handleFileUpload = (e, id) => {
//     const file = e.target.files[0];
//     if (file) {
//       // Handle file upload logic here
//       console.log(`Uploading file for banner ${id}:`, file);
//       // You would typically upload to server and update state
//     }
//   };

//   return (
//     <DashboardTemplate>
//       <Box sx={{ p: 3 }}>
//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           mb: 4,
//           color: '#333'
//         }}>
//           Banners Management
//         </Typography>

//         {/* Existing Banners */}
//         <Grid container spacing={3} sx={{ mb: 6 }}>
//           {banners.map((banner) => (
//             <Grid item xs={12} md={4} key={banner.id}>
//               <Card sx={{ 
//                 border: '1px solid #e0e0e0',
//                 boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//                 height: '100%',
//                 display: 'flex',
//                 flexDirection: 'column'
//               }}>
//                 <CardContent sx={{ flexGrow: 1, p: 3 }}>
//                   {/* Banner Title & Subtitle */}
//                   <Box sx={{ mb: 3 }}>
//                     <Typography variant="h6" sx={{ 
//                       fontWeight: 'bold',
//                       fontSize: '1.1rem',
//                       color: '#1976d2'
//                     }}>
//                       {banner.title}
//                     </Typography>
//                     <Typography variant="body2" sx={{ 
//                       color: '#666',
//                       fontSize: '0.9rem',
//                       mt: 0.5
//                     }}>
//                       {banner.subtitle}
//                     </Typography>
//                   </Box>

//                   <Divider sx={{ my: 2 }} />

//                   {/* Destination & Data */}
//                   <Grid container spacing={2} sx={{ mb: 2 }}>
//                     <Grid item xs={6}>
//                       <Typography variant="caption" sx={{ 
//                         color: '#999',
//                         fontSize: '0.75rem',
//                         display: 'block',
//                         mb: 0.5
//                       }}>
//                         Destination
//                       </Typography>
//                       <Typography variant="body2" sx={{ 
//                         fontWeight: '500',
//                         color: '#333'
//                       }}>
//                         {banner.destination}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={6}>
//                       <Typography variant="caption" sx={{ 
//                         color: '#999',
//                         fontSize: '0.75rem',
//                         display: 'block',
//                         mb: 0.5
//                       }}>
//                         Data
//                       </Typography>
//                       <Typography variant="body2" sx={{ 
//                         fontWeight: '500',
//                         color: '#333'
//                       }}>
//                         {banner.data}
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </CardContent>

//                 {/* Delete Button */}
//                 <Box sx={{ 
//                   p: 2, 
//                   pt: 0, 
//                   display: 'flex', 
//                   justifyContent: 'flex-end',
//                   borderTop: '1px solid #f0f0f0'
//                 }}>
//                   <IconButton
//                     size="small"
//                     sx={{ 
//                       color: '#ff4444',
//                       '&:hover': { 
//                         backgroundColor: 'rgba(255, 68, 68, 0.1)' 
//                       }
//                     }}
//                     onClick={() => handleDelete(banner.id)}
//                   >
//                     <DeleteIcon fontSize="small" />
//                   </IconButton>
//                 </Box>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>

//         {/* Upload Banner Section - Simple Cards */}
//         <Typography variant="h5" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           mb: 3,
//           color: '#333'
//         }}>
//           Upload New Banners
//         </Typography>

//         <Grid container spacing={3}>
//           {newBanners.map((banner) => (
//             <Grid item xs={12} md={4} key={banner.id}>
//               <Card sx={{ 
//                 border: '2px dashed #ccc',
//                 backgroundColor: '#fafafa',
//                 height: '100%',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 '&:hover': {
//                   borderColor: '#1976d2',
//                   backgroundColor: '#f5f9ff'
//                 }
//               }}>
//                 <CardContent sx={{ 
//                   flexGrow: 1, 
//                   p: 3,
//                   display: 'flex',
//                   flexDirection: 'column',
//                   alignItems: 'center',
//                   justifyContent: 'center'
//                 }}>
//                   {/* Upload Button */}
//                   <Button
//                     variant="outlined"
//                     startIcon={<CloudUploadIcon />}
//                     onClick={() => handleUploadBanner(banner.id)}
//                     sx={{ 
//                       mb: 3,
//                       px: 4,
//                       py: 1.5,
//                       borderWidth: '2px',
//                       '&:hover': {
//                         borderWidth: '2px'
//                       }
//                     }}
//                   >
//                     Upload Banner
//                   </Button>
//                   <input
//                     type="file"
//                     id={`file-upload-${banner.id}`}
//                     accept="image/*"
//                     style={{ display: 'none' }}
//                     onChange={(e) => handleFileUpload(e, banner.id)}
//                   />

//                   {/* Destination Dropdown */}
//                   <Box sx={{ width: '100%', mb: 2 }}>
//                     <Typography variant="caption" sx={{ 
//                       color: '#666',
//                       fontSize: '0.8rem',
//                       display: 'block',
//                       mb: 0.5
//                     }}>
//                       Destination
//                     </Typography>
//                     <Select
//                       value={banner.destination}
//                       onChange={(e) => handleDestinationChange(banner.id, e.target.value)}
//                       size="small"
//                       fullWidth
//                       sx={{ 
//                         backgroundColor: 'white',
//                         '& .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#ddd'
//                         }
//                       }}
//                     >
//                       <MenuItem value="Ad">Ad</MenuItem>
//                       <MenuItem value="Coupon">Coupon</MenuItem>
//                       <MenuItem value="Promotion">Promotion</MenuItem>
//                       <MenuItem value="Campaign">Campaign</MenuItem>
//                     </Select>
//                   </Box>

//                   {/* Data Dropdown */}
//                   <Box sx={{ width: '100%', mb: 2 }}>
//                     <Typography variant="caption" sx={{ 
//                       color: '#666',
//                       fontSize: '0.8rem',
//                       display: 'block',
//                       mb: 0.5
//                     }}>
//                       Data
//                     </Typography>
//                     <Select
//                       value={banner.data}
//                       onChange={(e) => handleDataChange(banner.id, e.target.value)}
//                       size="small"
//                       fullWidth
//                       sx={{ 
//                         backgroundColor: 'white',
//                         '& .MuiOutlinedInput-notchedOutline': {
//                           borderColor: '#ddd'
//                         }
//                       }}
//                     >
//                       <MenuItem value="Prod">Prod</MenuItem>
//                       <MenuItem value="Test">Test</MenuItem>
//                       <MenuItem value="Dev">Dev</MenuItem>
//                     </Select>
//                   </Box>

//                   {/* Delete Button */}
//                   <Box sx={{ width: '100%', textAlign: 'right', mt: 2 }}>
//                     <IconButton
//                       size="small"
//                       sx={{ 
//                         color: '#999',
//                         '&:hover': { 
//                           color: '#ff4444',
//                           backgroundColor: 'rgba(255, 68, 68, 0.1)' 
//                         }
//                       }}
//                       onClick={() => {
//                         setNewBanners(newBanners.filter(b => b.id !== banner.id));
//                       }}
//                     >
//                       <DeleteIcon fontSize="small" />
//                     </IconButton>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>

//         {/* Add More Upload Card Button */}
//         <Box sx={{ mt: 4, textAlign: 'center' }}>
//           <Button
//             variant="contained"
//             onClick={() => {
//               const newId = newBanners.length > 0 ? Math.max(...newBanners.map(b => b.id)) + 1 : 1;
//               setNewBanners([
//                 ...newBanners,
//                 { id: newId, destination: "Ad", data: "Prod" }
//               ]);
//             }}
//             sx={{ px: 4 }}
//           >
//             Add More Upload Card
//           </Button>
//         </Box>
//       </Box>
//     </DashboardTemplate>
//   );
// };

// export default BannerPage;


import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
  Button,
  IconButton,
  Grid,
  Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DashboardTemplate from '../templates/DashboardTemplate';

const BannerPage = () => {
  const [banners, setBanners] = useState([
    {
      id: 1,
      title: "AC Doctor Warranty",
      subtitle: "Piece of mind Guarantee!",
      destination: "Ad",
      data: "Prod"
    },
    {
      id: 2,
      title: "Banner 2",
      subtitle: "Subtitle 2",
      destination: "Ad",
      data: "Test"
    },
    {
      id: 3,
      title: "Banner 3",
      subtitle: "Subtitle 3",
      destination: "Coupon",
      data: "Dev"
    }
  ]);

  const [newBanners, setNewBanners] = useState([
    { id: 1, destination: "Ad", data: "Prod" },
    { id: 2, destination: "Ad", data: "Test" },
    { id: 3, destination: "Ad", data: "Dev" }
  ]);

  const handleDelete = (id) => {
    setBanners(banners.filter(banner => banner.id !== id));
  };

  const handleDestinationChange = (id, value) => {
    setNewBanners(newBanners.map(banner => 
      banner.id === id ? { ...banner, destination: value } : banner
    ));
  };

  const handleDataChange = (id, value) => {
    setNewBanners(newBanners.map(banner => 
      banner.id === id ? { ...banner, data: value } : banner
    ));
  };

  const handleUploadBanner = (id) => {
    // Trigger file input for specific banner
    document.getElementById(`file-upload-${id}`).click();
  };

  const handleFileUpload = (e, id) => {
    const file = e.target.files[0];
    if (file) {
      // Handle file upload logic here
      console.log(`Uploading file for banner ${id}:`, file);
      // You would typically upload to server and update state
    }
  };

  return (
    <DashboardTemplate>
      <Box sx={{ p: 3, backgroundColor: '#000', minHeight: '100vh' }}>
        {/* All text outside cards in white */}
        <Typography variant="h4" gutterBottom sx={{ 
          fontWeight: 'bold', 
          mb: 4,
          color: '#fff'
        }}>
          Banners Management
        </Typography>

        {/* Existing Banners */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {banners.map((banner) => (
            <Grid item xs={12} md={4} key={banner.id}>
              <Card sx={{ 
                backgroundColor: '#000',
                border: '1px solid #333',
                boxShadow: '0 2px 8px rgba(255,255,255,0.1)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                color: '#fff'
              }}>
                <CardContent sx={{ 
                  flexGrow: 1, 
                  p: 3,
                  color: '#fff'
                }}>
                  {/* Banner Title & Subtitle */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      color: '#fff'
                    }}>
                      {banner.title}
                    </Typography>
                    <Typography variant="body2" sx={{ 
                      color: '#ccc',
                      fontSize: '0.9rem',
                      mt: 0.5
                    }}>
                      {banner.subtitle}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2, backgroundColor: '#333' }} />

                  {/* Destination & Data */}
                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ 
                        color: '#999',
                        fontSize: '0.75rem',
                        display: 'block',
                        mb: 0.5
                      }}>
                        Destination
                      </Typography>
                      <Typography variant="body2" sx={{ 
                        fontWeight: '500',
                        color: '#fff'
                      }}>
                        {banner.destination}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ 
                        color: '#999',
                        fontSize: '0.75rem',
                        display: 'block',
                        mb: 0.5
                      }}>
                        Data
                      </Typography>
                      <Typography variant="body2" sx={{ 
                        fontWeight: '500',
                        color: '#fff'
                      }}>
                        {banner.data}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>

                {/* Delete Button */}
                <Box sx={{ 
                  p: 2, 
                  pt: 0, 
                  display: 'flex', 
                  justifyContent: 'flex-end',
                  borderTop: '1px solid #333'
                }}>
                  <IconButton
                    size="small"
                    sx={{ 
                      color: '#ff6b6b',
                      '&:hover': { 
                        backgroundColor: 'rgba(255, 107, 107, 0.2)' 
                      }
                    }}
                    onClick={() => handleDelete(banner.id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Upload Banner Section - Simple Cards */}
        <Typography variant="h5" gutterBottom sx={{ 
          fontWeight: 'bold', 
          mb: 3,
          color: '#fff'
        }}>
          Upload New Banners
        </Typography>

        <Grid container spacing={3}>
          {newBanners.map((banner) => (
            <Grid item xs={12} md={4} key={banner.id}>
              <Card sx={{ 
                backgroundColor: '#000',
                border: '2px dashed #555',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                color: '#fff',
                '&:hover': {
                  borderColor: '#1976d2',
                  backgroundColor: '#111'
                }
              }}>
                <CardContent sx={{ 
                  flexGrow: 1, 
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff'
                }}>
                  {/* Upload Button */}
                  <Button
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    onClick={() => handleUploadBanner(banner.id)}
                    sx={{ 
                      mb: 3,
                      px: 4,
                      py: 1.5,
                      borderWidth: '2px',
                      borderColor: '#fff',
                      color: '#fff',
                      '&:hover': {
                        borderWidth: '2px',
                        borderColor: '#1976d2',
                        backgroundColor: 'rgba(25, 118, 210, 0.1)'
                      }
                    }}
                  >
                    Upload Banner
                  </Button>
                  <input
                    type="file"
                    id={`file-upload-${banner.id}`}
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileUpload(e, banner.id)}
                  />

                  {/* Destination Dropdown */}
                  <Box sx={{ width: '100%', mb: 2 }}>
                    <Typography variant="caption" sx={{ 
                      color: '#ccc',
                      fontSize: '0.8rem',
                      display: 'block',
                      mb: 0.5
                    }}>
                      Destination
                    </Typography>
                    <Select
                      value={banner.destination}
                      onChange={(e) => handleDestinationChange(banner.id, e.target.value)}
                      size="small"
                      fullWidth
                      sx={{ 
                        backgroundColor: '#111',
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#555'
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#1976d2'
                        },
                        '& .MuiSvgIcon-root': {
                          color: '#fff'
                        }
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: {
                            backgroundColor: '#111',
                            color: '#fff'
                          }
                        }
                      }}
                    >
                      <MenuItem value="Ad" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Ad</MenuItem>
                      <MenuItem value="Coupon" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Coupon</MenuItem>
                      <MenuItem value="Promotion" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Promotion</MenuItem>
                      <MenuItem value="Campaign" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Campaign</MenuItem>
                    </Select>
                  </Box>

                  {/* Data Dropdown */}
                  <Box sx={{ width: '100%', mb: 2 }}>
                    <Typography variant="caption" sx={{ 
                      color: '#ccc',
                      fontSize: '0.8rem',
                      display: 'block',
                      mb: 0.5
                    }}>
                      Data
                    </Typography>
                    <Select
                      value={banner.data}
                      onChange={(e) => handleDataChange(banner.id, e.target.value)}
                      size="small"
                      fullWidth
                      sx={{ 
                        backgroundColor: '#111',
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#555'
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#1976d2'
                        },
                        '& .MuiSvgIcon-root': {
                          color: '#fff'
                        }
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: {
                            backgroundColor: '#111',
                            color: '#fff'
                          }
                        }
                      }}
                    >
                      <MenuItem value="Prod" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Prod</MenuItem>
                      <MenuItem value="Test" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Test</MenuItem>
                      <MenuItem value="Dev" sx={{ color: '#fff', '&:hover': { backgroundColor: '#222' } }}>Dev</MenuItem>
                    </Select>
                  </Box>

                  {/* Delete Button */}
                  <Box sx={{ width: '100%', textAlign: 'right', mt: 2 }}>
                    <IconButton
                      size="small"
                      sx={{ 
                        color: '#ccc',
                        '&:hover': { 
                          color: '#ff6b6b',
                          backgroundColor: 'rgba(255, 107, 107, 0.2)' 
                        }
                      }}
                      onClick={() => {
                        setNewBanners(newBanners.filter(b => b.id !== banner.id));
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Add More Upload Card Button */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            onClick={() => {
              const newId = newBanners.length > 0 ? Math.max(...newBanners.map(b => b.id)) + 1 : 1;
              setNewBanners([
                ...newBanners,
                { id: newId, destination: "Ad", data: "Prod" }
              ]);
            }}
            sx={{ 
              px: 4,
              backgroundColor: '#1976d2',
              '&:hover': {
                backgroundColor: '#1565c0'
              }
            }}
          >
            Add More Upload Card
          </Button>
        </Box>
      </Box>
    </DashboardTemplate>
  );
};

export default BannerPage;
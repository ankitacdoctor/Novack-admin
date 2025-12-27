// components/CreateBookingDialog.js
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Button,
  Box,
  Grid,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Chip,
  Avatar,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Checkbox,
  Card,
  CardContent,
} from '@mui/material';
import {
  Close,
  Person,
  Search,
  Add,
  ArrowBack,
  Check,
  AccountCircle,
  Phone,
  Email,
  Home,
  Business,
  Apartment,
  CalendarToday,
  LocalOffer,
  Comment,
  ExpandMore,
  LocationOn,
} from '@mui/icons-material';

const CreateBookingDialog = ({ open, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [userType, setUserType] = useState('existing');
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUserData, setNewUserData] = useState({
    fullName: '',
    phone: '',
    email: '',
    userType: 'Regular'
  });
  const [bookingDate, setBookingDate] = useState('16-12-2025');
  const [bookingSlot, setBookingSlot] = useState('FIRST HALF');
  const [selectedServices, setSelectedServices] = useState([]);

  const steps = ['User', 'Services', 'Date & Time', 'Confirmation'];

  const services = [
    'STERILIZATION', 'REPAIR', 'INSTALLATION', 'COMPRESSOR', 
    'GAS CHARGING', 'COMMERCIAL AC', 'AMC', 'COPPER PIPING', 'OTHER'
  ];

  const usersList = [
    { id: 1, name: 'Jessica Alba', phone: '+91 98765 43210', email: 'jessica@example.com', type: 'Regular' },
    { id: 2, name: 'Robert Fox', phone: '+91 98765 43211', email: 'robert@example.com', type: 'HNI' },
    { id: 3, name: 'Arlene McCoy', phone: '+91 98765 43212', email: 'arlene@example.com', type: 'VIP' },
  ];

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleUserTypeChange = (type) => {
    setUserType(type);
  };

  const handleUserSelect = (user) => {
    setSelectedUser(user);
  };

  const handleNewUserChange = (e) => {
    const { name, value } = e.target;
    setNewUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceToggle = (service) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const handleCompleteBooking = () => {
    console.log('Booking created:', {
      user: userType === 'existing' ? selectedUser : newUserData,
      services: selectedServices,
      date: bookingDate,
      slot: bookingSlot
    });
    onClose();
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3, color: 'white' }}>
              Create Booking
            </Typography>
            
            {/* User Type Selection */}
            <Box sx={{ mb: 4 }}>
              <Typography sx={{ color: '#94A3B8', mb: 2, fontSize: 14 }}>
                Select User Type
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  fullWidth
                  variant={userType === 'existing' ? 'contained' : 'outlined'}
                  onClick={() => handleUserTypeChange('existing')}
                  sx={{
                    bgcolor: userType === 'existing' ? '#641A89' : 'transparent',
                    color: userType === 'existing' ? 'white' : '#94A3B8',
                    border: '1px solid',
                    borderColor: userType === 'existing' ? '#641A89' : '#334155',
                    borderRadius: 1,
                    py: 1.5,
                    '&:hover': {
                      bgcolor: userType === 'existing' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                    }
                  }}
                >
                  Existing User
                </Button>
                <Button
                  fullWidth
                  variant={userType === 'new' ? 'contained' : 'outlined'}
                  onClick={() => handleUserTypeChange('new')}
                  sx={{
                    bgcolor: userType === 'new' ? '#641A89' : 'transparent',
                    color: userType === 'new' ? 'white' : '#94A3B8',
                    border: '1px solid',
                    borderColor: userType === 'new' ? '#641A89' : '#334155',
                    borderRadius: 1,
                    py: 1.5,
                    '&:hover': {
                      bgcolor: userType === 'new' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                    }
                  }}
                >
                  New User
                </Button>
              </Box>
            </Box>

            {/* Existing User Selection */}
            {userType === 'existing' && (
              <Box>
                <TextField
                  fullWidth
                  placeholder="Search user..."
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      background: '#0F172A',
                      borderRadius: '6px',
                      '& fieldset': { borderColor: '#334155' },
                      '&:hover fieldset': { borderColor: '#475569' },
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: '#94A3B8' }} />
                      </InputAdornment>
                    ),
                    sx: { height: '40px' }
                  }}
                />
                
                <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                  {usersList.map((user) => (
                    <Box
                      key={user.id}
                      onClick={() => handleUserSelect(user)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 2,
                        mb: 1,
                        background: selectedUser?.id === user.id ? 'rgba(100, 26, 137, 0.2)' : 'transparent',
                        border: selectedUser?.id === user.id ? '1px solid #641A89' : '1px solid #334155',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        '&:hover': {
                          background: 'rgba(100, 26, 137, 0.1)'
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ width: 40, height: 40, bgcolor: '#641A89' }}>
                          <Person />
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
                            {user.name}
                          </Typography>
                          <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
                            {user.phone} • {user.type}
                          </Typography>
                        </Box>
                      </Box>
                      {selectedUser?.id === user.id && (
                        <Check sx={{ color: '#22C55E' }} />
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* New User Form */}
            {userType === 'new' && (
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 1 }}>
                    Full Name
                  </Typography>
                  <TextField
                    fullWidth
                    name="fullName"
                    value={newUserData.fullName}
                    onChange={handleNewUserChange}
                    placeholder="Enter full name"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: 'white',
                        background: '#0F172A',
                        borderRadius: '6px',
                        '& fieldset': { borderColor: '#334155' },
                        '&:hover fieldset': { borderColor: '#475569' },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AccountCircle sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                      sx: { height: '40px' }
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 1 }}>
                    Phone Number
                  </Typography>
                  <TextField
                    fullWidth
                    name="phone"
                    value={newUserData.phone}
                    onChange={handleNewUserChange}
                    placeholder="Enter phone number"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: 'white',
                        background: '#0F172A',
                        borderRadius: '6px',
                        '& fieldset': { borderColor: '#334155' },
                        '&:hover fieldset': { borderColor: '#475569' },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                      sx: { height: '40px' }
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 1 }}>
                    Email Address
                  </Typography>
                  <TextField
                    fullWidth
                    name="email"
                    value={newUserData.email}
                    onChange={handleNewUserChange}
                    placeholder="Enter email address"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: 'white',
                        background: '#0F172A',
                        borderRadius: '6px',
                        '& fieldset': { borderColor: '#334155' },
                        '&:hover fieldset': { borderColor: '#475569' },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: '#94A3B8' }} />
                        </InputAdornment>
                      ),
                      sx: { height: '40px' }
                    }}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 1 }}>
                    User Type
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      name="userType"
                      value={newUserData.userType}
                      onChange={handleNewUserChange}
                      sx={{
                        height: '40px',
                        color: 'white',
                        background: '#0F172A',
                        borderRadius: '6px',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#334155'
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#475569'
                        },
                      }}
                    >
                      <MenuItem value="Regular">Regular</MenuItem>
                      <MenuItem value="HNI">HNI</MenuItem>
                      <MenuItem value="VIP">VIP</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            )}
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3, color: 'white' }}>
              All Services
            </Typography>
            
            <Grid container spacing={2}>
              {services.map((service) => (
                <Grid item xs={6} sm={4} key={service}>
                  <Button
                    fullWidth
                    variant={selectedServices.includes(service) ? 'contained' : 'outlined'}
                    onClick={() => handleServiceToggle(service)}
                    sx={{
                      height: 60,
                      bgcolor: selectedServices.includes(service) ? '#641A89' : 'transparent',
                      color: selectedServices.includes(service) ? 'white' : '#94A3B8',
                      border: '1px solid',
                      borderColor: selectedServices.includes(service) ? '#641A89' : '#334155',
                      borderRadius: 1,
                      '&:hover': {
                        bgcolor: selectedServices.includes(service) ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                      }
                    }}
                  >
                    {service}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3, color: 'white' }}>
              Booking Date & Time
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 1 }}>
                  Booking Date
                </Typography>
                <TextField
                  fullWidth
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      background: '#0F172A',
                      borderRadius: '6px',
                      '& fieldset': { borderColor: '#334155' },
                      '&:hover fieldset': { borderColor: '#475569' },
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarToday sx={{ color: '#94A3B8' }} />
                      </InputAdornment>
                    ),
                    sx: { height: '40px' }
                  }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography sx={{ color: '#94A3B8', fontSize: 14, mb: 2 }}>
                  Booking Slot
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    fullWidth
                    variant={bookingSlot === 'FIRST HALF' ? 'contained' : 'outlined'}
                    onClick={() => setBookingSlot('FIRST HALF')}
                    sx={{
                      height: 50,
                      bgcolor: bookingSlot === 'FIRST HALF' ? '#641A89' : 'transparent',
                      color: bookingSlot === 'FIRST HALF' ? 'white' : '#94A3B8',
                      border: '1px solid',
                      borderColor: bookingSlot === 'FIRST HALF' ? '#641A89' : '#334155',
                      borderRadius: 1,
                      '&:hover': {
                        bgcolor: bookingSlot === 'FIRST HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                      }
                    }}
                  >
                    FIRST HALF
                  </Button>
                  <Button
                    fullWidth
                    variant={bookingSlot === 'SECOND HALF' ? 'contained' : 'outlined'}
                    onClick={() => setBookingSlot('SECOND HALF')}
                    sx={{
                      height: 50,
                      bgcolor: bookingSlot === 'SECOND HALF' ? '#641A89' : 'transparent',
                      color: bookingSlot === 'SECOND HALF' ? 'white' : '#94A3B8',
                      border: '1px solid',
                      borderColor: bookingSlot === 'SECOND HALF' ? '#641A89' : '#334155',
                      borderRadius: 1,
                      '&:hover': {
                        bgcolor: bookingSlot === 'SECOND HALF' ? '#7B2CBF' : 'rgba(100, 26, 137, 0.1)',
                      }
                    }}
                  >
                    SECOND HALF
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" sx={{ mb: 3, color: 'white' }}>
              Confirmation
            </Typography>
            
            <Card sx={{ bgcolor: '#0F172A', border: '1px solid #334155', mb: 3 }}>
              <CardContent>
                <Typography sx={{ color: '#94A3B8', mb: 2 }}>
                  Booking Summary
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
                      Customer
                    </Typography>
                    <Typography sx={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
                      {userType === 'existing' 
                        ? selectedUser?.name || 'Not selected'
                        : newUserData.fullName || 'New customer'}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
                      Services
                    </Typography>
                    <Typography sx={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
                      {selectedServices.length} selected
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
                      Booking Date
                    </Typography>
                    <Typography sx={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
                      {bookingDate}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
                      Slot
                    </Typography>
                    <Typography sx={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
                      {bookingSlot}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            
            <Typography sx={{ color: '#94A3B8', fontSize: 12 }}>
              Please review all details before confirming the booking.
            </Typography>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          bgcolor: '#1E293B',
          color: 'white',
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle sx={{ 
        p: 3, 
        borderBottom: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Typography variant="h6" sx={{ fontSize: 18, fontWeight: 600 }}>
          Create Booking
        </Typography>
        <IconButton onClick={onClose} sx={{ color: '#94A3B8' }}>
          <Close />
        </IconButton>
      </DialogTitle>
      
      {/* Stepper */}
      <Box sx={{ px: 3, pt: 2 }}>
        <Stepper 
          activeStep={activeStep} 
          alternativeLabel
          sx={{
            '& .MuiStepLabel-root .Mui-completed': {
              color: '#22C55E',
            },
            '& .MuiStepLabel-root .Mui-active': {
              color: '#C084FC',
            },
            '& .MuiStepLabel-root .Mui-disabled': {
              color: '#94A3B8',
            },
            '& .MuiStepConnector-line': {
              borderColor: '#334155',
            },
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel 
                sx={{
                  '& .MuiStepLabel-label': {
                    color: '#94A3B8',
                    fontSize: 12,
                    '&.Mui-active': {
                      color: '#C084FC',
                      fontWeight: 600
                    },
                    '&.Mui-completed': {
                      color: '#94A3B8'
                    }
                  }
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      
      <DialogContent sx={{ p: 3 }}>
        {renderStepContent()}
      </DialogContent>
      
      <DialogActions sx={{ 
        p: 3, 
        borderTop: '1px solid #334155',
        justifyContent: 'space-between'
      }}>
        <Button
          onClick={activeStep === 0 ? onClose : handleBack}
          sx={{
            color: '#94A3B8',
            border: '1px solid #475569',
            borderRadius: '6px',
            textTransform: 'none',
            fontSize: 14,
            px: 3,
            py: 1,
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.05)',
              borderColor: '#94A3B8'
            }
          }}
        >
          {activeStep === 0 ? 'Cancel' : 'Back'}
        </Button>
        
        {activeStep === steps.length - 1 ? (
          <Button
            onClick={handleCompleteBooking}
            sx={{
              background: '#22C55E',
              color: 'white',
              borderRadius: '6px',
              textTransform: 'none',
              fontSize: 14,
              px: 3,
              py: 1,
              '&:hover': {
                background: '#16A34A'
              }
            }}
          >
            Save
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            sx={{
              background: '#641A89',
              color: 'white',
              borderRadius: '6px',
              textTransform: 'none',
              fontSize: 14,
              px: 3,
              py: 1,
              '&:hover': {
                background: '#7B2CBF'
              }
            }}
          >
            Next
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default CreateBookingDialog;
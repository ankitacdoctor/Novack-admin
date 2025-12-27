// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';

// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" />;
//   }

//   return children;
// };

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/login" element={<LoginPage />} />

//       <Route path="/" element={
//         <ProtectedRoute>
//           <DashboardPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/users" element={
//         <ProtectedRoute>
//           <UserPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/technicians" element={
//         <ProtectedRoute>
//           <TechnicianPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/services" element={
//         <ProtectedRoute>
//           <ServicePage />
//         </ProtectedRoute>
//       } />

//       <Route path="/bookings" element={
//         <ProtectedRoute>
//           <BookingPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/enquiries" element={
//         <ProtectedRoute>
//           <EnquiryPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/coupons" element={
//         <ProtectedRoute>
//           <CouponPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/error-codes" element={
//         <ProtectedRoute>
//           <ErrorCodePage />
//         </ProtectedRoute>
//       } />

//       <Route path="/banners" element={
//         <ProtectedRoute>
//           <BannerPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/promotion" element={
//         <ProtectedRoute>
//           <PromotionPage />
//         </ProtectedRoute>
//       } />

//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <AppRoutes />
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';

// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" />;
//   }

//   return children;
// };

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/login" element={<LoginPage />} />

//       <Route path="/" element={
//         <ProtectedRoute>
//           <DashboardPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/users" element={
//         <ProtectedRoute>
//           <UserPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/technicians" element={
//         <ProtectedRoute>
//           <TechnicianPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/services" element={
//         <ProtectedRoute>
//           <ServicePage />
//         </ProtectedRoute>
//       } />

//       <Route path="/bookings" element={
//         <ProtectedRoute>
//           <BookingPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/enquiries" element={
//         <ProtectedRoute>
//           <EnquiryPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/coupons" element={
//         <ProtectedRoute>
//           <CouponPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/error-codes" element={
//         <ProtectedRoute>
//           <ErrorCodePage />
//         </ProtectedRoute>
//       } />

//       <Route path="/banners" element={
//         <ProtectedRoute>
//           <BannerPage />
//         </ProtectedRoute>
//       } />

//       <Route path="/promotion" element={
//         <ProtectedRoute>
//           <PromotionPage />
//         </ProtectedRoute>
//       } />

//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <AppRoutes />
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages - Make sure these exports are correct
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/PaymentPage';


// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" />;
//   }

//   return children;
// };

// // Main App component
// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             <Route path="/login" element={<LoginPage />} />

//             <Route path="/" element={
//               <ProtectedRoute>
//                 <DashboardPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/users" element={
//               <ProtectedRoute>
//                 <UserPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/technicians" element={
//               <ProtectedRoute>
//                 <TechnicianPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/payment" element={
//               <ProtectedRoute>
//                 <PaymentPage />
//               </ProtectedRoute>
//             } />


//             <Route path="/services" element={
//               <ProtectedRoute>
//                 <ServicePage />
//               </ProtectedRoute>
//             } />

//             <Route path="/bookings" element={
//               <ProtectedRoute>
//                 <BookingPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/enquiries" element={
//               <ProtectedRoute>
//                 <EnquiryPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/coupons" element={
//               <ProtectedRoute>
//                 <CouponPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/error-codes" element={
//               <ProtectedRoute>
//                 <ErrorCodePage />
//               </ProtectedRoute>
//             } />

//             <Route path="/banners" element={
//               <ProtectedRoute>
//                 <BannerPage />
//               </ProtectedRoute>
//             } />

//             <Route path="/promotion" element={
//               <ProtectedRoute>
//                 <PromotionPage />
//               </ProtectedRoute>
//             } />

//             <Route path="*" element={<Navigate to="/" />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/PaymentPage';

// // Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             <Route path="/login" element={<LoginPage />} />

//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/error-codes"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route path="*" element={<Navigate to="/" />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/paymentpage';

// // Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>

//             {/* Login */}
//             <Route path="/login" element={<LoginPage />} />

//             {/* Dashboard */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Users */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Technicians */}
//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Payments */}
//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Services */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Bookings */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Enquiries */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Coupons */}
//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Error Codes */}
//             <Route
//               path="/error-codes"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Banners */}
//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Promotion */}
//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Invalid Routes */}
//             <Route path="*" element={<Navigate to="/" />} />

//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages - Ye path check karo
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/paymentpage'; // Note: lowercase 'p' in paymentpage

// // Requests / Utility Pages
// import AMCPage from './components/pages/AMCPage';
// import CopperPipingPage from './components/pages/CopperPipingPage';
// import FreeConsultancyPage from './components/pages/FreeConsultancyPage';

// // 🔐 Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>

//             {/* ================= AUTH ================= */}
//             <Route path="/login" element={<LoginPage />} />

//             {/* ================= DASHBOARD ================= */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= USERS ================= */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= BOOKINGS & PAYMENTS ================= */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= ENQUIRIES ================= */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= MANAGE ================= */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= REQUESTS ================= */}
//             <Route
//               path="/amc"
//               element={
//                 <ProtectedRoute>
//                   <AMCPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/copper-piping"
//               element={
//                 <ProtectedRoute>
//                   <CopperPipingPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= UTILITY ================= */}
//             <Route
//               path="/utility/free-consultancy"
//               element={
//                 <ProtectedRoute>
//                   <FreeConsultancyPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/error-code"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= FALLBACK ================= */}
//             <Route path="*" element={<Navigate to="/" replace />} />

//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';

// // Simple Auth Context - Temporary
// const AuthContext = React.createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated] = React.useState(true);
//   const [loading] = React.useState(false);

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => React.useContext(AuthContext);

// // Simple theme
// import { createTheme } from '@mui/material/styles';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#1976d2',
//     },
//     secondary: {
//       main: '#dc004e',
//     },
//   },
// });

// // 🔐 Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   return children;
// };

// // Main App
// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             {/* ================= AUTH ================= */}
//             <Route path="/login" element={<div>Login Page</div>} />

//             {/* ================= DASHBOARD ================= */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <div>Dashboard Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= USERS ================= */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <div>User Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <div>Technician Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= BOOKINGS & PAYMENTS ================= */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <div>Booking Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <div>Payment Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= ENQUIRIES ================= */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <div>Enquiry Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= MANAGE ================= */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <div>Service Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <div>Coupon Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <div>Banner Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= LEADS ================= */}
//             <Route
//               path="/leads"
//               element={
//                 <ProtectedRoute>
//                   <div>Leads Page</div>
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/leads/new"
//               element={
//                 <ProtectedRoute>
//                   <div>New Leads Page</div>
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/leads/converted"
//               element={
//                 <ProtectedRoute>
//                   <div>Converted Leads Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= REQUESTS ================= */}
//             <Route
//               path="/amc"
//               element={
//                 <ProtectedRoute>
//                   <div>AMC Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/copper-piping"
//               element={
//                 <ProtectedRoute>
//                   <div>Copper Piping Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <div>Promotion Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= UTILITY ================= */}
//             <Route
//               path="/utility/free-consultancy"
//               element={
//                 <ProtectedRoute>
//                   <div>Free Consultancy Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/error-code"
//               element={
//                 <ProtectedRoute>
//                   <div>Error Code Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/tanage-calculator"
//               element={
//                 <ProtectedRoute>
//                   <div>Tanage Calculator Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/comparison"
//               element={
//                 <ProtectedRoute>
//                   <div>Comparison Page</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= FALLBACK ================= */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { createTheme } from '@mui/material/styles';

// // Import actual pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/paymentpage';

// // Import other pages
// import AMCPage from './components/pages/AMCPage';
// import CopperPipingPage from './components/pages/CopperPipingPage';
// import FreeConsultancyPage from './components/pages/FreeConsultancyPage';
// import LeadsPage from './components/pages/LeadsPage';
// import TanageCalculatorPage from './components/pages/TanageCalculatorPage';
// import ComparisonPage from './components/pages/ComparisonPage';

// // Simple Auth Context - Temporary
// const AuthContext = React.createContext();

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated] = React.useState(true);
//   const [loading] = React.useState(false);

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => React.useContext(AuthContext);

// // Simple theme
// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#1976d2',
//     },
//     secondary: {
//       main: '#dc004e',
//     },
//   },
// });

// // 🔐 Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   return children;
// };

// // Main App
// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             {/* ================= AUTH ================= */}
//             <Route path="/login" element={<LoginPage />} />

//             {/* ================= DASHBOARD ================= */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= USERS ================= */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= BOOKINGS & PAYMENTS ================= */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= ENQUIRIES ================= */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= MANAGE ================= */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= LEADS ================= */}
//             <Route
//               path="/leads"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/leads/new"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/leads/converted"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= REQUESTS ================= */}
//             <Route
//               path="/amc"
//               element={
//                 <ProtectedRoute>
//                   <AMCPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/copper-piping"
//               element={
//                 <ProtectedRoute>
//                   <CopperPipingPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= UTILITY ================= */}
//             <Route
//               path="/utility/free-consultancy"
//               element={
//                 <ProtectedRoute>
//                   <FreeConsultancyPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/error-code"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/tanage-calculator"
//               element={
//                 <ProtectedRoute>
//                   <TanageCalculatorPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/comparison"
//               element={
//                 <ProtectedRoute>
//                   <ComparisonPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ================= FALLBACK ================= */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/paymentpage';

// // Missing pages - Create these if needed
// import AMCPage from './components/pages/AMCPage';
// import CopperPipingPage from './components/pages/CopperPipingPage';
// import FreeConsultancyPage from './components/pages/FreeConsultancyPage';
// import LeadsPage from './components/pages/LeadsPage';
// import TanageCalculatorPage from './components/pages/TanageCalculatorPage';
// import ComparisonPage from './components/pages/ComparisonPage';

// // Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             {/* Login */}
//             <Route path="/login" element={<LoginPage />} />

//             {/* Dashboard */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Users */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Payments */}
//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Services */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Bookings */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Enquiries */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Coupons */}
//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Error Codes */}
//             <Route
//               path="/error-codes"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Banners */}
//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Promotion */}
//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Leads */}
//             <Route
//               path="/leads"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/leads/new"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/leads/converted"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* AMC */}
//             <Route
//               path="/amc"
//               element={
//                 <ProtectedRoute>
//                   <AMCPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Copper Piping */}
//             <Route
//               path="/copper-piping"
//               element={
//                 <ProtectedRoute>
//                   <CopperPipingPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Utility Routes */}
//             <Route
//               path="/utility/free-consultancy"
//               element={
//                 <ProtectedRoute>
//                   <FreeConsultancyPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/error-code"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/tanage-calculator"
//               element={
//                 <ProtectedRoute>
//                   <TanageCalculatorPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/comparison"
//               element={
//                 <ProtectedRoute>
//                   <ComparisonPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import theme from './utils/theme';

// // Pages
// import LoginPage from './components/pages/LoginPage';
// import DashboardPage from './components/pages/DashboardPage';
// import UserPage from './components/pages/UserPage';
// import TechnicianPage from './components/pages/TechnicianPage';
// import ServicePage from './components/pages/ServicePage';
// import BookingPage from './components/pages/BookingPage';
// import EnquiryPage from './components/pages/EnquiryPage';
// import CouponPage from './components/pages/CouponPage';
// import ErrorCodePage from './components/pages/ErrorCodePage';
// import BannerPage from './components/pages/BannerPage';
// import PromotionPage from './components/pages/PromotionPage';
// import PaymentPage from './components/pages/paymentpage';

// // Missing pages - Create these if needed
// import AMCPage from './components/pages/AMCPage';
// import CopperPipingPage from './components/pages/CopperPipingPage';
// import FreeConsultancyPage from './components/pages/FreeConsultancyPage';
// import LeadsPage from './components/pages/LeadsPage';
// import TanageCalculatorPage from './components/pages/TanageCalculatorPage';
// import ComparisonPage from './components/pages/ComparisonPage';

// // Protected Route
// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <AuthProvider>
//           <Routes>
//             {/* Login */}
//             <Route path="/login" element={<LoginPage />} />

//             {/* Dashboard */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <DashboardPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Users */}
//             <Route
//               path="/users"
//               element={
//                 <ProtectedRoute>
//                   <UserPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/technicians"
//               element={
//                 <ProtectedRoute>
//                   <TechnicianPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Payments */}
//             <Route
//               path="/payment"
//               element={
//                 <ProtectedRoute>
//                   <PaymentPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Services */}
//             <Route
//               path="/services"
//               element={
//                 <ProtectedRoute>
//                   <ServicePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Bookings */}
//             <Route
//               path="/bookings"
//               element={
//                 <ProtectedRoute>
//                   <BookingPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Enquiries */}
//             <Route
//               path="/enquiries"
//               element={
//                 <ProtectedRoute>
//                   <EnquiryPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Coupons */}
//             <Route
//               path="/coupons"
//               element={
//                 <ProtectedRoute>
//                   <CouponPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Error Codes */}
//             <Route
//               path="/error-codes"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Banners */}
//             <Route
//               path="/banners"
//               element={
//                 <ProtectedRoute>
//                   <BannerPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Promotion */}
//             <Route
//               path="/promotion"
//               element={
//                 <ProtectedRoute>
//                   <PromotionPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Leads */}
//             <Route
//               path="/leads"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/leads/new"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/leads/converted"
//               element={
//                 <ProtectedRoute>
//                   <LeadsPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* AMC */}
//             <Route
//               path="/amc"
//               element={
//                 <ProtectedRoute>
//                   <AMCPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Copper Piping */}
//             <Route
//               path="/copper-piping"
//               element={
//                 <ProtectedRoute>
//                   <CopperPipingPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Utility Routes */}
//             <Route
//               path="/utility/free-consultancy"
//               element={
//                 <ProtectedRoute>
//                   <FreeConsultancyPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/error-code"
//               element={
//                 <ProtectedRoute>
//                   <ErrorCodePage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/tanage-calculator"
//               element={
//                 <ProtectedRoute>
//                   <TanageCalculatorPage />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/utility/comparison"
//               element={
//                 <ProtectedRoute>
//                   <ComparisonPage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;


// App.js में
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './context/AuthContext';
import theme from './utils/theme';

// Pages
import LoginPage from './components/pages/LoginPage';
import DashboardPage from './components/pages/DashboardPage';
import UserPage from './components/pages/UserPage';
import TechnicianPage from './components/pages/TechnicianPage';
import ServicePage from './components/pages/ServicePage';
import BookingPage from './components/pages/BookingPage';
import EnquiryPage from './components/pages/EnquiryPage';
import CouponPage from './components/pages/CouponPage';
import ErrorCodePage from './components/pages/ErrorCodePage';
import BannerPage from './components/pages/BannerPage';
import PromotionPage from './components/pages/PromotionPage';
import PaymentPage from './components/pages/paymentpage';

// Missing pages - Create these if needed
import AMCPage from './components/pages/AMCPage';
import CopperPipingPage from './components/pages/CopperPipingPage';
import FreeConsultancyPage from './components/pages/FreeConsultancyPage';
import LeadsPage from './components/pages/LeadsPage';
import TanageCalculatorPage from './components/pages/TanageCalculatorPage';
import ComparisonPage from './components/pages/ComparisonPage';

// Protected Route
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <Routes>
            {/* Login */}
            <Route path="/login" element={<LoginPage />} />

            {/* Dashboard */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Users */}
            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <UserPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/technicians"
              element={
                <ProtectedRoute>
                  <TechnicianPage />
                </ProtectedRoute>
              }
            />

            {/* Payments */}
            <Route
              path="/payment"
              element={
                <ProtectedRoute>
                  <PaymentPage />
                </ProtectedRoute>
              }
            />

            {/* Services */}
            <Route
              path="/services"
              element={
                <ProtectedRoute>
                  <ServicePage />
                </ProtectedRoute>
              }
            />

            {/* Bookings */}
            <Route
              path="/bookings"
              element={
                <ProtectedRoute>
                  <BookingPage />
                </ProtectedRoute>
              }
            />

            {/* Enquiries - यह EnquiryPage है (EnquirersPage नहीं) */}
            <Route
              path="/enquiries"
              element={
                <ProtectedRoute>
                  <EnquiryPage />
                </ProtectedRoute>
              }
            />

            {/* Coupons */}
            <Route
              path="/coupons"
              element={
                <ProtectedRoute>
                  <CouponPage />
                </ProtectedRoute>
              }
            />

            {/* Error Codes */}
            <Route
              path="/error-codes"
              element={
                <ProtectedRoute>
                  <ErrorCodePage />
                </ProtectedRoute>
              }
            />

            {/* Banners */}
            <Route
              path="/banners"
              element={
                <ProtectedRoute>
                  <BannerPage />
                </ProtectedRoute>
              }
            />

            {/* Promotion */}
            <Route
              path="/promotion"
              element={
                <ProtectedRoute>
                  <PromotionPage />
                </ProtectedRoute>
              }
            />

            {/* Leads */}
            <Route
              path="/leads"
              element={
                <ProtectedRoute>
                  <LeadsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/leads/new"
              element={
                <ProtectedRoute>
                  <LeadsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/leads/converted"
              element={
                <ProtectedRoute>
                  <LeadsPage />
                </ProtectedRoute>
              }
            />

            {/* AMC */}
            <Route
              path="/amc"
              element={
                <ProtectedRoute>
                  <AMCPage />
                </ProtectedRoute>
              }
            />

            {/* Copper Piping */}
            <Route
              path="/copper-piping"
              element={
                <ProtectedRoute>
                  <CopperPipingPage />
                </ProtectedRoute>
              }
            />

            {/* Utility Routes */}
            <Route
              path="/utility/free-consultancy"
              element={
                <ProtectedRoute>
                  <FreeConsultancyPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/utility/error-code"
              element={
                <ProtectedRoute>
                  <ErrorCodePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/utility/tanage-calculator"
              element={
                <ProtectedRoute>
                  <TanageCalculatorPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/utility/comparison"
              element={
                <ProtectedRoute>
                  <ComparisonPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
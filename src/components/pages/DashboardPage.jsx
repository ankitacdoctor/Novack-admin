// import React, { useState, useEffect } from 'react';
// import { Grid, Box, CircularProgress } from '@mui/material';
// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
// } from 'recharts';
// import DashboardTemplate from '../templates/DashboardTemplate';
// import DashboardStats from '../organisms/DashboardStats';
// import DashboardCard from '../molecules/DashboardCard';
// import { api } from '../../services/api';

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// const DashboardPage = () => {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadDashboardData();
//   }, []);

//   const loadDashboardData = async () => {
//     try {
//       const response = await api.getDashboardStats();
//       if (response.success) {
//         setStats(response.data);
//       }
//     } catch (error) {
//       console.error('Error loading dashboard data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <DashboardTemplate>
//         <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
//           <CircularProgress />
//         </Box>
//       </DashboardTemplate>
//     );
//   }

//   return (
//     <DashboardTemplate>
//       <Box sx={{ mb: 4 }}>
//         <DashboardStats stats={stats} />
//       </Box>

//       <Grid container spacing={3}>
//         <Grid item xs={12} md={4}>
//           <DashboardCard title="Enquiries Status">
//             <Box height={300}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={stats?.chartData?.enquiriesByStatus || []}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={(entry) => `${entry.name}: ${entry.value}`}
//                     outerRadius={80}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {stats?.chartData?.enquiriesByStatus?.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                 </PieChart>
//               </ResponsiveContainer>
//             </Box>
//           </DashboardCard>
//         </Grid>

//         <Grid item xs={12} md={8}>
//           <DashboardCard title="Weekly Tasks">
//             <Box height={300}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={stats?.chartData?.weeklyTasks || []}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="day" />
//                   <YAxis />
//                   <Tooltip />
//                   <Legend />
//                   <Bar dataKey="pending" fill="#8884d8" />
//                   <Bar dataKey="completed" fill="#82ca9d" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </Box>
//           </DashboardCard>
//         </Grid>

//         <Grid item xs={12} md={6}>
//           <DashboardCard title="Revenue by Service">
//             <Box height={300}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={stats?.chartData?.revenueByService || []}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={(entry) => `${entry.name}: ₹${entry.value.toLocaleString()}`}
//                     outerRadius={80}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {stats?.chartData?.revenueByService?.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
//                 </PieChart>
//               </ResponsiveContainer>
//             </Box>
//           </DashboardCard>
//         </Grid>

//         <Grid item xs={12} md={6}>
//           <DashboardCard title="Performance by City">
//             <Box height={300}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={stats?.chartData?.performance || []}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={(entry) => `${entry.name}: ${entry.value}%`}
//                     outerRadius={80}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {stats?.chartData?.performance?.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip formatter={(value) => `${value}%`} />
//                 </PieChart>
//               </ResponsiveContainer>
//             </Box>
//           </DashboardCard>
//         </Grid>
//       </Grid>
//     </DashboardTemplate>
//   );
// };

// export default DashboardPage;



// import DashboardTemplate from "../templates/DashboardTemplate";
// import { Grid } from "@mui/material";

// import TopStats from "../TopStats";
// import EnquiryStats from "../EnquiryStats";
// import WeeklyTask from "../WeeklyTask";
// import RevenueCard from "../RevenueCard";
// import PerformanceCharts from "../PerformanceCharts";
// import BookingTable from "../BookingTable";

// const DashboardPage = () => {
//   return (
//     <DashboardTemplate>
//       <TopStats />

//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         <Grid item xs={12} md={4}>
//           <EnquiryStats />
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <WeeklyTask />
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <RevenueCard />
//             </Grid>

//             <Grid item xs={12}>
//               <PerformanceCharts />
//             </Grid>
//           </Grid>
//         </Grid>
//       </Grid>

//       <BookingTable />
//     </DashboardTemplate>
//   );
// };

// export default DashboardPage;


import DashboardTemplate from "../templates/DashboardTemplate";
import { Grid } from "@mui/material";

import TopStats from "../TopStats";
import EnquiryStats from "../EnquiryStats";
import WeeklyTask from "../WeeklyTask";
import RevenueCard from "../RevenueCard";
import PerformanceCharts from "../PerformanceCharts";
import BookingTable from "../BookingTable";

const DashboardPage = () => {
  return (
    <DashboardTemplate>
      {/* Top Stats - Full width */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <TopStats />
        </Grid>

        {/* EnquiryStats and WeeklyTask */}
        <Grid item xs={12} md={6}>
          <EnquiryStats />
        </Grid>
        <Grid item xs={12} md={6}>
          <WeeklyTask />
        </Grid>

        {/* RevenueCard - 6 columns, PerformanceCharts - 6 columns */}
        <Grid item xs={12} md={6}>
          <RevenueCard />
        </Grid>
        <Grid item xs={12} md={6}>
          <PerformanceCharts />
        </Grid>

        {/* Booking Table - full width */}
        <Grid item xs={12}>
          <BookingTable />
        </Grid>
      </Grid>
    </DashboardTemplate>
  );
};

export default DashboardPage;

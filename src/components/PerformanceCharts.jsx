// import { Box, Grid, Typography } from "@mui/material";
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";
// const textPrimary = "#fff";

// const PerformanceCharts = () => {
//   return (
//     <Grid container spacing={2}>
//       {/* DONUT 1 */}
//       <Grid item xs={6}>
//         <Box sx={{ background: cardBg, border, p: 3, borderRadius: "16px" }}>
//           <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 600 }}>
//             Overall Performance
//           </Typography>

//           <ResponsiveContainer width="100%" height={140}>
//             <PieChart>
//               <Pie
//                 data={[{ value: 78 }, { value: 22 }, { value: 40 }, { value: 25 }]}
//                 innerRadius={40}
//                 outerRadius={60}
//                 dataKey="value"
//               >
//                 <Cell fill="#EF4444" />
//                 <Cell fill="#F59E0B" />
//                 <Cell fill="#10B981" />
//                 <Cell fill="#6366F1" />
//               </Pie>
//             </PieChart>
//           </ResponsiveContainer>
//         </Box>
//       </Grid>

//       {/* DONUT 2 */}
//       <Grid item xs={6}>
//         <Box sx={{ background: cardBg, border, p: 3, borderRadius: "16px" }}>
//           <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 600 }}>
//             Overall User Performance
//           </Typography>

//           <ResponsiveContainer width="100%" height={140}>
//             <PieChart>
//               <Pie data={[{ value: 350 }]} dataKey="value" outerRadius={60}>
//                 <Cell fill="#3B82F6" />
//               </Pie>
//             </PieChart>
//           </ResponsiveContainer>
//         </Box>
//       </Grid>
//     </Grid>
//   );
// };

// export default PerformanceCharts;

// import { Box, Grid, Typography } from "@mui/material";
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const PerformanceCharts = () => {
//   // Data for first donut chart (Overall Performance)
//   const performanceData = [
//     { value: 72, color: "#3B82F6" },
//     { value: 28, color: "#1E293B" } // 100 - 72 = 28 for background
//   ];

//   // Data for second donut chart (Overall User Performance)
//   const userData = [
//     { value: 78, color: "#22C55E" },
//     { value: 22, color: "#1E293B" } // 100 - 78 = 22 for background
//   ];

//   return (
//     <Box sx={{ 
//       background: cardBg, 
//       borderRadius: "30px", 
//       p: 3, 
//       height: "100%",
//     }}>
//       <Grid container spacing={3}>
//         {/* LEFT SIDE - Overall Performance */}
//         <Grid item xs={12} md={6}>
//           <Box>
//             <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 2 }}>
//               Overall Performance
//             </Typography>
            
//             {/* Donut Chart with Center Text */}
//             <Box sx={{ position: "relative", height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <ResponsiveContainer width={200} height={200}>
//                 <PieChart>
//                   <Pie
//                     data={performanceData}
//                     innerRadius={70}
//                     outerRadius={90}
//                     dataKey="value"
//                     startAngle={90}
//                     endAngle={-270}
//                     stroke="none"
//                   >
//                     <Cell fill={performanceData[0].color} />
//                     <Cell fill={performanceData[1].color} />
//                   </Pie>
//                 </PieChart>
//               </ResponsiveContainer>
              
//               {/* Center Text */}
//               <Box sx={{ 
//                 position: "absolute", 
//                 top: "50%", 
//                 left: "50%", 
//                 transform: "translate(-50%, -50%)",
//                 textAlign: "center"
//               }}>
//                 <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 800, lineHeight: 1 }}>
//                   72%
//                 </Typography>
//                 <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500, mt: 1 }}>
//                   Total Count
//                 </Typography>
//                 <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 700 }}>
//                   350k
//                 </Typography>
//               </Box>
//             </Box>
            
//             {/* Bottom Text */}
//             <Typography sx={{ 
//               color: textSecondary, 
//               fontSize: 14, 
//               fontWeight: 500, 
//               textAlign: "center",
//               mt: 2
//             }}>
//               40%
//             </Typography>
//           </Box>
//         </Grid>

//         {/* RIGHT SIDE - Overall User Performance */}
//         <Grid item xs={12} md={6}>
//           <Box>
//             <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 2 }}>
//               Overall User Performance
//             </Typography>
            
//             {/* Donut Chart with Center Text */}
//             <Box sx={{ position: "relative", height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <ResponsiveContainer width={200} height={200}>
//                 <PieChart>
//                   <Pie
//                     data={userData}
//                     innerRadius={70}
//                     outerRadius={90}
//                     dataKey="value"
//                     startAngle={90}
//                     endAngle={-270}
//                     stroke="none"
//                   >
//                     <Cell fill={userData[0].color} />
//                     <Cell fill={userData[1].color} />
//                   </Pie>
//                 </PieChart>
//               </ResponsiveContainer>
              
//               {/* Center Text */}
//               <Box sx={{ 
//                 position: "absolute", 
//                 top: "50%", 
//                 left: "50%", 
//                 transform: "translate(-50%, -50%)",
//                 textAlign: "center"
//               }}>
//                 <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 800, lineHeight: 1 }}>
//                   78%
//                 </Typography>
//               </Box>
//             </Box>
            
//             {/* User Stats */}
//             <Box sx={{ mt: 3 }}>
//               <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500, textAlign: "center", mb: 1 }}>
//                 25%
//               </Typography>
              
//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
//                 <Box>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500 }}>
//                     New User
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 700 }}>
//                     5.6K
//                   </Typography>
//                 </Box>
//                 <Box sx={{ textAlign: "right" }}>
//                   <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500 }}>
//                     Returning User
//                   </Typography>
//                   <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 700 }}>
//                     5.9K
//                   </Typography>
//                 </Box>
//               </Box>
              
//               {/* Categories */}
//               <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
//                 {["Retail", "HNI", "SME", "Large Scale"].map((category, index) => (
//                   <Box key={index} sx={{ textAlign: "center" }}>
//                     <Box sx={{ 
//                       width: 40, 
//                       height: 40, 
//                       borderRadius: "12px", 
//                       backgroundColor: "#1E293B",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       margin: "0 auto 8px"
//                     }}>
//                       <Typography sx={{ color: textPrimary, fontSize: 12, fontWeight: 600 }}>
//                         {category.charAt(0)}
//                       </Typography>
//                     </Box>
//                     <Typography sx={{ color: textSecondary, fontSize: 12, fontWeight: 500 }}>
//                       {category}
//                     </Typography>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default PerformanceCharts;


// import { Box, Grid, Typography } from "@mui/material";
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const PerformanceCharts = () => {
//   return (
//     <Grid container spacing={3}>
//       {/* LEFT BOX - Overall Performance */}
//       <Grid item xs={6}>
//         <Box sx={{ 
//           background: cardBg, 
//           borderRadius: "30px", 
//           p: 3, 
//           height: "100%",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center"
//         }}>
//           <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 4, alignSelf: "flex-start" }}>
//             Overall Performance
//           </Typography>

//           {/* Donut Chart */}
//           <Box sx={{ position: "relative", width: 200, height: 200, mb: 3 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: 72, color: "#3B82F6" },
//                     { value: 28, color: "#1E293B" }
//                   ]}
//                   innerRadius={65}
//                   outerRadius={100}
//                   dataKey="value"
//                   startAngle={90}
//                   endAngle={-270}
//                   stroke="none"
//                 >
//                   <Cell fill="#3B82F6" />
//                   <Cell fill="#1E293B" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
            
//             {/* Center text */}
//             <Box sx={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               textAlign: "center"
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 700, lineHeight: 1 }}>
//                 72%
//               </Typography>
//               <Typography sx={{ color: textSecondary, fontSize: 16, fontWeight: 500, mt: 1 }}>
//                 Total Count
//               </Typography>
//             </Box>
//           </Box>

//           {/* Total Count value */}
//           <Typography sx={{ color: textPrimary, fontSize: 40, fontWeight: 800 }}>
//             350k
//           </Typography>
//         </Box>
//       </Grid>

//       {/* RIGHT BOX - Overall User Performance */}
//       <Grid item xs={6}>
//         <Box sx={{ 
//           background: cardBg, 
//           borderRadius: "30px", 
//           p: 3, 
//           height: "100%",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center"
//         }}>
//           <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 4, alignSelf: "flex-start" }}>
//             Overall User Performance
//           </Typography>

//           {/* Donut Chart */}
//           <Box sx={{ position: "relative", width: 200, height: 200, mb: 3 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: 40, color: "#22C55E" },
//                     { value: 60, color: "#1E293B" }
//                   ]}
//                   innerRadius={65}
//                   outerRadius={100}
//                   dataKey="value"
//                   startAngle={90}
//                   endAngle={-270}
//                   stroke="none"
//                 >
//                   <Cell fill="#22C55E" />
//                   <Cell fill="#1E293B" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
            
//             {/* Center text */}
//             <Box sx={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               textAlign: "center"
//             }}>
//               <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 700, lineHeight: 1 }}>
//                 40%
//               </Typography>
//             </Box>
//           </Box>

//           {/* User stats */}
//           <Box sx={{ display: "flex", gap: 6, mt: 2 }}>
//             <Box sx={{ textAlign: "center" }}>
//               <Typography sx={{ color: textSecondary, fontSize: 16, fontWeight: 500 }}>
//                 New User
//               </Typography>
//               <Typography sx={{ color: textPrimary, fontSize: 24, fontWeight: 700 }}>
//                 5.0K
//               </Typography>
//             </Box>
//             <Box sx={{ textAlign: "center" }}>
//               <Typography sx={{ color: textSecondary, fontSize: 16, fontWeight: 500 }}>
//                 Returning User
//               </Typography>
//               <Typography sx={{ color: textPrimary, fontSize: 24, fontWeight: 700 }}>
//                 5.0K
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Grid>
//     </Grid>
//   );
// };

// export default PerformanceCharts;

import { Box, Grid, Typography } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const cardBg = "#0F1724";
const textPrimary = "#fff";
const textSecondary = "#94A3B8";

const PerformanceCharts = () => {
  // First Donut data
  const donut1Data = [
    { value: 72, color: "#3B82F6" },
    { value: 28, color: "#1E293B" } // Remaining part
  ];

  // Second Donut data
  const donut2Data = [
    { value: 40, color: "#22C55E" },
    { value: 60, color: "#1E293B" } // Remaining part
  ];

  return (
    <Box sx={{ background: cardBg, borderRadius: "30px", p: 3, height: "100%" }}>
      <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 3 }}>
        Overall Performance
      </Typography>

      <Grid container spacing={3}>
        {/* Left Box */}
        <Grid item xs={6}>
          <Box sx={{ 
            background: "#1E293B", 
            borderRadius: "20px", 
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <Typography sx={{ color: textSecondary, fontSize: 16, fontWeight: 600, mb: 2 }}>
              Overall Performance
            </Typography>
            
            {/* Donut Chart */}
            <Box sx={{ position: "relative", width: 120, height: 120, mb: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donut1Data}
                    innerRadius={35}
                    outerRadius={60}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    <Cell fill={donut1Data[0].color} />
                    <Cell fill={donut1Data[1].color} />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center text */}
              <Box sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center"
              }}>
                <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 700, lineHeight: 1 }}>
                  72%
                </Typography>
              </Box>
            </Box>
            
            {/* Labels below circle */}
            <Box sx={{ textAlign: "center", mt: 1 }}>
              <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500, mb: 0.5 }}>
                Total Count
              </Typography>
              <Typography sx={{ color: textPrimary, fontSize: 24, fontWeight: 700 }}>
                350k
              </Typography>
            </Box>
          </Box>
        </Grid>

        {/* Right Box */}
        <Grid item xs={6}>
          <Box sx={{ 
            background: "#1E293B", 
            borderRadius: "20px", 
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <Typography sx={{ color: textSecondary, fontSize: 16, fontWeight: 600, mb: 2 }}>
              Overall User Performance
            </Typography>
            
            {/* Donut Chart */}
            <Box sx={{ position: "relative", width: 120, height: 120, mb: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donut2Data}
                    innerRadius={35}
                    outerRadius={60}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    <Cell fill={donut2Data[0].color} />
                    <Cell fill={donut2Data[1].color} />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center text */}
              <Box sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center"
              }}>
                <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 700, lineHeight: 1 }}>
                  40%
                </Typography>
              </Box>
            </Box>
            
            {/* User stats below circle */}
            <Box sx={{ display: "flex", gap: 4, mt: 1 }}>
              <Box sx={{ textAlign: "center" }}>
                <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500, mb: 0.5 }}>
                  New User
                </Typography>
                <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 700 }}>
                  5.0K
                </Typography>
              </Box>
              <Box sx={{ textAlign: "center" }}>
                <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500, mb: 0.5 }}>
                  Returning User
                </Typography>
                <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 700 }}>
                  5.0K
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PerformanceCharts;
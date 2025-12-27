// import { Box, Grid, Typography } from "@mui/material";
// import { PieChart, Pie, Cell } from "recharts";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";

// // MAIN VALUES
// const data = [
//   { value: 81, label: "New Enquirers", color: "#EF4444", dark: "#3C1F1F" },
//   { value: 62, label: "In Progress", color: "#3B82F6", dark: "#1E293B" },
//   { value: 22, label: "Completed", color: "#22C55E", dark: "#0F2D24" },
// ];

// const EnquiryStats = () => {
//   return (
//     <Box
//       sx={{
//         background: cardBg,
//         borderRadius: "30px",
//         p: 3,
//         height: "100%",
//       }}
//     >
//       <Typography
//         sx={{ color: textPrimary, fontSize: 25, fontWeight: 600, mb: 3 }}
//       >
//         All Enquirers
//       </Typography>

//       <Grid container spacing={2} alignItems="center">
//         {data.map((item, i) => (
//           <Grid item xs={12} sm={4} key={i}>
//             {/* PIE CHART WITH CENTER LABEL */}
//             <Box sx={{ position: "relative", width: "100%", height: 180, display: "flex", justifyContent: "center" }}>
//               <Box sx={{ position: "relative", width: 180, height: 180 }}>
//                 <PieChart width={180} height={180}>
//                   <Pie
//                     data={[
//                       { value: item.value },
//                       { value: 100 - item.value },
//                     ]}
//                     innerRadius={60}  // Increased for larger white center
//                     outerRadius={80}  // Adjusted for better proportions
//                     paddingAngle={0}
//                     dataKey="value"
//                     startAngle={90}
//                     endAngle={-270}
//                     stroke="none"     // Remove any stroke
//                   >
//                     {/* MAIN COLORED AREA */}
//                     <Cell fill={item.color} />
                    
//                     {/* DARK SHADE (background slice) */}
//                     <Cell fill={item.dark} />
//                   </Pie>
//                 </PieChart>

//                 {/* WHITE CENTER CIRCLE - LARGER AND PROPERLY CENTERED */}
//                 <Box
//                   sx={{
//                     position: "absolute",
//                     top: "50%",
//                     left: "50%",
//                     transform: "translate(-50%, -50%)",
//                     width: 120,  // Larger white center
//                     height: 120, // Larger white center
//                     borderRadius: "50%",
//                     background: "#fff",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//                   }}
//                 >
//                   <Typography 
//                     sx={{ 
//                       fontSize: 24, 
//                       fontWeight: 700, 
//                       color: "#000",
//                       lineHeight: 1
//                     }}
//                   >
//                     {item.value}%
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>

//             {/* LABEL */}
//             <Typography
//               align="center"
//               sx={{
//                 mt: 2,
//                 fontSize: 16,
//                 color: "#94A3B8",
//                 fontWeight: 600,
//               }}
//             >
//               {item.label}
//             </Typography>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default EnquiryStats;


import { Box, Grid, Typography } from "@mui/material";
import { PieChart, Pie, Cell } from "recharts";

const cardBg = "#0F1724";
const textPrimary = "#fff";
const textSecondary = "#94A3B8";

// MAIN VALUES
const data = [
  { value: 81, label: "New Enquirers", color: "#EF4444", dark: "#3C1F1F" },
  { value: 62, label: "In Progress", color: "#3B82F6", dark: "#1E293B" },
  { value: 22, label: "Completed", color: "#22C55E", dark: "#0F2D24" },
];

const EnquiryStats = () => {
  return (
    <Box
      sx={{
        background: cardBg,
        borderRadius: "30px",
        p: 3,
        height: "100%",
      }}
    >
      {/* Header with Chart and Show Value */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography
          sx={{ color: textPrimary, fontSize: 25, fontWeight: 600 }}
        >
          All Enquirers
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography sx={{ 
            color: textSecondary, 
            fontSize: 14, 
            fontWeight: 500 
          }}>
            Chart
          </Typography>
          <Typography sx={{ 
            color: textPrimary, 
            fontSize: 14, 
            fontWeight: 500,
            padding: "6px 12px",
            backgroundColor: "rgba(148, 163, 184, 0.1)",
            borderRadius: "20px"
          }}>
            Show Value
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={2} alignItems="center">
        {data.map((item, i) => (
          <Grid item xs={12} sm={4} key={i}>
            {/* PIE CHART WITH CENTER LABEL */}
            <Box sx={{ 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center",
              position: "relative"
            }}>
              <Box sx={{ position: "relative", width: 140, height: 140 }}>
                <PieChart width={140} height={140}>
                  <Pie
                    data={[
                      { value: item.value },
                      { value: 100 - item.value },
                    ]}
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    {/* MAIN COLORED AREA */}
                    <Cell fill={item.color} />
                    
                    {/* DARK SHADE (background slice) */}
                    <Cell fill={item.dark} />
                  </Pie>
                </PieChart>

                {/* WHITE CENTER CIRCLE */}
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography 
                    sx={{ 
                      fontSize: 20, 
                      fontWeight: 700, 
                      color: "#000",
                      lineHeight: 1
                    }}
                  >
                    {item.value}%
                  </Typography>
                </Box>
              </Box>

              {/* LABEL */}
              <Typography
                sx={{
                  mt: 2,
                  fontSize: 15,
                  color: textSecondary,
                  fontWeight: 600,
                  textAlign: "center"
                }}
              >
                {item.label}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default EnquiryStats;
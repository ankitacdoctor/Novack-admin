// import { Box, Grid, Typography } from "@mui/material";

// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const stats = [
//   { value: 185, label: "Total User", trend: "150+" },
//   { value: 5, label: "Total Technician", trend: "150+" },
//   { value: 12910, label: "Total Bookings", trend: "150+" },
//   { value: 3, label: "Total Revenue", trend: "150+" },
//   { value: 165, label: "Total Enquirers", trend: "150+" },
// ];

// const TopStats = () => {
//   return (
//     <Grid container spacing={2} sx={{ mb: 3 }}>
//       {stats.map((item, i) => (
//         <Grid item xs={12} sm={6} md={2.4} key={i}>
//           <Box sx={{ background: cardBg, border, p: 3, borderRadius: "16px" }}>
//             <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 700 }}>
//               {item.value}
//             </Typography>
//             <Typography sx={{ color: textSecondary }}>{item.label}</Typography>
//             <Typography sx={{ color: "#4ADE80", mt: 1, fontSize: 12 }}>
//               Last Week {item.trend}
//             </Typography>
//           </Box>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default TopStats;

// import { Box, Grid, Typography } from "@mui/material";

// const cardBg = "#0F1724";

// const stats = [
//   { value: 185, label: "Total User", trend: "150+", icon: "/icons/user.png" },
//   { value: 5, label: "Total Technician", trend: "150+", icon: "/icons/technician.png" },
//   { value: 12910, label: "Total Bookings", trend: "150+", icon: "/icons/booking.png" },
//   { value: 3, label: "Total Revenue", trend: "150+", icon: "/icons/revenue.png" },
//   { value: 165, label: "Total Enquirers", trend: "150+", icon: "/icons/enquiry.png" },
// ];

// const TopStats = () => {
//   return (
//     <Grid container spacing={3} sx={{ mb: 4, mt: 1 }}>
//       {stats.map((item, i) => (
//         <Grid item xs={12} sm={6} md={2.4} key={i}>
//           <Box
//             sx={{
//               background: cardBg,
//               borderRadius: "20px",
//               p: 3,
//               height: 170,
//               display: "flex",
//               gap: 2.5,
//               alignItems: "center",
//               boxShadow: "0px 0px 10px rgba(0,0,0,0.3)",
//             }}
//           >
//             <Box
//               sx={{
//                 width: 65,
//                 height: 65,
//                 borderRadius: "50%",
//                 border: "2px solid #DC2626",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 background: "rgba(255,255,255,0.05)",
//               }}
//             >
//               <img src={item.icon} width={38} height={38} alt="icon" />
//             </Box>

//             <Box>
//               <Typography
//                 sx={{
//                   fontSize: 34,
//                   fontWeight: 700,
//                   color: "white",
//                   lineHeight: 1,
//                 }}
//               >
//                 {item.value}
//               </Typography>

//               <Typography
//                 sx={{
//                   fontSize: 15,
//                   mt: 0.5,
//                   color: "#94A3B8",
//                   fontWeight: 500,
//                 }}
//               >
//                 {item.label}
//               </Typography>

//               <Typography
//                 sx={{
//                   color: "#4ADE80",
//                   fontSize: 13,
//                   mt: 0.8,
//                   fontWeight: 600,
//                 }}
//               >
//                 Last Week {item.trend}
//               </Typography>
//             </Box>
//           </Box>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default TopStats;

// import { Box, Grid, Typography } from "@mui/material";
// import ProfitUpIcon from "../assets/images/profit-up 1.png";
// import TeamIcon from "../assets/images/team 1.png";
// import TechnicianIcon from "../assets/images/technician 1.png";
// import QuestionIcon from "../assets/images/question 1.png";
// import BookingIcon from "../assets/images/booking 1 (1).png";

// const cardBg = "#0F1724";

// const stats = [
//   { 
//     value: 185, 
//     label: "Total User", 
//     trend: "150+", 
//     icon: TeamIcon,
//     iconBgColor: "rgba(59, 130, 246, 0.1)",
//     iconBorderColor: "#3B82F6"
//   },
//   { 
//     value: 5, 
//     label: "Total Technician", 
//     trend: "150+", 
//     icon: TechnicianIcon,
//     iconBgColor: "rgba(34, 197, 94, 0.1)",
//     iconBorderColor: "#22C55E"
//   },
//   { 
//     value: 12910, 
//     label: "Total Bookings", 
//     trend: "150+", 
//     icon: BookingIcon,
//     iconBgColor: "rgba(245, 158, 11, 0.1)",
//     iconBorderColor: "#F59E0B"
//   },
//   { 
//     value: 3, 
//     label: "Total Revenue", 
//     trend: "Week 150+", 
//     icon: ProfitUpIcon,
//     iconBgColor: "rgba(239, 68, 68, 0.1)",
//     iconBorderColor: "#EF4444"
//   },
//   { 
//     value: 165, 
//     label: "Total Enquirers", 
//     trend: "Last Week 150+", 
//     icon: QuestionIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
// ];

// const TopStats = () => {
//   return (
//     <Grid container spacing={3} sx={{ mb: 4, mt: 1 }}>
//       {stats.map((item, i) => (
//         <Grid item xs={12} sm={6} md={2.4} key={i}>
//           <Box
//             sx={{
//               background: cardBg,
//               borderRadius: "30px",
//               p: 3,
//               height: 170,
//               display: "flex",
//               gap: 2,
//               alignItems: "center",
//               boxShadow: "0px 0px 10px rgba(0,0,0,0.3)",
//             }}
//           >
//             <Box
//               sx={{
//                 width: 65,
//                 height: 65,
//                 borderRadius: "50%",
//                 border: `2px solid ${item.iconBorderColor}`,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 background: item.iconBgColor,
//                 flexShrink: 0
//               }}
//             >
//               <img src={item.icon} width={34} height={34} alt="icon" />
//             </Box>

//             <Box sx={{ flex: 1 }}>
//               <Typography
//                 sx={{
//                   fontSize: 34,
//                   fontWeight: 700,
//                   color: "white",
//                   lineHeight: 1,
//                   mb: 0.5
//                 }}
//               >
//                 {item.value.toLocaleString()}
//               </Typography>

//               <Typography
//                 sx={{
//                   fontSize: 15,
//                   color: "#94A3B8",
//                   fontWeight: 500,
//                   mb: 1
//                 }}
//               >
//                 {item.label}
//               </Typography>

//               <Typography
//                 sx={{
//                   color: "#4ADE80",
//                   fontSize: 12,
//                   fontWeight: 600,
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 0.5
//                 }}
//               >
//                 {item.trend === "Week 150+" ? (
//                   <>
//                     Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 ) : item.trend === "Last Week 150+" ? (
//                   <>
//                     Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 ) : (
//                   <>
//                     Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 )}
//               </Typography>
//             </Box>
//           </Box>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default TopStats;


// import { Box, Grid, Typography } from "@mui/material";
// import ProfitUpIcon from "../assets/images/profit-up 1.png";
// import TeamIcon from "../assets/images/team 1.png";
// import TechnicianIcon from "../assets/images/technician 1.png";
// import QuestionIcon from "../assets/images/question 1.png";
// import BookingIcon from "../assets/images/booking 1 (1).png";

// const cardBg = "#0F1724";

// const stats = [
//   { 
//     value: 185, 
//     label: "Total User", 
//     trend: "150+", 
//     icon: TeamIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
//   { 
//     value: 5, 
//     label: "Total Technician", 
//     trend: "150+", 
//     icon: TechnicianIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
//   { 
//     value: 12910, 
//     label: "Total Bookings", 
//     trend: "150+", 
//     icon: BookingIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
//   { 
//     value: 3, 
//     label: "Total Revenue", 
//     trend: "Week 150+", 
//     icon: ProfitUpIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
//   { 
//     value: 165, 
//     label: "Total Enquirers", 
//     trend: "Last Week 150+", 
//     icon: QuestionIcon,
//     iconBgColor: "rgba(168, 85, 247, 0.1)",
//     iconBorderColor: "#A855F7"
//   },
// ];

// const TopStats = () => {
//   return (
//     <Grid container spacing={3} sx={{ mb: 4, mt: 1 }}>
//       {stats.map((item, i) => (
//         <Grid item xs={12} sm={6} md={2.4} key={i}>
//           <Box
//             sx={{
//               background: cardBg,
//               borderRadius: "30px",
//               p: 3,
//               height: 170,
//               display: "flex",
//               gap: 2,
//               alignItems: "center",
//               boxShadow: "0px 0px 10px rgba(0,0,0,0.3)",
//             }}
//           >
//             <Box
//               sx={{
//                 width: 65,
//                 height: 65,
//                 borderRadius: "50%",
//                 border: `2px solid ${item.iconBorderColor}`,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 background: item.iconBgColor,
//                 flexShrink: 0
//               }}
//             >
//               <img src={item.icon} width={34} height={34} alt="icon" />
//             </Box>

//             <Box sx={{ flex: 1 }}>
//               <Typography
//                 sx={{
//                   fontSize: 34,
//                   fontWeight: 700,
//                   color: "white",
//                   lineHeight: 1,
//                   mb: 0.5
//                 }}
//               >
//                 {item.value.toLocaleString()}
//               </Typography>

//               <Typography
//                 sx={{
//                   fontSize: 15,
//                   color: "#94A3B8",
//                   fontWeight: 500,
//                   mb: 1
//                 }}
//               >
//                 {item.label}
//               </Typography>

//               <Typography
//                 sx={{
//                   color: "#4ADE80",
//                   fontSize: 12,
//                   fontWeight: 600,
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 0.5
//                 }}
//               >
//                 {item.trend === "Week 150+" ? (
//                   <>
//                     Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 ) : item.trend === "Last Week 150+" ? (
//                   <>
//                     Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 ) : (
//                   <>
//                     Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
//                   </>
//                 )}
//               </Typography>
//             </Box>
//           </Box>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default TopStats;

import { Box, Grid, Typography } from "@mui/material";
import ProfitUpIcon from "../assets/images/profit-up 1.png";
import TeamIcon from "../assets/images/team 1.png";
import TechnicianIcon from "../assets/images/technician 1.png";
import QuestionIcon from "../assets/images/question 1.png";
import BookingIcon from "../assets/images/booking 1 (1).png";

const cardBg = "#0F1724";
const primaryColor = "#641A89";
const lightPrimaryColor = "rgba(100, 26, 137, 0.1)";

const stats = [
  { 
    value: 185, 
    label: "Total User", 
    trend: "150+", 
    icon: TeamIcon,
    iconBgColor: lightPrimaryColor,
    iconBorderColor: primaryColor
  },
  { 
    value: 5, 
    label: "Total Technician", 
    trend: "150+", 
    icon: TechnicianIcon,
    iconBgColor: lightPrimaryColor,
    iconBorderColor: primaryColor
  },
  { 
    value: 12910, 
    label: "Total Bookings", 
    trend: "150+", 
    icon: BookingIcon,
    iconBgColor: lightPrimaryColor,
    iconBorderColor: primaryColor
  },
  { 
    value: 3, 
    label: "Total Revenue", 
    trend: "Week 150+", 
    icon: ProfitUpIcon,
    iconBgColor: lightPrimaryColor,
    iconBorderColor: primaryColor
  },
  { 
    value: 165, 
    label: "Total Enquirers", 
    trend: "Last Week 150+", 
    icon: QuestionIcon,
    iconBgColor: lightPrimaryColor,
    iconBorderColor: primaryColor
  },
];

const TopStats = () => {
  return (
    <Grid container spacing={3} sx={{ mb: 4, mt: 1 }}>
      {stats.map((item, i) => (
        <Grid item xs={12} sm={6} md={2.4} key={i}>
          <Box
            sx={{
              background: cardBg,
              borderRadius: "30px",
              p: 3,
              height: 170,
              display: "flex",
              gap: 2,
              alignItems: "center",
              boxShadow: "0px 0px 10px rgba(0,0,0,0.3)",
            }}
          >
            <Box
              sx={{
                width: 65,
                height: 65,
                borderRadius: "50%",
                border: `2px solid ${item.iconBorderColor}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: item.iconBgColor,
                flexShrink: 0
              }}
            >
              <img src={item.icon} width={34} height={34} alt="icon" />
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{
                  fontSize: 34,
                  fontWeight: 700,
                  color: "white",
                  lineHeight: 1,
                  mb: 0.5
                }}
              >
                {item.value.toLocaleString()}
              </Typography>

              <Typography
                sx={{
                  fontSize: 15,
                  color: "#94A3B8",
                  fontWeight: 500,
                  mb: 1
                }}
              >
                {item.label}
              </Typography>

              <Typography
                sx={{
                  color: "#4ADE80",
                  fontSize: 12,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5
                }}
              >
                {item.trend === "Week 150+" ? (
                  <>
                    Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
                  </>
                ) : item.trend === "Last Week 150+" ? (
                  <>
                    Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
                  </>
                ) : (
                  <>
                    Last Week <span style={{ color: "white", fontSize: "14px" }}>150+</span>
                  </>
                )}
              </Typography>
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default TopStats;
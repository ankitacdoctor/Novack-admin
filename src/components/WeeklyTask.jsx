// import { Box, Typography } from "@mui/material";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   CartesianGrid,
//   XAxis,
//   YAxis,
// } from "recharts";

// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const data = [
//   { day: "Sun", a: 40, b: 20 },
//   { day: "Mon", a: 80, b: 40 },
//   { day: "Tue", a: 50, b: 20 },
//   { day: "Wed", a: 90, b: 50 },
//   { day: "Thu", a: 70, b: 30 },
//   { day: "Fri", a: 60, b: 10 },
//   { day: "Sat", a: 50, b: 20 },
// ];

// const WeeklyTask = () => {
//   return (
//     <Box sx={{ background: cardBg, border, borderRadius: "16px", p: 3, height: "100%" }}>
//       <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600, mb: 2 }}>
//         Weekly Task
//       </Typography>

//       <ResponsiveContainer width="100%" height={240}>
//         <BarChart data={data}>
//           <CartesianGrid stroke="#1E293B" />
//           <XAxis dataKey="day" stroke={textSecondary} />
//           <YAxis stroke={textSecondary} />
//           <Bar dataKey="a" fill="#FCA5A5" radius={[8, 8, 0, 0]} />
//           <Bar dataKey="b" fill="#94A3B8" radius={[8, 8, 0, 0]} />
//         </BarChart>
//       </ResponsiveContainer>
//     </Box>
//   );
// };

// export default WeeklyTask;


// import { Box, Typography } from "@mui/material";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   CartesianGrid,
//   XAxis,
//   YAxis,
// } from "recharts";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const data = [
//   { day: "Sun", value: 40 },
//   { day: "Mon", value: 80 },
//   { day: "Tue", value: 50 },
//   { day: "Wed", value: 90 },
//   { day: "Thu", value: 70 },
//   { day: "Fri", value: 60 },
//   { day: "Sat", value: 50 },
// ];

// const WeeklyTask = () => {
//   return (
//     <Box sx={{ 
//       background: cardBg, 
//       borderRadius: "30px", 
//       p: 3, 
//       height: "100%",
//       border: "none" 
//     }}>
//       <Typography sx={{ color: textPrimary, fontSize: 22, fontWeight: 600, mb: 3 }}>
//         Weekly Task
//       </Typography>

//       <ResponsiveContainer width="100%" height={240}>
//         <BarChart data={data}>
//           <CartesianGrid 
//             strokeDasharray="3 3" 
//             stroke="#1E293B" 
//             horizontal={true}
//             vertical={false}
//           />
//           <XAxis 
//             dataKey="day" 
//             stroke={textSecondary}
//             axisLine={false}
//             tickLine={false}
//             tick={{ fill: textSecondary }}
//           />
//           <YAxis 
//             stroke={textSecondary}
//             axisLine={false}
//             tickLine={false}
//             tick={{ fill: textSecondary }}
//             domain={[0, 100]}
//             ticks={[0, 20, 40, 60, 80, 100]}
//           />
//           <Bar 
//             dataKey="value" 
//             fill="#3B82F6" 
//             radius={[8, 8, 0, 0]} 
//             barSize={20}
//           />
//         </BarChart>
//       </ResponsiveContainer>
//     </Box>
//   );
// };

// export default WeeklyTask;

// import { Box, Typography } from "@mui/material";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   CartesianGrid,
//   XAxis,
//   YAxis,
// } from "recharts";

// const cardBg = "#0F1724";
// const textPrimary = "#fff";
// const textSecondary = "#94A3B8";

// const data = [
//   { day: "Sun", value: 40 },
//   { day: "Mon", value: 80 },
//   { day: "Tue", value: 50 },
//   { day: "Wed", value: 90 },
//   { day: "Thu", value: 70 },
//   { day: "Fri", value: 60 },
//   { day: "Sat", value: 50 },
// ];

// const WeeklyTask = () => {
//   return (
//     <Box sx={{ 
//       background: cardBg, 
//       borderRadius: "30px", 
//       p: 3, 
//       height: "100%",
//     }}>
//       <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
//         <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600 }}>
//           Weekly Task
//         </Typography>
//         <Typography sx={{ 
//           color: "#94A3B8", 
//           fontSize: 14, 
//           fontWeight: 500,
//           padding: "6px 12px",
//           backgroundColor: "rgba(148, 163, 184, 0.1)",
//           borderRadius: "20px"
//         }}>
//           Weekly
//         </Typography>
//       </Box>

//       <ResponsiveContainer width="100%" height={240}>
//         <BarChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
//           <CartesianGrid 
//             stroke="#1E293B" 
//             horizontal={true}
//             vertical={false}
//             strokeDasharray="0" // Solid lines instead of dashed
//           />
//           <XAxis 
//             dataKey="day" 
//             axisLine={{ stroke: "#1E293B" }}
//             tickLine={false}
//             tick={{ 
//               fill: textSecondary,
//               fontSize: 14,
//               fontWeight: 500,
//             }}
//           />
//           <YAxis 
//             axisLine={false}
//             tickLine={false}
//             tick={{ 
//               fill: textSecondary,
//               fontSize: 12,
//               fontWeight: 500,
//             }}
//             domain={[0, 100]}
//             ticks={[0, 20, 40, 60, 80, 100]}
//           />
//           <Bar 
//             dataKey="value" 
//             fill="#3B82F6" 
//             radius={[6, 6, 0, 0]} 
//             barSize={24}
//             background={{ fill: "rgba(59, 130, 246, 0.1)", radius: [6, 6, 0, 0] }}
//           />
//         </BarChart>
//       </ResponsiveContainer>
//     </Box>
//   );
// };

// export default WeeklyTask;
import { Box, Typography } from "@mui/material";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

const cardBg = "#0F1724";
const textPrimary = "#fff";
const textSecondary = "#94A3B8";

const data = [
  { day: "Sun", value: 40 },
  { day: "Mon", value: 80 },
  { day: "Tue", value: 50 },
  { day: "Wed", value: 90 },
  { day: "Thu", value: 70 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 50 },
];

const WeeklyTask = () => {
  return (
    <Box sx={{ 
      background: cardBg, 
      borderRadius: "30px", 
      p: 3, 
      height: "100%",
    }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600 }}>
          Weekly Task
        </Typography>
        <Typography sx={{ 
          color: "#94A3B8", 
          fontSize: 14, 
          fontWeight: 500,
          padding: "6px 12px",
          backgroundColor: "rgba(148, 163, 184, 0.1)",
          borderRadius: "20px"
        }}>
          Weekly
        </Typography>
      </Box>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart 
          data={data} 
          margin={{ top: 20, right: 10, left: -10, bottom: 5 }}
        >
          <CartesianGrid 
            stroke="#1E293B" 
            horizontal={true}
            vertical={false}
            strokeDasharray="3 3" // Dashed grid lines
          />
          <XAxis 
            dataKey="day" 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fill: textSecondary,
              fontSize: 14,
              fontWeight: 500,
            }}
            interval={0}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fill: textSecondary,
              fontSize: 12,
              fontWeight: 500,
            }}
            domain={[0, 100]}
            ticks={[0, 20, 40, 60, 80, 100]}
            orientation="right"
            mirror={true}
          />
          <Bar 
            dataKey="value" 
            fill="#641A89"  // Using your primary purple color
            radius={[8, 8, 0, 0]} 
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default WeeklyTask;
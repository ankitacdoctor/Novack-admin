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
//   { d: "Sun", v: 5 },
//   { d: "Mon", v: 7 },
//   { d: "Tue", v: 10 },
//   { d: "Wed", v: 8 },
//   { d: "Thu", v: 12 },
//   { d: "Fri", v: 6 },
//   { d: "Sat", v: 8 },
// ];

// const RevenueCard = () => {
//   return (
//     <Box sx={{ background: cardBg, border, p: 3, borderRadius: "16px" }}>
//       <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600 }}>Revenue</Typography>
//       <Typography sx={{ color: textPrimary, fontSize: 28, fontWeight: 800, mt: 1 }}>
//         $20,340
//       </Typography>

//       <ResponsiveContainer width="100%" height={160}>
//         <BarChart data={data}>
//           <CartesianGrid stroke="#1E293B" />
//           <XAxis dataKey="d" stroke={textSecondary} />
//           <YAxis stroke={textSecondary} />
//           <Bar dataKey="v" fill="#94A3B8" radius={[6, 6, 0, 0]} />
//         </BarChart>
//       </ResponsiveContainer>
//     </Box>
//   );
// };

// export default RevenueCard;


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
  { day: "Sun", income: 5, expenses: 3 },
  { day: "Mon", income: 7, expenses: 4 },
  { day: "Tue", income: 10, expenses: 6 },
  { day: "Wed", income: 8, expenses: 5 },
  { day: "Thu", income: 12, expenses: 7 },
  { day: "Fri", income: 6, expenses: 4 },
  { day: "Sat", income: 8, expenses: 5 },
];

const RevenueCard = () => {
  return (
    <Box sx={{ 
      background: cardBg, 
      borderRadius: "30px", 
      p: 3, 
      height: "100%",
    }}>
      {/* Header Section */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 3 }}>
        <Box>
          <Typography sx={{ color: textPrimary, fontSize: 25, fontWeight: 600 }}>
            Revenue
          </Typography>
          <Typography sx={{ color: textPrimary, fontSize: 32, fontWeight: 800, mt: 1 }}>
            $20,340
          </Typography>
        </Box>
        
        <Box sx={{ display: "flex", gap: 2 }}>
          {/* Income Badge */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#22C55E" }} />
            <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500 }}>
              Income
            </Typography>
          </Box>
          
          {/* Expenses Badge */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
            <Typography sx={{ color: textSecondary, fontSize: 14, fontWeight: 500 }}>
              Expenses
            </Typography>
          </Box>
          
          {/* Weekly Badge */}
          <Typography sx={{ 
            color: "#94A3B8", 
            fontSize: 14, 
            fontWeight: 500,
            padding: "6px 12px",
            backgroundColor: "rgba(148, 163, 184, 0.1)",
            borderRadius: "20px",
            height: "fit-content"
          }}>
            Weekly
          </Typography>
        </Box>
      </Box>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid 
            stroke="#1E293B" 
            horizontal={true}
            vertical={false}
          />
          <XAxis 
            dataKey="day" 
            axisLine={{ stroke: "#1E293B" }}
            tickLine={false}
            tick={{ 
              fill: textSecondary,
              fontSize: 14,
              fontWeight: 500,
            }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fill: textSecondary,
              fontSize: 12,
              fontWeight: 500,
            }}
            domain={[0, 14]}
            ticks={[0, 2, 4, 6, 8, 10, 12, 14]}
          />
          <Bar 
            dataKey="income" 
            fill="#22C55E" 
            radius={[6, 6, 0, 0]} 
            barSize={8}
          />
          <Bar 
            dataKey="expenses" 
            fill="#EF4444" 
            radius={[6, 6, 0, 0]} 
            barSize={8}
          />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default RevenueCard;
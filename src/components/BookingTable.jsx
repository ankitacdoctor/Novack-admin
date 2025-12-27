// import { Box, Typography } from "@mui/material";

// const cardBg = "#0F1724";
// const border = "1px solid #1E293B";
// const textPrimary = "#fff";

// const rows = [
//   { status: "Paid", color: "#22C55E" },
//   { status: "Pending", color: "#F59E0B" },
//   { status: "Unpaid", color: "#EF4444" },
//   { status: "Unpaid", color: "#EF4444" },
// ];

// const BookingTable = () => {
//   return (
//     <Box sx={{ background: cardBg, border, borderRadius: "16px", p: 3, mt: 3 }}>
//       <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600, mb: 2 }}>
//         All Bookings
//       </Typography>

//       <Box
//         sx={{
//           display: "grid",
//           gridTemplateColumns: "repeat(6,1fr)",
//           color: textPrimary,
//           fontWeight: 600,
//           py: 1,
//           borderBottom: border,
//         }}
//       >
//         <Typography>Booking ID</Typography>
//         <Typography>User Name</Typography>
//         <Typography>Technician</Typography>
//         <Typography>User Contact</Typography>
//         <Typography>Booking Slot</Typography>
//         <Typography>Payment</Typography>
//       </Box>

//       {rows.map((row, i) => (
//         <Box
//           key={i}
//           sx={{
//             display: "grid",
//             gridTemplateColumns: "repeat(6,1fr)",
//             py: 1.5,
//             borderBottom: border,
//           }}
//         >
//           <Typography>ACDOC1234</Typography>
//           <Typography>Arlene McCoy</Typography>
//           <Typography>Dianne Russell</Typography>
//           <Typography>(229) 555-0109</Typography>
//           <Typography>04/01/2025 - 2nd</Typography>
//           <Typography sx={{ color: row.color }}>{row.status}</Typography>
//         </Box>
//       ))}
//     </Box>
//   );
// };

// export default BookingTable;


import { Box, Typography } from "@mui/material";

const cardBg = "#0F1724";
const border = "1px solid #1E293B";
const textPrimary = "#fff";
const textSecondary = "#94A3B8";

const tableData = [
  {
    bookingId: "ACDOC1234",
    userName: "Arlene McCoy",
    technicianName: "Dianne Russell",
    userContact: "(229) 555–0109",
    bookingSlot: "04/01/2025 - 2nd",
    payment: "Paid",
    paymentColor: "#22C55E"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Jane Cooper",
    technicianName: "Ralph Edwards",
    userContact: "(229) 555–0109",
    bookingSlot: "04/01/2025 - 1st",
    payment: "Pending",
    paymentColor: "#F59E0B"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Bessie Cooper",
    technicianName: "Floyd Miles",
    userContact: "(229) 555–0109",
    bookingSlot: "04/01/2025 - 2nd",
    payment: "Pending",
    paymentColor: "#F59E0B"
  },
  {
    bookingId: "ACDOC1234",
    userName: "Esther Howard",
    technicianName: "Arlene McCoy",
    userContact: "(229) 555–0109",
    bookingSlot: "04/01/2025 - 1st",
    payment: "Unpaid",
    paymentColor: "#EF4444"
  },
];

const BookingTable = () => {
  return (
    <Box sx={{
      background: cardBg,
      border,
      borderRadius: "30px",
      p: 3,
      height: "100%"
    }}>
      <Typography sx={{
        color: textPrimary,
        fontSize: 25,
        fontWeight: 600,
        mb: 3
      }}>
        All Bookings
      </Typography>

      {/* Table Header */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 2,
          color: textSecondary,
          fontWeight: 600,
          py: 2,
          px: 2,
          borderBottom: border,
          backgroundColor: "rgba(30, 41, 59, 0.3)",
          borderRadius: "8px 8px 0 0",
          fontSize: "14px"
        }}
      >
        <Typography>Booking ID</Typography>
        <Typography>User Name</Typography>
        <Typography>Technician Name</Typography>
        <Typography>User Contact</Typography>
        <Typography>Booking Slot</Typography>
        <Typography>Payment</Typography>
      </Box>

      {/* Table Rows */}
      {tableData.map((row, i) => (
        <Box
          key={i}
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 2,
            py: 2.5,
            px: 2,
            borderBottom: i === tableData.length - 1 ? "none" : border,
            alignItems: "center"
          }}
        >
          <Typography sx={{ color: textPrimary, fontSize: "14px", fontWeight: 500 }}>
            {row.bookingId}
          </Typography>
          <Typography sx={{ color: textPrimary, fontSize: "14px", fontWeight: 500 }}>
            {row.userName}
          </Typography>
          <Typography sx={{ color: textPrimary, fontSize: "14px", fontWeight: 500 }}>
            {row.technicianName}
          </Typography>
          <Typography sx={{ color: textPrimary, fontSize: "14px", fontWeight: 500 }}>
            {row.userContact}
          </Typography>
          <Typography sx={{ color: textPrimary, fontSize: "14px", fontWeight: 500 }}>
            {row.bookingSlot}
          </Typography>
          <Typography sx={{
            color: row.paymentColor,
            fontSize: "14px",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center"
          }}>
            <Box sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: row.paymentColor,
              mr: 1
            }} />
            {row.payment}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default BookingTable;
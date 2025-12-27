import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  InputAdornment,
  TableContainer,
  TablePagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../organisms/Sidebar";
import Navbar from "../organisms/Navbar";

const PaymentPage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const payments = [];

  return (
    <Box sx={{ display: "flex", background: "#0A0F1F", height: "100vh", color: "white" }}>
      <Sidebar />

      <Box sx={{ flex: 1 }}>
        <Navbar />

        <Box sx={{ p: 3 }}>
          {/* Page Title */}
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
            Payments
          </Typography>

          {/* Search Bar */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mb: 2,
            }}
          >
            <TextField
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                width: 300,
                bgcolor: "#1A2234",
                borderRadius: "8px",
                input: { color: "white" },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "gray" }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Table */}
          <TableContainer
            component={Paper}
            sx={{ bgcolor: "#0F1724", borderRadius: "12px", color: "white" }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Bookingid</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Technician Name</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Technician Phone</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Customer Name</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Customer Phone</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Amount</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>View</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {payments.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      align="center"
                      sx={{ color: "#A0AEC0", py: 5, fontSize: "18px" }}
                    >
                      No Pending Payments Found
                    </TableCell>
                  </TableRow>
                ) : (
                  payments.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell sx={{ color: "white" }}>{row.bookingId}</TableCell>
                      <TableCell sx={{ color: "white" }}>{row.techName}</TableCell>
                      <TableCell sx={{ color: "white" }}>{row.techPhone}</TableCell>
                      <TableCell sx={{ color: "white" }}>{row.customerName}</TableCell>
                      <TableCell sx={{ color: "white" }}>{row.customerPhone}</TableCell>
                      <TableCell sx={{ color: "white" }}>{row.amount}</TableCell>
                      <TableCell sx={{ color: "white" }}>View</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            <TablePagination
              component="div"
              count={payments.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={(e, newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
              sx={{ color: "white" }}
            />
          </TableContainer>
        </Box>
      </Box>
    </Box>
  );
};

export default PaymentPage;

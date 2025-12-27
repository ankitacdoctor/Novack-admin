import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  IconButton,
  Button,
  TablePagination
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import DashboardTemplate from "../templates/DashboardTemplate";

const PromotionPage = () => {
  const [search, setSearch] = useState("");
  const rows = []; // Empty → matches screenshot (No Notifications Found)

  return (
    <DashboardTemplate>
      <Box sx={{ p: 1 }}>
        {/* Header + Search + Add Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" sx={{ color: "#fff" }}>
            Promotions
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Search Bar */}
            <TextField
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <SearchIcon sx={{ mr: 1, color: "gray" }} />
                ),
                sx: {
                  background: "#111827",
                  color: "#fff",
                  borderRadius: "8px",
                },
              }}
              sx={{ width: 280 }}
            />

            {/* Add Button */}
            <Button
              variant="contained"
              sx={{
                background: "#dc2626",
                color: "#fff",
                px: 3,
                borderRadius: "10px",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 600,
              }}
              startIcon={<AddIcon />}
            >
              Add
            </Button>
          </Box>
        </Box>

        {/* Table */}
        <TableContainer
          component={Paper}
          sx={{
            background: "#0F172A",
            color: "#fff",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#1E293B" }}>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                  Title
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                  Body
                </TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                  CreatedAt
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    align="center"
                    sx={{
                      color: "#94A3B8",
                      py: 5,
                      fontSize: "16px",
                    }}
                  >
                    No Notifications Found
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ color: "#fff" }}>
                      {row.title}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>
                      {row.body}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>
                      {row.createdAt}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          <TablePagination
            component="div"
            count={rows.length}
            page={0}
            rowsPerPage={10}
            onPageChange={() => {}}
            onRowsPerPageChange={() => {}}
            sx={{ color: "#fff" }}
          />
        </TableContainer>
      </Box>
    </DashboardTemplate>
  );
};

export default PromotionPage;

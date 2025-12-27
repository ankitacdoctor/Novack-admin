import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import DashboardTemplate from '../templates/DashboardTemplate';

// COLORS FROM IMAGE
const cardBg = '#0F1724';
const border = '1px solid #1E293B';
const textPrimary = '#ffffff';
const textSecondary = '#94A3B8';

const DashboardPage = () => {
  return (
    <DashboardTemplate>
      {/* ================= TOP STATS (5 CARDS) ================= */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Users', value: 185, trend: '+150' },
          { label: 'Total Technicians', value: 5, trend: '+50' },
          { label: 'Total Bookings', value: 12910, trend: '+950' },
          { label: 'Total Revenue', value: 3, trend: '+120' },
          { label: 'Total Enquiries', value: 165, trend: '+10' },
        ].map((item, i) => (
          <Grid item xs={12} sm={6} md={2.4} key={i}>
            <Box sx={{ background: cardBg, border, p: 2.5, borderRadius: '14px' }}>
              <Typography sx={{ color: textPrimary, fontSize: 28, fontWeight: 700 }}>{item.value}</Typography>
              <Typography sx={{ color: textSecondary, fontSize: 14 }}>{item.label}</Typography>
              <Typography sx={{ color: '#4ADE80', fontSize: 12 }}>Last Week {item.trend}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* ================= MIDDLE SECTION ================= */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* ------- ALL ENQUIRERS (3 PIE CHARTS) ------- */}
        <Grid item xs={12} md={4}>
          <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3, height: '100%' }}>
            <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600, mb: 2 }}>All Enquirers</Typography>

            <Grid container>
              {[81, 62, 22].map((val, i) => (
                <Grid item xs={4} key={i}>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie
                        data={[{ value: val }]}
                        innerRadius={45}
                        outerRadius={65}
                        dataKey="value"
                      >
                        <Cell fill={['#EF4444', '#3B82F6', '#22C55E'][i]} />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <Typography align="center" sx={{ color: textPrimary, fontSize: 14, mt: 1 }}>
                    {['New Enquirers', 'In Progress', 'Completed'][i]}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        {/* ------- WEEKLY TASK GRAPH ------- */}
        <Grid item xs={12} md={4}>
          <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3, height: '100%' }}>
            <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600, mb: 2 }}>Weekly Task</Typography>

            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={[{ day: 'Sun', a: 40, b: 20 }, { day: 'Mon', a: 80, b: 40 }, { day: 'Tue', a: 50, b: 20 }, { day: 'Wed', a: 90, b: 50 }, { day: 'Thu', a: 70, b: 30 }, { day: 'Fri', a: 60, b: 10 }, { day: 'Sat', a: 50, b: 20 }]}>
                <CartesianGrid stroke="#1E293B" />
                <XAxis dataKey="day" stroke={textSecondary} />
                <YAxis stroke={textSecondary} />
                <Bar dataKey="a" fill="#FCA5A5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="b" fill="#94A3B8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Grid>

        {/* ------- 2 DONUTS + REVENUE ------- */}
        <Grid item xs={12} md={4}>
          <Grid container spacing={2}>
            {/* Revenue */}
            <Grid item xs={12}>
              <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3 }}>
                <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600 }}>Revenue</Typography>
                <Typography sx={{ color: textPrimary, fontSize: 26, fontWeight: 700, mt: 1 }}>$20,340</Typography>

                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={[{ d: 'Sun', v: 5 }, { d: 'Mon', v: 7 }, { d: 'Tue', v: 10 }, { d: 'Wed', v: 8 }, { d: 'Thu', v: 12 }, { d: 'Fri', v: 6 }, { d: 'Sat', v: 8 }]}>
                    <CartesianGrid stroke="#1E293B" />
                    <XAxis dataKey="d" stroke={textSecondary} />
                    <YAxis stroke={textSecondary} />
                    <Bar dataKey="v" fill="#94A3B8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Grid>

            {/* Donut 1 */}
            <Grid item xs={6}>
              <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3 }}>
                <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 600 }}>Overall Performance</Typography>
                <ResponsiveContainer width="100%" height={140}>
                  <PieChart>
                    <Pie
                      data={[{ value: 78 }, { value: 22 }, { value: 40 }, { value: 25 }]}
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value"
                    >
                      <Cell fill="#EF4444" />
                      <Cell fill="#F59E0B" />
                      <Cell fill="#10B981" />
                      <Cell fill="#6366F1" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Grid>

            {/* Donut 2 */}
            <Grid item xs={6}>
              <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3 }}>
                <Typography sx={{ color: textPrimary, fontSize: 18, fontWeight: 600 }}>Overall User Performance</Typography>
                <ResponsiveContainer width="100%" height={140}>
                  <PieChart>
                    <Pie data={[{ value: 350 }]} outerRadius={60} dataKey="value">
                      <Cell fill="#3B82F6" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* ================= BOOKINGS TABLE ================= */}
      <Box sx={{ background: cardBg, border, borderRadius: '14px', p: 3, mt: 3 }}>
        <Typography sx={{ color: textPrimary, fontSize: 20, fontWeight: 600, mb: 2 }}>All Bookings</Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', color: textPrimary, fontWeight: 600, py: 1, borderBottom: border }}>
          <Typography>Booking ID</Typography>
          <Typography>User Name</Typography>
          <Typography>Technician</Typography>
          <Typography>User Contact</Typography>
          <Typography>Booking Slot</Typography>
          <Typography>Payment</Typography>
        </Box>

        {[1, 2, 3, 4].map((_, i) => (
          <Box key={i} sx={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', py: 1.5, borderBottom: border }}>
            <Typography>ACDOC1234</Typography>
            <Typography>Arlene McCoy</Typography>
            <Typography>Dianne Russell</Typography>
            <Typography>(229) 555-0109</Typography>
            <Typography>04/01/2025 - 2nd</Typography>
            <Typography sx={{ color: i === 0 ? '#22C55E' : i === 1 ? '#F59E0B' : '#EF4444' }}>
              {i === 0 ? 'Paid' : i === 1 ? 'Pending' : 'Unpaid'}
            </Typography>
          </Box>
        ))}
      </Box>
    </DashboardTemplate>
  );
};

export default DashboardPage;

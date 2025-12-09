import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import API from '../services/api';

// Recharts imports
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

import { Box, Paper, Typography } from '@mui/material';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get('/analytics')
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          const aggregated = res.data.reduce((acc, item) => {
            const city = item.city || 'Unknown';
            acc[city] = (acc[city] || 0) + 1;
            return acc;
          }, {});

          const aggregatedArray = Object.entries(aggregated).map(([city, count]) => ({
            city,
            count
          }));

          setData(aggregatedArray);
        } else {
          setError('No data returned');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load data');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading chart...</p>;
  if (error) return <p>Error: {error}</p>;

  // ---- BAR CHART ----
  const barData = {
    labels: data.map(d => d.city),
    datasets: [
      {
        label: 'User Count',
        data: data.map(d => d.count),
        backgroundColor: 'rgba(25, 148, 210, 0.6)', 
        borderColor: '#1960d2ff',
        borderWidth: 2,
        barThickness: 40
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 4 }}>

      {/* ------------------ BAR CHART CARD ------------------ */}
      <Paper
        elevation={3}
        sx={{
          padding: 3,
          borderRadius: 2,
          backgroundColor: "#fff",
          width: "100%",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          City-wise User Distribution (Bar Graph)
        </Typography>

        <Box sx={{ height: 400 }}>
          <Bar data={barData} options={barOptions} />
        </Box>
      </Paper>

      {/* ------------------ LINE CHART CARD ------------------ */}
      <Paper
        elevation={3}
        sx={{
          padding: 3,
          borderRadius: 2,
          backgroundColor: "#fff",
          width: "100%",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          City-wise Users Trend (Line Graph)
        </Typography>

        <Box sx={{ height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#d23e19ff"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

    </Box>
  );
};

export default Analytics;

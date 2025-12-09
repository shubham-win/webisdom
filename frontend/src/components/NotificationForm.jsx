import { useState } from 'react';
import { TextField, Button, Box, Typography, Paper } from '@mui/material';
import API from '../services/api';

const NotificationForm = () => {
  const [form, setForm] = useState({ subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.subject || !form.message) {
      alert("Please fill all fields");
      return;
    }

    API.post('/notifications', form)
      .then(() => {
        alert('Notifications sent!');
        setForm({ subject: '', message: '' }); // Clear after sending
      })
      .catch(() => alert("Error sending notification"));
  };

  return (
    <Paper
      elevation={3}
      sx={{
        width: "100%",
        maxWidth: 600,
        padding: 4,
        borderRadius: 2,
        backgroundColor: "#fff",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Send Notification To All Users
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <TextField
          label="Subject"
          fullWidth
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          sx={{ backgroundColor: "#fafafa" }}
        />

        <TextField
          label="Message"
          fullWidth
          multiline
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          sx={{ backgroundColor: "#fafafa" }}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            textTransform: "none",
            paddingY: 1.2,
            fontSize: "1rem",
            borderRadius: 2,
          }}
        >
          Send Notification
        </Button>
      </Box>
    </Paper>
  );
};

export default NotificationForm;

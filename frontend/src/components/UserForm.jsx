import { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Paper, Grid } from '@mui/material';
import API from '../services/api';

const UserForm = ({ user, onSave }) => {
  const [form, setForm] = useState({ name: '', email: '', city: '', state: '', country: '' });

  useEffect(() => {
    if (user) setForm(user);
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const request = user
      ? API.put(`/users/${user.id}`, form)
      : API.post('/users', form);

    request
      .then(() => {
        onSave();
        if (!user) setForm({ name: '', email: '', city: '', state: '', country: '' });
      })
      .catch(() => alert("Error saving user"));
  };

  return (
    <Paper
      elevation={3}
      sx={{
        padding: 3,
        borderRadius: 2,
        backgroundColor: "#fff",
        marginBottom: 3
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        {user ? "Edit User" : "Add New User"}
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

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Name"
              fullWidth
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              sx={{ backgroundColor: "#fafafa" }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Email"
              fullWidth
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              sx={{ backgroundColor: "#fafafa" }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              label="City"
              fullWidth
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              sx={{ backgroundColor: "#fafafa" }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              label="State"
              fullWidth
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              sx={{ backgroundColor: "#fafafa" }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              label="Country"
              fullWidth
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              sx={{ backgroundColor: "#fafafa" }}
            />
          </Grid>
        </Grid>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            textTransform: "none",
            paddingY: 1.2,
            fontSize: "1rem",
            borderRadius: 2,
            width: "fit-content",
            alignSelf: "flex-start"
          }}
        >
          {user ? "Update User" : "Save User"}
        </Button>
      </Box>
    </Paper>
  );
};

export default UserForm;

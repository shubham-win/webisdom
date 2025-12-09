import { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableRow, Button, Paper, TableContainer } from '@mui/material';
import API from '../services/api';

const UserList = ({ onEdit }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get('/users').then(res => setUsers(res.data));
  }, []);

  const handleDelete = (id) => {
    API.delete(`/users/${id}`).then(() => setUsers(users.filter(u => u.id !== id)));
  };

  return (
    <TableContainer component={Paper} sx={{ maxWidth: '100%', margin: '20px auto', boxShadow: 3, borderRadius: 2 }}>
      <Table sx={{ minWidth: 650 }} aria-label="user list table">
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', padding: '16px' }}>Name</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', padding: '16px' }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', padding: '16px' }}>Location</TableCell>
            <TableCell sx={{ fontWeight: 'bold', fontSize: '1.1rem', padding: '16px' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user, index) => (
            <TableRow 
              key={user.id} 
              sx={{ 
                '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },  // Alternating row colors
                '&:hover': { backgroundColor: '#e3f2fd', cursor: 'pointer' },  // Hover effect
                transition: 'background-color 0.2s'  // Smooth transition
              }}
            >
              <TableCell sx={{ padding: '16px' }}>{user.name}</TableCell>
              <TableCell sx={{ padding: '16px' }}>{user.email}</TableCell>
              <TableCell sx={{ padding: '16px' }}>{user.city}, {user.state}, {user.country}</TableCell>
              <TableCell sx={{ padding: '16px' }}>
                <Button 
                  variant="contained" 
                  color="primary" 
                  onClick={() => onEdit(user)} 
                  sx={{ marginRight: 1, textTransform: 'none' }}  // Blue button, no uppercase
                >
                  Edit
                </Button>
                <Button 
                  variant="contained" 
                  color="error" 
                  onClick={() => handleDelete(user.id)} 
                  sx={{ textTransform: 'none' }}  // Red button, no uppercase
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserList;
import { useState } from 'react';
import { Container, Tabs, Tab, Box, Paper } from '@mui/material';  // Added Paper for content backgrounds
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import NotificationForm from './components/NotificationForm';
import Analytics from './components/Analytics';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [tab, setTab] = useState(0);
  const [editingUser, setEditingUser] = useState(null);

  return (
    <Container 
      maxWidth="lg"  
      sx={{ 
        padding: { xs: 2, md: 4 },  
        minHeight: '100vh',  
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',  
      }}
    >
      <Box 
        sx={{ 
          width: '100%', 
          maxWidth: 1200,  
          marginBottom: 2 
        }}
      >
        <Tabs 
          value={tab} 
          onChange={(e, v) => setTab(v)} 
          variant="fullWidth" 
          sx={{
            backgroundColor: '#fff',  
            borderRadius: 2, 
            boxShadow: 1,  
            '& .MuiTab-root': {
              textTransform: 'none',  
              fontSize: '1rem',
              fontWeight: 500,
              color: '#666',  
              '&.Mui-selected': {
                color: '#1976d2',  
                fontWeight: 600,
              },
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#1976d2',  
              height: 3,  
            },
          }}
        >
          <Tab label="Users" />
          <Tab label="Notifications" />
          <Tab label="Analytics" />
        </Tabs>
      </Box>
      
      <Box 
        sx={{ 
          width: '100%', 
          maxWidth: 1200, 
          mt: 2,  
          flexGrow: 1, 
        }}
      >
        {tab === 0 && (
          <Paper 
            elevation={3}  
            sx={{ 
              padding: 3,  
              borderRadius: 2,  
              backgroundColor: '#fff',  
            }}
          >
            <UserForm user={editingUser} onSave={() => { setEditingUser(null); window.location.reload(); }} />
            <Box sx={{ mt: 3 }}>  {/* Spacing between form and list */}
              <UserList onEdit={setEditingUser} />
            </Box>
          </Paper>
        )}
        {tab === 1 && (
          <Paper 
            elevation={3} 
            sx={{ 
              padding: 3, 
              borderRadius: 2, 
              backgroundColor: '#fff',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <NotificationForm />
          </Paper>
        )}
        {tab === 2 && (
          <Paper 
            elevation={3} 
            sx={{ 
              padding: 3, 
              borderRadius: 2, 
              backgroundColor: '#fff',
              display: 'flex',
              justifyContent: 'center',  
            }}
          >
            <Analytics />
          </Paper>
        )}
      </Box>
    </Container>
  );
}

export default App;

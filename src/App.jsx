import { Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import SidebarLayout from './components/SidebarLayout';
import { Outlet } from 'react-router-dom';
import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import MoneyOutlinedIcon from '@mui/icons-material/MoneyOutlined';
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import './App.css';

function App() {
  const HEADER_HEIGHT = 64;
  const FOOTER_HEIGHT = 72;

  const menus = [
    { title: "Donation", path: "/donation", icon: <VolunteerActivismOutlinedIcon /> },
    { title: "Expenses", path: "/expenses", icon: <MoneyOutlinedIcon /> },
    { title: "Notes", path: "/notes", icon: <NewspaperOutlinedIcon /> },
    { title: "Admin Portal", path: "/admin-portal", icon: <AdminPanelSettingsOutlinedIcon /> },
  ];

  return (
    <Box sx={{ height: "100vh", overflow: "hidden" }}>
      <Header />

      <Box
        sx={{
          display: "flex",
          mt: `${HEADER_HEIGHT}px`,
          mb: `${FOOTER_HEIGHT}px`,
          height: `calc(100vh - ${HEADER_HEIGHT}px - ${FOOTER_HEIGHT}px)`,
        }}
      >
        <SidebarLayout menuItems={menus} />

        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 2, sm: 3, md: 4 },
            backgroundColor: "#F8F0E5",
            overflow: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>

      <Footer />
    </Box>
  )
}

export default App

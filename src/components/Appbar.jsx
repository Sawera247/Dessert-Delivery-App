import * as React from 'react';
import { Link } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import './style.css';

const drawerWidth = 240;

const navItems = [
  { name: 'Home', path: '/dessert' },
  { name: 'Cart', path: '/cart' },
  { name: 'About', path: '/about' },
];

export default function DrawerAppBar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} className="navbar" sx={{ textAlign: 'center', height: '100vh' }}>
      <Box sx={{ my: 2 }}>
        <img
          src="/logo.webp"
          alt="logo"
          style={{ height: '50px', width: 'auto', objectFit: 'contain' }}
        />
      </Box>
      <Divider sx={{ width: '60%', mx: 'auto', my: 1 }} />
      <List>
        {navItems.map((item, index) => (
          <React.Fragment key={item.name}>
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  textAlign: 'center',
                  color: '#5C4033',
                  fontWeight: '700',
                  '&:hover': { background: 'transparent', color: '#fff' },
                }}
              >
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
            {index < navItems.length - 1 && (
              <Divider sx={{ width: '60%', mx: 'auto' }} />
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar component="nav" className="navbar" style={{ padding: '5px' }} position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }}>
            <img
              src="/logo.webp"
              alt="logo"
              style={{
                height: '40px',
                width: 'auto',
                objectFit: 'contain',
              }}
            />
          </Box>

          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {navItems.map((item) => (
              <Button
                key={item.name}
                component={Link}
                to={item.path}
                sx={{
                  color: '#fff',
                  px: 3,
                  fontSize: '1rem',
                  fontWeight: '600',
                  '&:hover': { background: 'transparent', color: '#5C4033' },
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

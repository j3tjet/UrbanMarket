import React from "react";
import { AppBar, Toolbar, Typography } from '@mui/material';
import NavigationMenu from './NavigationMenu';

const Navbar = () => {
    return (
      <AppBar position="static" sx={{backgroundColor:"#16193B", height:70}}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1}}>
            UrbanMarket
          </Typography>
          <NavigationMenu />
        </Toolbar>
      </AppBar>
    );
  };
  
  export default Navbar;
import React from "react";
import { AppBar, Toolbar, Typography } from '@mui/material';
import NavigationMenu from './NavigationMenu';

const NavigationBar = () => {
    return (
      <AppBar position="static" sx={{backgroundColor:"#16193B", height:100, justifyContent: 'center', padding: 0}}>
        <Toolbar>
          <Typography component="div" sx={{ flexGrow: 1, color: '#FFF',  fontFamily:'Skeina', fontSize: '50px', fontWeight: 400}}>
            UrbanMarket
          </Typography>
          <NavigationMenu />
        </Toolbar>
      </AppBar>
    );
  };
  
  export default NavigationBar;

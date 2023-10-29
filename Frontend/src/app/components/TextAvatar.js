import * as React from 'react';
import Avatar from '@mui/joy/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function InitialAvatars() {
  return <Box sx={{padding:8}}>
    <Avatar sx={{width:160, height:160}}>
      <Typography variant="h2">
        JH
      </Typography>
    </Avatar>
   </Box>
}
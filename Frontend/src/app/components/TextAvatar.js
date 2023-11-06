import * as React from 'react';
import Avatar from '@mui/joy/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function InitialAvatars({name}) {
  let firstLetter = name.charAt(0);
  let indexLName = name.indexOf(" ");
  let secondLetter = name.charAt(indexLName+1);
  let finalLetter = firstLetter + secondLetter;
  return <Box sx={{padding:8}}>
    <Avatar sx={{width:160, height:160, backgroundColor: '#E4D8D8'}}>
      <Typography variant="h2" sx={{color:'#98436C'}}>
        {finalLetter}
      </Typography>
    </Avatar>
   </Box>
}

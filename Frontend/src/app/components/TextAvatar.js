import * as React from 'react';
import Avatar from '@mui/joy/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function InitialAvatars({name}) {
  const [initials, setInitials] = React.useState('');

  React.useEffect (() => {
    const getInitials = ({name}) => {
      setInitials(name[0] + name[name.indexOf(" ")+1]);
    };
    getInitials({name});
  }, [name]);

  return <Box sx={{padding:8}}>
    <Avatar sx={{width:160, height:160, backgroundColor: '#E4D8D8'}}>
      <Typography variant="h2" sx={{color:'#98436C'}}>
       {initials}
      </Typography>
    </Avatar>
   </Box>
}

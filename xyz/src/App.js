import React from 'react';
import Button from '@mui/material/Button';
import { Add, Settings } from '@mui/icons-material';
import { Typography, styled } from '@mui/material';
import { lightBlue } from '@mui/material/colors';

function App() {

  const MyUniqueButton = styled(Button) (({theme}) => ({ 

    // this is the styled component  we connect this to theme folder 
    backgroundColor: theme.palette.primary.main,
    color: "#888", 
    margin: 5, 
    "&:hover":{
      backgroundColor: "lightblue",
    },
  }));

  return (
    <div>
      <Button variant="text">Text</Button>
      <Button startIcon={<Settings/>} variant="contained" color="success">Settings</Button>
      <Button variant="outlined " disabled >Outlined</Button>
       
        <Button
         startIcon={<Add/>}
         variant="contained"
         color="success"
         size="small" 
         >
          contained
        </Button>

        <Typography variant="h1" component="p">
          It ueses h1 style but it's a p tag 
        </Typography>

        <MyUniqueButton>MyUniqueButton</MyUniqueButton>
        <MyUniqueButton>ok Button</MyUniqueButton>

{/* this is the inline style this inline code is log term */}
        {/* <Button
        variant="contained"  sx={{
        backgroundColor:"skyblue",
        color:"#888",
        margin:5, 
        "&:hover":{
          backgroundColor:"lightblue"
        }, 
        "&:disabled":{
          backgroundColor:"gray", 
          color:"black"
        }
        }}
        >
          My Unique Button
        </Button> */}


 
    </div>
  );
}

export default App;

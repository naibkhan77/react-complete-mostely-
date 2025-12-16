import  { useState } from 'react'
import Sidebar from './components/Sidebar';
import Feed from "./components/Feed"; 
import Rightbar from './components/Rightbar';
import Navbar from './components/Navbar';
import Add from './components/Add'; 
import { Box, Stack, ThemeProvider, createTheme } from '@mui/material';

const MainFile = () => {

    const [mode, setMode] = useState("light")

    const darkTheme = createTheme ({
        Palette: {
            mode: mode,
        },
    });

    return (
        
      <ThemeProvider theme={darkTheme}>
            <Box bgcolor={"Background.default"} color={"text.primary"}>
             <Navbar/>
            
             <Stack direction="row" spacing={2} justifyContent="space-between" >

                 <Sidebar setMode={setMode} mode={mode}/>
                 <Feed />
                 <Rightbar/>
              </Stack>
             <Add/>
           </Box>
       </ThemeProvider>

    )
}

export default MainFile
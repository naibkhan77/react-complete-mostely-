import {
    Avatar,
    Button,
    ButtonGroup,
    Fab,
    Modal,
    Stack,
    styled,
    TextField,
    Tooltip,
    Typography,
  } from "@mui/material";
  import React, { useState } from "react";
  import {
    Add as AddIcon,
    DateRange,
    EmojiEmotions,
    Image,
    PersonAdd,
    VideoCameraBack,
  } from "@mui/icons-material";
  import { Box } from "@mui/system";


const StyleModule = styled(Modal)({
    display: "flex", 
    alignItems: "center", 
    justityContent: "center"
});

const UserBox = styled(Box)({
    display: "flex", 
    alignItems: "center", 
    gape: "10px", 
    marginBottom: "20px"
});



const Add = () => {
    const [open, setOpen] = useState(false); 
    
    return (
        <> 

        <Tooltip 
            onClick={e=>setOpen(true)}
        title="Delete" sx={{position:"fixed", bottom:20, left:{xs:"calc(50% - 25px)", md: 30 }}}>

           <Fab color="primary" aria-label="add">
             <AddIcon />
            </Fab>
        </Tooltip>

       <StyleModule
            open={open}
            onClose={e=>setOpen(false)}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            >
            <Box width={400} height={280} bgcolor={"Background.default"} color={"text.primary"} p={3} borderRadius={5}>
                <Typography variant="h6" color="gray" textAlign="center" > Create post </Typography>
                <Avatar 
                        src="https://images.pexels.com/photos/846741/pexels-photo-846741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        sx={{width: 30, height: 30}}
                    />
                    <Typography fontWeight={500} variant="span">John Doe</Typography>

                <TextField

                sx={{width: "10%"}}
                    id="standard-multiline-static"
                    multiline
                    rows={4}
                    placeholder="What's on you mind"
                    variant="standard"
                    />
                    <Stack direction="row" gape={1} mt={2} mb={3} >
                        <EmojiEmotions color="primary" />
                        <Image color="secondary" />
                        <VideoCameraBack color="success" />
                        <PersonAdd color='error' />
                    </Stack>
                    <ButtonGroup fullWidth variant="contained" aria-label="Basic button group">
                    <Button>Post</Button>
                    <Button sx={{width:"100px"}}> <DateRange /> </Button>
                    
                    </ButtonGroup>
            </Box>
        </StyleModule>
        
        </>
    )
}

export default Add
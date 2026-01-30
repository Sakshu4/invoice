

import { useState } from 'react';
import AddInvoice from '../components/AddInvoice';
import Header from '../components/Header';
import { Box, Button, Typography } from '@mui/material';


const Home = () => {

    const [addInvoice, setAddInvoice] = useState(false);

    const toggleInvoice = () => {
        setAddInvoice(true)
    }

    return (<>
        <Header/>
        <Box style={{ margin:20}}>
            <Typography variant='h4'>Pending Invoices</Typography>
            {!addInvoice && <Button 
            variant='contained' 
            style={{marginTop:15}}
            onClick={()=>toggleInvoice()}
            >Add Invoice</Button>}
        </Box>
        {addInvoice && <AddInvoice/>}
    </>
    )
}

export default Home;
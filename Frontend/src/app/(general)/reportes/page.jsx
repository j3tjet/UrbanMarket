'use client'
import { Container } from '@mui/material';
import Typography from '@mui/material/Typography';
import RevenueChart from './revenueChart';
const Reports = () => {
    console.log('revenueChart');
    return (
        <Container style={{ marginTop: "10vh" }}>
            <Typography
                sx={{ flex: '1 1 100%' }}
                variant="h4"
                id="tableTitle"
                component="div"
            >
                Dashboard in progres...
            </Typography>
            <RevenueChart/>
        </Container>
    );
}

export default Reports
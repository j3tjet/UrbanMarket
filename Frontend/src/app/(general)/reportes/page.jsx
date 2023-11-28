'use client'
import { Container } from '@mui/material';
import Typography from '@mui/material/Typography';
import ChartReport from '@/app/components/ChartReport';

const Reports = () => {
    return (
        <Container style={{ marginTop: "10vh" }}>
            <Typography
                sx={{ flex: '1 1 100%' }}
                variant="h4"
                id="tableTitle"
                component="div"
            >
                Dashboard in progress...
            </Typography>
            <ChartReport/>
        </Container>
    );
}

export default Reports
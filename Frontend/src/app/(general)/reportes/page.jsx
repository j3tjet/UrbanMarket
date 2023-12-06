'use client'
import { Container, Box, Typography, Grid } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useState } from 'react';
import RevenueChart from './revenueChart';
const Reports = () => {

    const [year, setYear] = useState(dayjs());

    const handleChange = (newYear) => {
        setYear(newYear);
    };

    return (
        <Container sx={{ minHeight: "85vh", marginTop: "90px" }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography
                    sx={{ fontWeight: 'bold', color: '#16193b', marginTop: "10px" }}
                    variant="h4"
                    id="dashBoardTitle"
                >
                    Dashboard
                </Typography>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker label={'Año'} openTo="year" views={['year']}
                        defaultValue={year} onChange={newValue => handleChange(newValue)} />
                </LocalizationProvider>
            </Box>

            <Grid container sx={{ marginTop: "25px" }}>
                <Grid item xs="3" sx={{ minHeight: "275px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 1</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "275px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 2</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "275px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 3</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "275px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 4</Box>
                </Grid>
            </Grid>

            <Grid container sx={{ marginTop: "10px" }}>
                <Grid item xs="6" sx={{ minHeight: "430px", padding: "1rem" }}>
                    <RevenueChart />
                </Grid>
                <Grid item xs="6" sx={{ minHeight: "430px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 2</Box>
                </Grid>
            </Grid>
        </Container>
    );
}

export default Reports;
'use client'
import { Container, Box, Typography, Grid, FormControl, Select, InputLabel, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useState } from 'react';
import { MONTHS } from '@/app/constants/months'
import RevenueChart from './revenueChart';
import MostSelledProduct from './mostSelledProduct';

const Reports = () => {

    const [year, setYear] = useState(dayjs().year());
    const [month, setMonth] = useState("");

    let startDate = "";
    let endDate = "";

    const handleYearChange = (newYear) => {
        setYear("" + newYear.year());
    };

    const handleMonthChange = (newMonth) => {
        if (newMonth != "") {
            let index = MONTHS.findIndex(month => month === newMonth) + 1;
            index = index < 10 ? "0" + index : "" + index;
            startDate = year + "-" + index + "-01";
            endDate = dayjs(startDate).endOf("month").format("YYYY-MM-DD");
        } else {
            startDate = "";
            endDate = "";
        }
        setMonth(newMonth);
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
                <Box>
                    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                        <InputLabel id="monthSelectLabel">Mes</InputLabel>
                        <Select
                            labelId="monthSelectLabel"
                            id="monthSelect"
                            value={month}
                            label="Mes"
                            onChange={e => handleMonthChange(e.target.value)}
                        >
                            <MenuItem value="">
                                <em>Ninguno</em>
                            </MenuItem>
                            {MONTHS.map(month => (
                                <MenuItem value={month}>{month}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker label={'Año'} openTo="year" views={['year']}
                            defaultValue={dayjs()}
                            onChange={newValue => handleYearChange(newValue)}
                            slotProps={{ textField: { size: 'small' } }}
                            sx={{ width: "140px", mt: "8px", ml: "8px" }}
                        />
                    </LocalizationProvider>
                </Box>
            </Box>

            <Grid container sx={{ marginTop: "25px" }}>
                <Grid item xs="3" sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 1</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 2</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 3</Box>
                </Grid>
                <Grid item xs="3" sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Box sx={{ border: 1, minHeight: "100%" }}>Item 4</Box>
                </Grid>
            </Grid>

            <Grid container sx={{ marginTop: "10px" }}>
                <Grid item xs="7" sx={{ minHeight: "425px", padding: "1rem" }}>
                    <RevenueChart />
                </Grid>
                <Grid item xs="5" sx={{ minHeight: "425px", padding: "1rem" }}>
                    <MostSelledProduct data={[]}/>
                </Grid>
            </Grid>
        </Container>
    );
}

export default Reports;
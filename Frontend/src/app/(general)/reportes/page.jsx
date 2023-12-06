'use client'
import { Container, Box, Typography, Grid, FormControl, Select, InputLabel, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { MONTHS } from '@/app/constants/months'
import { ENDPOINTS } from "@/app/constants/endpoints"
import axiosInterceptorInstance from "@/app/axios/interceptor"
import { CHART_NAMES } from "@/app/constants/chartNames"
import RevenueChart from './revenueChart';
import MostSelledProduct from './mostSelledProduct';
import Cards from "./cards"
import GenericChart from "@/app/components/GenericChart"
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ArticleIcon from '@mui/icons-material/Article';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Reports = () => {

    const [year, setYear] = useState("" + dayjs().year());
    const [month, setMonth] = useState("");
    let startDate = "";
    let endDate = "";
    let daysOfMonth = 0;
    const [data, setData] = useState([])
    const [expensesData, setExpensesData] = useState([]);
    const [incomeData, setIncomeData] = useState([]);
    const [usersData, setUsersData] = useState([]);
    const [mostSelledData, setMostSelledData] = useState([]);
    const [ordersData, setOrdersData] = useState([]);

    useEffect(() => {
        getEconomicData();
        getExpensesData();
        getMostSelledsData();
        getOrdersData();
        getUsersData();
    }, []);

    const getEconomicData = async () => {
        const res = await axiosInterceptorInstance.get(
            ENDPOINTS.economicReport,
            {
                params: { year: 2023, typeReport: 'month' }
            })
        if (res.status === 200) {
            getOnlyTotal(res.data.data);
        }
    };

    const getOnlyTotal = (arrayTotalPerMonth) => {
        const onlyTotal = arrayTotalPerMonth.map((totalPerMonth) => totalPerMonth.total);
        setIncomeData(onlyTotal);
    }

    const getExpensesData = async () => {
        let ruta = ENDPOINTS.dashboardExpenses;
        const expenses = await getData(ruta);
        let arraySize = month === "" ? 12 : daysOfMonth;
        let expensesArray = Array(arraySize).fill(0);
        expenses.map(expense => {
            let index = expense.month ? expense.month - 1 : expense.day - 1;
            expensesArray[index] = expense.total_amount;
        });
        setExpensesData(expensesArray);
        setData(expensesArray);
    };

    const getUsersData = async () => {
        let ruta = ENDPOINTS.dashboardUsers;
        const users = await getData(ruta);
        let arraySize = month === "" ? 12 : daysOfMonth;
        let usersArray = Array(arraySize).fill(0);
        users.map(user => {
            let index = user.month ? user.month - 1 : user.day - 1;
            usersArray[index] = user.total_amount;
        });
        setUsersData(users);
    }

    const getOrdersData = async () => {
        let ruta = ENDPOINTS.dashboardOrders;
        const orders = await getData(ruta);
        let arraySize = month === "" ? 12 : daysOfMonth;
        let ordersArray = Array(arraySize).fill(0);
        orders.map(order => {
            let index = order.month ? order.month - 1 : order.day - 1;
            ordersArray[index] = order.total_amount;
        });
        setOrdersData(orders);
    };

    const getMostSelledsData = async () => {
        let ruta = ENDPOINTS.dashboardMostSelleds;
        startDate = year + "-01-01";
        endDate = year + "-12-31";
        ruta += startDate + "/" + endDate;
        const mostSelled = await axiosInterceptorInstance.get(ruta)
            .then(response => {
                return response.data
            });
        console.log(mostSelled);
        setMostSelledData(mostSelled);
    };

    const getData = async (ruta) => {
        if (month === "") {
            ruta += year;
        } else {
            ruta += startDate + "/" + endDate;
        }
        let res = await axiosInterceptorInstance.get(ruta)
            .then(response => {
                return response.data
            });
        return res;
    };

    const handleYearChange = (newYear) => {
        setYear("" + newYear.year());
    };

    const handleMonthChange = (newMonth) => {
        if (newMonth != "") {
            let index = MONTHS.findIndex(month => month === newMonth) + 1;
            index = index < 10 ? "0" + index : "" + index;
            startDate = year + "-" + index + "-01";
            endDate = dayjs(startDate).endOf("month").format("YYYY-MM-DD");
            daysOfMonth = dayjs(startDate).daysInMonth();
        } else {
            startDate = "";
            endDate = "";
            daysOfMonth = 0;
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
                <Grid item xs={3} sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Cards title="Ventas" amount={400} color="#f44336" icono={<ShoppingBasketIcon fontSize='large'/>}/>
                </Grid>
                <Grid item xs={3} sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Cards title="Ingresos" amount={400} color="#4caf50" icono={<AttachMoneyIcon fontSize='large'/>}/>
                </Grid>
                <Grid item xs={3} sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Cards title="Gastos" amount={400} color="#2196f3" icono={<ArticleIcon fontSize='large'/>}/>
                </Grid>
                <Grid item xs={3} sx={{ minHeight: "225px", padding: "1rem" }}>
                    <Cards title="Usuarios" amount={400} color="#ffd301" icono={< AccountCircleIcon fontSize='large'/>}/>
                </Grid>
            </Grid>

            <Grid container sx={{ marginTop: "10px" }}>
                <Grid item xs={7} sx={{ minHeight: "425px", padding: "1rem" }}>
                    <GenericChart
                        xaxisData={MONTHS}
                        yaxisData={data}
                        chartName={CHART_NAMES.revenueChart}
                        month={month}
                        year={year}
                    />
                </Grid>
                <Grid item xs="5" sx={{ minHeight: "425px", padding: "1rem" }}>
                    <MostSelledProduct data={mostSelledData} />
                </Grid>
            </Grid>
        </Container>
    );
}

export default Reports;
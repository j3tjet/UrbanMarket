'use client'
import axiosInterceptorInstance from '../../axios/interceptor'
import React, { useEffect, useState } from 'react';
import { Button, Container, TextField } from '@mui/material';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import Grid from '@mui/material/Grid';
import { visuallyHidden } from '@mui/utils';
import jsPDF from 'jspdf';
import 'jspdf-autotable';


const Reports = () => {
    const [order, setOrder] = React.useState('desc');
    const [orderBy, setOrderBy] = React.useState('name');
    const [page, setPage] = React.useState(0);
    const [dense, setDense] = React.useState(false);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [startDate, setStartDate] = useState(dayjs().subtract(1, 'month').format('YYYY-MM-DD'));
    const [endDate, setEndDate] = useState(dayjs().format('YYYY-MM-DD'));
    const [data, setData] = useState([]);
    const [sourceData, setSourceData] = useState([]);

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        const res = await axiosInterceptorInstance.get('/reporting/user/' + startDate + '/' + endDate);
        if (res.status == 200) {
            let data = await res.data;
            data = processData(data);
            setSourceData(data);
            setData(data);
        } else {
            console.log("Fetch data error")
        }
    }

    const generateReport = () => {
        getData();
    };

    const handleDateChange = (newDate, dateSource) => {
        newDate = dayjs(newDate).format("YYYY-MM-DD");
        if (dateSource === 'start') {
            setStartDate(newDate);
        } else {
            setEndDate(newDate);
        }
    };

    const processData = (data) => {
        let processedData = [];
        data.map(client => {
            let totalProducts = 0;
            let total = 0;
            client.orders.map(order => {
                totalProducts += order.product_amount;
                total += parseFloat(order.total);
            })
            let category = client.orders.length < 5 ? "Esporádico" : client.orders.length < 10 ? "Ocasional" : "Frecuente";
            processedData.push(
                getClientJSON(client.id, client.name, client.email, client.phone,
                    client.orders.length, totalProducts, total, category));
        });
        return processedData;
    };

    const getClientJSON = (id, name, email, phone, numBuys, totalProducts, total, category) => {
        let clientData =
        {
            id: id,
            name: name,
            email: email,
            phone: phone,
            numBuys: numBuys,
            totalProducts: totalProducts,
            total: total,
            category: category
        };
        return clientData;
    };

    const clientSearch = (text) => {
        let matchData;
        if (text === "") {
            matchData = sourceData;
        } else {
            matchData = sourceData.filter(client => {
                let clientName = client.name.toLowerCase();
                return clientName.includes(text.toLowerCase())
            });
        }
        setData(matchData);
    };

    const headCells = [
        {
            id: 'name',
            numeric: false,
            disablePadding: true,
            label: 'Nombre',
        },
        {
            id: 'email',
            numeric: false,
            disablePadding: false,
            label: 'E-mail',
        },
        {
            id: 'phone',
            numeric: false,
            disablePadding: false,
            label: 'Celular',
        },
        {
            id: 'numBuys',
            numeric: true,
            disablePadding: false,
            label: 'Cant. Compras',
        },
        {
            id: 'numProducts',
            numeric: true,
            disablePadding: false,
            label: '# Productos',
        },
        {
            id: 'total',
            numeric: true,
            disablePadding: false,
            label: 'Total',
        },
        {
            id: 'category',
            numeric: false,
            disablePadding: false,
            label: 'Categoria',
        }
    ];

    function EnhancedTableHead(props) {
        const { order, orderBy, onRequestSort } =
            props;
        const createSortHandler = (property) => (event) => {
            onRequestSort(event, property);
        };

        return (
            <TableHead>
                <TableRow>
                    {headCells.map((headCell) => (
                        <TableCell
                            key={headCell.id}
                            align={headCell.numeric ? 'right' : 'left'}
                            padding='normal'
                            sortDirection={orderBy === headCell.id ? order : false}
                        >
                            <TableSortLabel
                                active={orderBy === headCell.id}
                                direction={orderBy === headCell.id ? order : 'asc'}
                                onClick={createSortHandler(headCell.id)}
                            >
                                {headCell.label}
                                {orderBy === headCell.id ? (
                                    <Box component="span" sx={visuallyHidden}>
                                        {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                    </Box>
                                ) : null}
                            </TableSortLabel>
                        </TableCell>
                    ))}
                </TableRow>
            </TableHead>
        );
    }

    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const visibleRows = React.useMemo(
        () =>
            stableSort(data, getComparator(order, orderBy)).slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage,
            ),
        [data, order, orderBy, page, rowsPerPage],
    );

    const emptyRows =
        page > 0 ? Math.max(0, (1 + page) * rowsPerPage - data.length) : 0;

    function stableSort(array, comparator) {
        const stabilizedThis = array.map((el, index) => [el, index]);
        stabilizedThis.sort((a, b) => {
            const order = comparator(a[0], b[0]);
            if (order !== 0) {
                return order;
            }
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    }

    function getComparator(order, orderBy) {
        return order === 'desc'
            ? (a, b) => descendingComparator(a, b, orderBy)
            : (a, b) => -descendingComparator(a, b, orderBy);
    }

    function descendingComparator(a, b, orderBy) {
        if (b[orderBy] < a[orderBy]) {
            return 1;
        }
        if (b[orderBy] > a[orderBy]) {
            return -1;
        }
        return 0;
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleChangeDense = (event) => {
        setDense(event.target.checked);
    };
    
    const generatePdf = () => {
        const doc = new jsPDF();
        const tableColumn = ["Nombre", "E-mail", "Celular", "Cant. Compras", "# Productos", "Total", "Categoria"];
        const tableRows = [];

        data.forEach(client => {
            const clientData = [
                client.name,
                client.email,
                client.phone,
                client.numBuys,
                client.totalProducts,
                client.total,
                client.category
            ];
            tableRows.push(clientData);
        });
        doc.text("Reporte de Clientes", 14, 15);
        doc.text(`Fecha inicio: ${startDate}`, 14, 25);
        doc.text(`Fecha fin: ${endDate}`, 80, 25);       
        doc.autoTable(tableColumn, tableRows, { startY: 40 });
        doc.save("reporte_clientes.pdf");
    };
    
    return (
        <Container style={{ marginTop: "10vh" }}>
            <Box sx={{ width: '100%' }}>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <Typography
                        sx={{ flex: '1 1 100%', p: 2 }}
                        variant="h5"
                        id="tableTitle"
                        component="div"
                    >
                        Informe de clientes
                    </Typography>
                    <Toolbar>
                        <Grid container spacing={2}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <Grid item xs={2}>
                                    <DatePicker
                                        format='DD/MM/YYYY'
                                        defaultValue={dayjs(startDate)}
                                        maxDate={dayjs(endDate)}
                                        onChange={(newValue) => handleDateChange(newValue, 'start')}
                                        slotProps={{ textField: { size: 'small', helperText: 'Fecha inicio' } }} />
                                </Grid>
                                <Grid item xs={2}>
                                    <DatePicker
                                        format='DD/MM/YYYY'
                                        defaultValue={dayjs(endDate)}
                                        minDate={dayjs(startDate)}
                                        onChange={(newValue) => handleDateChange(newValue, 'end')}
                                        slotProps={{ textField: { size: 'small', helperText: 'Fecha fin' } }} />
                                </Grid>
                            </LocalizationProvider>
                            <Grid item xs={2}>
                                <Button variant="outlined" onClick={e => generateReport()}>Generar</Button>
                            </Grid>
                            <Grid item xs={6}>
                                <TextField sx={{ width: '100%' }} id="clientSearch" label="Buscar cliente..."
                                    variant="outlined" size='small' onKeyUp={(e) => clientSearch(e.target.value)} />
                            </Grid>
                        </Grid>
                    </Toolbar>
                    <TableContainer>
                        <Table
                            sx={{ minWidth: 750 }}
                            aria-labelledby="tableTitle"
                            size={dense ? 'small' : 'medium'}
                            stickyHeader
                        >
                            <EnhancedTableHead
                                order={order}
                                orderBy={orderBy}
                                onRequestSort={handleRequestSort}
                            />
                            <TableBody>
                                {visibleRows.map((row, index) => {
                                    return (
                                        <TableRow
                                            hover
                                            tabIndex={-1}
                                            key={row.id}
                                        >
                                            <TableCell align="left">{row.name}</TableCell>
                                            <TableCell align="left">{row.email}</TableCell>
                                            <TableCell align="left">{row.phone}</TableCell>
                                            <TableCell align="right">{row.numBuys}</TableCell>
                                            <TableCell align="right">{row.totalProducts}</TableCell>
                                            <TableCell align="right">{row.total}</TableCell>
                                            <TableCell align="left">{row.category}</TableCell>
                                        </TableRow>
                                    );
                                })}
                                {emptyRows > 0 && (
                                    <TableRow
                                        style={{
                                            height: (dense ? 33 : 53) * emptyRows,
                                        }}
                                    >
                                        <TableCell colSpan={6} />
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={data.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        labelRowsPerPage={"Clientes por pagina"}
                    />
                </Paper>
                <Box sx={{ width: '100%' }}>
                    <FormControlLabel
                        control={<Switch checked={dense} onChange={handleChangeDense} />}
                        label="Espaciado de filas denso"
                        style={{ width: '88%' }}
                    />
                    <Button variant="outlined" onClick={generatePdf}>Generar PDF</Button>
                </Box>
            </Box>
        </Container>
    );
}

export default Reports
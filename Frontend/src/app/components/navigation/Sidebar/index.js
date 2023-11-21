import { Box, Divider, Drawer, IconButton, ListItemButton, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import Link from "next/link";
import SellIcon from '@mui/icons-material/Sell';
import PeopleIcon from '@mui/icons-material/People';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import InventoryIcon from '@mui/icons-material/Inventory';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { useRouter } from 'next/navigation'

export default function Sidebar({ open, handleDrawerState }) {
    const drawerWidth = "200px";
    const router = useRouter();

    const reportingOptions = [
        {
            optionName: "Usuarios",
            icon: ManageAccountsIcon,
            route: ""
        },
        {
            optionName: "Clientes",
            icon: PeopleIcon,
            route: "/reportes/clientes"
        },
        {
            optionName: "Ventas",
            icon: SellIcon,
            route: ""
        },
        {
            optionName: "Inventarios",
            icon: InventoryIcon,
            route: ""
        },
        {
            optionName: "Ingresos",
            icon: AttachMoneyIcon,
            route: ""
        },
    ];

    return (
        <Drawer
            variant="permanent"
            open={open}
            sx={{
                boxSizing: 'border-box', '.MuiPaper-root': { marginTop: '64px', width: `calc(${open ? drawerWidth : "60px"})` },
                flexShrink: '0', whiteSpace: 'nowrap', overflowX: 'hidden',
                transition: 'width 0.2s ease-in-out', position: 'relative',
            }}
        >
            <Box sx={{
                display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
                padding: '0.5rem'
            }}>
                <IconButton onClick={handleDrawerState}>
                    {open && <ChevronLeftIcon />}
                </IconButton>
            </Box>
            <Divider />

            {open && <Typography sx={{ margin: '0.2rem' }}>Administracion y Analisis</Typography>}
            <ListItem disablePadding sx={{ display: 'block' }}>
                {reportingOptions.map(option => {
                    return (
                        <ListItemButton
                            sx={{
                                minHeight: 48,
                                justifyContent: open ? 'initial' : 'center',
                                px: 2.5,
                            }}
                            //Use the onClick to navigate to the page
                            onClick={() => { router.push(option.route) }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 0,
                                    mr: open ? 3 : 'auto',
                                    justifyContent: 'center',
                                }}
                            >
                                <option.icon />
                            </ListItemIcon>
                            <ListItemText sx={{ opacity: open ? 1 : 0 }} >{option.optionName}</ListItemText>
                        </ListItemButton>
                    );
                })}
            </ListItem>
            <Divider />
        </Drawer>
    );
}
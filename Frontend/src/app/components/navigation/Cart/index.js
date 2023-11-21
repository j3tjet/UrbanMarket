import { Badge, IconButton, Tooltip } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import Link from 'next/link';
export default function Cart({ itemCount = 1 }) {
    return (
        <IconButton>
            <Tooltip title="Carrito" arrow>
                <Badge badgeContent={itemCount} color="secondary">
                    {/* <Link href="/cart"> */}
                    <ShoppingCartIcon sx={{ color: 'white' }} />
                    {/* </Link> */}
                </Badge>
            </Tooltip>
        </IconButton>
    );
};

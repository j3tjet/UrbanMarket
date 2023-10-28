import React from 'react';
import { Badge, Tooltip } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Link from 'next/link';

const CartButton = ({ itemCount }) => {
    return (
        <Tooltip title="shopping cart" arrow>
            <Badge badgeContent={itemCount} color="secondary">
                <Link href="/cart">
                    <ShoppingCartIcon />
                </Link>
            </Badge>
        </Tooltip>
    );
};

export default CartButton;
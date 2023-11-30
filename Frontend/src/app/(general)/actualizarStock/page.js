'use client'

import React, { useState } from 'react';
import { Button } from '@mui/material';
import StockUpdateModal from './StockUpdateModal'; // Asegúrate de importar el componente del modal desde la ubicación correcta

const ProductDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleStockUpdate = (updatedData) => {
    // Aquí puedes manejar la lógica para enviar los datos actualizados al servidor
    console.log('Datos actualizados:', updatedData);

    // Puedes realizar acciones adicionales aquí, como recargar la información del producto, etc.

    // Cierra el modal después de la actualización
    closeModal();
  };

  return (
    <div>
      <h1>Detalles del Producto</h1>
      {/* Botón para abrir el modal */}
      <Button variant="outlined" onClick={openModal}>
        Actualizar Stock
      </Button>

      {/* Modal de actualización de stock */}
      <StockUpdateModal open={isModalOpen} onClose={closeModal} onUpdate={handleStockUpdate}  />
    </div>
  );
};

export default ProductDetails;
import React from 'react'
import './datosCupon.css'

const DatosCupon = ({isOpen,onClose}) => {
  return (
    <div className='modalContenedor' style={{display: isOpen ? 'grid':'none'}}>
        <div className='modal'>
                <div className='contenedorDatos'>
                    <h2>Mostramos datos del cupon</h2>
                    <p>Descripción: </p>
                    <p>Categoria:</p>
                    <p>Marca: </p>
                    <p>Tipo de descuento: </p>
                    <p>Límite de precio:</p>
                    <p>Validez:</p>
                    <p>Tipo de promoción:</p>
                    <p>Código de cupon:</p>
                    <h3>¿Esta seguro de eliminar esta promocion?</h3>
                </div>
                <div className='contenedorBotones'>
                    <button className='buttonC' onClick={onClose} >Si</button>
                    <button className='buttonC' onClick={onClose} >No</button>
                </div>
        </div>
    </div>
  )
}

export default DatosCupon

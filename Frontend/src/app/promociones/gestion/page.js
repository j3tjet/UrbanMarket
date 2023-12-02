'use client'
import React, { useState, useEffect } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import SvgIcon from '@mui/material/SvgIcon';
import { Container } from '@mui/system';
import TextField from '@mui/material/TextField';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton  from '@mui/material/IconButton';
import  Typography from  '@mui/material/Typography';
import DatosCupon from './DatosCupon';
import axiosInterceptorInstance from '@/app/axios/interceptor';
import { ENDPOINTS } from '@/app/constants/endpoints';
ENDPOINTS
import  Select  from '@mui/material/Select';
import { MenuItem } from '@mui/material';
import TablePagination from '@mui/material/TablePagination';

  
  const TableFilter = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchName, setSearchName] = useState('');
  const router = useRouter();
  const [mostrar,setMostrar] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };  
  const[id,setIde]=useState(0);

  const abrirCerrarModal = (id) => {
    setIde(id);
    setMostrar(!mostrar);
  }
  const handleEditPromotion = (id) => {
    router.push(`/general/marketing/editPromotion?id=${id}`);
  };
  
 
  
  const fetchData = async () => {
    try {
      
      const response = await axiosInterceptorInstance.get(ENDPOINTS.discounts);
      setData(response.data);
      setFilteredData(response.data);
    } catch (error) {
      console.error('Error al obtener datos:', error);
    }
  };
  useEffect(() => {
    

    fetchData();
  }, []);
 

  const handleSearch = () => {
    
    const filtered = data.filter(item =>{if (searchTerm === 'cupón') {
                          return item.cupon === 1;
                          } else if (searchTerm === 'descuento') {
                          return item.discount === 1;
                          } else {
                          return true; 
                         
    }
  
    });
   
   setFilteredData(filtered);
  };
  const handleOptionChange = (event) => {
    setSearchTerm(event.target.value);
    console.log('Opción seleccionada:', event.target.value);
  };
  const handleSearchName = () => {
    
    const filtered = data.filter(item =>
    item.name.toLowerCase().includes(searchName.toLowerCase())
    );
    setFilteredData(filtered);
  };
  
  
  return (
    
   <>

    <Typography variant="h4" component="h1" align='center'>
        Gestionar Promoción
    </Typography>
    
      <Container fixed >
          <Container fixed sx={{ height:"20px"}}></Container>
         
          <Stack direction="row" spacing={2} alignItems="center" alignContent={'center'}>
               <Typography variant="String"  align='center'>
                    Tipo de Promoción
               </Typography>
                
              <Select style={{ height: '50px',width:"300px" }}
                  value={searchTerm} 
                  onChange={handleOptionChange }
                >
                <MenuItem value="cupón">cupón</MenuItem>
                <MenuItem value="descuento">descuento</MenuItem>
               </Select>
      
              <IconButton onClick={() =>  handleSearch()}>
                  <SvgIcon><path  fill="#0000FF"d="M18.125,15.804l-4.038-4.037c0.675-1.079,1.012-2.308,1.01-3.534C15.089,4.62,12.199,1.75,8.584,1.75C4.815,1.75,1.982,4.726,2,8.286c0.021,3.577,2.908,6.549,6.578,6.549c1.241,0,2.417-0.347,3.44-0.985l4.032,4.026c0.167,0.166,0.43,0.166,0.596,0l1.479-1.478C18.292,16.234,18.292,15.968,18.125,15.804 M8.578,13.99c-3.198,0-5.716-2.593-5.733-5.71c-0.017-3.084,2.438-5.686,5.74-5.686c3.197,0,5.625,2.493,5.64,5.624C14.242,11.548,11.621,13.99,8.578,13.99 M16.349,16.981l-3.637-3.635c0.131-0.11,0.721-0.695,0.876-0.884l3.642,3.639L16.349,16.981z"></path></SvgIcon>
              </IconButton>
                 
              <Typography variant="String"  align='center'>
                   Nombre de la promoción
              </Typography>
                 
              <TextField
                     
                        label="promocion"
                        variant="outlined"
                        value={searchName}
                        sx={{ width: 300,height: '50px' }}s
                        onChange={(e) => setSearchName(e.target.value)}
                        onClick={() => {
                          handleSearchName();
        
                                }}
                  />
                   
              <IconButton onClick={() =>   handleSearchName()}>
                <SvgIcon><path  fill="#0000FF"d="M18.125,15.804l-4.038-4.037c0.675-1.079,1.012-2.308,1.01-3.534C15.089,4.62,12.199,1.75,8.584,1.75C4.815,1.75,1.982,4.726,2,8.286c0.021,3.577,2.908,6.549,6.578,6.549c1.241,0,2.417-0.347,3.44-0.985l4.032,4.026c0.167,0.166,0.43,0.166,0.596,0l1.479-1.478C18.292,16.234,18.292,15.968,18.125,15.804 M8.578,13.99c-3.198,0-5.716-2.593-5.733-5.71c-0.017-3.084,2.438-5.686,5.74-5.686c3.197,0,5.625,2.493,5.64,5.624C14.242,11.548,11.621,13.99,8.578,13.99 M16.349,16.981l-3.637-3.635c0.131-0.11,0.721-0.695,0.876-0.884l3.642,3.639L16.349,16.981z"></path>
                </SvgIcon>
             </IconButton>
                  
              <Button  style={{ backgroundColor: 'blue', color: 'white'}} onClick={() => router.push('/general/marketing/crearPromocion')}> 
                          Añadir
              </Button>
        
        </Stack> 
  
        <Container fixed sx={{ height:"30px"}}></Container> 
         
      
   
                      
     
<TableContainer  sx={{ border: 1,maxHeight: 400, overflowY: 'auto' }}  component={Paper}>
      <Table sx={{ minWidth: 650,fontSize: 5}} stickyHeader aria-label="sticky table" >
        <TableHead >
          <TableRow   >
            <TableCell  align="center"   >id</TableCell>
            <TableCell align="center">Nombre </TableCell>
            <TableCell align="center">Descripción</TableCell>
            <TableCell align="center">Tipo de Promoción</TableCell>
            <TableCell align="center">Productos</TableCell>
            <TableCell  align="center">acciones</TableCell>     
          </TableRow>
        </TableHead >
        <TableBody >
          {filteredData.map((row) => (
            <TableRow
              key={row.id}
           
             
            >
              <TableCell component="th" scope="row">
                {row.id}
              </TableCell>
              <TableCell align="center" 
                    >{row.name}</TableCell>
              <TableCell align="center">{row.description }</TableCell>
              <TableCell align="center">{row.cupon===1?("cupón"):("descuento")}</TableCell>
              <TableCell align="center">
                    <IconButton   onClick={() => abrirCerrarModal(row.id)}>
                    <SvgIcon color="action"><path  fill="#0000FF"  d="M13.388,9.624h-3.011v-3.01c0-0.208-0.168-0.377-0.376-0.377S9.624,6.405,9.624,6.613v3.01H6.613c-0.208,0-0.376,0.168-0.376,0.376s0.168,0.376,0.376,0.376h3.011v3.01c0,0.208,0.168,0.378,0.376,0.378s0.376-0.17,0.376-0.378v-3.01h3.011c0.207,0,0.377-0.168,0.377-0.376S13.595,9.624,13.388,9.624z M10,1.344c-4.781,0-8.656,3.875-8.656,8.656c0,4.781,3.875,8.656,8.656,8.656c4.781,0,8.656-3.875,8.656-8.656C18.656,5.219,14.781,1.344,10,1.344z M10,17.903c-4.365,0-7.904-3.538-7.904-7.903S5.635,2.096,10,2.096S17.903,5.635,17.903,10S14.365,17.903,10,17.903z"></path>
                    </SvgIcon>
                    </IconButton>
               </TableCell>
              
              <TableCell aling="center">
           
               <Stack direction="row" spacing={1} alignItems="raight" alignContent={'center'}>
                  
               <Button style={{ backgroundColor: 'blue', color: 'white'}}onClick={() => handleEditPromotion(row.id)} >
                  <SvgIcon>
                      <path fill="#FFFFFF"  d="M19.404,6.65l-5.998-5.996c-0.292-0.292-0.765-0.292-1.056,0l-2.22,2.22l-8.311,8.313l-0.003,0.001v0.003l-0.161,0.161c-0.114,0.112-0.187,0.258-0.21,0.417l-1.059,7.051c-0.035,0.233,0.044,0.47,0.21,0.639c0.143,0.14,0.333,0.219,0.528,0.219c0.038,0,0.073-0.003,0.111-0.009l7.054-1.055c0.158-0.025,0.306-0.098,0.417-0.211l8.478-8.476l2.22-2.22C19.695,7.414,19.695,6.941,19.404,6.65z M8.341,16.656l-0.989-0.99l7.258-7.258l0.989,0.99L8.341,16.656z M2.332,15.919l0.411-2.748l4.143,4.143l-2.748,0.41L2.332,15.919z M13.554,7.351L6.296,14.61l-0.849-0.848l7.259-7.258l0.423,0.424L13.554,7.351zM10.658,4.457l0.992,0.99l-7.259,7.258L3.4,11.715L10.658,4.457z M16.656,8.342l-1.517-1.517V6.823h-0.003l-0.951-0.951l-2.471-2.471l1.164-1.164l4.942,4.94L16.656,8.342z"></path></SvgIcon>
               </Button>
               <Button style={{ backgroundColor: 'red', color: 'white'}}  onClick={() => abrirCerrarModal(row.id)}> 
                    
                  <SvgIcon><path  fill="#FFFFFF"d="M17.114,3.923h-4.589V2.427c0-0.252-0.207-0.459-0.46-0.459H7.935c-0.252,0-0.459,0.207-0.459,0.459v1.496h-4.59c-0.252,0-0.459,0.205-0.459,0.459c0,0.252,0.207,0.459,0.459,0.459h1.51v12.732c0,0.252,0.207,0.459,0.459,0.459h10.29c0.254,0,0.459-0.207,0.459-0.459V4.841h1.511c0.252,0,0.459-0.207,0.459-0.459C17.573,4.127,17.366,3.923,17.114,3.923M8.394,2.886h3.214v0.918H8.394V2.886z M14.686,17.114H5.314V4.841h9.372V17.114z M12.525,7.306v7.344c0,0.252-0.207,0.459-0.46,0.459s-0.458-0.207-0.458-0.459V7.306c0-0.254,0.205-0.459,0.458-0.459S12.525,7.051,12.525,7.306M8.394,7.306v7.344c0,0.252-0.207,0.459-0.459,0.459s-0.459-0.207-0.459-0.459V7.306c0-0.254,0.207-0.459,0.459-0.459S8.394,7.051,8.394,7.306" ></path></SvgIcon>
                        
                   </Button>
                  
               </Stack>
             

               </TableCell>
             


            </TableRow>
          ))}
                            

        </TableBody>
        
      </Table>
    </TableContainer>
    <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
          <DatosCupon isOpen={mostrar} onClose={abrirCerrarModal} id={id} />
          { /*<AddProducts isOpen={mostrar} onClose={abrirCerrarModal} id={id} />*/ }
    </Container>
   
  
    </>
  );
};

export default TableFilter;

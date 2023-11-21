'use client'
import { 
   TableContainer,
   Table,
   TableHead,
   TableBody,
   TableRow,
   TableCell,
   Select,
   MenuItem,
   Stack,
   Typography,
   Container,
 } from "@mui/material";
 import axiosInterceptorInstance from "@/app/axios/interceptor";
import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/app/constants/endpoints";

function EconomicReport(){
   const [data, setData] = useState([]);
   const [availableYears, setAvailableYears] = useState([]);
   const [yearSelected, setYearSelected] = useState();
   const [typeReport, setTypeReport] = useState('month');
   const getData = async (params={}) =>{
         const res =  await axiosInterceptorInstance.get(ENDPOINTS.economicReport,{params:params});
         if(res.status === 200){
            console.log(res.data.data);
            setData(res.data.data);
         }
   }
   const getAvailableYears = async () =>{
      const res = await axiosInterceptorInstance.get(ENDPOINTS.ordersYear);
      if(res.status === 200){
         setAvailableYears(res.data.data);
         setYearSelected(res.data.data[0].year);
      }
   }

   useEffect(() => {
      getAvailableYears();
   }, [])


   useEffect(() => {
      yearSelected && getData({year:yearSelected,typeReport:typeReport});
   }, [yearSelected,typeReport])
   
   return(
   <>
   <Container maxWidth={'lg'}>
   <Stack spacing={5}>
      <Typography variant="h4">Reporte de Ingresos</Typography>
      <Stack direction={'row'} spacing={3}>
         <Select label='Tipo de informe' defaultValue={'month'} onChange={(e)=>setTypeReport(e.target.value)}>
            <MenuItem value={'month'} >{'Mensual'}</MenuItem>
            <MenuItem value={'year'} >{'Anual'}</MenuItem>
         </Select>
         {
            (availableYears.length >0) &&
            <Select defaultValue={availableYears[0].year} onChange={(e)=>setYearSelected(e.target.value)} disabled={typeReport === 'year'}>
            {
               availableYears.map((year,index)=>(
                  <MenuItem key={index} value={year.year}>
                     {year.year}
                  </MenuItem>
               ))
            }
            </Select>
         }
      </Stack>
      <TableContainer >
         <Table>
            <TableHead>
               <TableRow>
                  <TableCell>
                     {typeReport==='month'?'Mes':'Año'}
                  </TableCell>
                  <TableCell>
                     {'Subtotal'}
                  </TableCell>
               </TableRow>
            </TableHead>
            <TableBody>
               {
                  data.map((element,index)=>(
                     <TableRow key={index}>
                        <TableCell>{typeReport==='month'?element.month:element.year}</TableCell>
                        <TableCell>{element.total}</TableCell>
                     </TableRow>
                  ))
               }

            </TableBody>
         </Table>
      </TableContainer>
   </Stack>
   </Container>
   </>
   )
}
export default EconomicReport;

import ReactApexChart from 'react-apexcharts';
import { MONTHS } from '../constants/months';
import { cyan } from '@mui/material/colors';
const ChartReport = () => {
   console.log(MONTHS);

   const data = [
      {
         name: 'Códigos generados',
         type: 'area',
         data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
      },
   ];
   const chartOptions = {
      chart: {
         type: 'line',
         zoom: {
            enabled: false,
         },
      },
      dataLabels: {
         enabled: true,
         style: {
            colors: [cyan[600]],
            opacity: 0.6,
         },
      },
      stroke: {
         curve: 'smooth',
         colors: [cyan[600]],
      },
      fill: {
         type: 'solid',
         opacity: [0.35, 1],
         colors: [cyan[300], 'transparent'],
      },
      grid: {
         row: {
            colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
            opacity: 0.5,
         },
      },
      xaxis: {
         categories: MONTHS
      },
      noData: {
         text: 'No hay datos para mostrar.',
         align: 'center',
         verticalAlign: 'middle',
         offsetX: 0,
         offsetY: 0,
         style: {
            color: '#547290',
            fontSize: '16px',
            // fontFamily: 'Helvetica',
         },
      },
   };
  return (
    <div  style={{width:'100%'}}>
      <ReactApexChart options={chartOptions} series={data} height={'auto'}/>
    </div>
  )
}

export default ChartReport
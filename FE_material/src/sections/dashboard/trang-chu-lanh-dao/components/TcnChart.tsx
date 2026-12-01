import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { COLORS } from '../constants';
import { baseOptions } from './chart-options';

// ----------------------------------------------------------------------
// Wrapper ApexCharts cho màn hình: tắt toolbar/animation, font, trục, tooltip
// và hiệu ứng hover giống ExtJS (cursor zoom-in, phần tử mờ opacity .6)
// ----------------------------------------------------------------------

type Props = {
  type: 'bar' | 'line' | 'area' | 'donut';
  series: ApexOptions['series'];
  options: ApexOptions;
  height: number;
  sx?: SxProps<Theme>;
};

export default function TcnChart({ type, series, options, height, sx }: Props) {
  return (
    <Box
      sx={[
        {
          width: '100%',
          '& .apexcharts-bar-area, & .apexcharts-pie-area, & .apexcharts-marker, & .apexcharts-series path':
            { cursor: 'zoom-in' },
          '& .apexcharts-bar-area:hover, & .apexcharts-pie-area:hover, & .apexcharts-marker:hover': {
            opacity: 0.6,
          },
          '& .apexcharts-tooltip': {
            border: `1px solid ${COLORS.border} !important`,
            borderRadius: '6px',
            boxShadow: '0 4px 12px rgba(15,23,42,.12) !important',
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <ReactApexChart type={type} series={series} options={baseOptions(options)} height={height} width="100%" />
    </Box>
  );
}

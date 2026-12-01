import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import Box from '@mui/material/Box';
import { BIEN_DONG_LINE_COLOR, CAP_DON_VI_CONFIG, COLORS } from '../constants';
import type { BienDongItem } from '../types';
import { fmt } from '../utils';
import TcnCard, { CARD_BODY_HEIGHT } from './TcnCard';
import TcnChart from './TcnChart';
import { CATEGORY_LABEL_STYLE, tooltipHtml } from './chart-options';

// ----------------------------------------------------------------------
// Biểu đồ 2: Biến động số lượng hồ sơ theo đơn vị (cột chồng Xã/Tỉnh/Cục + đường tổng)
// ----------------------------------------------------------------------

const LEGEND_HEIGHT = 34;

/** Thứ tự từ dưới lên: Xã, Tỉnh, Cục */
const STACK = [
  { key: 'xa', label: 'Cấp Xã', color: CAP_DON_VI_CONFIG.XA.mau },
  { key: 'tinh', label: 'Cấp tỉnh', color: CAP_DON_VI_CONFIG.TINH.mau },
  { key: 'cuc', label: 'Cấp Cục', color: CAP_DON_VI_CONFIG.CUC.mau },
] as const;

type Props = {
  data: BienDongItem[];
  onSelect: (item: BienDongItem) => void;
  sx?: object;
};

export default function BienDongChart({ data, onSelect, sx }: Props) {
  const { series, options } = useMemo(() => {
    const tong = data.map((d) => d.cuc + d.tinh + d.xa);
    const last = data.length - 1;
    const pick = (i: number) => {
      const item = data[i];
      if (item) onSelect(item);
    };

    const opts: ApexOptions = {
      chart: {
        stacked: true,
        stackOnlyBar: true,
        events: {
          dataPointSelection: (_e, _ctx, cfg) => pick(cfg?.dataPointIndex ?? -1),
          markerClick: (_e, _ctx, cfg) => pick(cfg?.dataPointIndex ?? -1),
        },
      },
      colors: [...STACK.map((s) => s.color), BIEN_DONG_LINE_COLOR],
      plotOptions: { bar: { columnWidth: '60%', borderRadius: 3, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      stroke: { width: [1, 1, 1, 2.5], colors: ['#fff', '#fff', '#fff', BIEN_DONG_LINE_COLOR], curve: 'straight' },
      markers: {
        size: [0, 0, 0, 4],
        colors: [BIEN_DONG_LINE_COLOR],
        strokeColors: '#fff',
        strokeWidth: 1.5,
        hover: { sizeOffset: 1 },
      },
      dataLabels: {
        enabled: true,
        enabledOnSeries: [3],
        formatter: (v: string | number | number[], o?: { dataPointIndex: number }) => (o?.dataPointIndex === last && typeof v === "number" ? fmt(v) : ''),
        offsetY: -8,
        background: { enabled: false },
        style: { fontSize: '12px', fontWeight: 700, colors: ['#c2410c'] },
      },
      xaxis: {
        categories: data.map((d) => d.name),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { rotate: 0, hideOverlappingLabels: true, style: CATEGORY_LABEL_STYLE },
        tooltip: { enabled: false },
      },
      grid: { padding: { top: 10, right: 15, bottom: 0, left: 16 } },
      tooltip: {
        shared: false,
        intersect: true,
        custom: ({ seriesIndex, dataPointIndex }: { seriesIndex: number; dataPointIndex: number }) => {
          const d = data[dataPointIndex];
          if (seriesIndex === 3) return tooltipHtml(`${d.nameHover} — Tổng: ${fmt(tong[dataPointIndex])} hồ sơ`);
          const s = STACK[seriesIndex];
          return tooltipHtml(`${d.nameHover} — ${s.label}: ${fmt(d[s.key])} hồ sơ`);
        },
      },
    };

    const ser = [
      ...STACK.map((s) => ({ name: s.label, type: 'bar', data: data.map((d) => d[s.key]) })),
      { name: 'Số hồ sơ', type: 'line', data: tong },
    ];
    return { series: ser, options: opts };
  }, [data, onSelect]);

  return (
    <TcnCard title="Biến động số lượng hồ sơ theo đơn vị" icon="barChart" tone="blue" sx={sx}>
      <TcnChart type="line" series={series} options={options} height={CARD_BODY_HEIGHT - LEGEND_HEIGHT} />
      <Legend />
    </TcnCard>
  );
}

/** Legend tự dựng dưới chart: Cấp Cục · Cấp tỉnh · Cấp Xã · Số hồ sơ */
function Legend() {
  const item = { display: 'flex', alignItems: 'center', gap: '6px' };
  return (
    <Box
      sx={{
        height: LEGEND_HEIGHT,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        p: '6px 0 10px',
        fontSize: 12,
        fontWeight: 600,
        color: COLORS.text,
      }}
    >
      {[...STACK].reverse().map((s) => (
        <Box key={s.key} sx={item}>
          <Box sx={{ width: 9, height: 9, borderRadius: '2px', bgcolor: s.color }} />
          {s.label}
        </Box>
      ))}
      <Box sx={item}>
        <Box sx={{ position: 'relative', width: 14, height: 2, bgcolor: BIEN_DONG_LINE_COLOR }}>
          <Box
            sx={{
              position: 'absolute',
              left: 4,
              top: -3,
              width: 6,
              height: 6,
              borderRadius: '50%',
              bgcolor: BIEN_DONG_LINE_COLOR,
              border: '1px solid #fff',
              boxSizing: 'border-box',
            }}
          />
        </Box>
        Số hồ sơ
      </Box>
    </Box>
  );
}

import { useMemo, useState } from 'react';
import type { ApexOptions } from 'apexcharts';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { DIEN_BIEN_COLORS } from '../constants';
import type { DienBienItem } from '../types';
import { fmt } from '../utils';
import TcnCard, { CARD_BODY_HEIGHT } from './TcnCard';
import TcnChart from './TcnChart';
import { CATEGORY_LABEL_STYLE, tooltipHtml } from './chart-options';

// ----------------------------------------------------------------------
// Biểu đồ 4: Diễn biến mở mới và kết thúc hồ sơ (area 2 đường + nút bật/tắt)
// ----------------------------------------------------------------------

const SERIES = [
  { key: 'moMoi', label: 'Mở mới', color: DIEN_BIEN_COLORS.moMoi },
  { key: 'ketThuc', label: 'Kết thúc', color: DIEN_BIEN_COLORS.ketThuc },
] as const;

type Key = (typeof SERIES)[number]['key'];

type Props = {
  data: DienBienItem[];
  onSelect: (item: DienBienItem) => void;
  sx?: object;
};

export default function DienBienChart({ data, onSelect, sx }: Props) {
  const [visible, setVisible] = useState<Record<Key, boolean>>({ moMoi: true, ketThuc: true });

  const { shown, series, options } = useMemo(() => {
    const shown = SERIES.filter((s) => visible[s.key]);
    const opts: ApexOptions = {
      chart: {
        events: {
          markerClick: (_e, _ctx, cfg) => {
            const item = data[cfg?.dataPointIndex ?? -1];
            if (item) onSelect(item);
          },
        },
      },
      colors: shown.map((s) => s.color),
      stroke: { width: 2.5, curve: 'straight' },
      markers: { size: 3, strokeColors: '#fff', strokeWidth: 1, hover: { sizeOffset: 1 } },
      fill: {
        type: 'gradient',
        gradient: { shadeIntensity: 0, opacityFrom: 0.22, opacityTo: 0, stops: [0, 100] },
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: data.map((d) => d.name),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { rotate: 0, hideOverlappingLabels: true, style: CATEGORY_LABEL_STYLE },
        tooltip: { enabled: false },
      },
      grid: { padding: { top: 0, right: 16, bottom: 0, left: 16 } },
      tooltip: {
        shared: false,
        intersect: true,
        custom: ({ seriesIndex, dataPointIndex }: { seriesIndex: number; dataPointIndex: number }) => {
          const d = data[dataPointIndex];
          const s = shown[seriesIndex];
          return tooltipHtml(`${d.nameHover} — ${s.label}: ${fmt(d[s.key])} hồ sơ`);
        },
      },
    };
    return {
      shown,
      series: shown.map((s) => ({ name: s.label, data: data.map((d) => d[s.key]) })),
      options: opts,
    };
  }, [data, onSelect, visible]);

  const toggles = (
    <Box sx={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
      {SERIES.map((s, i) => (
        <ButtonBase
          key={s.key}
          onClick={() => setVisible((v) => ({ ...v, [s.key]: !v[s.key] }))}
          sx={{
            ml: i ? '4px' : 0,
            px: '6px',
            py: '2px',
            borderRadius: '4px',
            fontSize: 14,
            fontWeight: 500,
            color: s.color,
            opacity: visible[s.key] ? 1 : 0.45,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'inherit',
          }}
        >
          <Box sx={{ width: 12, height: 3, borderRadius: '2px', bgcolor: s.color }} />
          {s.label}
        </ButtonBase>
      ))}
    </Box>
  );

  return (
    <TcnCard title="Diễn biến mở mới và kết thúc hồ sơ" icon="trend" tone="green" action={toggles} sx={sx}>
      <Box sx={{ pt: '12px' }}>
        <TcnChart
          key={shown.map((s) => s.key).join('-')}
          type="area"
          series={series}
          options={options}
          height={CARD_BODY_HEIGHT - 22}
        />
      </Box>
    </TcnCard>
  );
}

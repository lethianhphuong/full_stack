import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { COLORS, LOAI_HO_SO_CONFIG, LOAI_HO_SO_DEFAULT_COLOR } from '../constants';
import type { LoaiHoSoItem } from '../types';
import { fmt, niceMax } from '../utils';
import TcnCard, { CARD_BODY_HEIGHT } from './TcnCard';
import TcnChart from './TcnChart';
import { AXIS_LABEL_STYLE, tooltipHtml } from './chart-options';

// ----------------------------------------------------------------------
// Biểu đồ 1: Loại hồ sơ (cột dọc, mỗi cột một màu)
// ----------------------------------------------------------------------

type Props = {
  data: LoaiHoSoItem[];
  onSelect: (item: LoaiHoSoItem) => void;
  sx?: object;
};

export default function LoaiHoSoChart({ data, onSelect, sx }: Props) {
  const { series, options } = useMemo(() => {
    const colors = data.map((d) => LOAI_HO_SO_CONFIG[d.code]?.hex ?? LOAI_HO_SO_DEFAULT_COLOR);
    const max = Math.max(0, ...data.map((d) => d.val));

    const opts: ApexOptions = {
      chart: {
        events: {
          dataPointSelection: (_e, _ctx, cfg) => {
            const item = data[cfg?.dataPointIndex ?? -1];
            if (item) onSelect(item);
          },
        },
      },
      colors,
      plotOptions: {
        bar: {
          distributed: true,
          columnWidth: '42%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          dataLabels: { position: 'top' },
        },
      },
      dataLabels: {
        enabled: true,
        offsetY: -20,
        formatter: (v: number) => fmt(v),
        style: { fontSize: '12px', fontWeight: 700, colors: [COLORS.text] },
      },
      xaxis: {
        categories: data.map((d) => d.name),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          rotate: -30,
          rotateAlways: true,
          hideOverlappingLabels: false,
          trim: false,
          style: { colors: COLORS.text, fontSize: '10.5px', fontWeight: 600 },
        },
        tooltip: { enabled: false },
      },
      yaxis: {
        min: 0,
        max: niceMax(max, 0.75),
        tickAmount: 4,
        labels: { style: AXIS_LABEL_STYLE, formatter: (v: number) => fmt(Math.round(v)) },
      },
      grid: { padding: { top: 0, right: 10, bottom: 0, left: 6 } },
      tooltip: {
        custom: ({ dataPointIndex }: { dataPointIndex: number }) => {
          const d = data[dataPointIndex];
          const ten = LOAI_HO_SO_CONFIG[d.code]?.tenDayDu ?? d.name;
          return tooltipHtml(`${ten}: ${fmt(d.val)} hồ sơ`);
        },
      },
    };
    return { series: [{ name: 'Số hồ sơ', data: data.map((d) => d.val) }], options: opts };
  }, [data, onSelect]);

  return (
    <TcnCard title="Loại hồ sơ" icon="barChart" tone="blue" sx={sx}>
      <TcnChart type="bar" series={series} options={options} height={CARD_BODY_HEIGHT} />
    </TcnCard>
  );
}

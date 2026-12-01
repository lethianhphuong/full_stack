import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { COLORS } from '../constants';
import type { LoaiDoiTuongItem } from '../types';
import { fmt, heLucLuongColor, niceMax } from '../utils';
import TcnCard, { CARD_BODY_HEIGHT } from './TcnCard';
import TcnChart from './TcnChart';
import { AXIS_LABEL_STYLE, CATEGORY_LABEL_STYLE, tooltipHtml } from './chart-options';

// ----------------------------------------------------------------------
// Biểu đồ 5: Cơ cấu theo hệ lực lượng (cột ngang, phần tử đầu nằm trên cùng)
// ----------------------------------------------------------------------

type Props = {
  data: LoaiDoiTuongItem[];
  onSelect: (item: LoaiDoiTuongItem) => void;
  sx?: object;
};

export default function HeLucLuongChart({ data, onSelect, sx }: Props) {
  const { series, options } = useMemo(() => {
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
      colors: data.map((d, i) => heLucLuongColor(d.code, i)),
      plotOptions: {
        bar: {
          horizontal: true,
          distributed: true,
          barHeight: data.length > 8 ? '62%' : '45%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
          dataLabels: { position: 'top' },
        },
      },
      dataLabels: {
        enabled: true,
        offsetX: 26,
        formatter: (v: number) => fmt(v),
        style: { fontSize: '12px', fontWeight: 700, colors: [COLORS.text] },
      },
      xaxis: {
        categories: data.map((d) => d.name),
        min: 0,
        max: niceMax(max, 0.6),
        tickAmount: 4,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: AXIS_LABEL_STYLE, formatter: (v: string) => fmt(Math.round(Number(v))) },
      },
      yaxis: { labels: { style: CATEGORY_LABEL_STYLE, maxWidth: 110 } },
      grid: {
        xaxis: { lines: { show: true } },
        yaxis: { lines: { show: false } },
        padding: { top: 0, right: 16, bottom: 4, left: 10 },
      },
      tooltip: {
        custom: ({ dataPointIndex }: { dataPointIndex: number }) => {
          const d = data[dataPointIndex];
          return tooltipHtml(`${d.name}: ${fmt(d.val)} đối tượng`);
        },
      },
    };
    return { series: [{ name: 'Số đối tượng', data: data.map((d) => d.val) }], options: opts };
  }, [data, onSelect]);

  return (
    <TcnCard title="Cơ cấu theo hệ lực lượng" icon="barChart2" tone="blue" sx={sx}>
      <TcnChart type="bar" series={series} options={options} height={CARD_BODY_HEIGHT} />
    </TcnCard>
  );
}

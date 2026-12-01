import { useMemo, useState } from 'react';
import type { ApexOptions } from 'apexcharts';
import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import { CAP_DON_VI_CONFIG, COLORS } from '../constants';
import type { CapDonVi, CoCauDonViItem } from '../types';
import { fmt } from '../utils';
import TcnCard, { CARD_BODY_HEIGHT } from './TcnCard';
import TcnChart from './TcnChart';
import { tooltipHtml } from './chart-options';

// ----------------------------------------------------------------------
// Biểu đồ 3: Cơ cấu hồ sơ theo loại đơn vị (donut + danh sách, hover đồng bộ 2 chiều)
// ----------------------------------------------------------------------

type Row = { code: CapDonVi; name: string; mau: string; soLuong: number; tyLe: number };

type Props = {
  data: CoCauDonViItem[];
  onSelect: (code: CapDonVi, name: string) => void;
  sx?: object;
};

const pct = (n: number) => String(n).replace('.', ',');

export default function CoCauDonViChart({ data, onSelect, sx }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const [hoverFromList, setHoverFromList] = useState(false);

  const rows: Row[] = useMemo(() => {
    const total = data.reduce((s, d) => s + d.val, 0) || 1;
    return data.map((d) => {
      const cfg = CAP_DON_VI_CONFIG[d.capDonVi] ?? { name: d.capDonVi, mau: '#94a3b8' };
      return {
        code: d.capDonVi,
        name: cfg.name,
        mau: cfg.mau,
        soLuong: d.val,
        tyLe: Math.round((d.val / total) * 1000) / 10,
      };
    });
  }, [data]);

  const options = useMemo<ApexOptions>(
    () => ({
      chart: {
        events: {
          dataPointSelection: (_e, _ctx, cfg) => {
            const r = rows[cfg?.dataPointIndex ?? -1];
            if (r) onSelect(r.code, r.name);
          },
          dataPointMouseEnter: (_e, _ctx, cfg) => {
            setHoverFromList(false);
            setHover(cfg?.dataPointIndex ?? -1);
          },
          dataPointMouseLeave: () => setHover(null),
        },
      },
      labels: rows.map((r) => r.name),
      colors: rows.map((r) => r.mau),
      stroke: { width: 1.5, colors: ['#fff'] },
      plotOptions: {
        pie: {
          expandOnClick: false,
          customScale: 0.95,
          donut: { size: '60%', labels: { show: false } },
          dataLabels: { minAngleToShowLabel: 0 },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (_v: string | number | number[], o?: { seriesIndex: number }) => {
          const r = o ? rows[o.seriesIndex] : undefined;
          return r && r.tyLe >= 7 ? `${pct(r.tyLe)}%` : '';
        },
        style: { fontSize: '12px', fontWeight: 700, colors: ['#fff'] },
        dropShadow: { enabled: false },
      },
      tooltip: {
        custom: ({ seriesIndex }: { seriesIndex: number }) => {
          const r = rows[seriesIndex];
          return tooltipHtml(`${r.name}: ${fmt(r.soLuong)} hồ sơ (${pct(r.tyLe)}%)`);
        },
      },
    }),
    [rows, onSelect]
  );

  const series = useMemo(() => rows.map((r) => r.soLuong), [rows]);

  return (
    <TcnCard title="Cơ cấu hồ sơ theo loại đơn vị" icon="pie" tone="blue" sx={sx} bodySx={{ display: 'flex' }}>
      <Box
        sx={{
          flex: 0.85,
          minWidth: 0,
          minHeight: 185,
          display: 'flex',
          alignItems: 'center',
          p: '10px',
          // Hover item trong danh sách -> lát donut tương ứng mờ đi
          ...(hover !== null && hoverFromList
            ? { [`& .apexcharts-pie-slice-${hover}`]: { opacity: 0.6 } }
            : {}),
        }}
      >
        <TcnChart type="donut" series={series} options={options} height={CARD_BODY_HEIGHT - 20} />
      </Box>

      <Box
        sx={{
          flex: 1.3,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '6px',
          p: '0 8px 0 2px',
        }}
      >
        {rows.map((r, i) => {
          const active = hover === i;
          return (
            <Box
              key={r.code}
              onMouseEnter={() => {
                setHoverFromList(true);
                setHover(i);
              }}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect(r.code, r.name)}
              title={`${r.name}: ${fmt(r.soLuong)} hồ sơ (${pct(r.tyLe)}%)`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                p: '6px 8px',
                borderRadius: '8px',
                fontSize: 12.5,
                cursor: 'zoom-in',
                border: `1px solid ${active ? r.mau : COLORS.borderLight}`,
                bgcolor: active ? alpha(r.mau, 0.1) : COLORS.pageBg,
                transition: 'all .15s',
              }}
            >
              <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: r.mau, flexShrink: 0 }} />
              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                  fontWeight: 600,
                  color: COLORS.text,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {r.name}
              </Box>
              <Box sx={{ fontWeight: 700, color: r.mau, fontVariantNumeric: 'tabular-nums' }}>{fmt(r.soLuong)}</Box>
              <Box
                sx={{
                  border: `1px solid ${r.mau}`,
                  borderRadius: '6px',
                  fontSize: 11.5,
                  color: r.mau,
                  bgcolor: '#fff',
                  p: '0 5px',
                  fontWeight: 600,
                }}
              >
                {pct(r.tyLe)}%
              </Box>
            </Box>
          );
        })}
      </Box>
    </TcnCard>
  );
}

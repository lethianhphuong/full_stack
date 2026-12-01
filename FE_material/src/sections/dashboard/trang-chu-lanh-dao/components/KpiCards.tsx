import Box from '@mui/material/Box';
import { COLORS, KPI_CONFIG, KPI_FALLBACK, TONE_COLORS, TONE_GRADIENT, TREND_BADGE } from '../constants';
import type { TongQuanItem } from '../types';
import { calculateTrend, fmt } from '../utils';
import { SvgIcon } from './icons';

// ----------------------------------------------------------------------
// Hàng 6 thẻ KPI (TrangChuNew3_ViewThongKe)
// ----------------------------------------------------------------------

type Props = {
  items: TongQuanItem[];
  onSelect: (item: TongQuanItem) => void;
};

export default function KpiCards({ items, onSelect }: Props) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, minmax(0,1fr))',
        gap: '14px',
        pt: '4px',
        pb: '6px',
        '@media (max-width:1399px)': { gridTemplateColumns: 'repeat(3, minmax(0,1fr))' },
        '@media (max-width:768px)': { gridTemplateColumns: 'repeat(2, minmax(0,1fr))' },
        '@media (max-width:480px)': { gridTemplateColumns: '1fr' },
      }}
    >
      {items.map((item, index) => (
        <KpiCard key={item.code} item={item} index={index} onClick={() => onSelect(item)} />
      ))}
    </Box>
  );
}

function KpiCard({ item, index, onClick }: { item: TongQuanItem; index: number; onClick: () => void }) {
  const cfg = KPI_CONFIG[item.code] ?? KPI_FALLBACK[index % KPI_FALLBACK.length];
  const tone = TONE_COLORS[cfg.tone];
  const laTong = item.code === 'DANG_QUAN_LY' || item.code === 'TONG' || index === 0;
  const laPhanTram = item.code.startsWith('PER_');
  const trend = calculateTrend(item.val, item.typeLech, item.valLech, item.code);
  const trendTone = trend.xuHuong ?? 'muted';

  const tooltip = laPhanTram
    ? `${item.name}: ${trend.phanTramText ?? '0%'}`
    : `${item.name}: ${fmt(item.val)} hồ sơ${trend.hasTrend ? ` — ${trend.lech}` : ''}`;

  const numberColor = laTong ? '#fff' : tone.strong;

  return (
    <Box
      onClick={onClick}
      title={tooltip}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'zoom-in',
        borderRadius: '12px',
        p: '10px 12px 10px 18px',
        transition: 'box-shadow .15s, border-color .15s, opacity .15s',
        ...(laTong
          ? {
              background: 'linear-gradient(135deg,#3b82f6 0%,#1d4ed8 100%)',
              border: '1px solid transparent',
              boxShadow: '0 8px 18px -8px rgba(29,78,216,.7)',
            }
          : {
              bgcolor: '#fff',
              border: `1px solid ${COLORS.border}`,
              boxShadow: '0 1px 3px rgba(0,0,0,.05)',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: 4,
                bgcolor: tone.strong,
              },
            }),
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0,0,0,.08)',
          borderColor: laTong ? 'transparent' : '#94a3b8',
          opacity: 0.8,
        },
      }}
    >
      {/* Tên + ô icon */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 1,
          fontSize: 12.5,
          fontWeight: 700,
          lineHeight: 1.35,
          minHeight: 30,
          color: laTong ? '#fff' : COLORS.text,
        }}
      >
        <span>{item.name}</span>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: '8px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            background: laTong ? 'rgba(255,255,255,.22)' : TONE_GRADIENT[cfg.tone],
            boxShadow: laTong ? 'none' : '0 4px 10px -4px rgba(15,23,42,.4)',
          }}
        >
          <SvgIcon name={cfg.icon} size={14} strokeWidth={2.4} />
        </Box>
      </Box>

      {/* Số + badge */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', mt: '2px' }}>
        {laPhanTram ? (
          <Box
            component="strong"
            sx={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '-0.5px',
              lineHeight: 1.1,
              color: trend.hasTrend ? TREND_BADGE[trendTone].color : numberColor,
            }}
          >
            {trend.phanTramText ?? '0%'}
          </Box>
        ) : (
          <>
            <Box
              component="strong"
              sx={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.1, color: numberColor }}
            >
              {fmt(item.val)}
            </Box>
            {trend.hasTrend && !laTong && (
              <Box
                component="span"
                sx={{
                  p: '4px 6px',
                  fontSize: 11,
                  lineHeight: '16px',
                  fontWeight: 600,
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                  color: TREND_BADGE[trendTone].color,
                  bgcolor: TREND_BADGE[trendTone].bg,
                  border: `1px solid ${TREND_BADGE[trendTone].border}`,
                }}
              >
                {trend.lech}
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
}

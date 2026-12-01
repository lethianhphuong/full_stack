import Box from '@mui/material/Box';
import { CANH_BAO_CONFIG, CANH_BAO_FALLBACK, COLORS } from '../constants';
import type { CanhBaoItem } from '../types';
import { fmt } from '../utils';
import { SvgIcon } from './icons';
import TcnCard from './TcnCard';

// ----------------------------------------------------------------------
// Khối 6: Cảnh báo nổi bật (danh sách, không drill-down)
// ----------------------------------------------------------------------

type Props = {
  data: CanhBaoItem[];
  sx?: object;
};

export default function CanhBaoNoiBat({ data, sx }: Props) {
  return (
    <TcnCard
      title="Cảnh báo nổi bật"
      icon="alert"
      tone="red"
      titleColor="#b91c1c"
      sx={sx}
      bodySx={{ overflowY: 'auto', p: '12px 14px' }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {data.map((item) => {
          const cfg = CANH_BAO_CONFIG[item.code] ?? CANH_BAO_FALLBACK;
          return (
            <Box
              key={item.code}
              title={`${item.name}: ${fmt(item.val)}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                p: '13px 14px',
                borderRadius: '8px',
                bgcolor: COLORS.pageBg,
                border: `1px solid ${COLORS.borderLight}`,
                transition: 'border-color .15s',
                '&:hover': { borderColor: COLORS.border },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: '5px',
                    flexShrink: 0,
                    bgcolor: cfg.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SvgIcon name={cfg.icon} size={14} color={cfg.color} />
                </Box>
                <Box
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 500,
                    color: COLORS.text,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.name}
                </Box>
              </Box>
              <Box sx={{ fontSize: 15, fontWeight: 700, color: '#b91c1c' }}>{fmt(item.val)}</Box>
            </Box>
          );
        })}
      </Box>
    </TcnCard>
  );
}

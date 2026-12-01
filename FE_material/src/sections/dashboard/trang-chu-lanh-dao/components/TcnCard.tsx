import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { COLORS, TONE_GRADIENT } from '../constants';
import type { Tone } from '../types';
import { SvgIcon, type SvgIconName } from './icons';

// ----------------------------------------------------------------------
// Card chung (.tcn3-card): header icon gradient + tiêu đề, body chiếm phần còn lại
// ----------------------------------------------------------------------

export const CARD_HEIGHT = 340;
/** Chiều cao header (padding 10 + icon 26 + padding 10 + border 1) */
export const CARD_HEADER_HEIGHT = 47;
export const CARD_BODY_HEIGHT = CARD_HEIGHT - CARD_HEADER_HEIGHT - 2;

type Props = {
  title: string;
  icon: SvgIconName;
  tone?: Tone;
  titleColor?: string;
  action?: ReactNode;
  children: ReactNode;
  sx?: SxProps<Theme>;
  bodySx?: SxProps<Theme>;
};

export function CardIcon({ icon, tone = 'blue', size = 26 }: { icon: SvgIconName; tone?: Tone; size?: number }) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '6px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        background: TONE_GRADIENT[tone],
        boxShadow: '0 3px 8px -2px rgba(15,23,42,.25)',
      }}
    >
      <SvgIcon name={icon} size={16} />
    </Box>
  );
}

export default function TcnCard({ title, icon, tone = 'blue', titleColor, action, children, sx, bodySx }: Props) {
  return (
    <Box
      sx={[
        {
          bgcolor: '#fff',
          border: `1px solid ${COLORS.border}`,
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,.05)',
          display: 'flex',
          flexDirection: 'column',
          height: CARD_HEIGHT,
          minWidth: 0,
          overflow: 'hidden',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        sx={{
          px: '14px',
          py: '10px',
          borderBottom: `1px solid ${COLORS.borderLight}`,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0,
        }}
      >
        <CardIcon icon={icon} tone={tone} />
        <Box
          component="h3"
          sx={{
            m: 0,
            flex: 1,
            minWidth: 0,
            fontSize: 14,
            fontWeight: 800,
            color: titleColor ?? COLORS.text,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
          title={title}
        >
          {title}
        </Box>
        {action}
      </Box>
      <Box
        sx={[
          { flex: 1, minHeight: 0, position: 'relative' },
          ...(Array.isArray(bodySx) ? bodySx : [bodySx]),
        ]}
      >
        {children}
      </Box>
    </Box>
  );
}

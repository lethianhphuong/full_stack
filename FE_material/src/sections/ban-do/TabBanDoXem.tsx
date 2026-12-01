import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Iconify from '@/components/iconify';
import type { VnMapProvince } from '@/lib/vnmap';
import { DARK_MAP_VARS, THEME } from './constants';
import VnMapView from './VnMapView';

// ----------------------------------------------------------------------
// Tab 2 "Bản đồ" (BanDoXem_View): bản đồ chỉ xem, giao diện tối, có radar,
// bấm vào tỉnh để chọn và phóng tới tỉnh đó.
// ----------------------------------------------------------------------

type Props = {
  onSelect?: (tinh: VnMapProvince) => void;
};

export default function TabBanDoXem({ onSelect }: Props) {
  const mapOptions = useMemo(
    () => ({
      readOnly: true,
      zoom: true,
      zoomOnClick: true,
      activeOnClick: true,
      radar: { on: true },
      colors: {},
      onClick: (tinh: VnMapProvince) => {
        console.log('Tỉnh được chọn', tinh);
        onSelect?.(tinh);
      },
    }),
    [onSelect]
  );

  return (
    <Box sx={{ flex: 1, minHeight: 520, p: '12px', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 13, color: THEME.textSecondary }}>
        <Iconify icon="solar:info-circle-bold" width={16} />
        Lăn chuột để phóng to, kéo để di chuyển, bấm vào một tỉnh để chọn.
      </Box>

      <Box
        sx={{
          mt: 1,
          flex: 1,
          minHeight: 0,
          borderRadius: '12px',
          border: '1px solid #16394a',
          bgcolor: '#0a1d25',
          backgroundImage: 'radial-gradient(circle at 50% 45%, #0f2b36 0%, #0a1d25 55%, #06141a 100%)',
          boxShadow: '0 6px 18px rgba(6,20,26,.28)',
          overflow: 'hidden',
        }}
      >
        <VnMapView options={mapOptions} sx={DARK_MAP_VARS} />
      </Box>
    </Box>
  );
}

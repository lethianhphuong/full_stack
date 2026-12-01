import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { VnMap, type VnMapInstance, type VnMapOptions } from '@/lib/vnmap';

// ----------------------------------------------------------------------
// Bọc thư viện VnMap: tạo bản đồ khi mount, destroy khi unmount.
// options chỉ đọc lúc tạo; điều khiển sau đó qua instance trả về ở onReady.
// ----------------------------------------------------------------------

type Props = {
  options: VnMapOptions;
  onReady?: (map: VnMapInstance) => void;
  sx?: SxProps<Theme>;
};

export default function VnMapView({ options, onReady, sx }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef(options);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    if (!hostRef.current) return undefined;
    const map = VnMap.create(hostRef.current, optionsRef.current);
    onReadyRef.current?.(map);
    return () => map.destroy();
  }, []);

  return (
    <Box
      ref={hostRef}
      sx={[{ position: 'relative', width: '100%', height: '100%' }, ...(Array.isArray(sx) ? sx : [sx])]}
    />
  );
}

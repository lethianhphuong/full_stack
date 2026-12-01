import { useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Tooltip from '@mui/material/Tooltip';
import ButtonBase from '@mui/material/ButtonBase';
import Iconify from '@/components/iconify';
import { VnMap, type VnMapColors, type VnMapInstance, type VnMapProvince } from '@/lib/vnmap';
import { DEFAULT_COLOR, LIGHT_MAP_VARS, PALETTE, THEME } from './constants';
import VnMapView from './VnMapView';

// ----------------------------------------------------------------------
// Tab 1 "Tô màu và danh sách" (BanDoTinhThanh_ViewTabToMau)
// Trái: bản đồ tô màu · Phải: danh sách 34 tỉnh nhóm theo vùng
// ----------------------------------------------------------------------

/** Nút viền xám, chữ tối cố định (card luôn nền trắng kể cả khi app ở chế độ tối) */
const inheritBtnSx = { color: THEME.textPrimary, borderColor: THEME.border };

const cardSx = {
  bgcolor: THEME.card,
  border: `1px solid ${THEME.border}`,
  borderRadius: '12px',
};

export default function TabToMau() {
  const mapRef = useRef<VnMapInstance | null>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const [current, setCurrent] = useState(DEFAULT_COLOR);
  const [eraser, setEraser] = useState(false);
  const [colors, setColors] = useState<VnMapColors>(() => VnMap.regionColors());

  // Tạo bản đồ một lần, mở trang là tô sẵn theo vùng
  const mapOptions = useMemo(
    () => ({
      zoom: true,
      zoomOnClick: true,
      radar: { on: true },
      colors: VnMap.regionColors(),
      current: DEFAULT_COLOR,
      onChange: (_id: string, _c: string | null, all: VnMapColors) => setColors({ ...all }),
    }),
    []
  );

  const sync = () => mapRef.current && setColors({ ...mapRef.current.getColors() });

  const chooseColor = (mau: string) => {
    setCurrent(mau);
    setEraser(false);
    mapRef.current?.setCurrent(mau);
    mapRef.current?.setEraser(false);
  };

  const toggleEraser = () => {
    const on = !eraser;
    setEraser(on);
    mapRef.current?.setEraser(on);
  };

  const toggleProvince = (id: string, checked: boolean) => {
    const map = mapRef.current;
    if (!map) return;
    if (checked && !eraser) map.setColor(id, current);
    else map.clearColor(id);
    sync();
  };

  // Nhóm 34 tỉnh theo vùng (giữ thứ tự gốc)
  const groups = useMemo(() => {
    const map = new Map<string, VnMapProvince[]>();
    VnMap.PROVINCES.forEach((p) => {
      if (!map.has(p.regionName)) map.set(p.regionName, []);
      map.get(p.regionName)!.push(p);
    });
    return [...map.entries()];
  }, []);

  const soTinhDaTo = VnMap.PROVINCES.filter((p) => colors[p.id]).length;
  const inPalette = PALETTE.some((p) => p.mau === current);

  return (
    <Box sx={{ flex: 1, minHeight: 560, p: '12px', display: 'flex', flexDirection: 'column' }}>
      {/* Thanh công cụ */}
      <Box sx={{ ...cardSx, p: '10px 16px', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
        <Box sx={{ fontSize: 13, fontWeight: 600, color: THEME.textSecondary, mr: '4px' }}>Màu đang dùng</Box>
        <Box sx={{ display: 'flex', gap: '8px' }}>
          {PALETTE.map((p) => {
            const active = p.mau === current;
            return (
              <Tooltip key={p.mau} title={p.ten}>
                <ButtonBase
                  onClick={() => chooseColor(p.mau)}
                  sx={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    bgcolor: p.mau,
                    border: `2px solid ${active ? THEME.textPrimary : 'transparent'}`,
                    boxShadow: `inset 0 0 0 2px ${THEME.card}`,
                  }}
                />
              </Tooltip>
            );
          })}
        </Box>

        <Button
          size="small"
          variant="soft"
          color="info"
          startIcon={
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: inPalette ? THEME.border : current }} />
          }
          onClick={() => colorInputRef.current?.click()}
          sx={{ ml: '4px' }}
        >
          Màu khác
        </Button>
        <input
          ref={colorInputRef}
          type="color"
          value={current}
          onChange={(e) => chooseColor(e.target.value)}
          style={{ position: 'absolute', opacity: 0, width: 1, height: 1, padding: 0, border: 0, margin: 0, overflow: 'hidden', pointerEvents: 'none' }}
        />

        <Button
          size="small"
          variant={eraser ? 'contained' : 'outlined'}
          color={eraser ? 'primary' : 'inherit'}
          sx={eraser ? undefined : inheritBtnSx}
          startIcon={<Iconify icon="solar:eraser-bold-duotone" width={16} />}
          onClick={toggleEraser}
        >
          Tẩy
        </Button>

        <Box sx={{ flex: 1 }} />

        <Button
          size="small"
          variant="soft"
          color="info"
          startIcon={<Iconify icon="solar:widget-4-bold-duotone" width={16} />}
          onClick={() => {
            mapRef.current?.applyRegionColors();
            sync();
          }}
        >
          Tô theo vùng
        </Button>
        <Button
          size="small"
          variant="outlined"
          color="inherit"
          sx={inheritBtnSx}
          startIcon={<Iconify icon="solar:pallete-2-bold-duotone" width={16} />}
          onClick={() => {
            mapRef.current?.fillAll(current);
            sync();
          }}
        >
          Tô tất cả
        </Button>
        <Button
          size="small"
          variant="outlined"
          color="error"
          startIcon={<Iconify icon="solar:trash-bin-trash-bold-duotone" width={16} />}
          onClick={() => {
            mapRef.current?.clearAll();
            sync();
          }}
        >
          Xóa hết màu
        </Button>
      </Box>

      {/* Thân */}
      <Box sx={{ mt: '12px', flex: 1, minHeight: 0, display: 'flex', gap: '12px', flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Bản đồ */}
        <Box sx={{ ...cardSx, flex: 1.4, minWidth: 0, minHeight: 0, p: '12px' }}>
          <VnMapView options={mapOptions} onReady={(m) => (mapRef.current = m)} sx={LIGHT_MAP_VARS} />
        </Box>

        {/* Danh sách tỉnh */}
        <Box sx={{ ...cardSx, flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Box
            sx={{
              p: '12px 16px',
              borderBottom: `1px solid ${THEME.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: THEME.textPrimary,
            }}
          >
            <Iconify icon="solar:list-bold" width={18} />
            <Box sx={{ fontWeight: 600, flex: 1 }}>Danh sách tỉnh thành</Box>
            <Box sx={{ fontSize: 12, fontWeight: 500, color: THEME.textSecondary }}>
              {soTinhDaTo} / {VnMap.PROVINCES.length} đã tô
            </Box>
          </Box>

          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {groups.map(([regionName, items]) => (
              <Box key={regionName}>
                <Box
                  sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    bgcolor: '#f7fafb',
                    borderBottom: `1px solid ${THEME.border}`,
                    p: '8px 16px',
                    fontSize: 13,
                    fontWeight: 700,
                    color: THEME.textPrimary,
                  }}
                >
                  {regionName} ({items.length})
                </Box>
                {items.map((p) => {
                  const mau = colors[p.id] || '';
                  return (
                    <Box
                      key={p.id}
                      onClick={() => toggleProvince(p.id, !mau)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        borderBottom: `1px solid #eef2f4`,
                        cursor: 'pointer',
                        fontSize: 13,
                        color: THEME.textPrimary,
                        '&:hover': { bgcolor: THEME.cardHover },
                      }}
                    >
                      <Box sx={{ width: 44, display: 'flex', justifyContent: 'center' }}>
                        <Checkbox size="small" checked={!!mau} sx={{ p: '6px' }} tabIndex={-1} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>{p.name}</Box>
                      <Box sx={{ width: 44, display: 'flex', justifyContent: 'center' }}>
                        <Box sx={{ width: 12, height: 12, borderRadius: '3px', bgcolor: mau || THEME.border }} />
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

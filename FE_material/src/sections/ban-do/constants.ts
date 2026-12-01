// ----------------------------------------------------------------------
// Màn Bản đồ 34 tỉnh (clone từ ExtJS BanDoTinhThanh_View)
// ----------------------------------------------------------------------

export const THEME = {
  border: '#d9e2e6',
  card: '#ffffff',
  cardHover: '#f0f4f6',
  textPrimary: '#1d2b33',
  textSecondary: '#5d717d',
  pageBg: '#f4f7f8',
};

/** Bảng màu tô (mặc định Xanh dương) */
export const PALETTE = [
  { mau: '#f5a524', ten: 'Cam' },
  { mau: '#f26d6d', ten: 'Đỏ hồng' },
  { mau: '#34b04a', ten: 'Xanh lá' },
  { mau: '#2f86e8', ten: 'Xanh dương' },
  { mau: '#a548d6', ten: 'Tím' },
  { mau: '#e8338f', ten: 'Hồng đậm' },
  { mau: '#13a3a0', ten: 'Xanh ngọc' },
  { mau: '#7a5640', ten: 'Nâu' },
];

export const DEFAULT_COLOR = '#2f86e8';

/** Biến màu cho bản đồ sáng (tab Tô màu) */
export const LIGHT_MAP_VARS = {
  '--vnmap-host-land': THEME.border,
  '--vnmap-host-stroke': THEME.card,
  '--vnmap-host-ink': THEME.textPrimary,
  '--vnmap-host-muted': THEME.textSecondary,
  '--vnmap-host-halo': THEME.card,
};

/** Biến màu cho bản đồ tối (tab Bản đồ) */
export const DARK_MAP_VARS = {
  '--vnmap-host-land': '#1b3947',
  '--vnmap-host-stroke': '#3f6c80',
  '--vnmap-host-ink': '#dcebf1',
  '--vnmap-host-muted': '#7fa3b3',
  '--vnmap-host-halo': '#0a1d25',
  '--vnmap-host-hover': '#9fd8ea',
  '--vnmap-host-radar': '#34d399',
  '--vnmap-host-active': '#fbbf24',
  '--vnmap-host-active-fill': 'rgba(251,191,36,.3)',
  '--vnmap-host-tip-bg': '#e6f1f5',
  '--vnmap-host-tip-fg': '#0a1d25',
  '--vnmap-host-btn-bg': 'rgba(10,29,37,.85)',
  '--vnmap-host-btn-bg-hover': '#123241',
  '--vnmap-host-btn-fg': '#dcebf1',
  '--vnmap-host-btn-border': '#2c5466',
  '--vnmap-host-capital': '#ef4444',
  '--vnmap-host-city': '#f87171',
  '--vnmap-host-marker-edge': '#fef2f2',
  '--vnmap-host-legend-bg': 'rgba(6,20,26,.85)',
  '--vnmap-host-legend-fg': '#cfe3ea',
};

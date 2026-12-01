import type { CapDonVi, MaBieuDo, Tone } from './types';

// ----------------------------------------------------------------------
// Bảng màu & cấu hình hiển thị (theo TrangChuNew3_DisplayConfig.js + _View.scss)
// ----------------------------------------------------------------------

export const FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export const COLORS = {
  pageBg: '#f8fafc',
  text: '#0f172a',
  textSub: '#475569',
  border: '#cbd5e1',
  borderLight: '#e2e8f0',
  gridLine: '#eef2f7',
};

/** Gradient ô icon theo tone */
export const TONE_GRADIENT: Record<Tone, string> = {
  blue: 'linear-gradient(135deg,#3b82f6,#1d4ed8)',
  green: 'linear-gradient(135deg,#22c55e,#15803d)',
  red: 'linear-gradient(135deg,#f87171,#b91c1c)',
  purple: 'linear-gradient(135deg,#a855f7,#7e22ce)',
  orange: 'linear-gradient(135deg,#fb923c,#c2410c)',
  amber: 'linear-gradient(135deg,#fbbf24,#d97706)',
  cyan: 'linear-gradient(135deg,#22d3ee,#0e7490)',
  indigo: 'linear-gradient(135deg,#818cf8,#4338ca)',
  muted: 'linear-gradient(135deg,#94a3b8,#475569)',
};

/** Màu nền / viền / đậm của thẻ KPI theo tone */
export const TONE_COLORS: Record<Tone, { bg: string; border: string; strong: string }> = {
  blue: { bg: '#eff6ff', border: '#bfdbfe', strong: '#1d4ed8' },
  green: { bg: '#f0fdf4', border: '#bbf7d0', strong: '#15803d' },
  purple: { bg: '#faf5ff', border: '#e9d5ff', strong: '#7e22ce' },
  orange: { bg: '#fff7ed', border: '#fed7aa', strong: '#c2410c' },
  amber: { bg: '#fffbeb', border: '#fde68a', strong: '#d97706' },
  red: { bg: '#fef2f2', border: '#fecaca', strong: '#b91c1c' },
  cyan: { bg: '#ecfeff', border: '#a5f3fc', strong: '#0e7490' },
  indigo: { bg: '#eef2ff', border: '#c7d2fe', strong: '#4338ca' },
  muted: { bg: '#f8fafc', border: '#cbd5e1', strong: '#475569' },
};

/** Badge xu hướng (tăng/giảm) */
export const TREND_BADGE: Record<'green' | 'red' | 'muted', { color: string; bg: string; border: string }> = {
  green: { color: '#047857', bg: '#ecfdf5', border: '#6ee7b7' },
  red: { color: '#b91c1c', bg: '#fef2f2', border: '#fca5a5' },
  muted: { color: '#475569', bg: '#f1f5f9', border: '#cbd5e1' },
};

// ----------------------------------------------------------------------
// Mã biểu đồ (DisplayConfig.maBieuDo)
// ----------------------------------------------------------------------

export const MA_BIEU_DO = {
  tongQuan: 'D3_C01',
  loaiHoSo: 'D3_C02',
  coCauHoSoTheoDonVi: 'D3_C03',
  bienDongHoSoTheoDonVi: 'D3_C04',
  loaiDoiTuong: 'D3_C05',
  dienBienMoMoiVaKetThuc: 'D3_C06',
} as const satisfies Record<string, MaBieuDo>;

/** Các biểu đồ theo kỳ: khi click phải gửi kèm fromDate/toDate */
export const MA_BIEU_DO_THEO_KY: MaBieuDo[] = ['D3_C04', 'D3_C06'];

// ----------------------------------------------------------------------
// KPI (tieuChi.tongQuan)
// ----------------------------------------------------------------------

export type KpiIcon =
  | 'folder'
  | 'plus'
  | 'check'
  | 'exchange'
  | 'clock'
  | 'alert'
  | 'chartLine'
  | 'share';

export const KPI_CONFIG: Record<string, { icon: KpiIcon; tone: Tone }> = {
  DANG_QUAN_LY: { icon: 'folder', tone: 'blue' },
  TONG: { icon: 'folder', tone: 'blue' },
  LAP_MOI: { icon: 'plus', tone: 'green' },
  DA_KET_THUC: { icon: 'check', tone: 'purple' },
  CHUYEN_MUC: { icon: 'exchange', tone: 'orange' },
  SAP_DEN_HAN: { icon: 'clock', tone: 'orange' },
  QUA_HAN: { icon: 'alert', tone: 'red' },
  PER_LAP_MOI: { icon: 'clock', tone: 'orange' },
  PER_DA_KET_THUC: { icon: 'alert', tone: 'red' },
};

export const KPI_FALLBACK: { icon: KpiIcon; tone: Tone }[] = [
  { icon: 'folder', tone: 'blue' },
  { icon: 'plus', tone: 'green' },
  { icon: 'check', tone: 'purple' },
  { icon: 'exchange', tone: 'orange' },
  { icon: 'clock', tone: 'orange' },
  { icon: 'alert', tone: 'red' },
  { icon: 'chartLine', tone: 'cyan' },
  { icon: 'share', tone: 'purple' },
];

// ----------------------------------------------------------------------
// Loại hồ sơ (tieuChi.loaiHoSo)
// ----------------------------------------------------------------------

export const LOAI_HO_SO_CONFIG: Record<string, { tenDayDu: string; hex: string }> = {
  DTCB: { tenDayDu: 'ĐTCB', hex: '#16a34a' },
  SUUTRA: { tenDayDu: 'Sưu tra', hex: '#f59e0b' },
  HIEMNGHI: { tenDayDu: 'Hiềm nghi', hex: '#ef4444' },
  CHUYENAN: { tenDayDu: 'Chuyên án', hex: '#a855f7' },
  CTVBM: { tenDayDu: 'CTVBM', hex: '#06b6d4' },
  HTBM: { tenDayDu: 'HTBM', hex: '#6366f1' },
  VANV: { tenDayDu: 'Vai ảo NV', hex: '#64748b' },
  NNV: { tenDayDu: 'Người nước ngoài', hex: '#94a3b8' },
};
export const LOAI_HO_SO_DEFAULT_COLOR = '#64748b';

// ----------------------------------------------------------------------
// Cấp đơn vị
// ----------------------------------------------------------------------

export const CAP_DON_VI_CONFIG: Record<CapDonVi, { name: string; mau: string }> = {
  CUC: { name: 'Cấp Cục', mau: '#3b82f6' },
  TINH: { name: 'Cấp tỉnh', mau: '#00a47e' },
  XA: { name: 'Cấp Xã', mau: '#a78bfa' },
};

export const BIEN_DONG_LINE_COLOR = '#f97316';

// ----------------------------------------------------------------------
// Diễn biến mở mới / kết thúc
// ----------------------------------------------------------------------

export const DIEN_BIEN_COLORS = { moMoi: '#2563eb', ketThuc: '#059669' };

// ----------------------------------------------------------------------
// Hệ lực lượng
// ----------------------------------------------------------------------

export const HE_LUC_LUONG_FIXED: Record<string, string> = {
  '029': '#4f46e5',
  '030': '#0891b2',
  '031': '#db2777',
  '032': '#ca8a04',
  '-1': '#94a3b8',
};

export const HE_LUC_LUONG_PALETTE = [
  '#4f46e5',
  '#0891b2',
  '#db2777',
  '#ca8a04',
  '#059669',
  '#ea580c',
  '#a855f7',
  '#dc2626',
  '#84cc16',
  '#92400e',
  '#2563eb',
  '#70de0a',
];

// ----------------------------------------------------------------------
// Cảnh báo nổi bật
// ----------------------------------------------------------------------

export type CanhBaoIcon = 'alert' | 'clock' | 'trendingUp' | 'share';

export const CANH_BAO_CONFIG: Record<string, { icon: CanhBaoIcon; bg: string; color: string }> = {
  QUA_HAN: { icon: 'alert', bg: '#fef2f2', color: '#dc2626' },
  HET_HAN: { icon: 'clock', bg: '#fff7ed', color: '#ea580c' },
  BAT_THUONG: { icon: 'trendingUp', bg: '#fffbeb', color: '#d97706' },
  LIEN_QUAN: { icon: 'share', bg: '#f5f3ff', color: '#7c3aed' },
};
export const CANH_BAO_FALLBACK = { icon: 'alert' as CanhBaoIcon, bg: '#f1f5f9', color: '#64748b' };

// ----------------------------------------------------------------------
// Grid danh sách hồ sơ
// ----------------------------------------------------------------------

export const LOAI_HO_SO_OPTIONS = [
  { value: 'DTCB', label: 'ĐTCB' },
  { value: 'SUUTRA', label: 'Sưu tra' },
  { value: 'HIEMNGHI', label: 'Hiềm nghi' },
  { value: 'CHUYENAN', label: 'Chuyên án' },
  { value: 'CTVBM', label: 'CTVBM' },
  { value: 'HTBM', label: 'HTBM' },
  { value: 'VANV', label: 'Vai ảo NV' },
  { value: 'NNV', label: 'Nhà nghiệp vụ' },
];

export const TRANG_THAI_OPTIONS = [
  { value: 'DANG_QUAN_LY', label: 'Đang quản lý' },
  { value: 'CHUYEN_MUC', label: 'Chuyển mức' },
  { value: 'KET_THUC', label: 'Đã kết thúc' },
  { value: 'QUA_HAN', label: 'Quá hạn' },
];

export const TRANG_THAI_BADGE: Record<string, { color: string; bg: string; border: string }> = {
  DANG_QUAN_LY: { color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
  CHUYEN_MUC: { color: '#b45309', bg: '#fffbeb', border: '#fde68a' },
  KET_THUC: { color: '#15803d', bg: '#f0fdf4', border: '#bbf7d0' },
  QUA_HAN: { color: '#b91c1c', bg: '#fef2f2', border: '#fecaca' },
};
export const TRANG_THAI_BADGE_DEFAULT = { color: '#475569', bg: '#f1f5f9', border: '#cbd5e1' };

// ----------------------------------------------------------------------
// Thanh tìm kiếm (mock danh mục, thay bằng API danh mục khi nối thật)
// ----------------------------------------------------------------------

export const PHAM_VI_OPTIONS = [
  { value: 'toanQuoc', label: 'Toàn quốc' },
  { value: 'capCuc', label: 'Cấp Cục' },
  { value: 'tinhThanh', label: 'Tỉnh/Thành phố' },
];

export const KY_BAO_CAO_OPTIONS = [
  { value: 'month', label: 'Theo tháng' },
  { value: 'quarter', label: 'Theo quý' },
  { value: 'year', label: 'Theo năm' },
];

export const HE_LUC_LUONG_OPTIONS = [
  { value: '029', label: 'Hình sự' },
  { value: '030', label: 'Kinh tế' },
  { value: '031', label: 'Ma túy' },
  { value: '032', label: 'Môi trường' },
];

export const CUC_OPTIONS = [
  { value: 'C01', label: 'Cục 01' },
  { value: 'C02', label: 'Cục 02' },
  { value: 'C03', label: 'Cục 03' },
];

export const TINH_OPTIONS = [
  { value: 'HNI', label: 'Hà Nội' },
  { value: 'HCM', label: 'TP. Hồ Chí Minh' },
  { value: 'DNG', label: 'Đà Nẵng' },
  { value: 'HPG', label: 'Hải Phòng' },
  { value: 'CTO', label: 'Cần Thơ' },
];

export const PHONG_OPTIONS = [
  { value: 'P01', label: 'Phòng 01' },
  { value: 'P02', label: 'Phòng 02' },
  { value: 'P03', label: 'Phòng 03' },
];

export const DOI_OPTIONS = [
  { value: 'D01', label: 'Đội 01' },
  { value: 'D02', label: 'Đội 02' },
];

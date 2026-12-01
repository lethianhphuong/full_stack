import { HE_LUC_LUONG_FIXED, HE_LUC_LUONG_PALETTE, MA_BIEU_DO_THEO_KY } from './constants';
import type { DanhSachHoSoParams, DrillInfo } from './types';

// ----------------------------------------------------------------------

/** Định dạng số kiểu Việt Nam: 256842 -> "256.842" */
export const fmt = (x: number | null | undefined) => Number(x ?? 0).toLocaleString('vi-VN');

/** Date -> YYYYMMDD */
export function toYmd(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

/** "2026-01-08" -> "08/01/2026" */
export function ymdDashToDmy(s: string) {
  if (!s) return '';
  const [y, m, d] = s.split('-');
  return `${d}/${m}/${y}`;
}

// ----------------------------------------------------------------------
// Xu hướng thẻ KPI (copy nguyên logic calculateTrend của ViewModel)
// ----------------------------------------------------------------------

export interface TrendResult {
  hasTrend: boolean;
  lech?: string;
  phanTramText?: string;
  xuHuong?: 'green' | 'red' | 'muted';
}

export function calculateTrend(
  val: number,
  typeLech: number,
  valLech: number | null,
  code: string
): TrendResult {
  if (!typeLech || valLech == null || Number.isNaN(valLech)) return { hasTrend: false };
  const change = typeLech * valLech;
  const previous = val - change;
  const rate = previous > 0 ? (change * 100) / previous : null;
  const arrow = typeLech > 0 ? '↑' : typeLech < 0 ? '↓' : '→';
  const sign = change > 0 ? '+' : change < 0 ? '-' : '';
  const rateText =
    rate === null ? '—' : (rate > 0 ? '+' : '') + Math.abs(rate).toFixed(1).replace('.', ',') + '%';
  const isDanger = code === 'QUA_HAN' || code === 'PER_DA_KET_THUC';
  const xuHuong =
    typeLech < 0 || (typeLech > 0 && isDanger) ? 'red' : typeLech > 0 ? 'green' : 'muted';
  return {
    hasTrend: true,
    lech: `${arrow} ${sign}${valLech.toLocaleString('vi-VN')} (${rateText})`,
    phanTramText: `${arrow} ${rateText}`,
    xuHuong,
  };
}

// ----------------------------------------------------------------------
// Trục số: nâng max để đủ chỗ cho nhãn giá trị ngoài đầu cột
// ----------------------------------------------------------------------

export function niceMax(max: number, ratio: number) {
  if (!max || max <= 0) return 10;
  const raw = max / ratio;
  const step = Math.pow(10, Math.floor(Math.log10(raw))) / 4;
  return Math.ceil(raw / step) * step;
}

// ----------------------------------------------------------------------
// Màu hệ lực lượng: map cố định, còn lại theo vị trí gốc trong mảng
// ----------------------------------------------------------------------

export function heLucLuongColor(code: string, index: number) {
  return HE_LUC_LUONG_FIXED[code] ?? HE_LUC_LUONG_PALETTE[index % HE_LUC_LUONG_PALETTE.length];
}

// ----------------------------------------------------------------------
// Kỳ báo cáo (năm báo cáo N bắt đầu 15/10/(N-1))
// ----------------------------------------------------------------------

export type KyBaoCao = 'month' | 'quarter' | 'year';

export function tinhKhoangNgayKyBaoCao(
  ky: KyBaoCao,
  year: number,
  month?: number,
  quarter?: number
): { start: Date; end: Date } {
  if (ky === 'month' && month) {
    return { start: new Date(year, month - 2, 15), end: new Date(year, month - 1, 14) };
  }
  if (ky === 'quarter' && quarter) {
    return {
      start: new Date(year, (quarter - 1) * 3 - 3, 15),
      end: new Date(year, (quarter - 1) * 3, 14),
    };
  }
  const now = new Date();
  const start = new Date(year - 1, 9, 15);
  let end = new Date(year, 9, 14);
  if (year === now.getFullYear()) {
    end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  }
  return { start, end };
}

/** Mã ngày/kỳ của biểu đồ theo kỳ -> khoảng ngày YYYYMMDD */
export function tinhKhoangNgayTuMaKy(code: string | number): { fromDate: string; toDate: string } {
  const s = String(code);
  if (s.length === 8) return { fromDate: s, toDate: s };
  // YYYYKK: kỳ báo cáo KK của năm N (kỳ 1 = 15/10/(N-1) -> 14/11/(N-1))
  const nam = Number(s.slice(0, 4));
  const ky = Number(s.slice(4));
  const thang = ky <= 2 ? ky + 10 : ky - 2;
  const namKy = ky <= 2 ? nam - 1 : nam;
  const from = new Date(namKy, thang - 2, 15);
  const to = new Date(namKy, thang - 1, 14);
  return { fromDate: toYmd(from), toDate: toYmd(to) };
}

/** Dựng tham số API danh sách từ thông tin click (DS_Hoso_BieuDoClickMixin.xuLyClickBieuDo) */
export function buildDanhSachParams(info: DrillInfo): DanhSachHoSoParams {
  const params: DanhSachHoSoParams = {
    maThongKe: `${info.maBieuDo}_LIST`,
    json: { code: info.code },
  };
  if (MA_BIEU_DO_THEO_KY.includes(info.maBieuDo)) {
    Object.assign(params.json, tinhKhoangNgayTuMaKy(info.code));
  }
  return params;
}

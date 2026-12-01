import { apiClient } from '@/services/apiClient';
import { MOCK_DANH_SACH_HO_SO, MOCK_DASHBOARD } from './mock-data';
import type { DanhSachHoSoParams, DashboardData, DashboardParams, HoSo } from './types';

// ----------------------------------------------------------------------
// API Trang chủ lãnh đạo
// Bản ExtJS gốc cũng đang luôn dùng MockData. Khi backend sẵn sàng:
//   đổi USE_MOCK = false và chỉnh đường dẫn cho đúng base URL (NVCB_BC_Url).
// ----------------------------------------------------------------------

const USE_MOCK = true;

const ENDPOINTS = {
  dashboard: '/thong-ke-trang-chu-dieu-hanh',
  // TODO: thay bằng URL thật (giống ghi chú trong ExtJS)
  danhSachHoSo: '/danh-sach-ho-so-trang-chu',
};

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchDashboard(params: DashboardParams): Promise<DashboardData> {
  if (USE_MOCK) {
    await delay(200);
    return structuredClone(MOCK_DASHBOARD);
  }
  const res = await apiClient.get<{ success: boolean; data: DashboardData }>(ENDPOINTS.dashboard, {
    params,
  });
  return res.data.data;
}

export async function fetchDanhSachHoSo(params: DanhSachHoSoParams): Promise<HoSo[]> {
  if (USE_MOCK) {
    await delay(200);
    return filterMock(params);
  }
  const res = await apiClient.get<{ success: boolean; data: HoSo[] }>(ENDPOINTS.danhSachHoSo, {
    params: { maThongKe: params.maThongKe, json: JSON.stringify(params.json) },
  });
  return res.data.data ?? [];
}

/** Lọc demo phía client (giống controller grid ExtJS khi dùng mock) */
function filterMock({ json }: DanhSachHoSoParams): HoSo[] {
  const ymd = (s: string) => s.replace(/-/g, '');
  const ten = json.tenDoiTuong?.trim().toLowerCase();
  return MOCK_DANH_SACH_HO_SO.filter((r) => {
    if (json.loaiHoSo && r.loaiHoSoCode !== json.loaiHoSo) return false;
    if (json.trangThai && r.trangThaiCode !== json.trangThai) return false;
    if (json.tuNgayQuanLy && ymd(r.ngayDuaVaoQuanLy) < json.tuNgayQuanLy) return false;
    if (json.denNgayQuanLy && ymd(r.ngayDuaVaoQuanLy) > json.denNgayQuanLy) return false;
    if (ten && !r.tenDoiTuong.toLowerCase().includes(ten)) return false;
    return true;
  });
}

// ----------------------------------------------------------------------
// Kiểu dữ liệu màn hình Trang chủ lãnh đạo (clone từ ExtJS TrangChuNew3 / View3)
// ----------------------------------------------------------------------

export type Tone =
  | 'blue'
  | 'green'
  | 'red'
  | 'purple'
  | 'orange'
  | 'amber'
  | 'cyan'
  | 'indigo'
  | 'muted';

export type CapDonVi = 'CUC' | 'TINH' | 'XA';

export interface TongQuanItem {
  code: string;
  name: string;
  val: number;
  /** 1 = tăng, -1 = giảm, 0 = không đổi */
  typeLech: number;
  valLech: number | null;
}

export interface LoaiHoSoItem {
  code: string;
  name: string;
  val: number;
}

export interface CoCauDonViItem {
  capDonVi: CapDonVi;
  val: number;
}

export interface BienDongItem {
  /** YYYYMMDD (theo ngày) hoặc YYYYKK (theo kỳ báo cáo) */
  code: number;
  name: string;
  nameHover: string;
  cuc: number;
  tinh: number;
  xa: number;
}

export interface DienBienItem {
  code: number;
  name: string;
  nameHover: string;
  moMoi: number;
  ketThuc: number;
}

export interface LoaiDoiTuongItem {
  code: string;
  name: string;
  val: number;
}

export interface CanhBaoItem {
  code: string;
  name: string;
  val: number;
}

export interface DashboardData {
  tongQuan: TongQuanItem[];
  loaiHoSo: LoaiHoSoItem[];
  coCauHoSoTheoDonVi: CoCauDonViItem[];
  bienDongHoSoTheoDonVi: BienDongItem[];
  dienBienMoMoiVaKetThuc: DienBienItem[];
  loaiDoiTuong: LoaiDoiTuongItem[];
  canhBaoNoiBat: CanhBaoItem[];
}

/** Tham số gọi API thong-ke-trang-chu-dieu-hanh */
export interface DashboardParams {
  /** YYYYMMDD */
  fromDate: string;
  /** YYYYMMDD */
  toDate: string;
  maDonVi: string;
}

export interface HoSo {
  id: number;
  maHoSo: string;
  loaiHoSoCode: string;
  tenLoaiHoSo: string;
  /** Y-m-d */
  ngayDuaVaoQuanLy: string;
  trangThaiCode: string;
  trangThai: string;
  tenDoiTuong: string;
}

export type MaBieuDo = 'D3_C01' | 'D3_C02' | 'D3_C03' | 'D3_C04' | 'D3_C05' | 'D3_C06';

/** Thông tin khi click thẻ KPI / phần tử biểu đồ (drill-down) */
export interface DrillInfo {
  maBieuDo: MaBieuDo;
  code: string | number;
  /** Nhãn mô tả phần tử được click (để hiện trên tiêu đề grid) */
  label?: string;
}

/** Điều kiện lọc trên grid Danh sách hồ sơ */
export interface HoSoFilter {
  loaiHoSo: string;
  trangThai: string;
  /** Y-m-d */
  tuNgayQuanLy: string;
  /** Y-m-d */
  denNgayQuanLy: string;
  tenDoiTuong: string;
}

/** Tham số gọi API danh-sach-ho-so-trang-chu */
export interface DanhSachHoSoParams {
  maThongKe: string;
  json: {
    code: string | number;
    fromDate?: string;
    toDate?: string;
    loaiHoSo?: string;
    trangThai?: string;
    tuNgayQuanLy?: string;
    denNgayQuanLy?: string;
    tenDoiTuong?: string;
  };
}

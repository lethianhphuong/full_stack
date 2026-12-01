import { useCallback, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import LightThemeScope from '@/theme/LightThemeScope';
import { fetchDashboard } from './api';
import { CAP_DON_VI_CONFIG, COLORS, FONT_FAMILY, LOAI_HO_SO_CONFIG, MA_BIEU_DO } from './constants';
import type {
  BienDongItem,
  CapDonVi,
  DashboardData,
  DashboardParams,
  DienBienItem,
  DrillInfo,
  LoaiDoiTuongItem,
  LoaiHoSoItem,
  TongQuanItem,
} from './types';
import { toYmd } from './utils';
import SearchFilterBar from './components/SearchFilterBar';
import KpiCards from './components/KpiCards';
import LoaiHoSoChart from './components/LoaiHoSoChart';
import BienDongChart from './components/BienDongChart';
import CoCauDonViChart from './components/CoCauDonViChart';
import DienBienChart from './components/DienBienChart';
import HeLucLuongChart from './components/HeLucLuongChart';
import CanhBaoNoiBat from './components/CanhBaoNoiBat';
import DanhSachHoSoGrid from './components/DanhSachHoSoGrid';

// ----------------------------------------------------------------------
// Trang chủ lãnh đạo (clone UI từ ExtJS TrangChuNew3_View / View3)
//
// Bố cục cụm biểu đồ:
//   ≥1600px     : [lưới 2×2 (flex 2.4)] | [Hệ lực lượng / Cảnh báo xếp dọc (flex 1)]
//   1200–1599px : lưới 2×2 full ngang, bên dưới Hệ lực lượng | Cảnh báo
//   <1200px     : mọi card xếp dọc
// ----------------------------------------------------------------------

const XL = '@media (min-width:1600px)';
const LG = '@media (min-width:1200px)';
const GAP = '12px';

const DEFAULT_PARAMS: DashboardParams = { fromDate: '19701215', toDate: toYmd(new Date()), maDonVi: '' };

const rowSx = { display: 'flex', flexDirection: 'column', gap: GAP, [LG]: { flexDirection: 'row' } };
const leftCard = { [LG]: { flex: 1.15 } };
const rightCard = { [LG]: { flex: 1.25 } };

export default function TrangChuLanhDaoView() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [drill, setDrill] = useState<DrillInfo | null>(null);
  const reqId = useRef(0);

  const loadData = useCallback(async (params: DashboardParams) => {
    const id = ++reqId.current;
    setLoading(true);
    setDrill(null); // mỗi lần tải dashboard mới: reset & ẩn grid
    try {
      const res = await fetchDashboard(params);
      if (id === reqId.current) setData(res);
    } catch (e) {
      console.error('Lỗi tải dữ liệu trang chủ', e);
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(DEFAULT_PARAMS);
  }, [loadData]);

  // ---- Drill-down handlers ------------------------------------------------
  const onKpi = useCallback(
    (it: TongQuanItem) => setDrill({ maBieuDo: MA_BIEU_DO.tongQuan, code: it.code, label: it.name }),
    []
  );
  const onLoaiHoSo = useCallback(
    (it: LoaiHoSoItem) =>
      setDrill({
        maBieuDo: MA_BIEU_DO.loaiHoSo,
        code: it.code,
        label: LOAI_HO_SO_CONFIG[it.code]?.tenDayDu ?? it.name,
      }),
    []
  );
  const onBienDong = useCallback(
    (it: BienDongItem) =>
      setDrill({ maBieuDo: MA_BIEU_DO.bienDongHoSoTheoDonVi, code: it.code, label: `Biến động ${it.nameHover}` }),
    []
  );
  const onCoCau = useCallback(
    (code: CapDonVi) =>
      setDrill({ maBieuDo: MA_BIEU_DO.coCauHoSoTheoDonVi, code, label: CAP_DON_VI_CONFIG[code]?.name ?? code }),
    []
  );
  const onDienBien = useCallback(
    (it: DienBienItem) =>
      setDrill({ maBieuDo: MA_BIEU_DO.dienBienMoMoiVaKetThuc, code: it.code, label: `Diễn biến ${it.nameHover}` }),
    []
  );
  const onHeLucLuong = useCallback(
    (it: LoaiDoiTuongItem) => setDrill({ maBieuDo: MA_BIEU_DO.loaiDoiTuong, code: it.code, label: it.name }),
    []
  );

  return (
    <LightThemeScope>
      <Box
        sx={{
          bgcolor: COLORS.pageBg,
          color: COLORS.text,
          fontFamily: FONT_FAMILY,
          p: '0 16px 16px 16px',
          minHeight: '100%',
          position: 'relative',
        }}
      >
        {loading && <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2 }} />}

        <SearchFilterBar onSearch={loadData} loading={loading} />

        {data && (
          <>
            <Box sx={{ mt: GAP }}>
              <KpiCards items={data.tongQuan} onSelect={onKpi} />
            </Box>

            {/* Cụm biểu đồ */}
            <Box sx={{ mt: GAP, display: 'flex', flexDirection: 'column', gap: GAP, [XL]: { flexDirection: 'row' } }}>
              {/* Lưới 2×2 */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: GAP, minWidth: 0, [XL]: { flex: 2.4 } }}>
                <Box sx={rowSx}>
                  <LoaiHoSoChart data={data.loaiHoSo} onSelect={onLoaiHoSo} sx={leftCard} />
                  <BienDongChart data={data.bienDongHoSoTheoDonVi} onSelect={onBienDong} sx={rightCard} />
                </Box>
                <Box sx={rowSx}>
                  <CoCauDonViChart data={data.coCauHoSoTheoDonVi} onSelect={onCoCau} sx={leftCard} />
                  <DienBienChart data={data.dienBienMoMoiVaKetThuc} onSelect={onDienBien} sx={rightCard} />
                </Box>
              </Box>

              {/* Cột phải */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: GAP,
                  minWidth: 0,
                  [LG]: { flexDirection: 'row' },
                  [XL]: { flex: 1, flexDirection: 'column' },
                }}
              >
                <HeLucLuongChart data={data.loaiDoiTuong} onSelect={onHeLucLuong} sx={{ [LG]: { flex: 1 } }} />
                <CanhBaoNoiBat data={data.canhBaoNoiBat} sx={{ [LG]: { flex: 1 } }} />
              </Box>
            </Box>

            <DanhSachHoSoGrid drill={drill} />
          </>
        )}
      </Box>
    </LightThemeScope>
  );
}

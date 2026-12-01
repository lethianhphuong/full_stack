import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import {
  COLORS,
  CUC_OPTIONS,
  DOI_OPTIONS,
  HE_LUC_LUONG_OPTIONS,
  KY_BAO_CAO_OPTIONS,
  PHAM_VI_OPTIONS,
  PHONG_OPTIONS,
  TINH_OPTIONS,
} from '../constants';
import type { DashboardParams } from '../types';
import { tinhKhoangNgayKyBaoCao, toYmd, type KyBaoCao } from '../utils';

// ----------------------------------------------------------------------
// Thanh tìm kiếm (TT_TimKiem_View dùng chung với View1)
// Hàng 1: đơn vị · Hàng 2: kỳ báo cáo · Hàng 3: nút Tìm kiếm / Làm mới
// ----------------------------------------------------------------------

type Option = { value: string; label: string };
type PhamVi = 'toanQuoc' | 'capCuc' | 'tinhThanh';

interface FormState {
  capDonVi: PhamVi;
  maDonViHeLL: string;
  maCuc: Option[];
  maPhongCuc: Option[];
  maTinh: Option[];
  maPhongTinh: Option[];
  maDoi: Option[];
  baoCaoDinhKy: KyBaoCao;
  nam: number;
  thang: number;
  quy: number;
}

const now = new Date();
const MIN_YEAR = 2025;

const initialState = (): FormState => ({
  capDonVi: 'toanQuoc',
  maDonViHeLL: '',
  maCuc: [],
  maPhongCuc: [],
  maTinh: [],
  maPhongTinh: [],
  maDoi: [],
  baoCaoDinhKy: 'month',
  nam: now.getFullYear(),
  thang: now.getMonth() + 1,
  quy: Math.floor(now.getMonth() / 3) + 1,
});

type Props = {
  onSearch: (params: DashboardParams) => void;
  loading?: boolean;
};

const fieldSx = { minWidth: 0 };

export default function SearchFilterBar({ onSearch, loading }: Props) {
  const [form, setForm] = useState<FormState>(initialState);
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));

  const buildParams = (f: FormState): DashboardParams => {
    const nam = Math.min(Math.max(f.nam || now.getFullYear(), MIN_YEAR), now.getFullYear());
    const { start, end } = tinhKhoangNgayKyBaoCao(f.baoCaoDinhKy, nam, f.thang, f.quy);
    const donVi =
      f.capDonVi === 'capCuc'
        ? [...f.maDoi, ...f.maPhongCuc, ...f.maCuc]
        : f.capDonVi === 'tinhThanh'
          ? [...f.maDoi, ...f.maPhongTinh, ...f.maTinh]
          : [];
    const maDonVi = donVi.length ? donVi.map((o) => o.value).join(',') : f.maDonViHeLL;
    return { fromDate: toYmd(start), toDate: toYmd(end), maDonVi };
  };

  const handleSearch = () => onSearch(buildParams(form));
  const handleReset = () => {
    const f = initialState();
    setForm(f);
    onSearch(buildParams(f));
  };

  const multi = (key: 'maCuc' | 'maPhongCuc' | 'maTinh' | 'maPhongTinh' | 'maDoi', label: string, options: Option[], disabled = false) => (
    <Autocomplete
      multiple
      size="small"
      limitTags={2}
      options={options}
      value={form[key]}
      disabled={disabled}
      onChange={(_, v) => set(key, v)}
      getOptionLabel={(o) => o.label}
      isOptionEqualToValue={(a, b) => a.value === b.value}
      renderInput={(p) => <TextField {...p} label={label} placeholder={disabled ? '' : 'Chọn...'} />}
      sx={{ flex: 1, ...fieldSx }}
    />
  );

  const namMax = now.getFullYear();

  return (
    <Box
      sx={{
        bgcolor: '#fff',
        border: `1px solid ${COLORS.border}`,
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,.05)',
        p: '12px 12px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        '& .MuiInputBase-root': { bgcolor: '#fff' },
      }}
    >
      {/* Hàng 1: đơn vị */}
      <Box sx={{ display: 'flex', gap: '10px', flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
        <TextField
          select
          required
          size="small"
          label="Phạm vi thống kê"
          value={form.capDonVi}
          onChange={(e) =>
            setForm((f) => ({
              ...initialState(),
              baoCaoDinhKy: f.baoCaoDinhKy,
              nam: f.nam,
              thang: f.thang,
              quy: f.quy,
              capDonVi: e.target.value as PhamVi,
            }))
          }
          sx={{ flex: 0.6, minWidth: 180 }}
        >
          {PHAM_VI_OPTIONS.map((o) => (
            <MenuItem key={o.value} value={o.value}>
              {o.label}
            </MenuItem>
          ))}
        </TextField>

        {form.capDonVi === 'toanQuoc' && (
          <TextField
            select
            size="small"
            label="Chọn hệ lực lượng"
            value={form.maDonViHeLL}
            onChange={(e) => set('maDonViHeLL', e.target.value)}
            sx={{ flex: 1, ...fieldSx }}
          >
            <MenuItem value="">Tất cả</MenuItem>
            {HE_LUC_LUONG_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        )}

        {form.capDonVi === 'capCuc' && (
          <>
            {multi('maCuc', 'Chọn Cục', CUC_OPTIONS)}
            {multi('maPhongCuc', 'Chọn phòng thuộc Cục', PHONG_OPTIONS, form.maCuc.length !== 1)}
            {multi('maDoi', 'Chọn đội', DOI_OPTIONS, form.maPhongCuc.length !== 1)}
          </>
        )}

        {form.capDonVi === 'tinhThanh' && (
          <>
            {multi('maTinh', 'Chọn tỉnh thành', TINH_OPTIONS)}
            {multi('maPhongTinh', 'Chọn Phòng/Xã/Phường', PHONG_OPTIONS, form.maTinh.length !== 1)}
            {multi('maDoi', 'Chọn đội', DOI_OPTIONS, form.maPhongTinh.length !== 1)}
          </>
        )}
      </Box>

      {/* Hàng 2: kỳ báo cáo */}
      <Box sx={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <TextField
          select
          required
          size="small"
          label="Kỳ báo cáo"
          value={form.baoCaoDinhKy}
          onChange={(e) => set('baoCaoDinhKy', e.target.value as KyBaoCao)}
          sx={{ width: 200 }}
        >
          {KY_BAO_CAO_OPTIONS.map((o) => (
            <MenuItem key={o.value} value={o.value}>
              {o.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          size="small"
          type="number"
          label="Nhập năm"
          value={form.nam || ''}
          onChange={(e) => set('nam', Number(e.target.value.slice(0, 4)))}
          slotProps={{ htmlInput: { min: MIN_YEAR, max: namMax } }}
          error={!!form.nam && (form.nam < MIN_YEAR || form.nam > namMax)}
          sx={{ width: 140 }}
        />

        {form.baoCaoDinhKy === 'month' && (
          <TextField
            select
            size="small"
            label="Chọn tháng"
            value={form.thang}
            onChange={(e) => set('thang', Number(e.target.value))}
            sx={{ width: 140 }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <MenuItem key={i + 1} value={i + 1}>
                Tháng {i + 1}
              </MenuItem>
            ))}
          </TextField>
        )}

        {form.baoCaoDinhKy === 'quarter' && (
          <TextField
            select
            size="small"
            label="Chọn quý"
            value={form.quy}
            onChange={(e) => set('quy', Number(e.target.value))}
            sx={{ width: 140 }}
          >
            {[1, 2, 3, 4].map((q) => (
              <MenuItem key={q} value={q}>
                Quý {q}
              </MenuItem>
            ))}
          </TextField>
        )}
      </Box>

      {/* Hàng 3: nút */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <Button variant="contained" size="small" onClick={handleSearch} disabled={loading} sx={{ minWidth: 110 }}>
          Tìm kiếm
        </Button>
        <Button variant="outlined" size="small" color="inherit" onClick={handleReset} disabled={loading} sx={{ minWidth: 110 }}>
          Làm mới
        </Button>
      </Box>
    </Box>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef,
} from 'material-react-table';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import UndoIcon from '@mui/icons-material/Undo';
import { MRT_Localization_VI } from '@/atoms/data-table/localization-vi';
import { fetchDanhSachHoSo } from '../api';
import {
  COLORS,
  LOAI_HO_SO_CONFIG,
  LOAI_HO_SO_DEFAULT_COLOR,
  LOAI_HO_SO_OPTIONS,
  TRANG_THAI_BADGE,
  TRANG_THAI_BADGE_DEFAULT,
  TRANG_THAI_OPTIONS,
} from '../constants';
import type { DrillInfo, HoSo, HoSoFilter } from '../types';
import { buildDanhSachParams, ymdDashToDmy } from '../utils';
import { SvgIcon } from './icons';
import { CardIcon } from './TcnCard';

// ----------------------------------------------------------------------
// Grid "Danh sách hồ sơ" (DS_Hoso_GridView3): ẩn mặc định, hiện khi drill-down
// ----------------------------------------------------------------------

const EMPTY_FILTER: HoSoFilter = {
  loaiHoSo: '',
  trangThai: '',
  tuNgayQuanLy: '',
  denNgayQuanLy: '',
  tenDoiTuong: '',
};

type Props = {
  /** Phần tử vừa click; null = ẩn grid */
  drill: DrillInfo | null;
};

export default function DanhSachHoSoGrid({ drill }: Props) {
  const [filter, setFilter] = useState<HoSoFilter>(EMPTY_FILTER);
  const [rows, setRows] = useState<HoSo[]>([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const rootRef = useRef<HTMLDivElement>(null);
  const reqId = useRef(0);

  const load = async (info: DrillInfo, f: HoSoFilter, scroll = false) => {
    const id = ++reqId.current;
    const params = buildDanhSachParams(info);
    const ymd = (s: string) => s.replace(/-/g, '');
    Object.assign(params.json, {
      ...(f.loaiHoSo && { loaiHoSo: f.loaiHoSo }),
      ...(f.trangThai && { trangThai: f.trangThai }),
      ...(f.tuNgayQuanLy && { tuNgayQuanLy: ymd(f.tuNgayQuanLy) }),
      ...(f.denNgayQuanLy && { denNgayQuanLy: ymd(f.denNgayQuanLy) }),
      ...(f.tenDoiTuong.trim() && { tenDoiTuong: f.tenDoiTuong.trim() }),
    });
    setLoading(true);
    try {
      const data = await fetchDanhSachHoSo(params);
      if (id !== reqId.current) return;
      setRows(data);
      setPagination((p) => ({ ...p, pageIndex: 0 }));
      // Lần click biểu đồ: rỗng thì ẩn cả card; khi lọc vẫn giữ card để sửa điều kiện
      if (scroll) {
        setVisible(data.length > 0);
        if (data.length > 0) {
          requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        }
      }
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  };

  // Mỗi lần click biểu đồ mới: reset điều kiện lọc rồi tải
  useEffect(() => {
    setFilter(EMPTY_FILTER);
    if (!drill) {
      reqId.current++;
      setVisible(false);
      setRows([]);
      return;
    }
    load(drill, EMPTY_FILTER, true);
  }, [drill]);

  const handleSearch = () => drill && load(drill, filter);
  const handleReset = () => {
    setFilter(EMPTY_FILTER);
    if (drill) load(drill, EMPTY_FILTER);
  };
  const onEnter = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const columns = useMemo<MRT_ColumnDef<HoSo>[]>(
    () => [
      {
        id: 'thaoTac',
        header: 'Thao tác',
        size: 92,
        enableSorting: false,
        muiTableHeadCellProps: { align: 'center' },
        muiTableBodyCellProps: { align: 'center' },
        Cell: ({ row }) => (
          <Tooltip title="Xem chi tiết">
            <IconButton
              size="small"
              onClick={() => console.log('Xem chi tiết hồ sơ', row.original)}
              sx={{
                width: 28,
                height: 28,
                borderRadius: '7px',
                border: '1px solid #dbeafe',
                bgcolor: '#eff6ff',
                color: '#2563eb',
                '&:hover': { bgcolor: '#2563eb', color: '#fff' },
              }}
            >
              <SvgIcon name="eye" size={15} />
            </IconButton>
          </Tooltip>
        ),
      },
      {
        accessorKey: 'tenLoaiHoSo',
        header: 'Loại hồ sơ',
        size: 170,
        Cell: ({ row }) => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                flexShrink: 0,
                bgcolor: LOAI_HO_SO_CONFIG[row.original.loaiHoSoCode]?.hex ?? LOAI_HO_SO_DEFAULT_COLOR,
              }}
            />
            <Box component="span" sx={{ fontWeight: 600, color: '#1e293b' }}>
              {row.original.tenLoaiHoSo}
            </Box>
          </Box>
        ),
      },
      {
        accessorKey: 'ngayDuaVaoQuanLy',
        header: 'Ngày đưa vào quản lý',
        size: 180,
        muiTableHeadCellProps: { align: 'center' },
        muiTableBodyCellProps: { align: 'center' },
        Cell: ({ cell }) => (
          <Box component="span" sx={{ fontWeight: 700, color: COLORS.text, fontVariantNumeric: 'tabular-nums' }}>
            {ymdDashToDmy(cell.getValue<string>())}
          </Box>
        ),
      },
      {
        accessorKey: 'trangThai',
        header: 'Trạng thái',
        size: 160,
        muiTableHeadCellProps: { align: 'center' },
        muiTableBodyCellProps: { align: 'center' },
        Cell: ({ row }) => {
          const b = TRANG_THAI_BADGE[row.original.trangThaiCode] ?? TRANG_THAI_BADGE_DEFAULT;
          return (
            <Box
              component="span"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                borderRadius: '999px',
                p: '2px 10px',
                fontSize: 12,
                fontWeight: 600,
                lineHeight: '18px',
                color: b.color,
                bgcolor: b.bg,
                border: `1px solid ${b.border}`,
                whiteSpace: 'nowrap',
                '&::before': {
                  content: '""',
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: 'currentColor',
                },
              }}
            >
              {row.original.trangThai}
            </Box>
          );
        },
      },
      {
        accessorKey: 'tenDoiTuong',
        header: 'Tên đối tượng',
        size: 260,
        minSize: 220,
        grow: true,
        Cell: ({ cell }) => (
          <Box component="span" title={cell.getValue<string>()} sx={{ fontWeight: 600, color: COLORS.text }}>
            {cell.getValue<string>()}
          </Box>
        ),
      },
    ],
    []
  );

  const table = useMaterialReactTable({
    columns,
    data: rows,
    localization: { ...MRT_Localization_VI, noRecordsToDisplay: 'Không có hồ sơ' },
    layoutMode: 'grid',
    enableRowNumbers: true,
    rowNumberDisplayMode: 'static',
    enableColumnActions: false,
    enableColumnFilters: false,
    enableGlobalFilter: false,
    enableTopToolbar: false,
    enableDensityToggle: false,
    enableFullScreenToggle: false,
    enableHiding: false,
    enableStickyHeader: true,
    state: { isLoading: loading, pagination },
    onPaginationChange: setPagination,
    paginationDisplayMode: 'pages',
    displayColumnDefOptions: {
      'mrt-row-numbers': {
        header: 'STT',
        size: 64,
        muiTableHeadCellProps: { align: 'center' },
        muiTableBodyCellProps: { align: 'center' },
      },
    },
    muiPaginationProps: {
      rowsPerPageOptions: [5, 10, 20, 50],
      showFirstButton: false,
      showLastButton: false,
    },
    muiTablePaperProps: { elevation: 0, sx: { borderRadius: 0, boxShadow: 'none' } },
    muiTableContainerProps: { sx: { maxHeight: 440 } },
    muiTableHeadCellProps: {
      sx: {
        bgcolor: '#f8fafc',
        color: COLORS.textSub,
        fontSize: 11.5,
        fontWeight: 700,
        p: '11px 12px',
        borderRight: `1px solid ${COLORS.gridLine}`,
        '&[aria-sort="ascending"], &[aria-sort="descending"]': { color: '#1d4ed8' },
      },
    },
    muiTableBodyRowProps: {
      sx: {
        '&:nth-of-type(even) td': { bgcolor: '#fbfcfe' },
        '&:hover td': { bgcolor: '#f0f6ff !important' },
      },
    },
    muiTableBodyCellProps: {
      sx: {
        p: '11px 12px',
        fontSize: 13,
        lineHeight: '22px',
        color: '#334155',
        borderBottom: '1px solid #f1f5f9',
      },
    },
    muiBottomToolbarProps: {
      sx: { bgcolor: '#f8fafc', borderTop: `1px solid ${COLORS.borderLight}`, fontSize: 12.5, color: COLORS.textSub },
    },
    renderBottomToolbarCustomActions: () => {
      const total = rows.length;
      const from = total ? pagination.pageIndex * pagination.pageSize + 1 : 0;
      const to = Math.min(total, (pagination.pageIndex + 1) * pagination.pageSize);
      const pages = Math.max(1, Math.ceil(total / pagination.pageSize));
      return (
        <Box sx={{ fontSize: 12.5, color: COLORS.textSub, pl: '6px', display: 'flex', gap: 2, alignItems: 'center' }}>
          <span>{total ? `Hiển thị ${from} - ${to} / ${total} hồ sơ` : 'Không có hồ sơ'}</span>
          {total > 0 && <span>{`Trang ${pagination.pageIndex + 1} / ${pages}`}</span>}
        </Box>
      );
    },
  });

  if (!visible) return null;

  return (
    <Box
      ref={rootRef}
      sx={{
        mt: '12px',
        mb: '16px',
        bgcolor: '#fff',
        border: `1px solid ${COLORS.borderLight}`,
        borderRadius: '10px',
        boxShadow: '0 1px 2px rgba(15,23,42,.06), 0 4px 12px -6px rgba(15,23,42,.12)',
        overflow: 'hidden',
        minHeight: 260,
        scrollMarginTop: 16,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: '14px 18px',
          borderBottom: `1px solid ${COLORS.borderLight}`,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <CardIcon icon="list" tone="blue" />
        <Box component="h3" sx={{ m: 0, fontSize: 14, fontWeight: 800, color: COLORS.text }}>
          Danh sách hồ sơ
          {drill?.label && (
            <Box component="span" sx={{ fontWeight: 600, color: COLORS.textSub }}>
              {` — ${drill.label}`}
            </Box>
          )}
        </Box>
      </Box>

      {/* Thanh lọc */}
      <Box
        sx={{
          bgcolor: '#f8fafc',
          p: '10px 12px 8px',
          borderBottom: `1px solid ${COLORS.borderLight}`,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '10px',
          '& .MuiInputBase-root': { bgcolor: '#fff' },
        }}
      >
        <TextField
          select
          size="small"
          label="Loại hồ sơ"
          value={filter.loaiHoSo}
          onChange={(e) => setFilter((f) => ({ ...f, loaiHoSo: e.target.value }))}
          sx={{ width: 180 }}
        >
          <MenuItem value="">Tất cả</MenuItem>
          {LOAI_HO_SO_OPTIONS.map((o) => (
            <MenuItem key={o.value} value={o.value}>
              {o.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="Trạng thái"
          value={filter.trangThai}
          onChange={(e) => setFilter((f) => ({ ...f, trangThai: e.target.value }))}
          sx={{ width: 170 }}
        >
          <MenuItem value="">Tất cả</MenuItem>
          {TRANG_THAI_OPTIONS.map((o) => (
            <MenuItem key={o.value} value={o.value}>
              {o.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          type="date"
          label="Đưa vào quản lý từ ngày"
          value={filter.tuNgayQuanLy}
          onChange={(e) => setFilter((f) => ({ ...f, tuNgayQuanLy: e.target.value }))}
          onKeyDown={onEnter}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: filter.denNgayQuanLy || undefined } }}
          sx={{ width: 190 }}
        />
        <TextField
          size="small"
          type="date"
          label="Đến ngày"
          value={filter.denNgayQuanLy}
          onChange={(e) => setFilter((f) => ({ ...f, denNgayQuanLy: e.target.value }))}
          onKeyDown={onEnter}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: filter.tuNgayQuanLy || undefined } }}
          sx={{ width: 160 }}
        />
        <TextField
          size="small"
          label="Tên đối tượng"
          placeholder="Nhập tên đối tượng..."
          value={filter.tenDoiTuong}
          onChange={(e) => setFilter((f) => ({ ...f, tenDoiTuong: e.target.value }))}
          onKeyDown={onEnter}
          sx={{ flex: 1, minWidth: 180 }}
        />
        <Button variant="contained" size="small" startIcon={<SearchIcon />} onClick={handleSearch}>
          Tìm kiếm
        </Button>
        <Button variant="outlined" size="small" color="inherit" startIcon={<UndoIcon />} onClick={handleReset}>
          Làm mới
        </Button>
      </Box>

      <MaterialReactTable table={table} />
    </Box>
  );
}

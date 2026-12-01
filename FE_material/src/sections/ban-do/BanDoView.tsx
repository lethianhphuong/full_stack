import { useState } from 'react';
import Box from '@mui/material/Box';
import { AppPageContainer } from '@/components';
import type { AppPageTabItem } from '@/components';
import Iconify from '@/components/iconify';
import LightThemeScope from '@/theme/LightThemeScope';
import { THEME } from './constants';
import TabToMau from './TabToMau';
import TabBanDoXem from './TabBanDoXem';

// ----------------------------------------------------------------------
// Bản đồ 34 tỉnh (clone 2 tab đầu của ExtJS BanDoTinhThanh_View, route #ban-do-34-tinh)
// Dùng AppPageContainer: tiêu đề + breadcrumb lấy từ route, 2 tab ở header.
// Thân trang lấp đầy chiều cao còn lại; mỗi tab tạo bản đồ riêng và huỷ khi chuyển tab.
// ----------------------------------------------------------------------

type TabKey = 'to-mau' | 'ban-do';

const TABS: AppPageTabItem[] = [
  {
    key: 'to-mau',
    tab: (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
        <Iconify icon="solar:pallete-2-bold-duotone" width={18} />
        Tô màu và danh sách
      </Box>
    ),
  },
  {
    key: 'ban-do',
    tab: (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
        <Iconify icon="solar:map-bold-duotone" width={18} />
        Bản đồ
      </Box>
    ),
  },
];

export default function BanDoView() {
  const [tab, setTab] = useState<TabKey>('to-mau');

  return (
    <AppPageContainer tabList={TABS} tabActiveKey={tab} hideTitle={true} maxWidth={false} onTabChange={(key) => setTab(key as TabKey)}>
      {/* Thân trang giữ giao diện sáng như bản ExtJS */}
      <LightThemeScope>
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            bgcolor: THEME.pageBg,
            border: `1px solid ${THEME.border}`,
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          {tab === 'to-mau' && <TabToMau />}
          {tab === 'ban-do' && <TabBanDoXem />}
        </Box>
      </LightThemeScope>
    </AppPageContainer>
  );
}

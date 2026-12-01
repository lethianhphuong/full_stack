import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import { palette } from './palette';
import { shadows, customShadows } from './shadows';
import { componentsOverrides } from './overrides';

// ----------------------------------------------------------------------
// Ép giao diện sáng cho một vùng trang (VD: màn clone từ ExtJS có card nền trắng cố định),
// kể cả khi người dùng bật chế độ tối. Giữ font, màu chủ đạo và hướng chữ của theme ngoài.
// ----------------------------------------------------------------------

export default function LightThemeScope({ children }: { children: ReactNode }) {
  const outer = useTheme();

  const theme = useMemo(() => {
    if (outer.palette.mode === 'light') return outer;
    const base = palette('light');
    const t = createTheme({
      palette: { ...base, primary: outer.palette.primary },
      typography: outer.typography,
      shape: outer.shape,
      shadows: shadows('light'),
      customShadows: customShadows('light'),
      direction: outer.direction,
      breakpoints: outer.breakpoints,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    t.components = componentsOverrides(t) as any;
    return t;
  }, [outer]);

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

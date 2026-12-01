// ----------------------------------------------------------------------
// Kiểu dữ liệu cho thư viện VnMap (bản đồ SVG 34 tỉnh thành)
// ----------------------------------------------------------------------

export interface VnMapProvince {
  id: string;
  name: string;
  fullName: string;
  code: string;
  region: string;
  regionName: string;
  color?: string;
}

export type VnMapColors = Record<string, string>;

export interface VnMapOptions {
  readOnly?: boolean;
  zoom?: boolean;
  zoomOnClick?: boolean;
  activeOnClick?: boolean;
  labels?: boolean;
  cities?: boolean;
  radar?: boolean | { on: boolean };
  colors?: VnMapColors;
  current?: string;
  onChange?: (id: string, color: string | null, all: VnMapColors) => void;
  onClick?: (tinh: VnMapProvince) => void;
  onHover?: (id: string | null) => void;
  onRadarToggle?: (on: boolean) => void;
}

export interface VnMapInstance {
  setColor: (id: string, color: string) => void;
  clearColor: (id: string) => void;
  setColors: (colors: VnMapColors) => void;
  getColors: () => VnMapColors;
  clearAll: () => void;
  fillAll: (color: string) => void;
  applyRegionColors: () => void;
  setCurrent: (color: string) => void;
  setEraser: (on: boolean) => void;
  zoomTo: (id: string) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  setRadar: (on: boolean) => void;
  isRadarOn: () => boolean;
  setActive: (id: string | null) => void;
  getActive: () => string | null;
  destroy: () => void;
}

export interface VnMapStatic {
  create: (host: HTMLElement, options?: VnMapOptions) => VnMapInstance;
  PROVINCES: VnMapProvince[];
  byId: (id: string) => VnMapProvince | undefined;
  byCode: (code: string) => VnMapProvince | undefined;
  regionColors: () => VnMapColors;
}

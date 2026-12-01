import './VnMap.js';
import './vnmap.css';
import type { VnMapStatic } from './types';

export * from './types';

/** Thư viện VnMap (gán vào window khi import VnMap.js) */
export const VnMap = (window as unknown as { VnMap: VnMapStatic }).VnMap;

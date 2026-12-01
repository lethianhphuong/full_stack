import type { ApexOptions } from 'apexcharts';
import { COLORS, FONT_FAMILY } from '../constants';
import { fmt } from '../utils';

// ----------------------------------------------------------------------
// Tuỳ chọn ApexCharts dùng chung cho các biểu đồ của màn hình
// ----------------------------------------------------------------------

export const AXIS_LABEL_STYLE = { colors: COLORS.textSub, fontSize: '11px', fontWeight: 600 };
export const CATEGORY_LABEL_STYLE = { colors: COLORS.text, fontSize: '11px', fontWeight: 600 };

/** Tuỳ chọn chung, merge nông theo từng nhóm với options của từng biểu đồ */
export function baseOptions(o: ApexOptions): ApexOptions {
  return {
    ...o,
    chart: {
      fontFamily: FONT_FAMILY,
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: false },
      parentHeightOffset: 0,
      ...o.chart,
    },
    states: {
      hover: { filter: { type: 'none' } },
      active: { filter: { type: 'none' } },
      ...o.states,
    },
    grid: {
      borderColor: COLORS.gridLine,
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      ...o.grid,
    },
    legend: { show: false, ...o.legend },
    tooltip: { theme: 'light', ...o.tooltip },
    yaxis: o.yaxis ?? {
      min: 0,
      labels: { style: AXIS_LABEL_STYLE, formatter: (v: number) => fmt(Math.round(v)) },
    },
  };
}

/** Tooltip một dòng giống Ext (`text`) */
export const tooltipHtml = (text: string) =>
  `<div style="padding:6px 10px;font-size:12px;font-weight:600;color:${COLORS.text};white-space:nowrap">${text}</div>`;

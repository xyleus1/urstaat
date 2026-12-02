import { init, use } from 'echarts/core';
import { BarChart } from 'echarts/charts';
import { GridComponent } from 'echarts/components';
import { SVGRenderer } from 'echarts/renderers';
import { scaleLinear } from 'd3-scale';

use([BarChart, GridComponent, SVGRenderer]);

// ECharts owns the marks; ordinary HTML keeps company names selectable,
// keyboard accessible and fully wrapped at every popup/drawer width.
export function mountProductionBars(host, rows, { reducedMotion = false } = {}) {
  const canvas = host.querySelector('.production-marks');
  const list = host.querySelector('.production-rows');
  if (!canvas || !list || !rows.length) return { destroy() {} };
  const maximum = Math.min(100, scaleLinear().domain([0, Math.max(...rows.map(row => row.share * 100))]).nice(3).domain()[1] || 1);
  host.dataset.domainMax = maximum;
  host.querySelector('.production-scale-max').textContent = `${maximum.toLocaleString('en-US',{maximumFractionDigits:2})}%`;
  let chart, lastWidth = 0, lastRowHeight = 0, frame;
  function resize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!host.isConnected) return;
      const width = host.clientWidth;
      if (!width) return;
      const labels = [...list.querySelectorAll('.production-name')];
      const rowHeight = Math.max(46, ...labels.map(el => Math.ceil(el.getBoundingClientRect().height) + 16));
      if (width === lastWidth && rowHeight === lastRowHeight) return;
      lastWidth = width; lastRowHeight = rowHeight;
      list.style.setProperty('--production-row-height', `${rowHeight}px`);
      const height = rows.length * rowHeight;
      canvas.style.height = `${height}px`;
      const first = list.querySelector('.production-row');
      const labelWidth = first.querySelector('.production-name').getBoundingClientRect().width;
      const valueWidth = first.querySelector('.production-value').getBoundingClientRect().width;
      const initial = !chart;
      chart ||= init(canvas, null, { renderer: 'svg', width, height });
      chart.resize({ width, height, silent: true });
      chart.setOption({
        animation: initial && !reducedMotion,
        animationDuration: 260,
        animationEasing: 'cubicOut',
        grid: { left: labelWidth + 12, right: valueWidth + 12, top: 0, bottom: 0 },
        xAxis: { type: 'value', min: 0, max: maximum, show: false },
        yAxis: { type: 'category', inverse: true, data: rows.map(row => row.companyId), show: false },
        series: [{
          type: 'bar', silent: true, barWidth: 7,
          data: rows.map(row => row.share * 100),
          itemStyle: { color: '#FFFFFF' },
          showBackground: true,
          backgroundStyle: { color: 'rgba(255,255,255,0.065)' },
          emphasis: { disabled: true },
        }],
      });
      host.dataset.chartReady = 'true';
    });
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    destroy() { observer.disconnect(); cancelAnimationFrame(frame); chart?.dispose(); },
  };
}

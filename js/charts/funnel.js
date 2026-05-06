/* =============================================================
   S10: Funnel chart — сквозная воронка ловушки ПИК
   показ → клик → переход → заявка
   ============================================================= */

function renderFunnel(selector) {
  const el = document.querySelector(selector);
  if (!el) return;

  const chart = echarts.init(el, null, { renderer: 'svg' });

  const option = {
    color: ['#001A3D', '#0468FF', '#00D9FF', '#10B981'],
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}%',
      backgroundColor: '#001A3D',
      borderColor: '#001A3D',
      textStyle: { color: '#fff', fontFamily: 'Inter' },
    },
    series: [
      {
        type: 'funnel',
        orient: 'horizontal',
        left: '2%',
        top: '10%',
        bottom: '10%',
        width: '96%',
        min: 0,
        max: 100,
        minSize: '20%',
        maxSize: '100%',
        sort: 'descending',
        gap: 4,
        label: {
          show: true,
          position: 'inside',
          fontFamily: 'Inter',
          fontWeight: 700,
          fontSize: 13,
          color: '#fff',
          formatter: (p) => `${p.name}\n${p.value}%`,
        },
        labelLine: { show: false },
        itemStyle: {
          borderColor: '#fff',
          borderWidth: 2,
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(4, 104, 255, 0.3)',
          },
        },
        animationDuration: 1200,
        animationEasing: 'cubicOut',
        data: [
          { value: 100, name: 'Показ' },
          { value: 38, name: 'Клик' },
          { value: 22, name: 'Переход' },
          { value: 9,  name: 'Заявка' },
        ],
      },
    ],
  };

  chart.setOption(option);

  // Resize handler
  const ro = new ResizeObserver(() => chart.resize());
  ro.observe(el);
}

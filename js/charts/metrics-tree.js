/* =============================================================
   S9: Дерево метрик — D3 horizontal tree
   Цели → Категории метрик → Конкретные KPI
   ============================================================= */

const TREE_DATA = {
  name: 'Цель компании',
  sub: 'Рост выручки',
  type: 'goal',
  children: [
    {
      name: 'Цель MX',
      sub: 'Рост воронки',
      type: 'goal',
      children: [
        {
          name: 'Бизнес-метрики',
          type: 'business',
          children: [
            { name: 'Выручка от ловушки ПИК', sub: 'CPL × лиды или CPM × показы', type: 'business' },
            { name: 'ROI размещения', sub: 'выручка / затраты', type: 'business' },
            { name: 'Альтернативная стоимость', sub: 'opp. cost: ПИК vs другая ловушка', type: 'business' },
          ],
        },
        {
          name: 'Продуктовые метрики',
          type: 'product',
          children: [
            { name: 'Сквозная воронка', sub: 'показ → клик → переход → заявка', type: 'product' },
            { name: 'CTR ловушки', sub: 'клики / показы', type: 'product' },
            { name: 'Доля скрывших ловушку', sub: 'сигнал нерелевантности ловушки', type: 'product' },
          ],
        },
        {
          name: 'Технические метрики',
          type: 'tech',
          children: [
            { name: 'Time to Market', sub: 'задача → прод', type: 'tech' },
            { name: 'Сложность размещения', sub: '5-балльная шкала', type: 'tech' },
          ],
        },
      ],
    },
  ],
};

const NODE_COLORS = {
  goal:     { fill: '#001A3D', stroke: '#001A3D', text: '#FFFFFF' },
  business: { fill: '#0468FF', stroke: '#0468FF', text: '#FFFFFF' },
  product:  { fill: '#00D9FF', stroke: '#00D9FF', text: '#001A3D' },
  tech:     { fill: '#F9FBFF', stroke: '#94A3B8', text: '#0A2540' },
};

function renderMetricsTree(selector) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = '';

  const rect = container.getBoundingClientRect();
  const width = rect.width || 1400;
  const height = rect.height || 600;
  const margin = { top: 30, right: 280, bottom: 30, left: 220 };

  const svg = d3.select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet')
    .style('font-family', 'Inter, sans-serif');

  const g = svg.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const root = d3.hierarchy(TREE_DATA);
  const treeLayout = d3.tree()
    .size([height - margin.top - margin.bottom, width - margin.left - margin.right])
    .separation((a, b) => (a.parent === b.parent ? 1 : 1.3));

  treeLayout(root);

  const linkGen = d3.linkHorizontal()
    .x(d => d.y)
    .y(d => d.x);

  // Links
  const links = g.append('g').attr('class', 'tree-links')
    .selectAll('path')
    .data(root.links())
    .enter()
    .append('path')
    .attr('class', 'node-link')
    .attr('fill', 'none')
    .attr('stroke', '#E1E5EB')
    .attr('stroke-width', 1.5)
    .attr('stroke-dasharray', function () {
      const len = this.getTotalLength ? this.getTotalLength() : 0;
      return `${len} ${len}`;
    })
    .attr('d', linkGen);

  links.each(function () {
    const path = d3.select(this);
    const len = this.getTotalLength();
    path
      .attr('stroke-dasharray', `${len} ${len}`)
      .attr('stroke-dashoffset', len)
      .transition()
      .delay((d, i) => 200 + i * 60)
      .duration(700)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0);
  });

  // Nodes
  const node = g.append('g').attr('class', 'tree-nodes')
    .selectAll('g.node')
    .data(root.descendants())
    .enter()
    .append('g')
    .attr('class', 'node')
    .attr('transform', d => `translate(${d.y},${d.x})`)
    .style('opacity', 0);

  node.transition()
    .delay((d, i) => 100 + i * 70)
    .duration(450)
    .ease(d3.easeCubicOut)
    .style('opacity', 1);

  // Node card sizing
  function getCardSize(d) {
    const isLeaf = !d.children;
    const isGoal = d.data.type === 'goal';
    return {
      width: isGoal ? 180 : (isLeaf ? 220 : 200),
      height: isGoal ? 64 : (isLeaf ? 56 : 48),
    };
  }

  node.append('rect')
    .attr('class', 'node-rect')
    .attr('x', d => -getCardSize(d).width / 2)
    .attr('y', d => -getCardSize(d).height / 2)
    .attr('width', d => getCardSize(d).width)
    .attr('height', d => getCardSize(d).height)
    .attr('rx', 8)
    .attr('ry', 8)
    .attr('fill', d => NODE_COLORS[d.data.type].fill)
    .attr('stroke', d => NODE_COLORS[d.data.type].stroke)
    .attr('stroke-width', 1.5)
    .style('filter', d => d.data.type === 'goal' ? 'drop-shadow(0 4px 12px rgba(0, 26, 61, 0.25))' : 'none');

  // Node label
  node.append('text')
    .attr('class', 'node-label')
    .attr('text-anchor', 'middle')
    .attr('dy', d => d.data.sub ? '-0.1em' : '0.35em')
    .attr('fill', d => NODE_COLORS[d.data.type].text)
    .style('font-size', d => d.data.type === 'goal' ? '13px' : '12px')
    .style('font-weight', 600)
    .text(d => d.data.name);

  // Node sub label (description)
  node.filter(d => d.data.sub)
    .append('text')
    .attr('class', 'node-label-sub')
    .attr('text-anchor', 'middle')
    .attr('dy', '1.1em')
    .attr('fill', d => d.data.type === 'goal' || d.data.type === 'business'
      ? 'rgba(255,255,255,0.75)'
      : (d.data.type === 'product' ? 'rgba(0,26,61,0.65)' : '#6B7785'))
    .style('font-size', '10px')
    .style('font-weight', 400)
    .text(d => d.data.sub);

  // Hover: highlight path to root
  node.on('mouseenter', function (event, d) {
    let pathNodes = [];
    let cur = d;
    while (cur) { pathNodes.push(cur); cur = cur.parent; }

    links.transition().duration(200)
      .attr('stroke', l => pathNodes.includes(l.target) ? '#0468FF' : '#E1E5EB')
      .attr('stroke-width', l => pathNodes.includes(l.target) ? 2.5 : 1.5);

    node.transition().duration(200)
      .style('opacity', n => pathNodes.includes(n) || n === d ? 1 : 0.3);
  });

  node.on('mouseleave', function () {
    links.transition().duration(200)
      .attr('stroke', '#E1E5EB')
      .attr('stroke-width', 1.5);
    node.transition().duration(200).style('opacity', 1);
  });
}

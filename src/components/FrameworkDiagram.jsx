// SVG diagram renderer for all 69 frameworks
// viewBox: "0 0 280 170" for all types

const W = 280, H = 170;

/* ── helpers ──────────────────────────────────────────────────── */
function wrapSVGText(str, maxChars) {
  if (str.length <= maxChars) return [str];
  const mid = str.lastIndexOf(' ', maxChars) || maxChars;
  return [str.slice(0, mid).trim(), str.slice(mid).trim()];
}

function SVGText({ x, y, text, fs = 9, fill = '#0B1F44', fw = 600, anchor = 'middle', lineH = 11 }) {
  const lines = wrapSVGText(text, Math.floor(2.4 * (W / 2) / fs));
  const startY = lines.length === 1 ? y : y - lineH / 2;
  return lines.map((l, i) => (
    <text key={i} x={x} y={startY + i * lineH} textAnchor={anchor}
      fontSize={fs} fontWeight={fw} fill={fill} fontFamily="system-ui,sans-serif">
      {l}
    </text>
  ));
}

function ArrowMarker({ id, fill }) {
  return (
    <marker id={id} viewBox="0 0 8 8" refX="7" refY="4"
      markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L8,4 L0,8 z" fill={fill} />
    </marker>
  );
}

/* ── Matrix ───────────────────────────────────────────────────── */
function MatrixDiagram({ q, c }) {
  const [tl, tr, bl, br] = q;
  const [ctl, ctr, cbl, cbr] = c;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x={1} y={1} width={138} height={83} fill={ctl} rx={6} />
      <rect x={141} y={1} width={138} height={83} fill={ctr} rx={6} />
      <rect x={1} y={86} width={138} height={83} fill={cbl} rx={6} />
      <rect x={141} y={86} width={138} height={83} fill={cbr} rx={6} />
      <line x1={139} y1={4} x2={139} y2={166} stroke="#cbd5e1" strokeWidth="2" />
      <line x1={4} y1={84} x2={276} y2={84} stroke="#cbd5e1" strokeWidth="2" />
      <SVGText x={70} y={42} text={tl} fs={9} />
      <SVGText x={210} y={42} text={tr} fs={9} />
      <SVGText x={70} y={127} text={bl} fs={9} />
      <SVGText x={210} y={127} text={br} fs={9} />
    </svg>
  );
}

/* ── Flow ─────────────────────────────────────────────────────── */
function FlowDiagram({ steps, cycle, color }) {
  const n = Math.min(steps.length, 5);
  const bw = 44, bh = 32;
  const aw = 14;
  const totalW = n * bw + (n - 1) * aw;
  const sx = (W - totalW) / 2;
  const y = (H - bh) / 2;
  const mid = y + bh / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <defs>
        <ArrowMarker id={`arr-${color.replace('#', '')}`} fill="#94a3b8" />
        <ArrowMarker id={`arrc-${color.replace('#', '')}`} fill={color} />
      </defs>
      {steps.slice(0, n).map((step, i) => {
        const x = sx + i * (bw + aw);
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={bh} rx={6}
              fill={color} opacity={0.88 + i * 0.02} />
            {wrapSVGText(step, 7).map((line, li, arr) => (
              <text key={li} x={x + bw / 2} y={mid + (li - (arr.length - 1) / 2) * 11}
                textAnchor="middle" fontSize={8} fontWeight={700}
                fill="white" fontFamily="system-ui,sans-serif">{line}</text>
            ))}
            {i < n - 1 && (
              <line x1={x + bw + 1} y1={mid} x2={x + bw + aw - 1} y2={mid}
                stroke="#94a3b8" strokeWidth={1.5}
                markerEnd={`url(#arr-${color.replace('#', '')})`} />
            )}
          </g>
        );
      })}
      {cycle && n > 1 && (
        <path
          d={`M${sx + totalW},${y + bh * 0.75} C${sx + totalW + 24},${y + bh + 30} ${sx - 24},${y + bh + 30} ${sx},${y + bh * 0.75}`}
          stroke={color} strokeWidth={1.5} fill="none"
          markerEnd={`url(#arrc-${color.replace('#', '')})`} />
      )}
    </svg>
  );
}

/* ── Flow 8 steps (2 rows) ────────────────────────────────────── */
function Flow8Diagram({ steps, color }) {
  const row1 = steps.slice(0, 4), row2 = steps.slice(4);
  const bw = 56, bh = 28, aw = 12;
  const rowW = 4 * bw + 3 * aw;
  const sx = (W - rowW) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <defs><ArrowMarker id="arr8" fill="#94a3b8" /></defs>
      {[row1, row2].map((row, ri) => {
        const y = ri === 0 ? 32 : 100;
        const mid = y + bh / 2;
        return row.map((step, i) => {
          const x = sx + i * (bw + aw);
          return (
            <g key={`${ri}-${i}`}>
              <rect x={x} y={y} width={bw} height={bh} rx={5}
                fill={color} opacity={0.8 + (ri * 4 + i) * 0.025} />
              <text x={x + bw / 2} y={mid + 4} textAnchor="middle"
                fontSize={8} fontWeight={700} fill="white" fontFamily="system-ui,sans-serif">
                {step.length > 8 ? step.slice(0, 8) : step}
              </text>
              {i < row.length - 1 && (
                <line x1={x + bw + 1} y1={mid} x2={x + bw + aw - 1} y2={mid}
                  stroke="#94a3b8" strokeWidth={1.4} markerEnd="url(#arr8)" />
              )}
            </g>
          );
        });
      })}
      {/* connector down from row1 end to row2 start */}
      <path d={`M${sx + rowW},${32 + bh / 2} L${sx + rowW + 14},${32 + bh / 2} L${sx + rowW + 14},${100 + bh / 2} L${sx + rowW - 1},${100 + bh / 2}`}
        stroke="#94a3b8" strokeWidth={1.4} fill="none" markerEnd="url(#arr8)" />
      {/* step numbers */}
      {steps.map((_, i) => {
        const ri = i < 4 ? 0 : 1;
        const ci = i < 4 ? i : i - 4;
        const y = ri === 0 ? 32 : 100;
        const x = sx + ci * (bw + aw);
        return (
          <text key={`n${i}`} x={x + 5} y={y + 10} fontSize={7} fill="rgba(255,255,255,0.7)"
            fontFamily="system-ui,sans-serif">{i + 1}</text>
        );
      })}
    </svg>
  );
}

/* ── Hub / Radial ─────────────────────────────────────────────── */
function HubDiagram({ center, items, color }) {
  const n = items.length;
  const cx = W / 2, cy = H / 2;
  const rx = 95, ry = 58;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {items.map((item, i) => {
        const angle = (i * 2 * Math.PI / n) - Math.PI / 2;
        const x = cx + rx * Math.cos(angle);
        const y = cy + ry * Math.sin(angle);
        const nw = 42, nh = 22;
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y}
              stroke={color} strokeWidth={1.4} opacity={0.35} />
            <rect x={x - nw / 2} y={y - nh / 2} width={nw} height={nh}
              rx={5} fill={color} opacity={0.12} />
            <rect x={x - nw / 2} y={y - nh / 2} width={nw} height={nh}
              rx={5} fill="none" stroke={color} strokeWidth={1} opacity={0.4} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={7.5}
              fontWeight={700} fill={color} fontFamily="system-ui,sans-serif">
              {item.length > 11 ? item.slice(0, 10) + '…' : item}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={30} fill={color} />
      <circle cx={cx} cy={cy} r={30} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
      {wrapSVGText(center, 12).map((line, i, arr) => (
        <text key={i} x={cx} y={cy + (i - (arr.length - 1) / 2) * 11 + 4}
          textAnchor="middle" fontSize={8} fontWeight={800}
          fill="white" fontFamily="system-ui,sans-serif">{line}</text>
      ))}
    </svg>
  );
}

/* ── Layers / Stacked bars ────────────────────────────────────── */
function LayersDiagram({ rows, colors }) {
  const n = rows.length;
  const gap = 4;
  const totalGap = gap * (n - 1);
  const rh = (H - 20 - totalGap) / n;
  const sx = 10, sw = W - 20;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {rows.map((row, i) => {
        const y = 10 + i * (rh + gap);
        const c = colors[i] || '#0B1F44';
        return (
          <g key={i}>
            <rect x={sx} y={y} width={sw} height={rh} rx={6} fill={c} opacity={0.9} />
            {wrapSVGText(row, 36).map((line, li, arr) => (
              <text key={li} x={sx + sw / 2}
                y={y + rh / 2 + (li - (arr.length - 1) / 2) * 11 + 4}
                textAnchor="middle" fontSize={9} fontWeight={700}
                fill="white" fontFamily="system-ui,sans-serif">{line}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/* ── Donut chart ──────────────────────────────────────────────── */
function DonutDiagram({ segs }) {
  const cx = 95, cy = H / 2, R = 60, r = 36;
  let angle = -Math.PI / 2;
  const total = segs.reduce((s, x) => s + x.v, 0);

  function arc(seg) {
    const sweep = (seg.v / total) * 2 * Math.PI;
    const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
    const x2 = cx + R * Math.cos(angle + sweep), y2 = cy + R * Math.sin(angle + sweep);
    const x3 = cx + r * Math.cos(angle + sweep), y3 = cy + r * Math.sin(angle + sweep);
    const x4 = cx + r * Math.cos(angle), y4 = cy + r * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    const path = `M${x1},${y1} A${R},${R} 0 ${large},1 ${x2},${y2} L${x3},${y3} A${r},${r} 0 ${large},0 ${x4},${y4} Z`;
    angle += sweep;
    return path;
  }

  const paths = segs.map(s => ({ p: arc(s), c: s.c, l: s.l }));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {paths.map((seg, i) => (
        <path key={i} d={seg.p} fill={seg.c} stroke="white" strokeWidth={2} />
      ))}
      {/* legend */}
      {segs.map((seg, i) => (
        <g key={i}>
          <rect x={175} y={40 + i * 30} width={12} height={12} rx={3} fill={seg.c} />
          <text x={192} y={51 + i * 30} fontSize={9} fontWeight={600}
            fill="#374151" fontFamily="system-ui,sans-serif">{seg.l}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── Bar chart ────────────────────────────────────────────────── */
function BarDiagram({ items }) {
  const bh = 26, gap = 10;
  const totalH = items.length * bh + (items.length - 1) * gap;
  const sy = (H - totalH) / 2;
  const maxV = Math.max(...items.map(x => x.v));
  const maxW = W - 100;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {items.map((item, i) => {
        const y = sy + i * (bh + gap);
        const bw = (item.v / maxV) * maxW;
        return (
          <g key={i}>
            <text x={6} y={y + bh / 2 + 4} fontSize={8.5} fontWeight={600}
              fill="#374151" fontFamily="system-ui,sans-serif"
              style={{ dominantBaseline: 'auto' }}>
              {item.l.length > 14 ? item.l.slice(0, 14) : item.l}
            </text>
            <rect x={94} y={y} width={bw} height={bh} rx={5} fill={item.c} />
            <text x={94 + bw + 5} y={y + bh / 2 + 4} fontSize={9} fontWeight={700}
              fill={item.c} fontFamily="system-ui,sans-serif">{item.v}%</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Curves ───────────────────────────────────────────────────── */
function CurveDiagram({ kind }) {
  const ax = 24, ay = 10, aw = W - 30, ah = H - 24;

  const axisPaths = `M${ax},${ay} L${ax},${ay + ah} L${ax + aw},${ay + ah}`;
  const gold = '#D4AF37', navy = '#0B1F44', sky = '#0ea5e9', rose = '#e11d48';

  switch (kind) {
    case 'bell': {
      // Normal bell curve across plot area
      const pts = Array.from({ length: 60 }, (_, i) => {
        const t = (i / 59) * 6 - 3;
        const x = ax + (i / 59) * aw;
        const y = ay + ah - (Math.exp(-0.5 * t * t) * ah * 0.88);
        return `${x},${y}`;
      });
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${pts[0]} L${pts.join(' L')}`}
            stroke={navy} strokeWidth={2} fill={navy} fillOpacity={0.12} />
          <text x={ax + aw * 0.14} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Early</text>
          <text x={ax + aw * 0.38} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Early Maj</text>
          <text x={ax + aw * 0.62} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Late Maj</text>
          <text x={ax + aw * 0.86} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Laggards</text>
        </svg>
      );
    }
    case 'chasm': {
      const pts = Array.from({ length: 60 }, (_, i) => {
        const t = (i / 59) * 6 - 3;
        const x = ax + (i / 59) * aw;
        const dip = (i >= 18 && i <= 24) ? 0.55 : 1;
        const y = ay + ah - (Math.exp(-0.5 * t * t) * ah * 0.88 * dip);
        return { x, y };
      });
      const pathStr = pts.map(p => `${p.x},${p.y}`);
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${pathStr[0]} L${pathStr.join(' L')}`}
            stroke={navy} strokeWidth={2} fill={navy} fillOpacity={0.1} />
          {/* Chasm region */}
          <rect x={ax + (18 / 59) * aw} y={ay} width={(6 / 59) * aw}
            height={ah} fill="#fee2e2" opacity={0.5} />
          <text x={ax + (21 / 59) * aw} y={ay + ah / 2} textAnchor="middle"
            fontSize={8} fontWeight={700} fill={rose} fontFamily="system-ui,sans-serif"
            transform={`rotate(-90,${ax + (21 / 59) * aw},${ay + ah / 2})`}>CHASM</text>
          <text x={ax + aw * 0.17} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Early</text>
          <text x={ax + aw * 0.65} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Majority</text>
        </svg>
      );
    }
    case 'network': {
      // Exponential vs linear
      const lin = Array.from({ length: 30 }, (_, i) => {
        const x = ax + (i / 29) * aw;
        const y = ay + ah - (i / 29) * ah * 0.75;
        return `${x},${y}`;
      });
      const exp = Array.from({ length: 30 }, (_, i) => {
        const x = ax + (i / 29) * aw;
        const y = ay + ah - Math.pow(i / 29, 2.3) * ah * 0.88;
        return `${x},${y}`;
      });
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${lin.join(' L')}`} stroke="#94a3b8" strokeWidth={1.5} fill="none" strokeDasharray="4,3" />
          <path d={`M${exp.join(' L')}`} stroke={gold} strokeWidth={2.5} fill="none" />
          <text x={ax + aw * 0.75} y={ay + ah * 0.6} fontSize={8} fill={gold} fontWeight={700} fontFamily="system-ui,sans-serif">Network</text>
          <text x={ax + aw * 0.75} y={ay + ah * 0.8} fontSize={8} fill="#94a3b8" fontFamily="system-ui,sans-serif">Linear</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Users →</text>
        </svg>
      );
    }
    case 'queue': {
      const pts = Array.from({ length: 30 }, (_, i) => {
        const u = (i / 29) * 0.98;
        const x = ax + (i / 29) * aw;
        const rt = u < 0.95 ? u / (1 - u) : 20;
        const y = ay + ah - Math.min(rt / 20, 1) * ah * 0.88;
        return `${x},${y}`;
      });
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <line x1={ax + aw * 0.8} y1={ay} x2={ax + aw * 0.8} y2={ay + ah}
            stroke={rose} strokeWidth={1} strokeDasharray="3,3" />
          <text x={ax + aw * 0.8 + 3} y={ay + 14} fontSize={8} fill={rose} fontFamily="system-ui,sans-serif">80%</text>
          <path d={`M${pts.map(p => p).join(' L')}`} stroke={navy} strokeWidth={2} fill="none" />
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Utilisation →</text>
          <text x={ax + aw * 0.05} y={ay + 14} fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif" transform={`rotate(-90,${ax + 10},${ay + ah / 2})`}>Wait Time ↑</text>
        </svg>
      );
    }
    case 'cashflow': {
      const pts = Array.from({ length: 30 }, (_, i) => {
        const t = (i / 29) * 2.5 - 1.2;
        const x = ax + (i / 29) * aw;
        const y = ay + ah / 2 - Math.tanh(t * 2) * ah * 0.4;
        return `${x},${y}`;
      });
      const bep = ax + aw * 0.46;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <line x1={ax} y1={ay + ah / 2} x2={ax + aw} y2={ay + ah / 2}
            stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
          <path d={`M${pts.map(p => `${p.x},${p.y}`).join(' L')}`}
            stroke={navy} strokeWidth={2} fill="none" />
          <circle cx={bep} cy={ay + ah / 2} r={4} fill={gold} />
          <text x={bep + 6} y={ay + ah / 2 - 6} fontSize={8} fill={gold} fontWeight={700} fontFamily="system-ui,sans-serif">Payback</text>
          <text x={ax + aw * 0.1} y={ay + ah * 0.3} fontSize={8} fill={rose} fontFamily="system-ui,sans-serif">Invest</text>
          <text x={ax + aw * 0.65} y={ay + ah * 0.25} fontSize={8} fill="#059669" fontFamily="system-ui,sans-serif">Positive NPV</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Time →</text>
        </svg>
      );
    }
    case 'breakeven': {
      const cost = Array.from({ length: 20 }, (_, i) => {
        const x = ax + (i / 19) * aw;
        const y = ay + ah - (0.3 + (i / 19) * 0.5) * ah;
        return `${x},${y}`;
      });
      const rev = Array.from({ length: 20 }, (_, i) => {
        const x = ax + (i / 19) * aw;
        const y = ay + ah - (i / 19) * 0.75 * ah;
        return `${x},${y}`;
      });
      const bex = ax + aw * 0.4;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${cost.map(p => `${p.x},${p.y}`).join(' L')}`} stroke={rose} strokeWidth={2} fill="none" />
          <path d={`M${rev.map(p => `${p.x},${p.y}`).join(' L')}`} stroke="#059669" strokeWidth={2} fill="none" />
          <circle cx={bex} cy={ay + ah - 0.3 * ah} r={5} fill={gold} stroke="white" strokeWidth={1.5} />
          <text x={bex + 7} y={ay + ah - 0.3 * ah - 4} fontSize={8} fill={gold} fontWeight={700} fontFamily="system-ui,sans-serif">Break-even</text>
          <text x={ax + aw * 0.75} y={ay + ah * 0.1} fontSize={8} fill="#059669" fontFamily="system-ui,sans-serif">Revenue</text>
          <text x={ax + aw * 0.55} y={ay + ah * 0.42} fontSize={8} fill={rose} fontFamily="system-ui,sans-serif">Total Cost</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Volume →</text>
        </svg>
      );
    }
    case 'scurve': {
      const pts = Array.from({ length: 30 }, (_, i) => {
        const t = (i / 29) * 10 - 5;
        const x = ax + (i / 29) * aw;
        const y = ay + ah - (1 / (1 + Math.exp(-t * 0.9))) * ah * 0.85;
        return `${x},${y}`;
      });
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${pts.map(p => `${p.x},${p.y}`).join(' L')}`}
            stroke={gold} strokeWidth={2.5} fill="none" />
          <text x={ax + aw * 0.1} y={ay + ah - ah * 0.1} fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Slow</text>
          <text x={ax + aw * 0.42} y={ay + ah * 0.5} fontSize={8} fill={gold} fontWeight={700} fontFamily="system-ui,sans-serif">Accelerate</text>
          <text x={ax + aw * 0.78} y={ay + ah * 0.1} fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Plateau</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Time →</text>
        </svg>
      );
    }
    case 'glidepath': {
      const baseline = ay + ah - ah * 0.1;
      const target = ay + ah - ah * 0.9;
      const actual = Array.from({ length: 15 }, (_, i) => {
        const x = ax + (i / 14) * aw * 0.55;
        const prog = Math.pow(i / 14, 0.8) * 0.65;
        const y = baseline - prog * (baseline - target);
        return `${x},${y}`;
      });
      const idealX = ax + aw * 0.55;
      const idealY = baseline - 0.55 * (baseline - target);
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          {/* ideal line */}
          <line x1={ax} y1={baseline} x2={ax + aw} y2={target}
            stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4,3" />
          {/* actual */}
          <path d={`M${actual.join(' L')}`} stroke={gold} strokeWidth={2.5} fill="none" />
          {/* gap dot */}
          <circle cx={idealX} cy={idealY} r={4} fill="#059669" />
          <text x={idealX + 6} y={idealY - 4} fontSize={8} fill="#059669" fontWeight={700} fontFamily="system-ui,sans-serif">On Track</text>
          <text x={ax + 4} y={target - 6} fontSize={8} fill={navy} fontFamily="system-ui,sans-serif">Target</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Time →</text>
        </svg>
      );
    }
    case 'forecast': {
      const hist = Array.from({ length: 18 }, (_, i) => {
        const x = ax + (i / 29) * aw;
        const noise = (Math.sin(i * 1.3) * 0.08) + (Math.sin(i * 2.7) * 0.05);
        const y = ay + ah - (0.2 + (i / 29) * 0.5 + noise) * ah;
        return { x, y };
      });
      const fore = Array.from({ length: 12 }, (_, i) => {
        const j = 18 + i;
        const x = ax + (j / 29) * aw;
        const y = ay + ah - (0.2 + (j / 29) * 0.52) * ah;
        return { x, y };
      });
      const splitX = hist[hist.length - 1].x;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <line x1={splitX} y1={ay} x2={splitX} y2={ay + ah}
            stroke="#e2e8f0" strokeWidth={1} />
          <path d={`M${hist.map(p => `${p.x},${p.y}`).join(' L')}`}
            stroke={navy} strokeWidth={2} fill="none" />
          <path d={`M${fore.map(p => `${p.x},${p.y}`).join(' L')}`}
            stroke={gold} strokeWidth={2} fill="none" strokeDasharray="5,3" />
          <text x={splitX + 4} y={ay + 12} fontSize={8} fill={gold} fontFamily="system-ui,sans-serif">Forecast →</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Time →</text>
        </svg>
      );
    }
    case 'ewma': {
      const pts = Array.from({ length: 35 }, (_, i) => {
        const x = ax + (i / 34) * aw;
        const noise = Math.sin(i * 2.3) * 15 + Math.sin(i * 0.7) * 8;
        const spike = i === 24 ? 50 : i === 25 ? 40 : 0;
        const y = ay + ah / 2 - noise - spike;
        return { x, y };
      });
      const ewmaPts = pts.reduce((acc, p, i) => {
        const prev = acc[i - 1]?.ey ?? p.y;
        return [...acc, { x: p.x, ey: prev * 0.75 + p.y * 0.25 }];
      }, []);
      const mean = ay + ah / 2;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <line x1={ax} y1={mean - 28} x2={ax + aw} y2={mean - 28}
            stroke={rose} strokeWidth={1} strokeDasharray="3,2" opacity={0.6} />
          <line x1={ax} y1={mean + 28} x2={ax + aw} y2={mean + 28}
            stroke={rose} strokeWidth={1} strokeDasharray="3,2" opacity={0.6} />
          <path d={`M${pts.map(p => `${p.x},${p.y}`).join(' L')}`}
            stroke="#94a3b8" strokeWidth={1.2} fill="none" />
          <path d={`M${ewmaPts.map(p => `${p.x},${p.ey}`).join(' L')}`}
            stroke={navy} strokeWidth={2} fill="none" />
          <circle cx={pts[24].x} cy={pts[24].y} r={5} fill={rose} stroke="white" strokeWidth={1.5} />
          <text x={pts[24].x + 6} y={pts[24].y - 4} fontSize={8} fill={rose} fontWeight={700} fontFamily="system-ui,sans-serif">Anomaly</text>
          <text x={ax + aw - 28} y={mean - 32} fontSize={7} fill={rose} fontFamily="system-ui,sans-serif">+3σ</text>
        </svg>
      );
    }
    case 'psi': {
      const train = Array.from({ length: 40 }, (_, i) => {
        const t = (i / 39) * 6 - 3;
        const x = ax + (i / 39) * aw;
        const y = ay + ah - Math.exp(-0.5 * t * t) * ah * 0.8;
        return `${x},${y}`;
      });
      const prod = Array.from({ length: 40 }, (_, i) => {
        const t = (i / 39) * 6 - 1.5;
        const x = ax + (i / 39) * aw;
        const y = ay + ah - Math.exp(-0.5 * t * t) * ah * 0.72;
        return `${x},${y}`;
      });
      return (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
          <path d={axisPaths} stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
          <path d={`M${train.join(' L')}`} stroke={navy} strokeWidth={2}
            fill={navy} fillOpacity={0.12} />
          <path d={`M${prod.join(' L')}`} stroke={rose} strokeWidth={2}
            fill={rose} fillOpacity={0.12} />
          <text x={ax + aw * 0.3} y={ay + 20} fontSize={8} fill={navy} fontWeight={700} fontFamily="system-ui,sans-serif">Training</text>
          <text x={ax + aw * 0.58} y={ay + 20} fontSize={8} fill={rose} fontWeight={700} fontFamily="system-ui,sans-serif">Production</text>
          <text x={ax + aw / 2} y={ay + ah + 14} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Feature value →</text>
        </svg>
      );
    }
    default:
      return null;
  }
}

/* ── Special: Porter 5 Forces ─────────────────────────────────── */
function Porter5Diagram() {
  const bw = 60, bh = 26, cx = W / 2, cy = H / 2;
  const positions = [
    { label: 'Rivalry', x: cx, y: cy, main: true },
    { label: 'New Entrants', x: cx, y: 14 },
    { label: 'Substitutes', x: cx, y: H - 14 - bh },
    { label: 'Suppliers', x: 6, y: cy },
    { label: 'Buyers', x: W - 6 - bw, y: cy },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <defs><ArrowMarker id="pf" fill="#94a3b8" /></defs>
      {/* connectors */}
      <line x1={cx} y1={cy - bh / 2} x2={cx} y2={14 + bh} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#pf)" />
      <line x1={cx} y1={cy + bh / 2} x2={cx} y2={H - 14 - bh} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#pf)" />
      <line x1={cx - bw / 2} y1={cy} x2={6 + bw} y2={cy} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#pf)" />
      <line x1={cx + bw / 2} y1={cy} x2={W - 6 - bw} y2={cy} stroke="#94a3b8" strokeWidth={1.5} markerEnd="url(#pf)" />
      {positions.map(({ label, x, y, main }) => (
        <g key={label}>
          <rect x={x - bw / 2} y={y} width={bw} height={bh} rx={5}
            fill={main ? '#0B1F44' : '#1e3a5f'} />
          <text x={x} y={y + bh / 2 + 4} textAnchor="middle"
            fontSize={main ? 8.5 : 7.5} fontWeight={700} fill="white" fontFamily="system-ui,sans-serif">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── Special: Value Chain ─────────────────────────────────────── */
function ValueChainDiagram() {
  const support = ['Firm Infra', 'HR', 'Technology', 'Procurement'];
  const primary = ['Inbound', 'Operations', 'Outbound', 'Mktg & Sales', 'Service'];
  const pBh = 32, sBh = 18, sw = (W - 48) / primary.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* Support activities */}
      {support.map((s, i) => (
        <g key={s}>
          <rect x={8} y={8 + i * (sBh + 2)} width={W - 16} height={sBh} rx={4}
            fill="#1e3a5f" opacity={0.7 + i * 0.08} />
          <text x={W / 2} y={8 + i * (sBh + 2) + sBh / 2 + 4}
            textAnchor="middle" fontSize={7.5} fontWeight={700} fill="white" fontFamily="system-ui,sans-serif">{s}</text>
        </g>
      ))}
      {/* Primary activities */}
      {primary.map((p, i) => (
        <g key={p}>
          <rect x={8 + i * (sw + 2)} y={H - pBh - 8} width={sw} height={pBh}
            rx={4} fill="#D4AF37" opacity={0.75 + i * 0.05} />
          <text x={8 + i * (sw + 2) + sw / 2} y={H - pBh - 8 + pBh / 2 + 4}
            textAnchor="middle" fontSize={7} fontWeight={700} fill="white" fontFamily="system-ui,sans-serif">
            {p.length > 7 ? p.slice(0, 7) : p}
          </text>
        </g>
      ))}
      <text x={W - 6} y={H - pBh / 2 - 4} textAnchor="end"
        fontSize={9} fontWeight={800} fill="#D4AF37" fontFamily="system-ui,sans-serif">$</text>
    </svg>
  );
}

/* ── Special: Value Proposition Canvas ───────────────────────── */
function VPCDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* Square - Value Proposition */}
      <rect x={12} y={20} width={110} height={130} rx={8} fill="#dbeafe" stroke="#6366f1" strokeWidth={1.5} />
      <text x={67} y={44} textAnchor="middle" fontSize={8} fontWeight={800} fill="#6366f1" fontFamily="system-ui,sans-serif">Value Proposition</text>
      <text x={67} y={65} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Products &amp; Services</text>
      <text x={67} y={96} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Pain Relievers</text>
      <text x={67} y={127} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Gain Creators</text>
      <line x1={30} y1={76} x2={104} y2={76} stroke="#93c5fd" strokeWidth={0.8} />
      <line x1={30} y1={107} x2={104} y2={107} stroke="#93c5fd" strokeWidth={0.8} />

      {/* Fit arrow */}
      <text x={W / 2} y={H / 2 + 4} textAnchor="middle" fontSize={12} fill="#D4AF37" fontWeight={700} fontFamily="system-ui,sans-serif">FIT</text>

      {/* Circle - Customer Segment */}
      <circle cx={195} cy={85} r={65} fill="#ede9fe" stroke="#8b5cf6" strokeWidth={1.5} />
      <text x={195} y={36} textAnchor="middle" fontSize={8} fontWeight={800} fill="#8b5cf6" fontFamily="system-ui,sans-serif">Customer Segment</text>
      <text x={195} y={70} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Customer Jobs</text>
      <text x={195} y={91} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Pains</text>
      <text x={195} y={112} textAnchor="middle" fontSize={7.5} fill="#374151" fontFamily="system-ui,sans-serif">Gains</text>
    </svg>
  );
}

/* ── Special: Business Model Canvas ──────────────────────────── */
function BMCDiagram() {
  const blocks = [
    { l: 'Key Partners',    x: 4,   y: 4,   w: 54, h: 70 },
    { l: 'Key Activities',  x: 60,  y: 4,   w: 54, h: 32 },
    { l: 'Key Resources',   x: 60,  y: 38,  w: 54, h: 36 },
    { l: 'Value Prop',      x: 116, y: 4,   w: 60, h: 70, accent: true },
    { l: 'Relationships',   x: 178, y: 4,   w: 50, h: 32 },
    { l: 'Channels',        x: 178, y: 38,  w: 50, h: 36 },
    { l: 'Customer Seg.',   x: 230, y: 4,   w: 46, h: 70 },
    { l: 'Cost Structure',  x: 4,   y: 96,  w: 134, h: 70 },
    { l: 'Revenue Streams', x: 142, y: 96,  w: 134, h: 70 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {blocks.map(b => (
        <g key={b.l}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={4}
            fill={b.accent ? '#0B1F44' : '#f1f5f9'} stroke="#e2e8f0" strokeWidth={1} />
          {wrapSVGText(b.l, Math.floor(b.w / 5)).map((line, i, arr) => (
            <text key={i} x={b.x + b.w / 2}
              y={b.y + b.h / 2 + (i - (arr.length - 1) / 2) * 11 + 4}
              textAnchor="middle" fontSize={7} fontWeight={700}
              fill={b.accent ? 'white' : '#374151'} fontFamily="system-ui,sans-serif">{line}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

/* ── Special: Cynefin ─────────────────────────────────────────── */
function CynefinDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x={4} y={4}   width={132} height={78} rx={6} fill="#dbeafe" />
      <rect x={138} y={4}  width={138} height={78} rx={6} fill="#ede9fe" />
      <rect x={4} y={86}   width={132} height={80} rx={6} fill="#fee2e2" />
      <rect x={138} y={86} width={138} height={80} rx={6} fill="#dcfce7" />
      {/* labels */}
      <text x={70} y={30}  textAnchor="middle" fontSize={9} fontWeight={800} fill="#2563eb" fontFamily="system-ui,sans-serif">Complex</text>
      <text x={70} y={45}  textAnchor="middle" fontSize={7.5} fill="#3b82f6" fontFamily="system-ui,sans-serif">Probe → Sense → Respond</text>
      <text x={207} y={30} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed" fontFamily="system-ui,sans-serif">Complicated</text>
      <text x={207} y={45} textAnchor="middle" fontSize={7.5} fill="#8b5cf6" fontFamily="system-ui,sans-serif">Sense → Analyse → Respond</text>
      <text x={70} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#dc2626" fontFamily="system-ui,sans-serif">Chaotic</text>
      <text x={70} y={135} textAnchor="middle" fontSize={7.5} fill="#ef4444" fontFamily="system-ui,sans-serif">Act → Sense → Respond</text>
      <text x={207} y={120} textAnchor="middle" fontSize={9} fontWeight={800} fill="#059669" fontFamily="system-ui,sans-serif">Clear</text>
      <text x={207} y={135} textAnchor="middle" fontSize={7.5} fill="#10b981" fontFamily="system-ui,sans-serif">Sense → Categorise → Respond</text>
      {/* center disorder blob */}
      <ellipse cx={139} cy={85} rx={20} ry={18} fill="#374151" />
      <text x={139} y={89} textAnchor="middle" fontSize={7} fontWeight={700} fill="white" fontFamily="system-ui,sans-serif">Confusion</text>
    </svg>
  );
}

/* ── Special: Risk Heatmap ────────────────────────────────────── */
function HeatmapDiagram() {
  const cells = [
    ['#fef9c3','#fde68a','#fca5a5'],
    ['#bbf7d0','#fde68a','#f87171'],
    ['#bbf7d0','#86efac','#fca5a5'],
  ];
  const labels = [['Low','Med','High'],['Low','Med','High'],['Low','Med','High']];
  const cw = 60, ch = 44;
  const sx = (W - 3 * cw - 2) / 2 + 20, sy = 18;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <text x={sx + cw * 1.5} y={12} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="system-ui,sans-serif">Impact →</text>
      {cells.map((row, ri) =>
        row.map((fill, ci) => (
          <g key={`${ri}-${ci}`}>
            <rect x={sx + ci * cw} y={sy + ri * ch} width={cw} height={ch}
              fill={fill} stroke="white" strokeWidth={2} rx={4} />
            <text x={sx + ci * cw + cw / 2} y={sy + ri * ch + ch / 2 + 4}
              textAnchor="middle" fontSize={8} fontWeight={600}
              fill="#374151" fontFamily="system-ui,sans-serif">{labels[ri][ci]}</text>
          </g>
        ))
      )}
      {/* Y axis */}
      <text x={sx - 10} y={sy + 1.5 * ch} textAnchor="middle" fontSize={9} fontWeight={700}
        fill="#374151" fontFamily="system-ui,sans-serif"
        transform={`rotate(-90,${sx - 10},${sy + 1.5 * ch})`}>Likelihood ↑</text>
      {/* row labels */}
      {['High','Med','Low'].map((l, i) => (
        <text key={l} x={sx - 22} y={sy + i * ch + ch / 2 + 4}
          textAnchor="end" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">{l}</text>
      ))}
      {/* col labels */}
      {['Low','Med','High'].map((l, i) => (
        <text key={l} x={sx + i * cw + cw / 2} y={sy + 3 * ch + 12}
          textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">{l}</text>
      ))}
    </svg>
  );
}

/* ── Special: Tornado / Sensitivity ──────────────────────────── */
function TornadoDiagram() {
  const items = [
    { l: 'Benefit value',  v: 92, c: '#0B1F44' },
    { l: 'Build cost',     v: 72, c: '#1e3a5f' },
    { l: 'Time to value',  v: 54, c: '#0ea5e9' },
    { l: 'Discount rate',  v: 34, c: '#38bdf8' },
    { l: 'Run cost',       v: 20, c: '#7dd3fc' },
  ];
  const maxW = W - 120;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <text x={W / 2} y={12} textAnchor="middle" fontSize={9} fontWeight={700} fill="#374151" fontFamily="system-ui,sans-serif">Sensitivity (wider = more impact)</text>
      {items.map((item, i) => {
        const y = 24 + i * 26;
        const bw = (item.v / 100) * maxW;
        return (
          <g key={i}>
            <text x={82} y={y + 13} textAnchor="end" fontSize={8} fill="#374151" fontFamily="system-ui,sans-serif">
              {item.l}
            </text>
            <rect x={88} y={y} width={bw} height={22} rx={4} fill={item.c} />
          </g>
        );
      })}
    </svg>
  );
}

/* ── Special: OKR ─────────────────────────────────────────────── */
function OKRDiagram() {
  const krs = [
    { l: 'KR 1: Deploy AI pilot', v: 80 },
    { l: 'KR 2: Reduce time 60%', v: 55 },
    { l: 'KR 3: NPS score > 60',  v: 40 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x={8} y={8} width={W - 16} height={36} rx={8} fill="#0B1F44" />
      <text x={W / 2} y={22} textAnchor="middle" fontSize={8} fontWeight={800} fill="#D4AF37" fontFamily="system-ui,sans-serif">OBJECTIVE</text>
      <text x={W / 2} y={35} textAnchor="middle" fontSize={8} fill="white" fontFamily="system-ui,sans-serif">Build AI-powered enterprise platform</text>
      {krs.map((kr, i) => {
        const y = 56 + i * 36;
        const filled = (kr.v / 100) * (W - 32);
        return (
          <g key={i}>
            <text x={12} y={y + 10} fontSize={8} fontWeight={600} fill="#374151" fontFamily="system-ui,sans-serif">{kr.l}</text>
            <rect x={12} y={y + 14} width={W - 32} height={12} rx={6} fill="#e2e8f0" />
            <rect x={12} y={y + 14} width={filled} height={12} rx={6} fill="#059669" />
            <text x={12 + filled + 4} y={y + 24} fontSize={8} fontWeight={700} fill="#059669" fontFamily="system-ui,sans-serif">{kr.v}%</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Special: Three Horizons ──────────────────────────────────── */
function ThreeHorizonsDiagram() {
  const paths = [
    { d: 'M20,140 C60,140 100,30 180,20 L260,20 L260,80 C160,80 80,140 20,140 Z', c: '#0B1F44', l: 'H1 Core 70%', lx: 60, ly: 90 },
    { d: 'M60,140 C100,140 140,80 200,50 L260,50 L260,110 C200,130 140,140 60,140 Z', c: '#0ea5e9', l: 'H2 Grow 20%', lx: 160, ly: 110 },
    { d: 'M120,140 C160,140 200,120 240,110 L260,110 L260,140 Z', c: '#D4AF37', l: 'H3 Transform 10%', lx: 220, ly: 140 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {paths.map(p => (
        <g key={p.l}>
          <path d={p.d} fill={p.c} opacity={0.85} />
          <text x={p.lx} y={p.ly} textAnchor="middle" fontSize={8} fontWeight={700}
            fill="white" fontFamily="system-ui,sans-serif">{p.l}</text>
        </g>
      ))}
      <text x={W / 2} y={H - 4} textAnchor="middle" fontSize={8} fill="#6b7280" fontFamily="system-ui,sans-serif">Time →</text>
    </svg>
  );
}

/* ── Main export ──────────────────────────────────────────────── */
export default function FrameworkDiagram({ fw }) {
  const { d } = fw;
  if (!d) return null;

  switch (d.t) {
    case 'matrix':      return <MatrixDiagram {...d} />;
    case 'flow':        return <FlowDiagram {...d} />;
    case 'flow8':       return <Flow8Diagram {...d} />;
    case 'hub':         return <HubDiagram {...d} />;
    case 'layers':      return <LayersDiagram {...d} />;
    case 'donut':       return <DonutDiagram {...d} />;
    case 'bar':         return <BarDiagram {...d} />;
    case 'curve':       return <CurveDiagram {...d} />;
    case 'porter5':     return <Porter5Diagram />;
    case 'valuechain':  return <ValueChainDiagram />;
    case 'vpc':         return <VPCDiagram />;
    case 'bmc':         return <BMCDiagram />;
    case 'cynefin':     return <CynefinDiagram />;
    case 'heatmap':     return <HeatmapDiagram />;
    case 'tornado':     return <TornadoDiagram />;
    case 'okr':         return <OKRDiagram />;
    case 'threehorizons': return <ThreeHorizonsDiagram />;
    default:            return null;
  }
}

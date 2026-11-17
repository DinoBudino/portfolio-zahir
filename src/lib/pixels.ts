/**
 * Convierte pixel art (cuadrícula de texto o lista de puntos) en un <path> por color.
 * Une los píxeles horizontales consecutivos del mismo color en un solo rectángulo,
 * así una figura de cientos de píxeles queda en unos pocos nodos del DOM.
 */
export type PixelPath = { fill: string; d: string; opacity?: number };

export function gridToPaths(grid: string[], palette: Record<string, string>, soft: Record<string, number> = {}): PixelPath[] {
  const byKey = new Map<string, string[]>();
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (!palette[ch]) { x++; continue; }
      let w = 1;
      while (row[x + w] === ch) w++;
      const list = byKey.get(ch) ?? [];
      list.push(`M${x} ${y}h${w}v1h-${w}z`);
      byKey.set(ch, list);
      x += w;
    }
  });
  return [...byKey].map(([ch, segs]) => ({ fill: palette[ch], d: segs.join(''), opacity: soft[ch] }));
}

/** Lista de puntos {x, y, fill} -> paths agrupados por color (con unión horizontal). */
export function pointsToPaths(points: { x: number; y: number; fill: string }[]): PixelPath[] {
  const rows = new Map<string, Map<number, number[]>>();
  for (const p of points) {
    const byRow = rows.get(p.fill) ?? new Map<number, number[]>();
    const xs = byRow.get(p.y) ?? [];
    xs.push(p.x);
    byRow.set(p.y, xs);
    rows.set(p.fill, byRow);
  }
  const out: PixelPath[] = [];
  for (const [fill, byRow] of rows) {
    const segs: string[] = [];
    for (const [y, xs] of byRow) {
      xs.sort((a, b) => a - b);
      let i = 0;
      while (i < xs.length) {
        let w = 1;
        while (xs[i + w] === xs[i] + w) w++;
        segs.push(`M${xs[i]} ${y}h${w}v1h-${w}z`);
        i += w;
      }
    }
    out.push({ fill, d: segs.join('') });
  }
  return out;
}

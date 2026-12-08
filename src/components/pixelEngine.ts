/**
 * 룬길드 v2.0 — 통합 컬러 아웃라인(Sel-Out) & RLE 픽셀 컴포지터
 *
 * 핵심 기법:
 * - 개별 파츠를 그대로 그리면 내부에 지저분한 검정 선이 생기거나 외곽이 배경에 뭉개짐.
 * - composeWithColoredOutline()은 여러 레이어(망토+다리+몸통+머리+투구 등)를 하나의 2D 버퍼에
 *   합성한 뒤, '전체 실루엣 바깥 경계 1px'에만 인접 픽셀 색상을 차가운 딥 플럼/인디고 방향으로
 *   Hue-Shift & 감광한 정통 16비트 컬러 아웃라인(Sel-Out)을 자동 생성함.
 */

export interface PixelRect {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}

export function compileGrid(
  rows: string[],
  palette: Record<string, string>,
  offsetX = 0,
  offsetY = 0
): PixelRect[] {
  const height = rows.length;
  const rects: PixelRect[] = [];

  for (let y = 0; y < height; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') {
        x++;
        continue;
      }
      const color = palette[ch];
      if (!color) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) {
        w++;
      }
      rects.push({
        x: offsetX + x,
        y: offsetY + y,
        w,
        h: 1,
        fill: color,
      });
      x += w;
    }
  }

  return rects;
}

function parseHexRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function toHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

/**
 * 인접 소재 색상을 딥 플럼·네이비 톤으로 Hue-Shift한 정통 16비트 컬러 아웃라인 생성
 * - 피부(#ffe2c6) -> 따뜻한 짙은 적갈색(#56312d)
 * - 금갑주(#f5c249) -> 깊은 브론즈(#543618)
 * - 은발(#d8e0ef) -> 딥 슬레이트 블루(#363d54)
 * - 붉은 망토(#d93444) -> 깊은 버건디(#4a1524)
 */
const outlineCache = new Map<string, string>();
export function computeColoredOutline(hex: string): string {
  const cached = outlineCache.get(hex);
  if (cached) return cached;
  const [r, g, b] = parseHexRgb(hex);
  // 딥 플럼-네이비 앵커(#1a1326)와 블렌딩 + 저명도 유지
  const or = r * 0.32 + 22 * 0.68;
  const og = g * 0.27 + 16 * 0.73;
  const ob = b * 0.35 + 36 * 0.65;
  const res = toHex(or, og, ob);
  outlineCache.set(hex, res);
  return res;
}

/**
 * 여러 PixelRect[] 레이어를 하나의 2D 버퍼에 순서대로 합성한 뒤
 * 전체 실루엣 바깥 1px에만 컬러 아웃라인(Sel-Out)을 둘러 RLE 압축된 PixelRect[]로 반환
 */
export function composeWithColoredOutline(
  layers: PixelRect[][],
  options?: { outline?: boolean }
): PixelRect[] {
  const flat = layers.flat();
  if (flat.length === 0) return [];

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of flat) {
    if (r.x < minX) minX = r.x;
    if (r.y < minY) minY = r.y;
    if (r.x + r.w > maxX) maxX = r.x + r.w;
    if (r.y + r.h > maxY) maxY = r.y + r.h;
  }

  const doOutline = options?.outline ?? true;
  const pad = doOutline ? 1 : 0;
  const gw = maxX - minX + pad * 2;
  const gh = maxY - minY + pad * 2;

  const grid: (string | null)[][] = Array.from({ length: gh }, () =>
    Array.from({ length: gw }, () => null)
  );

  for (const r of flat) {
    for (let dy = 0; dy < r.h; dy++) {
      const gy = r.y - minY + pad + dy;
      for (let dx = 0; dx < r.w; dx++) {
        const gx = r.x - minX + pad + dx;
        grid[gy][gx] = r.fill;
      }
    }
  }

  if (doOutline) {
    // 4방향 인접 픽셀 색을 참조해 가장 어두운(자연스러운) 소재 기반 컬러 아웃라인 산출
    const dirs = [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ];
    const outlines: [number, number, string][] = [];
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        if (grid[y][x] !== null) continue;
        let sample: string | null = null;
        let lowestLuma = Infinity;
        for (const [dx, dy] of dirs) {
          const nx = x + dx;
          const ny = y + dy;
          if (ny >= 0 && ny < gh && nx >= 0 && nx < gw && grid[ny][nx] !== null) {
            const col = grid[ny][nx]!;
            const [r, g, b] = parseHexRgb(col);
            const luma = r * 0.299 + g * 0.587 + b * 0.114;
            if (luma < lowestLuma) {
              lowestLuma = luma;
              sample = col;
            }
          }
        }
        if (sample) {
          outlines.push([x, y, computeColoredOutline(sample)]);
        }
      }
    }
    for (const [x, y, col] of outlines) {
      grid[y][x] = col;
    }
  }

  const rects: PixelRect[] = [];
  for (let y = 0; y < gh; y++) {
    let x = 0;
    while (x < gw) {
      const col = grid[y][x];
      if (!col) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < gw && grid[y][x + w] === col) {
        w++;
      }
      rects.push({
        x: minX + x - pad,
        y: minY + y - pad,
        w,
        h: 1,
        fill: col,
      });
      x += w;
    }
  }

  return rects;
}

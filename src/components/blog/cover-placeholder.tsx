// 按分类分配的占位图主色
const CATEGORY_PLACEHOLDER_COLORS: Record<string, string> = {
  "image-formats": "#d97706", // amber
  privacy: "#059669", // emerald
  tutorials: "#2563eb", // blue
  updates: "#7c3aed", // violet
}

function getColor(category: string): string {
  return CATEGORY_PLACEHOLDER_COLORS[category] || "#52525b"
}

function getPatternIndex(slug: string, total: number): number {
  let hash = 0
  for (let i = 0; i < slug.length; i++) {
    hash = (hash << 5) - hash + slug.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) % total
}

/* ─── Pattern 1: Pixel Grid ─── */
function PixelGrid({ color }: { color: string }) {
  const dots: React.ReactNode[] = []
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 20; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={col * 20 + 10}
          cy={row * 20 + 9.6}
          r="1.2"
          fill={color}
          opacity="0.14"
        />
      )
    }
  }
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {dots}
    </svg>
  )
}

/* ─── Pattern 2: Diagonal Flow ─── */
function DiagonalFlow({ color }: { color: string }) {
  const lines: React.ReactNode[] = []
  for (let i = -5; i < 25; i++) {
    lines.push(
      <line
        key={i}
        x1={i * 20}
        y1="-20"
        x2={i * 20 + 270}
        y2="270"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.1"
      />
    )
  }
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {lines}
    </svg>
  )
}

/* ─── Pattern 3: Ripple ─── */
function Ripple({ color }: { color: string }) {
  const circles: React.ReactNode[] = []
  for (let i = 0; i < 12; i++) {
    circles.push(
      <circle
        key={i}
        cx="200"
        cy="125"
        r={15 + i * 16}
        stroke={color}
        strokeWidth="0.5"
        opacity={0.035 + i * 0.007}
        fill="none"
      />
    )
  }
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {circles}
      {/* 中心高光点 */}
      <circle cx="200" cy="125" r="2" fill={color} opacity="0.2" />
    </svg>
  )
}

/* ─── Pattern 4: Circuit Lines ─── */
function CircuitLines({ color }: { color: string }) {
  const hLines = [45, 90, 135, 180, 225].map((y, i) => (
    <line
      key={`h-${i}`}
      x1="0"
      y1={y}
      x2="400"
      y2={y}
      stroke={color}
      strokeWidth="0.5"
      opacity="0.06"
    />
  ))
  const vLines = [40, 90, 140, 190, 240, 290, 340, 390].map((x, i) => (
    <line
      key={`v-${i}`}
      x1={x}
      y1="0"
      x2={x}
      y2="250"
      stroke={color}
      strokeWidth="0.5"
      opacity="0.06"
    />
  ))
  const nodes = [
    [40, 45],
    [90, 90],
    [140, 135],
    [190, 180],
    [240, 225],
    [90, 45],
    [190, 90],
    [290, 135],
    [140, 225],
    [340, 90],
    [40, 180],
    [390, 180],
  ].map(([x, y], i) => (
    <g key={`n-${i}`}>
      <circle cx={x} cy={y} r="2.5" fill={color} opacity="0.12" />
      <circle cx={x} cy={y} r="1" fill="#141414" />
    </g>
  ))

  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {hLines}
      {vLines}
      {nodes}
    </svg>
  )
}

/* ─── Pattern 5: Waveform ─── */
function Waveform({ color }: { color: string }) {
  const waves: React.ReactNode[] = []
  const amplitudes = [18, 14, 22, 12, 16, 20]
  for (let i = 0; i < 6; i++) {
    const y = 32 + i * 38
    const amp = amplitudes[i]
    // 用多个二次贝塞尔曲线模拟正弦波
    let d = `M 0 ${y}`
    for (let x = 0; x < 400; x += 50) {
      d += ` Q ${x + 12.5} ${y - amp} ${x + 25} ${y}`
      d += ` Q ${x + 37.5} ${y + amp} ${x + 50} ${y}`
    }
    waves.push(
      <path
        key={i}
        d={d}
        stroke={color}
        strokeWidth="0.7"
        fill="none"
        opacity="0.1"
      />
    )
  }
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {waves}
    </svg>
  )
}

/* ─── Pattern 6: Diamond Mesh ─── */
function DiamondMesh({ color }: { color: string }) {
  const lines: React.ReactNode[] = []
  // 左下 → 右上
  for (let i = -8; i < 20; i++) {
    lines.push(
      <line
        key={`d1-${i}`}
        x1={i * 25}
        y1="0"
        x2={i * 25 + 250}
        y2="250"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.07"
      />
    )
  }
  // 左上 → 右下
  for (let i = -8; i < 20; i++) {
    lines.push(
      <line
        key={`d2-${i}`}
        x1={i * 25}
        y1="250"
        x2={i * 25 + 250}
        y2="0"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.07"
      />
    )
  }
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="250" fill="#141414" />
      {lines}
    </svg>
  )
}

const PATTERNS = [
  PixelGrid,
  DiagonalFlow,
  Ripple,
  CircuitLines,
  Waveform,
  DiamondMesh,
]

interface CoverPlaceholderProps {
  slug: string
  category: string
  className?: string
}

export default function CoverPlaceholder({
  slug,
  category,
  className,
}: CoverPlaceholderProps) {
  const patternIndex = getPatternIndex(slug, PATTERNS.length)
  const color = getColor(category)
  const Pattern = PATTERNS[patternIndex]

  return (
    <div
      className={`relative w-full overflow-hidden bg-elevated ${className || ""}`}
      aria-hidden="true"
    >
      <Pattern color={color} />
    </div>
  )
}

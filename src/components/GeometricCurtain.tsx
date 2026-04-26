export default function GeometricCurtain() {
  return (
    <div className="absolute inset-x-0 top-0 h-[80px] md:h-[520px] overflow-hidden pointer-events-none">
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left curtain — warm */}
        <polygon points="0,0 380,0 160,520 0,520" fill="#B5174E" />
        <polygon points="0,0 240,0 90,520 0,520"  fill="#C94214" />
        <polygon points="0,0 110,0 30,520 0,520"  fill="#EF8FAD" />

        {/* Right curtain — cool */}
        <polygon points="1440,0 1060,0 1280,520 1440,520" fill="#025B9E" />
        <polygon points="1440,0 1200,0 1350,520 1440,520" fill="#3730A3" />
        <polygon points="1440,0 1330,0 1410,520 1440,520" fill="#67D8EF" />
      </svg>
    </div>
  )
}

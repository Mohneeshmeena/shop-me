const WaveDivider = ({ color = '#D7DD53', bgTop = 'transparent', bgBottom = '#FFFFFF', height = 22 }) => {
  return (
    <div
      className="wave-divider"
      aria-hidden="true"
      style={{
        width: '100%',
        lineHeight: 0,
        background: `linear-gradient(to bottom, ${bgTop} 50%, ${bgBottom} 50%)`,
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        style={{ width: '100%', height: `${height}px`, display: 'block' }}
      >
        <path
          d="M0,14 C30,2 60,2 90,14 C120,26 150,26 180,14 C210,2 240,2 270,14 C300,26 330,26 360,14 C390,2 420,2 450,14 C480,26 510,26 540,14 C570,2 600,2 630,14 C660,26 690,26 720,14 C750,2 780,2 810,14 C840,26 870,26 900,14 C930,2 960,2 990,14 C1020,26 1050,26 1080,14 C1110,2 1140,2 1170,14 C1200,26 1230,26 1260,14 C1290,2 1320,2 1350,14 C1380,26 1410,26 1440,14 L1440,0 L0,0 Z"
          fill={color}
          opacity="0.96"
        />
        <path
          d="M0,14 C30,2 60,2 90,14 C120,26 150,26 180,14 C210,2 240,2 270,14 C300,26 330,26 360,14 C390,2 420,2 450,14 C480,26 510,26 540,14 C570,2 600,2 630,14 C660,26 690,26 720,14 C750,2 780,2 810,14 C840,26 870,26 900,14 C930,2 960,2 990,14 C1020,26 1050,26 1080,14 C1110,2 1140,2 1170,14 C1200,26 1230,26 1260,14 C1290,2 1320,2 1350,14 C1380,26 1410,26 1440,14"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default WaveDivider;

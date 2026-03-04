// VR Tours & Travels — exact match of the uploaded logo
// V with a tall extended left leg (diagonal slash) + R with bump and leg

const VRLogo = ({ className = "w-12 h-12", darkBg = false }: { className?: string; darkBg?: boolean }) => {
  const fill = darkBg ? "white" : "hsl(215, 80%, 12%)";
  return (
    <svg viewBox="0 0 220 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* V — extended left diagonal stroke going up-left (the tall slash) */}
      <line x1="38" y1="10" x2="80" y2="148" stroke={fill} strokeWidth="18" strokeLinecap="round" />
      {/* V — right leg meeting at bottom point */}
      <line x1="80" y1="148" x2="116" y2="60" stroke={fill} strokeWidth="18" strokeLinecap="round" />

      {/* R — vertical stroke */}
      <line x1="120" y1="38" x2="120" y2="148" stroke={fill} strokeWidth="18" strokeLinecap="round" />
      {/* R — top arch / bump (half circle) */}
      <path
        d="M120 38 Q170 38 170 72 Q170 106 120 106"
        stroke={fill}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* R — diagonal leg */}
      <line x1="120" y1="106" x2="176" y2="148" stroke={fill} strokeWidth="18" strokeLinecap="round" />
    </svg>
  );
};

export default VRLogo;

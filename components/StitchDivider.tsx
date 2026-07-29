export default function StitchDivider() {
  return (
    <div className="w-full h-[34px] overflow-hidden">
      <svg viewBox="0 0 1200 34" preserveAspectRatio="none" className="w-full h-full">
        <path d="M0,17 L1200,17" className="stitch-line" />
        <circle cx="30" cy="17" r="4" className="stitch-dot" />
      </svg>
    </div>
  );
}

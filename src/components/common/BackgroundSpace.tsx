/**
 * Clean, static backdrop for the software identity.
 *
 * The previous animated starfield moved continuously (drift + scroll warp +
 * mouse repulsion + twinkle), which created visual noise behind the text.
 * This version keeps only very subtle, motionless depth: two faint radial
 * tints and an almost-invisible static dot grid. Nothing moves, so the
 * content stays the focus.
 */
export const BackgroundSpace = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none select-none"
      style={{ zIndex: 0, backgroundColor: '#030507' }}
    >
      {/* faint static dot grid — no animation */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148, 197, 255, 0.10) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* subtle, motionless colour depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_15%_20%,rgba(6,182,212,0.05)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_80%,rgba(59,130,246,0.04)_0%,transparent_100%)]" />

      {/* gentle vignette to keep edges calm */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  );
};

export default BackgroundSpace;

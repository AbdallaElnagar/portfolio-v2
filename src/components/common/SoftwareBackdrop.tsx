/**
 * Software identity backdrop: a quiet product-studio grid with soft blue
 * light. Deliberately architectural/editorial — no stars, planets or orbits.
 */
export const SoftwareBackdrop = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 select-none overflow-hidden"
    style={{ zIndex: 0, backgroundColor: '#050b14' }}
  >
    <div className="software-grid absolute inset-0 opacity-70" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_18%_8%,rgba(14,165,233,0.16)_0%,transparent_68%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_38%_at_88%_72%,rgba(37,99,235,0.13)_0%,transparent_70%)]" />
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(5,11,20,0.18)_55%,rgba(5,11,20,0.72)_100%)]" />
  </div>
);

export default SoftwareBackdrop;

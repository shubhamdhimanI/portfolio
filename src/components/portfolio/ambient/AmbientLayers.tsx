export function AmbientLayers() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[5] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] opacity-60" />
      <div className="pointer-events-none fixed inset-0 z-[6] bg-[linear-gradient(rgba(0,255,224,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,224,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none fixed inset-0 z-[7] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.12)_2px,rgba(0,0,0,0.12)_4px)] opacity-[0.15] mix-blend-overlay" />
    </>
  );
}

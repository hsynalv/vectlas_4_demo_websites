import { Suspense, lazy, useSyncExternalStore } from "react";

const SceneShell = lazy(() => import("./SceneShell.jsx"));

function subscribeReducedMotion(cb) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Sadece çok sayfalı demo ana sayfalarında — hero sağ paneline gömülü 3D.
 */
export default function HeroCanvas({ children, fallbackSrc }) {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => true);

  if (reduced) {
    return (
      <div className="relative h-full w-full">
        <img src={fallbackSrc} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/50" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <Suspense
        fallback={
          <img src={fallbackSrc} alt="" className="h-full w-full object-cover" />
        }
      >
        <SceneShell fallbackSrc={fallbackSrc} className="absolute inset-0">
          {children}
        </SceneShell>
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-[#0e1117]/30 to-[#0e1117]/80" />
    </div>
  );
}

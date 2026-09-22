import { Suspense, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";

function subscribeReducedMotion(cb) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function SceneShell({ children, fallbackSrc, className = "h-full w-full" }) {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  if (reduced) {
    return (
      <div className={className}>
        {fallbackSrc ? (
          <img src={fallbackSrc} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-white/10 to-white/5" />
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.75]}>
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}

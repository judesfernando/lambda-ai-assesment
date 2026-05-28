"use client";

import Script from "next/script";
import { useRef, useEffect } from "react";

const UNICORN_PROJECT_ID = "xqwgCbly6yrUKhaDQjEE";
const SDK_URL =
  "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.9/dist/unicornStudio.umd.js";

declare global {
  interface Window {
    UnicornStudio?: {
      addScene: (config: Record<string, unknown>) => Promise<{ destroy: () => void }>;
    };
  }
}

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ destroy: () => void } | null>(null);

  const initScene = () => {
    if (!containerRef.current || !window.UnicornStudio?.addScene) return;
    const el = containerRef.current;
    const id = `unicorn-hero-bg`;
    el.id = id;
    window.UnicornStudio.addScene({
      elementId: id,
      projectId: UNICORN_PROJECT_ID,
      fps: 60,
      scale: 1,
      dpi: window.devicePixelRatio || 1,
      production: true,
    }).then((scene) => {
      sceneRef.current = scene;
    });
  };

  useEffect(() => {
    return () => {
      sceneRef.current?.destroy();
    };
  }, []);

  return (
    <>
      <Script src={SDK_URL} strategy="afterInteractive" onLoad={initScene} />
      <div aria-hidden="true">
        <div className="_backgroundAnimation_15jea_2 hero-bg">
          <div
            style={{ width: "100%", height: "100%" }}
            className="_animationContainer_15jea_14 _fadeIn_15jea_37"
          >
            <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

import PortfolioEffects from "@/components/layout/PortfolioEffects";
// Server-rendered (not a dynamic ssr:false import) so the splash covers the
// page from the first paint instead of after its chunk loads.
import SplashScreen from "@/components/SplashScreen";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const BackgroundCanvas = dynamic(
  () => import("@/components/BackgroundCanvas"),
  { ssr: false },
);
const Terminal = dynamic(() => import("@/components/Terminal"), {
  ssr: false,
});

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <>
      <PortfolioEffects />
      <SplashScreen />
      <CustomCursor />
      <BackgroundCanvas />
      <div className="relative z-[3]">{children}</div>
      <Terminal />
    </>
  );
}

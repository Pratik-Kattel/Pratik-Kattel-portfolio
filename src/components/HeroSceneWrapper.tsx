"use client";

import dynamic from "next/dynamic";

const HeroSceneComponent = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
    </div>
  ),
});

export default function HeroSceneWrapper() {
  return <HeroSceneComponent />;
}

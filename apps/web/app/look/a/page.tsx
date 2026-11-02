/**
 * Preview route for Look A – Blender-native.
 * Accessible at /look/a. Not indexed by search engines.
 * The x-noodlebin-look header set by proxy.ts drives the CSS token overrides in looks.css.
 */
import { GallerySearch } from "@/components/GallerySearch";
import { HeroShader } from "@/components/HeroShader";
import { PageLoader } from "@/components/Loader";
import { HomeGallery, type GalleryParams } from "@/app/page";
import { cn, container, docShell, page } from "@/lib/ui";
import type { Metadata } from "next";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Look A – Blender-native preview",
};

export default function LookAPage({
  searchParams,
}: {
  searchParams: Promise<GalleryParams>;
}) {
  return (
    <div className={docShell}>
      <LookAHero />
      <Suspense fallback={<div className={cn(page, "flex flex-1 flex-col")}><PageLoader className="min-h-[48vh] flex-1" /></div>}>
        <HomeGallery searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LookAHero() {
  return (
    <section className="relative isolate border-b border-line">
      <HeroShader className="absolute inset-0 -z-10 size-full opacity-40" tone="mono" />
      <header className={cn(container, "py-10 sm:py-14")}>
        <div className="max-w-[38ch]">
          <p className="m-0 font-mono text-[11px] uppercase tracking-widest text-subtle">
            Preview · Look A · Blender-native
          </p>
          <h1 className="mt-3 font-sans text-[clamp(1.75rem,1rem+3vw,2.75rem)] font-semibold leading-tight tracking-tight text-fg">
            noodlebin
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Share Blender node trees as links. Pure neutrals, no warm tint —
            the same greys Blender uses.
          </p>
        </div>
        <p className="mt-6 font-mono text-[11px] text-subtle">
          PALETTE · Neutral grey · RADIUS · 4 px · ACCENT · Blender green
        </p>
      </header>
    </section>
  );
}

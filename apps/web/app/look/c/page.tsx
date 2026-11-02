/**
 * Preview route for Look C – Technical manual.
 * Accessible at /look/c. Not indexed by search engines.
 * The x-noodlebin-look header set by proxy.ts drives the CSS token overrides in looks.css.
 */
import { HeroShader } from "@/components/HeroShader";
import { PageLoader } from "@/components/Loader";
import { HomeGallery, type GalleryParams } from "@/app/page";
import { cn, container, docShell, page } from "@/lib/ui";
import type { Metadata } from "next";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Look C – Technical manual preview",
};

export default function LookCPage({
  searchParams,
}: {
  searchParams: Promise<GalleryParams>;
}) {
  return (
    <div className={docShell}>
      <LookCHero />
      <Suspense fallback={<div className={cn(page, "flex flex-1 flex-col")}><PageLoader className="min-h-[48vh] flex-1" /></div>}>
        <HomeGallery searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LookCHero() {
  return (
    <section className="relative isolate border-b border-line-strong">
      <HeroShader className="absolute inset-0 -z-10 size-full opacity-30" tone="mono" />
      <header className={cn(container, "py-10 sm:py-14")}>
        <div className="max-w-[40ch]">
          <p className="m-0 font-mono text-[11px] uppercase tracking-widest text-subtle">
            Preview · Look C · Technical manual
          </p>
          <h1 className="mt-3 font-mono text-[clamp(1.5rem,0.9rem+2.5vw,2.25rem)] font-semibold leading-tight tracking-tight text-fg">
            noodlebin
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Share Blender node trees as links. Warm graphite spec-sheet
            aesthetic — signal yellow, strict grid, monospace throughout.
          </p>
        </div>
        <p className="mt-6 font-mono text-[11px] text-subtle">
          PALETTE · Warm graphite · RADIUS · 2 px · ACCENT · Socket yellow
        </p>
      </header>
    </section>
  );
}

/**
 * Preview route for Look B – Graph-Dark.
 * Accessible at /look/b. Not indexed by search engines.
 *
 * Carbon graphite backdrop, warm cream text. No spot colour in chrome —
 * all colour comes from the node-graph content (tree-shader / geometry /
 * compositor socket dots). Funnel Display at 800 weight for display text.
 */
import { HomeGallery, type GalleryParams } from "@/app/page";
import { HeroShader } from "@/components/HeroShader";
import { PageLoader } from "@/components/Loader";
import { cn, container, docShell, page } from "@/lib/ui";
import type { Metadata } from "next";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Look B – Graph-Dark preview",
};

export default function LookBPage({
  searchParams,
}: {
  searchParams: Promise<GalleryParams>;
}) {
  return (
    <div className={docShell}>
      <LookBHero />
      <Suspense
        fallback={
          <div className={cn(page, "flex flex-1 flex-col")}>
            <PageLoader className="min-h-[48vh] flex-1" />
          </div>
        }
      >
        <HomeGallery searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LookBHero() {
  return (
    <section className="relative isolate border-b border-line-strong">
      {/* Mono shader — same as Look A's homepage background, very quiet */}
      <HeroShader
        className="absolute inset-0 -z-10 size-full opacity-[0.3] hero-shader"
        tone="mono"
      />
      <header className={cn(container, "py-14 sm:py-20")}>
        {/* Speaks the Blender language — not marketing copy about the look */}
        <p className="m-0 font-mono text-[11px] uppercase tracking-widest text-subtle">
          Shader Editor · Geometry Node Editor · Compositor
        </p>
        {/*
         * Funnel Display at 800 weight. The CSS override in looks.css
         * already tightens tracking for all .font-display, but the hero
         * pushes further with an inline style to avoid bleeding the
         * very-tight tracking onto smaller card titles.
         */}
        <h1
          className="mt-4 font-display text-[clamp(3rem,1.5rem+6vw,5.75rem)] font-extrabold leading-[0.9] text-fg"
          style={{ letterSpacing: "-0.04em" }}
        >
          noodlebin
        </h1>
        <p className="mt-5 max-w-[28ch] text-[15px] leading-relaxed text-muted">
          Share Blender node trees as links.
        </p>
      </header>
    </section>
  );
}

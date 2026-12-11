import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import CareersOpenings from "./CareersOpenings";

export const metadata = createMetadata({
  title: "Careers at NeoSoftix | Join Our Team",
  description: "Explore the QA Tester opening at NeoSoftix.",
  path: "/careers",
  ogTitle: "Join Our Team",
  ogLabel: "Careers",
});

export default function CareersPage() {
  return (
    <main className="grow bg-[#f7f9fd] font-sans text-[#080e25] normal-case">
      <div aria-hidden="true" className="h-[88px] bg-[#050b16] xl:h-[112px]" />
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_20%_35%,white,transparent_65%),linear-gradient(115deg,#ecf2fc,#dbe8fc)]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 md:py-20 lg:px-14">
          <div className="relative z-10 md:w-[49%]">
            <p className="inline-block rounded-full bg-[#dce8fc] px-5 py-1.5 text-sm font-bold text-[#003bbd] sm:text-base">
              Careers at NeoSoftix
            </p>
            <h1 className="mt-4 text-[clamp(2.75rem,5.8vw,5.5rem)] leading-[1.04] font-bold tracking-[-0.065em]">
              Join Our Team
            </h1>
            <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-[#27344e] lg:text-xl">
              Explore open positions and be part of NeoSoftix, where innovation, collaboration, and growth come together.
            </p>
          </div>
        </div>
        <div className="relative h-64 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[52%] md:rounded-l-[38%_145%] md:bg-[#9fc4fa] md:pl-4">
          <div className="relative h-full overflow-hidden md:rounded-l-[38%_145%]">
            <Image
              src="/image%20copy.png"
              alt="Entrance to the NeoSoftix office"
              fill
              sizes="(min-width: 768px) 52vw, 100vw"
              preload
              className="object-cover object-[center_53%]"
            />
          </div>
        </div>
      </section>
      <CareersOpenings />
    </main>
  );
}

import { PillActionLink, SectionPill } from '@/components/ClearflowPrimitives';

export default function NotFound() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-6">
      <section className="w-full bg-[#082633] rounded-[22px] sm:rounded-[34px] py-20 px-6 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-5 flex flex-col items-center">
          <SectionPill label="404 — Page Not Found" dark />
          <h1 className="text-[34px] sm:text-[48px] font-semibold tracking-[-0.035em] leading-[1.12]">
            We couldn&apos;t locate that page.
          </h1>
          <p className="text-[16px] text-white/75 leading-[1.6]">
            The link may have moved or been updated. Explore our catalog of 37 engineered fountain systems or return to the Fludio homepage.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <PillActionLink href="/" label="Back to Home" variant="light" />
            <PillActionLink href="/water-fountain-products" label="Browse 37 Products" variant="accent" />
          </div>
        </div>
      </section>
    </div>
  );
}

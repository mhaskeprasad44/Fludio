import { SectionPill } from '@/components/ClearflowPrimitives';

export function EngineeringCertifications() {
  const items = [
    { code: 'IP68', title: '100% Waterproof', desc: 'Tested up to 10 meters underwater to prevent leaks.' },
    { code: 'SS304L/316L', title: 'Rust-Proof Steel', desc: 'Pure certified stainless steel that never rusts in water.' },
    { code: 'ISO 9001', title: 'Quality Certified', desc: 'Strict factory quality checks on every fountain part.' },
    { code: 'DMX 512', title: 'Music & Light Sync', desc: 'Smooth, instant water and LED color matching to music.' },
    { code: 'CE & BIS', title: '100% Shock-Free', desc: 'Safe 12V/24V low-voltage power for kids and public plazas.' },
  ];

  return (
    <section className="mt-14 bg-[#f3f6f7] rounded-[24px] border border-[#dde3e6] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="space-y-2">
          <SectionPill label="Certified Quality Standards" />
          <h2 className="text-[22px] sm:text-[28px] font-semibold text-[#101713] tracking-[-0.03em]">
            Quality &amp; Safety Standards We Follow
          </h2>
          <p className="text-[14px] text-[#5a676c]">
            Every nozzle, light, and control panel made at our Pune factory is tested before delivery.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#006876] shrink-0">
          <span className="w-1.5 h-1.5 bg-[#006876]" aria-hidden="true" />
          100% Quality Tested
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {items.map((item) => (
          <div key={item.code} className="p-4 rounded-[16px] bg-white border border-[#dde3e6] text-center">
            <div className="text-[#006876] font-mono font-bold text-base sm:text-lg mb-1">{item.code}</div>
            <div className="font-semibold text-[#101713] text-[13px] mb-1">{item.title}</div>
            <p className="text-[12px] text-[#5a676c] leading-snug">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

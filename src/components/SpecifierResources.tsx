import { Box, Download, FileSpreadsheet, FileText, LayoutGrid } from 'lucide-react';
import { SectionPill } from '@/components/ClearflowPrimitives';
import { SITE, whatsappUrl } from '@/data/siteConfig';

interface SpecifierResourcesProps {
  subjectTitle: string;
}

export function SpecifierResources({ subjectTitle }: SpecifierResourcesProps) {
  return (
    <section className="mt-14 bg-[#082633] text-white rounded-[24px] sm:rounded-[34px] p-6 sm:p-10 md:p-12">
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/15">
        <div className="space-y-3">
          <SectionPill label="For Architects & Contractors" dark />
          <h2 className="text-[26px] sm:text-[34px] font-semibold text-white tracking-[-0.035em] leading-[1.12]">
            Download Design Drawings, 3D Files &amp; Product Sheets
          </h2>
          <p className="text-white/75 text-[14px] sm:text-[15px] max-w-2xl leading-[1.6]">
            Ready drawings and technical sheets for architects, civil contractors, and builders planning {subjectTitle}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={whatsappUrl(`Hi Fludio, please send CAD drawings and product details for ${subjectTitle}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#d9f0f4] hover:bg-white text-[#082633] text-[13px] font-semibold px-5 py-3 rounded-[8px] transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Get Drawing Files</span>
          </a>
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Design & Quote Enquiry: ${subjectTitle}`)}`}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[13px] font-semibold px-5 py-3 rounded-[8px] transition-colors"
          >
            Email Enquiry
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        {[
          {
            Icon: LayoutGrid,
            title: '2D AutoCAD Drawings',
            desc: 'Clear pool plan and pipe layout drawings showing nozzle spacing, pump room, and civil cutouts.',
            fmt: 'Format: .DWG / .DXF',
          },
          {
            Icon: Box,
            title: '3D BIM / Revit Models',
            desc: 'Ready 3D models with water pipe connection points and power details for project planning.',
            fmt: 'Format: .RFA / .RVT / .IFC',
          },
          {
            Icon: FileSpreadsheet,
            title: 'Water Flow & Spray Chart',
            desc: 'Easy charts showing water spray height, required pump power, pipe sizes, and safe splash area.',
            fmt: 'Format: PDF Spec Sheet',
          },
          {
            Icon: FileText,
            title: 'Tender Specification Sheet',
            desc: 'Ready-to-use product descriptions and technical points for government and commercial tenders.',
            fmt: 'Format: DOCX / PDF',
          },
        ].map(({ Icon, title, desc, fmt }) => (
          <div key={title} className="bg-white rounded-[18px] p-5 text-[#101713]">
            <div className="w-9 h-9 rounded-[8px] bg-[#d9f0f4] text-[#006876] flex items-center justify-center mb-3">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-[#101713] text-[15px] mb-1.5">{title}</h3>
            <p className="text-[13px] text-[#5a676c] leading-[1.55] mb-3">{desc}</p>
            <span className="inline-block text-[11px] font-mono text-[#006876] font-bold">{fmt}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

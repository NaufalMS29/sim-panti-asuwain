import { PublicKunjunganPortal } from "@/features/kunjungan/components/public/PublicKunjunganPortal";

interface LandingKunjunganSectionProps {
  initialTicketCode?: string;
}

export function LandingKunjunganSection({
  initialTicketCode = "",
}: LandingKunjunganSectionProps) {
  return (
    <section
      id="kunjungan"
      className="w-full scroll-mt-20 border-b border-[#E2E8E5] bg-[#F5F7F6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <PublicKunjunganPortal initialTicketCode={initialTicketCode} />
      </div>
    </section>
  );
}

import seoImages from "@/lib/seo-service-images.json";
const images = seoImages["plant-city-seo-company"] as unknown as {
  commonSeoMistakesSection: any;
  seoCustomerJourneySection: Record<string, { src: string; alt: string; title: string; description: string; caption: string }>;
  seoServicesSection: Record<string, { src: string; alt: string; title: string; description: string; caption: string }>;
};
import Image from "next/image";

const seoSteps = [
  {
    number: "01",
    key: "technicalAuditStepImage",
    title: "\"Near me\" searches drive direct calls and walk in traffic",
    description:
      "Plant City urgent care clinic or retail shop appearing in local map results captures ready to buy customers.",
  },
  {
    number: "02",
    key: "onPageOptimizationStepImage",
    title: "Dedicated service pages earn rankings",
    description:
      "Plant City attorney needs a standalone page for each specific sector to be visible for each specified search.",
  },
  {
    number: "03",
    key: "offPageStrategyStepImage",
    title: "Well built Google Business Profile closes clients",
    description:
      "Businesses with accurate hours, recent reviews and active Q&A rank on local map packs and calls from clients.",
  },
  {
    number: "04",
    key: "analyticsReportingStepImage",
    title: "FAQ content earns featured snippet positions",
    description:
      "Law firm publishing clear answers to IRS related questions earns top of page placement during filing season.",
  },
  {
    number: "05",
    key: "practiceAreaAuthorityStepImage",
    title: "Schema markup helps medical practices stand out",
    description:
      "Marking up appointment types, accepted insurance and clinical specialties puts clinics on top search results.",
  },
  {
    number: "06",
    key: "reviewAcquisitionStepImage",
    title: "Neighborhood specific real estate pages pull buyer traffic",
    description:
      "Agent with optimized local neighborhood content captures buyers searching specific zip codes.",
  },
];

export default function SeoCustomerJourney() {
  return (
    <section className="bg-[#FFFFFF] py-8 md:py-16">
      <div className="mx-auto max-w-[1620px] px-8 md:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-bold leading-[1.1] text-[#081B4B]">
            How SEO Turns <span className="text-[#FF6F00]">Plant City</span>,
            Florida, Searches Into{" "}
            <span className="text-[#FF6F00]">Paying Customers</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-7 text-black/70 md:text-[18px] md:leading-8">
            Traffic increases for your business in Google when you invest in SEO services and align your service with target clients&apos; needs.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 md:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {seoSteps.map((step) => {
            const imgData = images.seoCustomerJourneySection[step.key];
            return (
              <div
                key={step.number}
                className="
                  group
                  flex
                  flex-col
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-black/5
                  bg-white

                  max-w-full

                  shadow-[0_8px_30px_rgba(0,0,0,0.05)]

                  transition-all
                  duration-500

                  hover:-translate-y-1
                  hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)]

                  md:flex-row
                  p-4
                  md:p-8
                "
              >
                {/* Image */}
                <div
                  className="
                    relative

                    h-[170px] md:h-[280px]
                    w-full

                    md:h-[250px]
                    md:w-[250px]

                    shrink-0
                    overflow-hidden
                    hover:rounded-[24px]
                  "
                >
                  {imgData && (
                    <Image
                      src={imgData.src}
                      alt={imgData.alt}
                      title={imgData.title}
                      fill
                      className="
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                        object-top
                        rounded-[20px]
                        md:rounded-[24px]
                      "
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col pt-5 md:p-8">
                  <div className="flex items-start gap-4">
                    <span
                      className="
                        flex
                        h-12
                        w-12

                        md:h-16
                        md:w-16

                        items-center
                        justify-center

                        rounded-md
                        bg-[#FF6F00]

                        text-base
                        md:text-xl

                        font-bold
                        text-white
                      "
                    >
                      {step.number}
                    </span>

                    <h3 className="text-[22px] font-bold leading-tight text-black md:text-[24px]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-[15px] leading-7 text-black/70 md:text-[16px] md:leading-8">
                    {step.description}
                  </p>
                  {imgData && (
                    <div style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}>
                      {imgData.caption && <p>{imgData.caption}</p>}
                      {imgData.description && <p>{imgData.description}</p>}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

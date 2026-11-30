import seoImages from "@/lib/seo-service-images.json";
const images = seoImages["brandon-seo-company"];
import Image from "next/image";

const seoSteps = [
  {
    number: "01",
    image: images.seoCustomerJourneySection.technicalAuditStepImage.src,
    title: "Keyword intent matching",
    description:
      "Targeting searches like \"Brandon FL DUI attorney\" or \"weight loss clinic Brandon\" captures people mid decision with browsing.",
  },
  {
    number: "02",
    image: images.seoCustomerJourneySection.onPageOptimizationStepImage.src,
    title: "Google Business Profile optimization",
    description:
      "Properly optimized GBP puts Brandon businesses in front of mobile searchers and local map results before organic listings.",
  },
  {
    number: "03",
    image: images.seoCustomerJourneySection.offPageStrategyStepImage.src,
    title: "Service page optimization",
    description:
      "Each service your business offers needs optimized pages targeting specific Brandon area queries rather than single generic homepage.",
  },
  {
    number: "04",
    image: images.seoCustomerJourneySection.analyticsReportingStepImage.src,
    title: "Review signals and reputation rate",
    description:
      "Consistent new reviews from Brandon customers lift map pack position because Google factors review frequency and quality into local rankings.",
  },
  {
    number: "05",
    image: images.seoCustomerJourneySection.buyerIntentQaStepImage.src,
    title: "Content with exact answers to buyer questions",
    description:
      "Blog posts and FAQ content targeting Brandon specific concerns build topical authority and capture researchers.",
  },
  {
    number: "06",
    image: images.seoCustomerJourneySection.mobileSearchCaptureStepImage.src,
    title: "Mobile search capture",
    description:
      "Sites optimized for mobile speed and UX convert over 60% of local searchers into leads faster.",
  },
  {
    number: "07",
    image: images.seoCustomerJourneySection.schemaMarkupStepImage.src,
    title: "Schema markup for rich results",
    description:
      "Structured data tells Google exactly about your business services and improves click through rates on Brandon search results.",
  },
  {
    number: "08",
    image: images.seoCustomerJourneySection.conversionLandingPageStepImage.src,
    title: "Conversion focused landing pages",
    description:
      "Search engine optimization helps boost rankings with pages designed to convert Brandon visitors into form fills, calls or appointments.",
  },
];

export default function SeoCustomerJourney() {
  return (
    <section className="bg-[#FFFFFF] py-8 md:py-16">
      <div className="mx-auto max-w-[1620px] px-8 md:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-bold leading-[1.1] text-[#081B4B]">
            How SEO Turns <span className="text-[#FF6F00]">Brandon Florida Searches</span> Into{" "}
            <span className="text-[#FF6F00]">Paying Customers</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-7 text-black/70 md:text-[18px] md:leading-8">
            SEO matches your business to specific keywords of Brandon residents type to hire, buy or book along with increasing traffic.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 md:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {seoSteps.map((step) => (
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
                {(() => {
                  const imgData = Object.values(images.seoCustomerJourneySection).find(
                    (item) => item.src === step.image
                  );
                  if (!imgData) return null;
                  return (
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
                  );
                })()}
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
                {(() => {
                  const imgData = Object.values(images.seoCustomerJourneySection).find(
                    (item) => item.src === step.image
                  );
                  if (!imgData) return null;
                  return (
                    <div style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}>
                      {imgData.caption && <p>{imgData.caption}</p>}
                      {imgData.description && <p>{imgData.description}</p>}
                    </div>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

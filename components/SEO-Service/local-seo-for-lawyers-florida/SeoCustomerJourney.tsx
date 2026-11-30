import seoImages from "@/lib/seo-service-images.json";
const images = seoImages["local-seo-for-lawyers-florida"];
import Image from "next/image";

const seoSteps = [
  {
    number: "01",
    image: images.seoCustomerJourneySection.googleMapPackDominanceImage.src,
    title: "Google Map Pack Dominance",
    description:
      "Significantly increases clicks and calls from potential clients when firms appear in Google Maps' top 3 positions.",
  },
  {
    number: "02",
    image: images.seoCustomerJourneySection.highIntentNearMeSearchesImage.src,
    title: "High-Intent \"Near Me\" Searches",
    description:
      "As maximum clients in Florida prefer local attorneys, optimizing \"near me\" queries increases visibility in AI search.",
  },
  {
    number: "03",
    image: images.seoCustomerJourneySection.optimizedGbpImage.src,
    title: "Optimized Google Business Profile (GBP)",
    description:
      "Optimized and verified GBP builds trust, google visibility and continuous incoming leads for law firms in Florida.",
  },
  {
    number: "04",
    image: images.seoCustomerJourneySection.consistentLocalCitationsImage.src,
    title: "Consistent Local Citations & Directories",
    description:
      "NAP or consistent name, address and phone number across platforms like Yelp, BBB establish credibility of law firms in google and AI search engines.",
  },
  {
    number: "05",
    image: images.seoCustomerJourneySection.localizedContentKeywordsImage.src,
    title: "Localized Content & Keywords",
    description:
      "Search relevance for Florida's local demographics enhances through publishing city specific content.",
  },
  {
    number: "06",
    image: images.seoCustomerJourneySection.reputationManagementImage.src,
    title: "Reputation Management",
    description:
      "Collecting positive reviews and having high ratings in google impact potential clients to choose specific law firms.",
  },
];

export default function SeoCustomerJourney() {
  return (
    <section className="bg-[#FFFFFF] py-8 md:py-16">
      <div className="mx-auto max-w-[1620px] px-8 md:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-bold leading-[1.1] text-[#081B4B]">
            How Local SEO Turns{" "}
            <span className="text-[#FF6F00]">Florida Legal</span> Searches Into{" "}
            <span className="text-[#FF6F00]">Paying Clients</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-7 text-black/70 md:text-[18px] md:leading-8">
            Florida&apos;s competitive legal industry creates a challenging
            acquaintance stage for qualified attorneys to differentiate
            themselves. Local SEO for law firms effectively transforms searches
            into paying clients through excelling in location-specific queries.
            With local SEO for lawyers Florida ensures high-intent clients
            discover the firm within Google&apos;s &quot;Map Pack.&quot;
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
                <Image
                  src={step.image}
                  alt={step.title}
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

        {/* Footer note */}
        <p className="mx-auto mt-6 max-w-[900px] text-center text-[15px] leading-8 text-black/60 md:text-[17px]">
          For Florida Legal SEO, seasonal demand varies and influences search
          volume. Moreover, regional differences necessitate personalized
          strategies in spite of high competition for legal services.
        </p>
      </div>
    </section>
  );
}

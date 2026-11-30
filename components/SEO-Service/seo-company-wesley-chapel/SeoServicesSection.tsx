import seoImages from "@/lib/seo-service-images.json";
const images = seoImages["seo-company-wesley-chapel"];
import Image from "next/image";
import { CalendarDays } from "lucide-react";

const services = [
  {
    title: "SEO Website Audit",
    image: images.seoServicesSection.seoWebsiteAuditImage.src,
    description:
      "We review every technical, structural, and content factor influencing your current Wesley Chapel search performance. Each issue is categorized by impact and prioritized to produce measurable value from the first month.",
  },
  {
    title: "Keyword Research and Search Intent Analysis",
    image: images.seoServicesSection.keywordResearchImage.src,
    description:
      "We map the searches your Wesley Chapel customers perform throughout their buying process. High-intent local terms are identified and assigned to dedicated pages built to rank and convert.",
  },
  {
    title: "On-Page Optimization",
    image: images.seoServicesSection.onPageOptimizationImage.src,
    description:
      "All titles, meta descriptions, headings, image attributes and internal links, for priority pages, are optimized. We provide a clear \"Why Wesley Chapel\" message for all Wesley Chapel visitors.",
  },
  {
    title: "Technical SEO",
    image: images.seoServicesSection.technicalSeoImage.src,
    description:
      "We will cover crawlability, page speed, Core Web Vitals, structured data, mobile rendering and duplicate content. These are the technical elements on which all the search rankings of Wesley Chapel rely.",
  },
  {
    title: "Local SEO and Map Pack Optimization",
    image: images.seoServicesSection.localSeoMapPackImage.src,
    description:
      "We maximize your Google Business Profile and create regular citations onto Wesley Chapel directories. Geographic keyword targeting and review strategies improve your map pack position over time.",
  },
  {
    title: "Content Development and Authority Building",
    image: images.seoServicesSection.contentDevelopmentImage.src,
    description:
      "We produce Wesley Chapel service pages, location pages, and FAQ articles. Every piece answers real questions your customers ask before they decide to buy. Every piece earns search visibility and positions your business as the authoritative local choice in your category.",
  },
  {
    title: "Off-Page SEO and Link Acquisition",
    image: images.seoServicesSection.offPageSeoImage.src,
    description:
      "We secure backlinks from Pasco County publications, local business associations, and authoritative industry sources. Each link strengthens your domain credibility and reinforces your competitive position in Wesley Chapel organic search results.",
  },
  {
    title: "Ask Engine Optimization (AEO)",
    image: images.seoServicesSection.askEngineOptimizationImage.src,
    description:
      "We structure your content to become the source AI platforms reference. When Wesley Chapel residents ask questions on ChatGPT, Perplexity, or Google AI Overviews, your business is cited. Appearing as the cited source in AI-generated answers is the new most-visible position in search.",
  },
  {
    title: "Generative Engine Optimization (GEO)",
    image: images.seoServicesSection.generativeEngineOptimizationImage.src,
    description:
      "We optimize your content for how generative AI systems summarize and recommend local businesses. When a Wesley Chapel resident asks an AI assistant for local business recommendations, your business should be mentioned.",
  },
  {
    title: "Google Business Profile Management",
    image: images.seoServicesSection.googleBusinessProfileManagementImage.src,
    description:
      "We actively manage your Google Business Profile with regular posts, photo updates, and review response strategies. Consistent management outperforms any one-time setup. A consistently maintained profile outperforms a one-time optimized profile in every local ranking metric over time.",
  },
  {
    title: "Performance Tracking and Monthly Reporting",
    image: images.seoServicesSection.performanceTrackingReportingImage.src,
    description:
      "We translate ranking data, traffic, conversions, and Google Business Profile activity into plain-language insights every month. Every report includes a clear strategy recommendation so you always know what your campaign is producing.",
  },
];

export default function SeoServicesSection() {
  return (
    <section className="bg-white py-8 md:py-16">
      <div className="mx-auto max-w-[1620px] px-8 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[430px_minmax(0,1fr)] xl:gap-8 xl:grid-cols-[500px_minmax(0,1040px)] 2xl:gap-10 2xl:grid-cols-[520px_minmax(0,1040px)]">
          {/* Left Content */}
          <div className="lg:sticky lg:top-24 h-fit">
            <span className="text-xl font-semibold uppercase tracking-wider text-[#FF6F00]">
              Our Services
            </span>

            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] mt-4 font-bold leading-[1.1] text-black">
              Complete <span className="text-[#FF6F00]">SEO</span>
              <br />
              Services in
              <br />
              <span className="text-[#FF6F00]">
                Wesley Chapel,
                <br />
                Florida,
              </span>
              <br />
              Crafted for the
              <br />
              AI-Driven Search Era
            </h2>

            <div className="mt-5 h-1 w-20 bg-[#FF6F00]" />

            <div className="mt-6 space-y-4 text-[15px] leading-8 text-black/70 md:text-[16px]">
              <p>
                In 2026, search optimization is more than just about stuffing keywords in a web page. With the advent of Google&apos;s AI-powered systems and voice search capabilities, the way Wesley Chapel residents locate local businesses has been transformed.
              </p>

              <p>
                Bayshore Communication is a dependable SEO company Wesley Chapel who understands the change. We develop strategies that work on traditional ranking, AI answers, and on every channel your next customer uses.
              </p>
            </div>

            {/* <button
              className="
                group
                relative
                mt-6
                flex
                h-[52px]
                items-center
                gap-3
                overflow-hidden
                rounded-md
                bg-[#FF6F00]
                px-6
                font-semibold
                text-white
              "
            >
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-full" />

              <span className="relative flex items-center gap-3">
                <CalendarDays size={18} />
                SCHEDULE A FREE CASE REVIEW
              </span>
            </button> */}
          </div>

          {/* Right Services */}
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="
                  group
                  grid
                  items-start
                  gap-4
                  rounded-[20px]
                  border
                  border-black/5
                  bg-white
                  p-4
                  md:p-8
                  shadow-[0_4px_20px_rgba(0,0,0,0.04)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]
                  md:grid-cols-[minmax(0,1fr)_350px]
                
                "
              >
                <div>
                  <h3 className="text-[20px] font-bold text-black md:text-[24px]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[16px] leading-relaxed text-black/70 md:text-[16px] w-full md:max-w-[70%]">
                    {service.description}
                  </p>
                </div>

                <div className="w-full">
                  <div className="relative w-full h-[150px] md:h-[250px] overflow-hidden rounded-[16px]">
                    {(() => {
                      const imgData = Object.values(images.seoServicesSection).find(
                        (item) => item.src === service.image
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
                            group-hover:scale-105
                          "
                        />
                      );
                    })()}
                  </div>
                  {(() => {
                    const imgData = Object.values(images.seoServicesSection).find(
                      (item) => item.src === service.image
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
      </div>
    </section>
  );
}

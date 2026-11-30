import seoImages from "@/lib/seo-service-images.json";
const images = seoImages["plant-city-seo-company"] as unknown as {
  commonSeoMistakesSection: any;
  seoCustomerJourneySection: Record<string, { src: string; alt: string; title: string; description: string; caption: string }>;
  seoServicesSection: Record<string, { src: string; alt: string; title: string; description: string; caption: string }>;
};
import Image from "next/image";
import { CalendarDays } from "lucide-react";

const services = [
  {
    title: "Local SEO for Plant City Businesses",
    key: "localSeoMapPackImage",
    description:
      "Local SEO covers Google Business Profile optimization, citation building, and review management for Plant City businesses competing inside Hillsborough County. SEO helps direct revenue from strong local search rankings.",
  },
  {
    title: "On Page SEO and Content Optimization",
    key: "onPageOptimizationImage",
    description:
      "Service pages on Plant City business websites need specific keyword targeting, proper heading structure, and metadata for matching real clients' search phrases.",
  },
  {
    title: "Technical SEO Audits and Site Health Repairs",
    key: "technicalSeoImage",
    description:
      "Any service providing site in Plant City with crawl issues, duplicate content, or broken schema earns weaker rankings. Technical audit documents each issue and ranks fixes based on impact to ranking performance.",
  },
  {
    title: "Link Building and Local Authority Development",
    key: "offPageSeoImage",
    description:
      "Earning backlinks from Florida based publications, Hillsborough County business associations and industry specific directories. This builds domain authority to keep first page rankings stable.",
  },
  {
    title: "AI Search and Generative Engine Optimization",
    key: "askEngineOptimizationImage",
    description:
      "Google AI Overviews, ChatGPT search and Perplexity pull answers from structured, authoritative local content. Creating Content to appear in those AI generated responses.",
  },
  {
    title: "Content Strategy and SEO Copywriting",
    key: "contentDevelopmentImage",
    description:
      "Blog posts, FAQ pages and service guides built around real search queries drive consistent traffic for Plant City law firms, financial advisors, travel businesses, and weight loss clinics.",
  },
  {
    title: "E-commerce and Retail SEO",
    key: "generativeEngineOptimizationImage",
    description:
      "Product page optimization, category structure and schema markup help Plant City retail businesses compete against large national chains in product search results.",
  },
  {
    title: "Google Business Profile Management",
    key: "seoWebsiteAuditImage",
    description:
      "Medical practices, law offices and tax firms with actively managed Google Business Profiles earn more calls, more appointment requests and more direction clicks.",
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
                Plant City,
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
                Search in 2026 runs on AI generated results, voice queries and competitive local listings. As a Plant City SEO company, we build SEO programs for local businesses to perform across every search engine.
              </p>
            </div>
          </div>

          {/* Right Services */}
          <div className="space-y-4">
            {services.map((service, index) => {
              const imgData = images.seoServicesSection[service.key];
              return (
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
                            group-hover:scale-105
                          "
                        />
                      )}
                    </div>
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
      </div>
    </section>
  );
}

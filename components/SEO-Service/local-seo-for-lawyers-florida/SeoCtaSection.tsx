import Link from "next/link";
import Image from "next/image";

export default function SeoCtaSection() {
  return (
    <section className="">
      <div className="mx-auto max-w-screen">
        <div className="relative overflow-hidden">
          {/* Background Image */}
          <Image
            src="/seo-company-wesley-chapel/cta-bg.webp"
            alt="SEO CTA Background"
            fill
            className="object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#081B4B]/70" />

          {/* Content */}
          <div className="relative z-10 flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center md:min-h-[420px]">
            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] max-w-[1200px] font-bold leading-[1.15] text-white">
              Your Search for the Right Legal Local SEO Agency Ends Here
            </h2>

            <p className="mt-5 max-w-[760px] text-[15px] leading-7 text-white/90 md:text-[18px] md:leading-8">
              Bayshore Communication provides specialized local SEO for lawyers
              Florida according to the company&apos;s needs and budget. Our
              strategic approach ensures your firm continually captures high
              value leads within competitive local markets. Collaborating with
              our dedicated team secures your firm&apos;s high search rankings
              and long term business growth.
            </p>

            <Link href="#contact">


            <button
              className="
                group
                relative
                mt-8
                inline-flex
                h-[52px]
                items-center
                justify-center
                overflow-hidden
                rounded-md
                bg-[#FF6F00]
                px-8
                font-semibold
                text-white
                md:px-12
              "
            >
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-full" />

              <span className="relative">Get My Custom SEO Proposal</span>
            </button>


            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

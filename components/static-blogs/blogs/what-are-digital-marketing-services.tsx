import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const blogImage =
  "/assets/static-blogs/bayshore-communication-digital-marketing-services-guide.webp";

const blogImageMeta = {
  alt: "Infographic by BayShore Communication explaining digital marketing services like SEO, PPC, and social media.",
  title: "What Are Digital Marketing Services? A Complete Guide",
  description:
    "Explore what digital marketing services include in this complete guide by BayShore Communication. Learn how SEO, PPC advertising, social media, content marketing, and web design work together to build online visibility, generate qualified leads, and grow your brand.",
  caption:
    "Discover how SEO, PPC, and social media marketing drive leads and growth in this complete guide by BayShore Communication.",
};

export const whatAreDigitalMarketingServicesBlog = {
  slug: "what-are-digital-marketing-services",
  title: "What Are Digital Marketing Services? A Complete Guide",
  metaTitle: "What Are Digital Marketing Services? 6 Key Types",
  metaDescription:
    "Discover what digital marketing services include, their six major types, benefits, and how they help businesses attract customers and generate leads.",
  description:
    "Explore what digital marketing services include in this complete guide by BayShore Communication. Learn how SEO, PPC advertising, social media, content marketing, and web design work together to build online visibility, generate qualified leads, and grow your brand.",
  excerpt:
    "Discover what digital marketing services include, their six major types, benefits, and how they help businesses attract customers and generate leads.",
  canonical:
    "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services",
  image: blogImage,
  imageAlt: blogImageMeta.alt,
  imageTitle: blogImageMeta.title,
  imageDescription: blogImageMeta.description,
  imageCaption: blogImageMeta.caption,
  imageFit: "contain",
  imageWidth: 1000,
  imageHeight: 510,
  createdAt: "2026-12-15",
  updatedAt: "2026-12-15",
  category: ["Digital Marketing", "SEO", "Business Growth"],
  published: true,
  featuredImage: {
    image: {
      url: blogImage,
      alt: blogImageMeta.alt,
      title: blogImageMeta.title,
      description: blogImageMeta.description,
      caption: blogImageMeta.caption,
    },
  },
};

const keyTakeaways = [
  "Digital marketing services help businesses promote their products and services through online channels.",
  "The six major services include SEO, PPC, social media, content marketing, email marketing, and web design.",
  "Combining multiple marketing channels improves brand visibility, lead generation, and customer engagement.",
  "Digital marketing offers measurable results, better audience targeting, and improved customer relationships.",
  "Choosing the right services depends on business goals, target audience, budget, and competition.",
];

const seoAreas = [
  {
    title: "On-Page SEO:",
    detail:
      "Improve the content of your pages (text, metas, titles, and descriptions), the structure (headings, h1, h2, …), the keyword usage, and the internal links.",
  },
  {
    title: "Off-Page SEO:",
    detail:
      "Builds your site’s authority through a network of backlinks to your website and mentions of your brand online.",
  },
  {
    title: "Technical SEO:",
    detail: "Improves crawling, indexing, speed, and website performance.",
  },
];

const websiteFocusPoints = [
  "Responsive layouts for mobile and desktop users.",
  "Fast loading speeds and smooth navigation.",
  "Clear calls to action and contact information.",
  "Secure functionality and accessible design.",
];

const selectionFactors = [
  {
    title: "Your Business Goals:",
    detail: "Decide whether you need traffic, leads, or sales.",
  },
  {
    title: "Your Target Audience:",
    detail: "Understand where potential customers spend time.",
  },
  {
    title: "Your Marketing Budget:",
    detail: "Choose services that match your available resources.",
  },
  {
    title: "Your Competition:",
    detail: "Identify opportunities competitors might be overlooking.",
  },
  {
    title: "Your Current Performance:",
    detail: "Evaluate existing campaigns and website performance.",
  },
];

const faqs = [
  {
    question: "What Are The Most Common Digital Marketing Services?",
    answer:
      "The most common options include SEO, PPC, social media marketing, content marketing, email marketing, and web design. Businesses combine these channels to improve visibility and attract potential customers.",
  },
  {
    question: "How Much Do Digital Marketing Services Cost?",
    answer:
      "Costs depend on your business goals, chosen channels, competition, and campaign complexity. Agencies may charge monthly retainers, project fees, or advertising management fees for different services.",
  },
  {
    question: "How Long Does Digital Marketing Take To Show Results?",
    answer:
      "Results depend on the marketing channels you choose. PPC can generate traffic quickly, while SEO often takes several months. Consistent execution and optimization improve long-term performance.",
  },
  {
    question: "Can Businesses Use Multiple Digital Marketing Services Together?",
    answer:
      "Yes, combining different channels creates a stronger marketing strategy. SEO attracts visitors, content builds trust, social media increases engagement, and email nurtures prospects throughout their purchasing journey.",
  },
];

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bayshorecommunication.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.bayshorecommunication.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "What Are Digital Marketing Services? A Complete Guide",
          item:
            "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services#blogposting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services",
      },
      headline: "What Are Digital Marketing Services? A Complete Guide",
      name: "What Are Digital Marketing Services? 6 Key Types",
      description:
        "Discover what digital marketing services include, their six major types, benefits, and how they help businesses attract customers and generate leads.",
      url:
        "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services",
      image: {
        "@type": "ImageObject",
        url:
          "https://www.bayshorecommunication.com/assets/static-blogs/bayshore-communication-digital-marketing-services-guide.webp",
        caption: blogImageMeta.caption,
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.bayshorecommunication.com/blog#blog",
        name: "Bayshore Communication Blog",
        url: "https://www.bayshorecommunication.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Digital Marketing Services: SEO, PPC, Social Media, Content, Email, and Web Design",
      },
      keywords: [
        "what are digital marketing services",
        "digital marketing services",
        "types of digital marketing services",
        "search engine optimization services",
        "pay-per-click advertising",
        "social media marketing services",
        "content marketing services",
        "email marketing services",
        "website design and development",
        "Bayshore Communication",
      ],
      author: {
        "@type": "Organization",
        name: "Bayshore Communication",
        url: "https://www.bayshorecommunication.com/",
      },
      publisher: {
        "@type": "Organization",
        name: "Bayshore Communication",
        url: "https://www.bayshorecommunication.com/",
        logo: {
          "@type": "ImageObject",
          url:
            "https://www.bayshorecommunication.com/assets/bayshore-logo.svg",
        },
      },
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services#faq",
      url:
        "https://www.bayshorecommunication.com/blog/what-are-digital-marketing-services",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const InlineLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <Link
    className="font-semibold text-[#0077B3] underline hover:text-[#005580] transition-colors"
    href={href}
  >
    {children}
  </Link>
);

const ExternalLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a
    className="font-semibold text-[#0077B3] underline hover:text-[#005580] transition-colors"
    href={href}
    rel="nofollow noopener noreferrer"
    target="_blank"
  >
    {children}
  </a>
);

export const WhatAreDigitalMarketingServicesBlog = () => {
  return (
    <article className="w-full max-w-full overflow-hidden bg-[#f7f8fb] text-[#162033] break-words text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero Summary Card */}
      <section className="rounded-[8px] bg-[#101d34] px-6 py-6 sm:p-6 md:p-8 text-white w-full max-w-full overflow-hidden text-left">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#8ed8ff] leading-normal">
          Digital Marketing Services | Complete 6-Channel Guide
        </p>
        <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 !text-[#d9e7f7] !text-left">
          Digital marketing services are the professional techniques and tools
          to promote a business, reach targeted audiences, and drive sales
          through online channels. Unlike traditional print or broadcast
          advertising, businesses can monitor user behavior and change campaigns
          in real time with digital marketing.
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 !text-[12px] sm:!text-[13px] !text-[#d9e7f7]">
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Published: December 15, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Updated: December 15, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Digital Marketing Services
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            6 Key Types
          </span>
        </div>
      </section>

      <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">
        {/* Key Takeaways (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FE6F1F] !text-left">
            Key Takeaways
          </h2>
          <div className="mt-4 sm:mt-6 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
            {keyTakeaways.map((point) => (
              <div
                key={point}
                className="rounded-[8px] border border-[#dce6f2] bg-[#f7fbff] p-3.5 sm:p-4 text-left"
              >
                <p className="text-sm sm:text-base leading-6 sm:leading-7 !text-left">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What Are Digital Marketing Services? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            What Are Digital Marketing Services?
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Want to grow your business online, attract more customers, and
              stay ahead of competitors? Professional digital marketing services
              can help turn these goals into reality. By leveraging websites,
              search engines, social media platforms, and email marketing,
              businesses can connect with their target audiences, generate
              quality leads, and build long-term growth.
            </p>
            <p className="!text-left">
              But here&apos;s the big question: Should you outsource your
              marketing activities to a professional agency or build an in-house
              marketing team? Both approaches have their advantages. What
              matters most is choosing a strategy that aligns with your business
              goals, budget, and target audience.
            </p>
            <p className="!text-left">
              The right digital marketing strategy also depends on the type of
              business you operate. For example, a local business can benefit
              from a{" "}
              <InlineLink href="/local-seo-for-small-businesses-naples">
                local SEO service
              </InlineLink>{" "}
              to improve local visibility and attract nearby customers. An
              online store may achieve better results through paid advertising
              services that drive targeted traffic and increase sales.
              Meanwhile, B2B companies can leverage content marketing services
              to educate potential clients, build trust, and generate qualified
              leads throughout the customer acquisition journey.
            </p>
          </div>
        </section>

        {/* What Are The Major Types Of Digital Marketing Services? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            What Are The Major Types Of Digital Marketing Services?
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 !text-left">
            There are many different services that are part of the digital
            marketing services offering. Six common types are described below.
          </p>

          {/* 1. Search Engine Optimization (SEO) */}
          <SubSection number="1." title="Search Engine Optimization (SEO)">
            <p>
              With{" "}
              <InlineLink href="/our-services/seo-service">
                Search Engine Optimization (SEO)
              </InlineLink>
              , your company&rsquo;s website will rank higher in search results
              for things you want to be searched for. Typically this will be for
              products and/or services that you sell. Many customers search for
              things online these days, so by optimizing your website for
              search, your business can attract many relevant visitors to your
              site.
            </p>
            <p>SEO generally includes three important areas:</p>
            <ul className="mt-3 space-y-2.5 pl-6 list-disc !text-[16px] leading-[1.7] text-[#162033] [&>li]:!text-[16px] [&>li]:leading-[1.7]">
              {seoAreas.map((area) => (
                <li key={area.title} className="!text-left !text-[16px] leading-[1.7]">
                  <strong className="font-bold text-[#0f172a] underline decoration-[#dce6f2] underline-offset-4">
                    {area.title}
                  </strong>{" "}
                  <span className="font-medium text-[#334155]">
                    {area.detail}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              When someone searches for, say, &ldquo;accounting services,&rdquo;
              a website that has been optimized well enough will appear in
              relevant search results, and you can attract visitors who are
              interested in your services.
            </p>
          </SubSection>

          {/* 2. Pay-Per-Click Advertising (PPC) */}
          <SubSection number="2." title="Pay-Per-Click Advertising (PPC)">
            <p>
              PPC advertising helps businesses reach potential customers via ads
              that appear on websites and on search engines like Google. Many of
              these ads are paid for on a per-click basis, meaning you only pay
              for each ad click, such as with{" "}
              <ExternalLink href="https://ads.google.com/">
                Google Ads
              </ExternalLink>
              .
            </p>
            <p>
              One of the biggest advantages of PPC is that you can create
              campaigns to target exactly who you want to reach, as well as set
              a specific budget for your ads. This can create instant traffic to
              your website or landing page.
            </p>
            <p>
              For instance, a plumbing company could advertise its emergency
              plumbing services on the search term &ldquo;emergency plumbing
              London.&rdquo; The advertisements will be displayed on the top or
              the right-hand side of Google search results pages for this search
              term. The links will take users to the company&rsquo;s website or
              another page where they can read more about the company&rsquo;s
              services and take action, i.e., book work.
            </p>
          </SubSection>

          {/* 3. Social Media Marketing */}
          <SubSection number="3." title="Social Media Marketing">
            <p>
              <InlineLink href="/our-services/social-media-endorsement">
                Social media marketing services
              </InlineLink>{" "}
              allow your business to reach customers on some of the world&apos;s
              most popular websites, including Facebook, Instagram,{" "}
              <ExternalLink href="https://business.linkedin.com/">
                LinkedIn
              </ExternalLink>
              , and many more. It includes creating content and advertising on
              the various platforms as well as engaging with customers on the
              site and replying to comments and messages.
            </p>
            <p>
              By publishing updates, videos, and offers on their social media
              pages and running targeted ads on them, businesses can engage with
              their fans and create customer relationships and even go on to
              retain them in the long term.
            </p>
            <p>
              The brand showcases their latest clothing collection on their
              account and creates interest with potential customers. There are
              also lots of opportunities to engage with customers through
              comments and messages.
            </p>
          </SubSection>

          {/* 4. Content Marketing */}
          <SubSection number="4." title="Content Marketing">
            <p>
              <InlineLink href="/our-services/content-marketing">
                Content marketing
              </InlineLink>{" "}
              is used for attracting audiences by offering them the most
              relevant and valuable information. The emphasis is placed on
              informative and helpful content that educates prospects before
              they buy a product or a service from you. By addressing the
              questions of your customers and giving them the information you
              need to demonstrate your expertise and show your credibility to
              generate interest in order to influence purchasing decisions.
            </p>
            <p>
              For example, the content of a software company could look like
              this: A comparison guide of different available products by this
              company. Such content helps potential customers to better
              understand the available solutions for their needs and might also
              be of interest for current customers of the company.
            </p>
          </SubSection>

          {/* 5. Email Marketing */}
          <SubSection number="5." title="Email Marketing">
            <p>
              <InlineLink href="/our-services/email-marketing">
                Email marketing
              </InlineLink>{" "}
              helps create a lasting bond with your customers by tailoring
              messages and even fostering repeat purchases. Businesses send
              promotions and news about the company and about products they sell
              to their customers via email.
            </p>
            <p>
              Emails can also be automated by actions a customer performed
              online. For instance, an abandoned shopping cart email or a
              welcome email to newly subscribed customers to your newsletter.
            </p>
          </SubSection>

          {/* 6. Website Design And Development */}
          <SubSection number="6." title="Website Design And Development">
            <p>
              Your website is usually the first point of contact between a
              business and potential customers. Our{" "}
              <InlineLink href="/our-services/website-design">
                web design services
              </InlineLink>{" "}
              create great-looking websites that are accessible by all users.
              Our web development services make sure the functions on your
              website work on all devices.
            </p>
            <p>Professional website services commonly focus on:</p>
            <ul className="mt-3 space-y-2.5 pl-6 list-disc !text-[16px] leading-[1.7] text-[#162033] [&>li]:!text-[16px] [&>li]:leading-[1.7]">
              {websiteFocusPoints.map((point) => (
                <li
                  key={point}
                  className="font-semibold text-[#334155] underline decoration-[#dce6f2] underline-offset-4 !text-left !text-[16px] leading-[1.7]"
                >
                  {point}
                </li>
              ))}
            </ul>
            <p>
              Every single other marketing activity can be supported by an
              effective website, when advertising and SEO work, for example,
              it&rsquo;s because your website is also working. Your website must
              be clear enough that visitors can instantly tell what you can do
              for them and take action.
            </p>
          </SubSection>

          {/* Centered Chart matching Doc [43 st= jc=center] */}
          <figure className="mt-6 sm:mt-8 flex flex-col items-center justify-center rounded-[8px] border border-[#dce6f2] bg-[#fcfdff] p-4 sm:p-6">
            <Image
              src="/assets/static-blogs/digital-marketing-service-channels-speed-vs-long-term-value.webp"
              alt="Grouped bar chart comparing Digital Marketing Service Channels on Speed to Results versus Long-Term ROI across SEO, PPC Ads, Social Media, Content Marketing, Email Marketing, and Web Design."
              title="Digital Marketing Service Channels: Speed vs. Long-Term Value"
              width={1950}
              height={960}
              className="w-full max-w-3xl h-auto rounded-[6px] object-contain mx-auto"
            />
            <figcaption
              style={{ textAlign: "center" }}
              className="mt-3 !text-[13px] sm:!text-[14px] text-gray-500 w-full"
            >
              Digital Marketing Service Channels: Speed to Results vs. Long-Term
              ROI across the six core marketing channels.
            </figcaption>
          </figure>
        </section>

        {/* Mid-Article CTA (from Doc [44 TABLE]) */}
        <GrowthCta
          title="Ready to Accelerate Your Digital Growth?"
          text="Partner with digital marketing experts to build targeted campaigns that convert visitors into revenue."
          button="GET YOUR FREE STRATEGY AUDIT"
          href="/contact"
        />

        {/* What Are The Benefits Of Digital Marketing Services? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            What Are The Benefits Of Digital Marketing Services?
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 !text-left">
            There are many advantages to investing in professional digital
            marketing services, and we have listed some of the main benefits
            below.
          </p>

          <SubSection title="Increased Online Visibility">
            <p>
              Digital marketing increases online visibility of your business
              through SEO, social media, and online advertising.
            </p>
          </SubSection>

          <SubSection title="Better Customer Targeting">
            <p>
              Online campaigns can be tailored to reach specific customer
              groups. They can be targeted at customers with specific interests
              who are located in certain areas and who search for specific
              products and services online.
            </p>
          </SubSection>

          <SubSection title="More Qualified Leads">
            <p>
              The best type of leads for businesses are people who are
              interested in purchasing products or services like yours. By
              running effective online marketing campaigns, landing pages and{" "}
              <strong className="font-bold text-[#0f172a]">
                clear calls to action (CTAs)
              </strong>{" "}
              on your website can convert visitors into potential customers.
            </p>
          </SubSection>

          <SubSection title="Measurable Marketing Performance">
            <p>
              Online platforms give us the ability to measure individual
              elements of your marketing strategy. We can track information such
              as visitors to a website, click-throughs, inquiries made, and
              conversions made.
            </p>
          </SubSection>

          <SubSection title="Improved Customer Relationships">
            <p>
              Much of your ongoing communication with current customers can also
              be used to retain their custom and encourage repeat business. Use
              newsletters and contact by means of social media to keep in touch
              with customers.
            </p>
          </SubSection>
        </section>

        {/* How Can You Choose The Right Digital Marketing Services? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            How Can You Choose The Right Digital Marketing Services?
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Choosing the right approach starts with understanding your
              business goals. You don&apos;t necessarily need every service
              immediately. Instead, prioritize channels that address your
              current challenges.
            </p>
            <p className="font-semibold text-[#0f172a] !text-left">
              Consider these factors before making a decision:
            </p>
            <ul className="mt-3 space-y-2.5 pl-6 list-disc !text-[16px] leading-[1.7] text-[#162033] [&>li]:!text-[16px] [&>li]:leading-[1.7]">
              {selectionFactors.map((factor) => (
                <li key={factor.title} className="!text-left !text-[16px] leading-[1.7]">
                  <strong className="font-bold text-[#0f172a] underline decoration-[#dce6f2] underline-offset-4">
                    {factor.title}
                  </strong>{" "}
                  <span className="font-medium text-[#334155]">
                    {factor.detail}
                  </span>
                </li>
              ))}
            </ul>
            <p className="!text-left">
              For example, a new business might prioritize SEO and social media.
              An established company may expand into PPC advertising. A B2B
              organization might invest more in content and email.
            </p>
            <p className="!text-left">
              The best digital marketing strategies depend on your audience.
              They should also support measurable business objectives.
            </p>
          </div>
        </section>

        {/* Conclusion (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Conclusion
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Building a successful online presence requires more than
              individual{" "}
              <InlineLink href="/our-services">marketing campaigns</InlineLink>.
              You need strategies that connect with your audience and support
              business growth.
            </p>
            <p className="!text-left">
              At Bayshore Communication, we help businesses strengthen their
              digital presence. We focus on practical strategies that improve
              visibility and attract potential customers. From SEO and content
              marketing to broader online marketing solutions, we help connect
              your marketing efforts with meaningful business outcomes.
            </p>
          </div>
        </section>

        {/* Bottom CTA (from Doc [70 TABLE]) */}
        <GrowthCta
          title="Transform Your Business with Bayshore Communication"
          text="Let our experts craft a custom digital marketing plan aligned with your specific growth goals."
          button="CONTACT BAYSHORE COMMUNICATION TODAY"
          href="/contact"
        />

        {/* Frequently Asked Questions (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#0077B3]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border-b border-[#dce6f2] pb-4 sm:pb-5 last:border-b-0 last:pb-0 text-left"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#0b2545] !text-left">
                  {index + 1}. {faq.question}
                </h3>
                <p className="mt-2 text-base sm:text-lg leading-7 sm:leading-8 !text-left">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-xl sm:text-2xl font-bold leading-tight text-gray-700 !text-left">
            Disclaimer
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-6 sm:leading-7 text-gray-600 !text-left">
            This blog is for informational purposes only. If you want to know
            anything in details, please{" "}
            <InlineLink href="/contact">
              contact Bayshore Communication
            </InlineLink>
            .
          </p>
        </section>
      </div>
    </article>
  );
};

const SubSection = ({
  number,
  title,
  children,
}: {
  number?: string;
  title: string;
  children: ReactNode;
}) => (
  <div className="mt-6 sm:mt-8 min-w-0 w-full max-w-full text-left">
    <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug text-[#101d34] break-words !text-left">
      {number && <span className="text-[#FE6F1F]">{number} </span>}
      {title}
    </h3>
    <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8 [&>p]:!text-left min-w-0 text-left">
      {children}
    </div>
  </div>
);

const GrowthCta = ({
  title,
  text,
  button,
  href,
}: {
  title: string;
  text: string;
  button: string;
  href: string;
}) => (
  <section className="rounded-[8px] bg-[#101d34] px-6 py-6 sm:p-6 md:p-8 !text-white w-full max-w-full overflow-hidden text-left">
    <h2 className="text-2xl sm:text-3xl font-bold leading-tight !text-white !text-left">
      {title}
    </h2>
    <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 !text-[#d9e7f7] !text-left">
      {text}
    </p>
    <div className="mt-5 sm:mt-6">
      <Link
        href={href}
        style={{ color: "#ffffff", textDecoration: "none" }}
        className="inline-flex w-full sm:w-auto items-center justify-center text-center rounded-full bg-[#FE6F1F] px-6 py-3.5 sm:py-4 !text-[14px] sm:!text-[15px] font-semibold !text-white !no-underline hover:bg-[#e05e19] hover:!text-white hover:!no-underline transition-colors shadow-md"
      >
        <span
          style={{ color: "#ffffff", textDecoration: "none" }}
          className="!text-white font-semibold"
        >
          {button}
        </span>
      </Link>
    </div>
  </section>
);

export default WhatAreDigitalMarketingServicesBlog;

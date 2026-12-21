import Link from "next/link";
import type { ReactNode } from "react";

const blogImage =
  "/assets/static-blogs/bayshore-benefits-of-digital-marketing-services-guide.webp";

const blogImageMeta = {
  alt: "BayShore Communication graphic showing the benefits of digital marketing services, including brand awareness and leads.",
  title: "What Are the Benefits of Digital Marketing Services?",
  description:
    "Discover the top benefits of digital marketing services with BayShore Communication. Learn how strategic campaigns increase brand awareness, attract more customers, generate qualified leads, drive higher sales, and deliver measurable long-term business growth.",
  caption:
    "Explore how BayShore Communication’s digital marketing services boost brand awareness, generate leads, and drive sales.",
};

export const whatAreTheBenefitsOfDigitalMarketingServicesBlog = {
  slug: "what-are-the-benefits-of-digital-marketing-services",
  title: "What Are the Benefits of Digital Marketing Services?",
  metaTitle: "Benefits of Digital Marketing Services: 7 Big Wins",
  metaDescription:
    "Discover the benefits of digital marketing services, from targeted leads and brand awareness to lower costs and sustainable business growth.",
  description:
    "Discover the top benefits of digital marketing services with BayShore Communication. Learn how strategic campaigns increase brand awareness, attract more customers, generate qualified leads, drive higher sales, and deliver measurable long-term business growth.",
  excerpt:
    "Discover the benefits of digital marketing services, from targeted leads and brand awareness to lower costs and sustainable business growth.",
  canonical:
    "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services",
  image: blogImage,
  imageAlt: blogImageMeta.alt,
  imageTitle: blogImageMeta.title,
  imageDescription: blogImageMeta.description,
  imageCaption: blogImageMeta.caption,
  imageFit: "contain",
  imageWidth: 800,
  imageHeight: 408,
  createdAt: "2026-12-21",
  updatedAt: "2026-12-21",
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
  "In simple terms, the benefits of using digital marketing services include increasing brand awareness on online platforms.",
  "By enabling your business to reach the relevant audiences and generate qualified leads.",
  "Targeted campaigns to improve conversion rates and customer engagement.",
  "Performance tracking helps you make smarter marketing decisions.",
  "Consistent digital marketing supports sustainable business growth.",
];

const targetingFactorRows = [
  ["Demographics", "Age, location, gender, and income."],
  ["Interests", "Hobbies, preferences, and online activities."],
  ["Search Intent", "Keywords and phrases people search for."],
  ["Online Behavior", "Website visits, clicks, and previous interactions."],
];

const marketingMetricRows = [
  ["Website Traffic", "How many people visit your website?"],
  ["Click-Through Rate", "How often people click your advertisements."],
  ["Conversion Rate", "How many visitors complete desired actions."],
  ["Cost Per Lead", "This calculates how much it costs per lead."],
  [
    "Return on Ad Spend",
    "The return on the money spent on online advertising in terms of actual sales.",
  ],
];

const faqs = [
  {
    question: "What Are the Main Benefits of Digital Marketing Services?",
    answer:
      "Online marketing is more effective than traditional marketing in many cases because companies are able to better track the results of their ads and therefore control their budget to achieve their desired results and sustain growth over time.",
  },
  {
    question: "How Can Digital Marketing Help Small Businesses?",
    answer:
      "Using digital marketing for small businesses can allow them to reach customers in local areas and compete with bigger brands online. Using methods such as SEO, social media marketing, and online advertising can allow companies to get their name out there to attract more customers and to keep hold of current ones in the long term.",
  },
  {
    question:
      "Are Digital Marketing Services More Cost-Effective Than Traditional Marketing?",
    answer:
      "Compared to traditional forms of marketing, digital marketing can be cost-effective, since companies can control their spending and track results to see what is working and where they can make changes to increase effectiveness. However, price does vary depending on the campaign and competition.",
  },
  {
    question: "How Long Does Digital Marketing Take to Show Results?",
    answer:
      "Results depend on your chosen marketing channels and business goals. Paid advertising can generate traffic quickly. However, SEO and content marketing usually require several months of consistent work to build meaningful results.",
  },
];

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services#breadcrumb",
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
          name: "What Are the Benefits of Digital Marketing Services?",
          item: "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services#article",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services",
      },
      headline: "What Are the Benefits of Digital Marketing Services?",
      description:
        "Discover the benefits of digital marketing services, from targeted leads and brand awareness to lower costs and sustainable business growth.",
      image: {
        "@type": "ImageObject",
        url: "https://www.bayshorecommunication.com/assets/static-blogs/bayshore-benefits-of-digital-marketing-services-guide.webp",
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
        name: "Benefits of Digital Marketing Services, Lead Generation, and Measurable Business Growth",
      },
      keywords: [
        "what are the benefits of digital marketing services",
        "benefits of digital marketing services",
        "digital marketing brand awareness",
        "targeted audience marketing",
        "qualified lead generation",
        "conversion rate optimization",
        "digital marketing for small businesses",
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
          url: "https://www.bayshorecommunication.com/assets/bayshore-logo.svg",
        },
      },
      datePublished: "2026-12-21",
      dateModified: "2026-12-21",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services#faq",
      url: "https://www.bayshorecommunication.com/blog/what-are-the-benefits-of-digital-marketing-services",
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

export const WhatAreTheBenefitsOfDigitalMarketingServicesBlog = () => {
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
          Digital Marketing Services | 7 Big Business Benefits
        </p>
        <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 !text-[#d9e7f7] !text-left">
          Digital marketing services allow businesses to reach targeted
          audiences at a lower cost, track precise campaign performance, and
          accelerate growth faster than traditional advertising. You receive
          specialized execution on channels such as SEO, paid ads, email and
          social media, via professionals and agencies, without the overhead of
          staffing up a full department.
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 !text-[12px] sm:!text-[13px] !text-[#d9e7f7]">
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Published: December 21, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Updated: December 21, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Digital Marketing Benefits
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            7 Big Wins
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

        {/* How Do Digital Marketing Services Increase Brand Awareness? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            How Do Digital Marketing Services Increase Brand Awareness?
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Online visibility and digital marketing services will increase
              brand recognition and get your business noticed across the various
              online platforms to reach more customers to spread awareness about
              your business. For example,{" "}
              <InlineLink href="/our-services/seo-service">SEO</InlineLink>{" "}
              allows your website to rank in search results.
            </p>
            <p className="!text-left">
              Online advertising (e.g. AdWords) can allow you to reach people
              who are searching for what you sell. Even simple social media
              marketing campaigns can be incredibly powerful when allowing you
              to reach new audiences and advertise your brand to existing fans.
              Repeated exposure of potential customers to a company helps them
              to become familiar with the brand name. This can create trust with
              customers over time, and the customer will think of the business
              when they require a product or service in the future.
            </p>
          </div>
        </section>

        {/* Reach Targeted Audiences With Digital Marketing Services (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Reach Targeted Audiences With Digital Marketing Services
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              When you run a campaign through traditional advertising, you have
              no way of knowing whether the people you are advertising to are
              actually interested in what you are selling. However, with{" "}
              <InlineLink href="/our-services">digital marketing</InlineLink>,
              you can target people of specific demographics, with specific
              interests, based on their search intent, and even based on their
              past behavior online.
            </p>
            <p className="font-semibold text-[#0f172a] !text-left">
              You can target audiences using several factors:
            </p>
            <DataTable
              columns={["Targeting Factor", "Description & Criteria"]}
              rows={targetingFactorRows}
            />
            <p className="!text-left">
              For example, a local clothing store can target all the shoppers in
              a certain geographic area while a software company can target all
              the professionals and businesses with interests in solutions to
              software challenges. The targeted advertising offered by digital
              marketing means greater return on investment from your advertising
              efforts.
            </p>
          </div>
        </section>

        {/* Generate More Qualified Leads Through Online Marketing (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Generate More Qualified Leads Through Online Marketing
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              You have users visiting your website, but are they potential
              customers? Many people running websites today are struggling to
              find good quality customers, and digital marketing can be used to
              attract people that want to buy your products or services. SEO is
              for people searching for solutions related to your business.
              Content marketing and social media campaigns are for people
              interested in your products and services. Email marketing is for
              keeping in touch with your customers and prospects.
            </p>
            <p className="!text-left">
              Once you have converted visitors to prospects, the various online
              activities can then also be used to guide them through your sales
              funnelling process, and to convert your leads into customers, by
              directing them to phone numbers, or to contact pages, and to
              purchase options, or shopping baskets etc. These steps can help
              improve the quality of the leads you receive and the work of your
              sales force. The less time you spend approaching people who are
              not even remotely interested in your products or services, the
              better.
            </p>
          </div>
        </section>

        {/* Improve Conversion Rates With Digital Marketing Services (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Improve Conversion Rates With Digital Marketing Services
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Getting website visitors isn&rsquo;t enough to get customers. You
              also need people who want to buy your products. In digital
              marketing this is called converting visitors into customers.
            </p>
            <p className="!text-left">
              Many digital marketing services can also measure and assess the
              impact of variations on headlines or on different versions of a
              landing page to determine which call to action is more successful
              or which special offer is better for your website and business.
            </p>
            <p className="!text-left">
              We can also use retargeting to target people who have previously
              visited your website. This could be someone who has viewed a
              product of interest to them, and now you can target them with an
              advert to complete the purchase. All these advantages of digital
              marketing services can be implemented in all steps of the customer
              journey.
            </p>
          </div>
        </section>

        {/* Mid-Article CTA */}
        <GrowthCta
          title="Ready to Transform Your Digital Growth?"
          text="Get specialized execution across SEO, Paid Ads, and Social Media tailored for your business."
          button="CONTACT BAYSHORE COMMUNICATION TODAY"
          href="/contact"
        />

        {/* Measure Marketing Performance and Make Better Decisions (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Measure Marketing Performance and Make Better Decisions
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              In contrast to conventional advertising, online campaigns enable
              users to measure their success. In addition to website traffic,
              there are a number of other parameters that can be measured, such
              as click-through rates and conversion rates.
            </p>
            <p className="font-semibold text-[#0f172a] !text-left">
              You can monitor several marketing metrics:
            </p>
            <DataTable
              columns={["Key Metric", "Measurement Focus"]}
              rows={marketingMetricRows}
            />
            <p className="!text-left">
              Using the data from Google Analytics 4 and ad campaign dashboards,
              you can identify strong and weak points of your marketing
              campaigns and accordingly make necessary changes to your strategy.
              Online tracking also means that you no longer have to rely on
              assumptions regarding the marketing activities you carry out.
            </p>
          </div>
        </section>

        {/* Reduce Advertising Costs With Digital Marketing Services (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Reduce Advertising Costs With Digital Marketing Services
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Marketers are grappling with complex budgets for their traditional
              advertising efforts and often fail to attract relevant customers
              as a result of their efforts in mediums such as TV, radio, and
              print.
            </p>
            <p className="!text-left">
              The option to adjust marketing spend up or down in line with
              results is another significant advantage offered by online
              marketing services. This means that initially you can start with
              the smallest of budgets to test the waters with a social media
              campaign, for example, and then increase the marketing spend as
              results improve.
            </p>
            <p className="!text-left">
              Organic strategies, for example, can generate high-quality leads
              for you by using Search Engine Optimization (SEO) and content
              marketing to drive visitors to your website without having to pay
              for each click.
            </p>
            <p className="!text-left">
              Online marketing also allows you to spend your budget more
              efficiently, and, above all, it is perfect for companies with
              small budgets, as it allows for high efficiency of advertisements.
            </p>
          </div>
        </section>

        {/* Why Is Digital Marketing Important for Small Businesses? (H2) */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Why Is Digital Marketing Important for Small Businesses?
          </h2>
          <div className="mt-3 sm:mt-4 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              The small business is usually up against much larger established
              brands with larger budgets and resources. However, online
              marketing can help to reduce the disadvantages that the small
              business normally suffers from. Through the digital platforms of a
              small company you can reach your specific market.
            </p>
            <p className="!text-left">
              Through{" "}
              <InlineLink href="/local-seo-for-lawyers-florida">
                local SEO
              </InlineLink>{" "}
              you can make sure that people can find you when they are searching
              for products and services of nearby companies. Through social
              media you can have direct contact with your customers. Through
              email marketing you can encourage your customers to come back to
              your online shop again and again.
            </p>
            <p className="!text-left">
              For example, a local bakery can use social media, targeted online
              advertisements, and local SEO to promote its freshly baked
              products to nearby customers without spending heavily on national
              advertising campaigns. The results of Edelweiss Bakery in Fort
              Lauderdale, Florida, demonstrate the potential impact of this
              approach. According to a{" "}
              <ExternalLink href="https://www.semrush.com/blog/seo-case-study-bakery/">
                Semrush case study
              </ExternalLink>
              , its SEO campaign generated a reported 214% organic traffic
              growth after four months.
            </p>
            <p className="!text-left">
              So why is online marketing good for small businesses? For a start,
              it can reveal hidden strengths, increase visibility of a local
              business, increase customer engagement, and more importantly,
              generate leads. It&rsquo;s a level playing field, allowing a small
              company to compete against more established names.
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
              While getting more qualified visitors to your website is the first
              step of the online sales process, there are many more advantages
              to online marketing. For instance, digital marketing helps
              generate brand awareness, enables you to reach your target
              audience more successfully, and can increase conversions.
              What&rsquo;s more, it&rsquo;s easier to measure and track the
              online marketing and advertising return on investment.
            </p>
            <p className="!text-left">
              A successful marketing strategy is one that has an in-depth
              knowledge of the target audience, uses suitable media, is tracked
              in order to improve in the best possible way, and is consistent.
              Digital marketing can be an excellent investment that is tracked
              to create sustainable growth of a business.
            </p>
            <p className="!text-left">
              At Bayshore Communication, we develop online presence strategies
              for businesses of all sizes to help generate leads and assess the
              performance of their marketing efforts. We can help you convert
              your online presence into meaningful business growth.
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <GrowthCta
          title="Grow Your Business With Bayshore Communication"
          text="Let our experts craft a targeted digital strategy that drives real revenue and sustainable growth."
          button="SCHEDULE A FREE CONSULTATION"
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
          <p className="mt-2 sm:mt-3 italic text-sm sm:text-base leading-6 sm:leading-7 text-gray-600 !text-left">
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

const DataTable = ({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) => (
  <div className="mt-5 w-full max-w-full overflow-hidden">
    <div className="mb-1.5 flex items-center justify-end sm:hidden !text-[12px] text-[#FE6F1F] font-medium">
      <span>← Swipe horizontally to view full table →</span>
    </div>
    <div className="w-full max-w-full overflow-x-auto rounded-[8px] border border-[#dce6f2] shadow-sm overscroll-x-contain">
      <div className="min-w-[480px] sm:min-w-full">
        <div
          className="grid bg-[#101d34] !text-[14px] sm:!text-[16px] leading-[1.5] font-semibold !text-white"
          style={{
            gridTemplateColumns: "minmax(180px, 1fr) minmax(260px, 2fr)",
          }}
        >
          {columns.map((column) => (
            <div key={column} className="p-3 sm:p-4 text-left !text-white">
              {column}
            </div>
          ))}
        </div>
        {rows.map((row, idx) => (
          <div
            key={`${row.join("-")}-${idx}`}
            className={`grid border-t border-[#dce6f2] !text-[14px] sm:!text-[16px] leading-[1.6] text-[#162033] ${
              idx % 2 === 1 ? "bg-[#f7fbff]" : "bg-white"
            }`}
            style={{
              gridTemplateColumns: "minmax(180px, 1fr) minmax(260px, 2fr)",
            }}
          >
            {row.map((cell, index) => (
              <div
                key={`${cell}-${index}`}
                className="p-3 sm:p-4 first:font-semibold first:text-[#0f172a] text-left"
              >
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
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

export default WhatAreTheBenefitsOfDigitalMarketingServicesBlog;

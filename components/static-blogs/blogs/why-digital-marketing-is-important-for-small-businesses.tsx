import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const blogImage =
  "/assets/static-blogs/why-digital-marketing-is-important-for-small-businesses.webp";

const blogImageMeta = {
  alt: "Laptop displaying small business growth chart beside a smartphone with social media apps, digital marketing benefits notebook, and coffee mug.",
  title: "Why Digital Marketing Is Important for Small Businesses",
  description:
    "Learn why digital marketing is important for small businesses to increase online visibility, reach targeted customers, build brand trust, and drive sales growth.",
  caption:
    "Discover how digital marketing helps small businesses attract quality leads, compete with larger brands, and grow revenue.",
};

export const whyDigitalMarketingIsImportantForSmallBusinessesBlog = {
  slug: "why-digital-marketing-is-important-for-small-businesses",
  title: "Why Digital Marketing Is Important for Small Businesses",
  metaTitle: "Is Digital Marketing Worth It in the AI Era?",
  metaDescription:
    "Yes, because AI tools and Google Maps still rely on strong local SEO and fresh reviews to recommend businesses. Don't let a quiet profile kill your revenue.",
  description:
    "Learn why digital marketing is important for small businesses to increase online visibility, reach targeted customers, build brand trust, and drive sales growth.",
  excerpt:
    "Yes, because AI tools and Google Maps still rely on strong local SEO and fresh reviews to recommend businesses. Don't let a quiet profile kill your revenue.",
  canonical:
    "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses",
  image: blogImage,
  imageAlt: blogImageMeta.alt,
  imageTitle: blogImageMeta.title,
  imageDescription: blogImageMeta.description,
  imageCaption: blogImageMeta.caption,
  imageFit: "contain",
  imageWidth: 1000,
  imageHeight: 510,
  createdAt: "2026-12-07",
  updatedAt: "2026-12-07",
  category: ["Digital Marketing", "Local SEO", "Small Business Growth"],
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

const keyPoints = [
  "AI recommendations are the third most used resource for recommending local businesses, right after Google and Facebook",
  "Local results on Google still work by relevance, proximity and prominence. Reviews will influence the latter.",
  "With AI summaries, organic results will lose clicks. It is better to be the name that comes up in the recommendation.",
  "Google also mentions that their AI features are based on their core search function. This means good SEO is still key to getting you onto the list.",
  "The lowest-cost winners are accurate profiles, good reviews, along with fast websites.",
];

const aiShiftStats = [
  {
    value: "45%",
    label:
      "of consumers use AI tools for local business recommendations, up from 6% a year earlier",
    source: "BrightLocal, 2026",
  },
  {
    value: "71%",
    label:
      "use Google to read local reviews, down from 83% the year before",
    source: "BrightLocal, 2026",
  },
  {
    value: "8%",
    label:
      "click rate on regular results when an AI summary appears, against 15% without one",
    source: "Pew Research Center",
  },
  {
    value: "3.5M",
    label: "small businesses compete for attention across Florida",
    source: "SBA Office of Advocacy",
  },
];

const shopperBarStats = [
  {
    value: "47%",
    label: "won’t use a business with fewer than 20 reviews",
    source: "BrightLocal, 2026",
  },
  {
    value: "74%",
    label: "only care about reviews written in the last three months",
    source: "BrightLocal, 2026",
  },
  {
    value: "54%",
    label: "visit the business website after reading positive reviews",
    source: "BrightLocal, 2026",
  },
  {
    value: "89%",
    label: "expect the owner to respond to their review",
    source: "BrightLocal, 2026",
  },
];

const channelFoundationRows = [
  [
    "Google Business Profile and local SEO",
    "Maps and 3 pack visibility, plus phone calls",
    "90 to 120 days",
    "Start here",
  ],
  [
    "Review habit",
    "Trust with people and with AI tools",
    "Builds weekly",
    "Start here too",
  ],
  [
    "Site speed and on page SEO",
    "Turns the visit you earned into a call",
    "Soon after the fix",
    "Fix before spending more",
  ],
  [
    "Helpful local content",
    "Citations in Google and AI answers",
    "Months, not weeks",
    "Worth the patience",
  ],
  [
    "Paid search",
    "Leads while SEO warms up",
    "Days",
    "Rent, not ownership",
  ],
  [
    "Social media",
    "Brand recall and video reviews",
    "Slow burn",
    "Support act",
  ],
];

const growthPlanCostRows = [
  [
    "Website maintenance",
    "Hosting, SSL, cybersecurity, technical support and technical SEO",
    "$100",
  ],
  [
    "Search engine optimization",
    "Keyword research, on-page and off-page SEO, all SEO tools included",
    "$550",
  ],
  [
    "Local SEO",
    "Google Business Profile management and SEO",
    "$200",
  ],
  [
    "Content writing",
    "One human written blog of about 1,500 words with on page SEO",
    "$50",
  ],
  [
    "Email marketing",
    "Campaign plan, copywriting, templates and management",
    "$200",
  ],
  [
    "Digital advertising",
    "Setup, creative and campaign management across Google, Facebook, Instagram and YouTube",
    "$200 plus ad spend",
  ],
];

const faqs = [
  {
    question: "Is Spanish language marketing worth it in Florida?",
    answer:
      "Often yes. Searchers here move between English and Spanish, and a site that speaks only one leaves real demand on the table.",
  },
  {
    question: "How does hurricane season affect small business marketing?",
    answer:
      "Search demand and customer behavior swing around storms and tourist seasons. Plan content, ad budgets and updated Google Business Profile hours ahead of them.",
  },
  {
    question: "Do service area businesses still need a Google Business Profile?",
    answer:
      "Yes. You can hide your street address and still list the areas you serve.",
  },
  {
    question: "Does Bayshore Communication require a long-term contract?",
    answer:
      "No. Bayshore works without long term contracts and assigns a dedicated account manager to every client.",
  },
];

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses#breadcrumb",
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
          name: "Why Digital Marketing Is Important for Small Businesses",
          item:
            "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses#blogposting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses",
      },
      headline: "Why Digital Marketing Is Important for Small Businesses",
      name: "Is Digital Marketing Worth It in the AI Era?",
      description:
        "Yes, because AI tools and Google Maps still rely on strong local SEO and fresh reviews to recommend businesses. Don't let a quiet profile kill your revenue.",
      url:
        "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses",
      image: {
        "@type": "ImageObject",
        url:
          "https://www.bayshorecommunication.com/assets/static-blogs/why-digital-marketing-is-important-for-small-businesses.webp",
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
        name: "Digital Marketing for Small Businesses, Local SEO, and AI Recommendations",
      },
      keywords: [
        "why digital marketing is important for small businesses",
        "small business digital marketing",
        "digital marketing in the AI era",
        "local SEO for small businesses",
        "Google Business Profile reviews",
        "AI business recommendations",
        "Florida small business marketing",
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
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses#faq",
      url:
        "https://www.bayshorecommunication.com/blog/why-digital-marketing-is-important-for-small-businesses",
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

export const WhyDigitalMarketingIsImportantForSmallBusinessesBlog = () => {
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
          Digital Marketing Guide | Small Business Visibility &amp; AI Search
        </p>
        <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 !text-[#d9e7f7] !text-left">
          Digital marketing is an essential part of any small business thanks to
          the current trend of customer filtering. Customers will look at the
          star ratings, number of reviews and AI recommendations before deciding
          if they want to visit your website. If you aren&rsquo;t showing up
          there, you are basically invisible. And in this game, invisibility is
          a missed opportunity you just can&rsquo;t afford.
        </p>
        <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm !text-[#d9e7f7]">
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Published: December 7, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Updated: December 7, 2026
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Digital Marketing
          </span>
          <span className="rounded-full border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2">
            Small Business Growth
          </span>
        </div>
      </section>

      <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">
        {/* Key Points */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FE6F1F] !text-left">
            Key Points
          </h2>
          <div className="mt-4 sm:mt-6 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
            {keyPoints.map((point) => (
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

          <div className="mt-5 sm:mt-6 space-y-4 text-base sm:text-lg leading-7 sm:leading-8 text-[#162033]">
            <p className="!text-left">
              All agencies in America have posted an article outlining why
              digital marketing is important. These articles are often generic,
              like a leaflet left outside in the sun in Florida.
            </p>
            <p className="!text-left">
              These types of pages are referred to by Google as{" "}
              <ExternalLink href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">
                commodity content
              </ExternalLink>
              . As a result, we&rsquo;re going to skip the motivational talk and
              jump straight into it.
            </p>
          </div>
        </section>

        {/* Section 1: Most Aren't Clicking Anymore, and That's Actually Good News */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Most Aren&rsquo;t Clicking Anymore, and That&rsquo;s Actually Good
            News
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 font-bold text-[#0b2545] !text-left">
            Yes. The click is shrinking, but the recommendation is growing, and
            both still reward a business that looks credible online.
          </p>

          <div className="mt-5 sm:mt-6 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {aiShiftStats.map((stat) => (
              <StatBlock
                key={stat.value + stat.label}
                value={stat.value}
                label={stat.label}
                source={stat.source}
              />
            ))}
          </div>

          <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Google is still the main stage, yet it now shares the spotlight
              with ChatGPT, Gemini and other AI tools that barely registered
              with local shoppers last year. That shift comes from{" "}
              <ExternalLink href="https://www.brightlocal.com/research/local-consumer-review-survey/">
                BrightLocal&rsquo;s 2026 Local Consumer Review Survey
              </ExternalLink>
              , which polled 1,002 US adults. AI now ranks 3rd among
              recommendation sources, behind Google and Facebook.
            </p>
            <p className="!text-left">
              At the same time,{" "}
              <ExternalLink href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/">
                Pew Research Center
              </ExternalLink>{" "}
              followed the browsing of 900 US adults and found that an AI
              summary nearly halves clicks on the ordinary links below it. The
              sources cited inside the summary barely get touched. Think about
              what that does to a business that measures success in website
              visits.
            </p>
            <p className="!text-left">
              So, is it worth it? More than ever, but the rules of the
              scoreboard changed. Being named and recommended is the new prize.
              Google tells us their AI Overviews and AI Mode run on the exact
              same ranking systems as classic search. The foundations
              didn&rsquo;t rot away. The stakes simply got higher.
            </p>
            <p className="!text-left">
              And remember who else is in the room. Small businesses are the
              astonishing majority of Florida employers, according to the{" "}
              <ExternalLink href="https://advocacy.sba.gov/wp-content/uploads/2025/06/Florida_2025-State-Profile.pdf">
                SBA Office of Advocacy
              </ExternalLink>
              , so your competitor isn&rsquo;t an abstraction anymore.
              It&rsquo;s the shop two exits down Interstate 4 with a better
              Google profile.
            </p>
          </div>
        </section>

        {/* Section 2: Florida Shoppers Have Secretly Raised the Bar */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Florida Shoppers Have Secretly Raised the Bar
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 !text-left">
            Customers in Tampa, Orlando, Miami and Naples set a minimum star
            rating, scan for recent reviews and wave off anyone who flunks the
            vibe check.
          </p>

          <div className="mt-5 sm:mt-6 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {shopperBarStats.map((stat) => (
              <StatBlock
                key={stat.value + stat.label}
                value={stat.value}
                label={stat.label}
                source={stat.source}
              />
            ))}
          </div>

          <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Now apply that to a Sarasota plumber with 14 reviews, the newest
              from last spring. The work could be flawless. The filter
              doesn&rsquo;t care, and neither does the chatbot summarizing the
              neighborhood.
            </p>

            {/* Chart 1: Customer standards rose in a single year */}
            <figure className="my-6 rounded-[8px] border border-[#dce6f2] bg-[#fcfdff] p-4 sm:p-6">
              <p className="mb-3 text-base sm:text-lg font-bold text-[#0b2545] !text-left">
                Customer standards rose in a single year
              </p>
              <Image
                src="/assets/static-blogs/customer-review-standards-2025-vs-2026-brightlocal.webp"
                alt="Grouped bar chart showing BrightLocal 2025 vs 2026 consumer review standards: 4.5+ stars rose from 17% to 31%, 4+ stars rose from 55% to 68%, reviews from the last two weeks rose from 20% to 32%, and same-day replies rose from 6% to 19%."
                title="Customer Standards Rose in a Single Year (2025 vs 2026)"
                width={1804}
                height={968}
                className="w-full max-w-3xl h-auto rounded-[6px] object-contain mx-auto"
              />
              <figcaption className="mt-3 text-xs sm:text-sm text-[#5b6770] !text-left">
                Share of US consumers. Source: BrightLocal Local Consumer Review
                Survey 2026, 1,002 respondents.
              </figcaption>
            </figure>

            <blockquote className="border-l-4 border-[#FE6F1F] bg-[#fff7f1] p-4 sm:p-5 text-base sm:text-lg font-medium rounded-r-[6px]">
              &ldquo;Reviews are stable, sticky, and more important than
              ever.&rdquo;
              <span className="mt-2 block text-sm sm:text-base font-semibold text-[#4f5f74]">
                Myles Anderson, Co-founder and CEO, BrightLocal
              </span>
            </blockquote>

            <p className="!text-left">
              Raised standards explain the trend. Google explains the mechanics.
              Its{" "}
              <ExternalLink href="https://support.google.com/business/answer/7091">
                Business Profile Help Center
              </ExternalLink>{" "}
              says local results lean on relevance, distance and prominence, and
              that more reviews and better ratings can lift a local ranking.
              Your website&rsquo;s SEO counts too. Reviews feed prominence,
              prominence feeds the map pack, and a well-kept profile helps your
              services surface in AI responses as well.
            </p>
            <p className="!text-left">
              Florida adds its own wrinkles. A Wesley Chapel dentist and a Miami
              Beach boutique fight different fights, and snowbird season,
              tourist waves and hurricane weeks bend search demand in ways a
              national playbook never sees. Bilingual searches add another
              layer. We treat Florida as many markets, never one.
            </p>
            <p className="!text-left">
              That&rsquo;s why we wrote a guide to{" "}
              <InlineLink href="/blog/first-click-vs-last-click-attribution-marketing">
                attribution models
              </InlineLink>
              . Local trust signals beyond reviews, covered in our{" "}
              <InlineLink href="/blog/local-brand-trust-signals">
                local brand trust signals
              </InlineLink>{" "}
              breakdown, deserve their own look too.
            </p>
          </div>
        </section>

        {/* Section 3: Fix Your Foundation Before You Buy a Single Ad */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Fix Your Foundation Before You Buy a Single Ad
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 font-bold text-[#0b2545] !text-left">
            Fix your Google Business Profile, build a steady review habit, speed
            up your site, then add content and ads. Order matters more than
            budget.
          </p>

          <DataTable
            columns={["Channel", "What it earns you", "Pace", "Our verdict"]}
            rows={channelFoundationRows}
          />

          <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              The first 3 rows are humdrum, and they are the ones Google and AI
              tools lean on most. Skip the fiddly gobbledygook of chasing every
              platform at once.
            </p>

            {/* Chart 2: Paid ads rent immediate leads while SEO builds permanent equity */}
            <figure className="my-6 rounded-[8px] border border-[#dce6f2] bg-[#fcfdff] p-4 sm:p-6">
              <p className="mb-3 text-base sm:text-lg font-bold text-[#0b2545] !text-left">
                Paid ads rent immediate leads while SEO builds permanent equity
              </p>
              <Image
                src="/assets/static-blogs/paid-ads-vs-seo-growth-timeline-florida.webp"
                alt="Timeline bar chart comparing months after launch: paid search delivers first leads in months 0 to 1, SEO and local SEO reach first ranking gains in months 3 to 4, and SEO hits peak growth in months 6 to 12."
                title="Paid Ads vs SEO Growth Timeline for Small Businesses"
                width={1804}
                height={748}
                className="w-full max-w-3xl h-auto rounded-[6px] object-contain mx-auto"
              />
              <figcaption className="mt-3 text-xs sm:text-sm text-[#5b6770] !text-left">
                SEO ranges follow Bayshore Communication&rsquo;s Florida SEO
                guidance. The paid search range is a working estimate.
              </figcaption>
            </figure>

            <p className="!text-left">
              That curve explains how Bayshore Communication builds{" "}
              <InlineLink href="/seo-for-small-businesses-florida">
                SEO for small businesses in Florida
              </InlineLink>
              . Local SEO, Google Business Profile management, review systems
              and technical fixes run together, because using just one of them
              leaves a huge gap.
            </p>
            <p className="!text-left">
              What about AEO, GEO and the rest of the acronym soup?
              Google&rsquo;s guidance is blunt. Special AI files, chopped-up
              pages and manufactured mentions don&rsquo;t help, and structured
              data is useful for rich results but no secret door. Good SEO is
              the whole game, so Bayshore folds AI visibility into SEO instead
              of selling it as a separate religion.
            </p>
          </div>
        </section>

        {/* Mid-Article CTA (from Doc [41 TABLE]) */}
        <GrowthCta
          title="Not sure which row you are failing?"
          text="Bayshore Communication will audit your search presence and send a full report on your SEO gaps within 48 hours."
          button="CLAIM YOUR FREE SEO AUDIT"
          href="/contact"
        />

        {/* Section 4: Traffic Means Nothing Until the Phone Rings */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            Traffic Means Nothing Until the Phone Rings
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 font-bold text-[#0b2545] !text-left">
            They tie marketing to calls, bookings and revenue. Medical Weight
            Loss Tampa reported measurable results inside 90 days of working
            with Bayshore Communication.
          </p>

          <div className="mt-4 sm:mt-5 space-y-4 sm:space-y-5 text-base sm:text-lg leading-7 sm:leading-8">
            <p className="!text-left">
              Apex Advisor Group, a Tampa tax firm, arrived with a cluttered
              website, a lifeless social feed and a Google listing buried under
              competitors. The fix started with basics. A cleaner site, a
              repaired listing, replies to every review. Targeted ads and email
              came after. Bayshore&rsquo;s{" "}
              <InlineLink href="/case-studies">case studies</InlineLink> lay out
              the whole sequence.
            </p>
            <p className="!text-left">
              Other clients tell a similar tale in different accents. Hess
              Spinal and Medical Centers in West Tampa reports first-page
              rankings for multiple Tampa searches and steady qualified calls.
              Carter Injury Law in Largo points to consistently growing
              consultation requests.
            </p>

            <blockquote className="border-l-4 border-[#FE6F1F] bg-[#fff7f1] p-4 sm:p-5 text-base sm:text-lg font-medium rounded-r-[6px]">
              &ldquo;Most owners ask how much traffic they will get. The better
              question is how many of those searches end in a phone call. We
              build backward from the call.&rdquo;
              <span className="mt-2 block text-sm sm:text-base font-semibold text-[#4f5f74]">
                Salman H Saikote, Managing Partner, Bayshore Communication
              </span>
            </blockquote>

            <p className="!text-left">
              The thread through every one of these is measurement. Calls,
              bookings, form fills. Never impressions. Monthly reports cover
              rankings, traffic, leads and return on investment, and a dedicated
              account manager means you always know who to call.
            </p>
          </div>
        </section>

        {/* Section 5: The Real Cost of Showing Up First */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            The Real Cost of Showing Up First
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-7 sm:leading-8 font-bold text-[#0b2545] !text-left">
            The three core lines (website care, SEO and local SEO) come in at
            $850 under Bayshore&rsquo;s Growth Plan prices. Content, email and
            ads are then added on as the results justify them.
          </p>

          <DataTable
            columns={["Line item", "What is included", "Growth Plan listed price"]}
            rows={growthPlanCostRows}
          />

          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-7 sm:leading-8 !text-left">
            Every <InlineLink href="/growth-plan">Growth Plan</InlineLink> can
            be customized, and there are no long term contracts. A small
            business can start narrow and widen the scope as the numbers earn
            it.
          </p>
        </section>

        {/* Bottom CTA matching why-seo-is-important-for-business.tsx */}
        <GrowthCta
          title="Ready to Turn Local Search Into Steady Phone Calls?"
          text="Customize your no-contract digital marketing Growth Plan with Bayshore Communication and work directly with a dedicated account manager."
          button="EXPLORE GROWTH PLAN PRICING"
          href="/growth-plan"
        />

        {/* FAQ */}
        <section className="rounded-[8px] bg-white px-6 py-6 sm:p-6 md:p-8 shadow-sm w-full max-w-full overflow-hidden text-left">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#0077B3]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold leading-tight text-[#101d34] !text-left">
            FAQ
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

        {/* Disclaimer */}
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

const StatBlock = ({
  value,
  label,
  source,
}: {
  value: string;
  label: string;
  source: string;
}) => (
  <div className="rounded-[8px] bg-[#101d34] p-4 sm:p-5 text-white text-left flex flex-col justify-between">
    <div>
      <p className="!text-2xl sm:!text-3xl !font-bold !text-[#8ed8ff] leading-normal break-words !text-left">
        {value}
      </p>
      <p className="mt-2 !text-sm sm:!text-base !leading-6 !text-[#d9e7f7] !text-left">
        {label}
      </p>
    </div>
    <p className="mt-3 pt-2 border-t border-white/15 !text-xs font-medium uppercase tracking-[0.08em] !text-[#FE6F1F] !text-left">
      {source}
    </p>
  </div>
);

const DataTable = ({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) => (
  <div className="mt-5 w-full max-w-full overflow-hidden">
    <div className="mb-1.5 flex items-center justify-end sm:hidden text-[11px] text-[#FE6F1F] font-medium">
      <span>← Swipe horizontally to view full table →</span>
    </div>
    <div className="w-full max-w-full overflow-x-auto rounded-[8px] border border-[#dce6f2] shadow-sm overscroll-x-contain">
      <div className="min-w-[560px] sm:min-w-[720px]">
        <div
          className="grid bg-[#101d34] text-xs sm:text-base font-semibold !text-white"
          style={{
            gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
          }}
        >
          {columns.map((column) => (
            <div key={column} className="p-2.5 sm:p-4 text-left">
              {column}
            </div>
          ))}
        </div>
        {rows.map((row, idx) => (
          <div
            key={`${row.join("-")}-${idx}`}
            className={`grid border-t border-[#dce6f2] text-xs sm:text-base ${
              idx % 2 === 1 ? "bg-[#f7fbff]" : "bg-white"
            }`}
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
            }}
          >
            {row.map((cell, index) => (
              <div
                key={`${cell}-${index}`}
                className="p-2.5 sm:p-4 first:font-semibold text-left"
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
        className="inline-flex w-full sm:w-auto items-center justify-center text-center rounded-full bg-[#FE6F1F] px-6 py-3.5 sm:py-4 text-sm sm:text-base font-semibold !text-white !no-underline hover:bg-[#e05e19] hover:!text-white hover:!no-underline transition-colors shadow-md"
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

export default WhyDigitalMarketingIsImportantForSmallBusinessesBlog;

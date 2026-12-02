// "use client";
import AccordionCus from "@/components/unique/faq/FaqAcc";
import SectionLayout from "@/components/universal/SectionLayout";
import { NOINDEX_ROBOTS } from "@/config/noindexRoutes";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ-Bayshore Communication",
  description:
    "Do you have any questions about Bayshore or our services? You might find the answers in our FAQ page, based on frequent queries from our customers and leads.",
  robots: NOINDEX_ROBOTS,
};

const page = () => {
  return (
    <>
      <h1 className="heading-secondary !text-center bg-[#F4F4F4] py-4 !mb-0">
        Frequently Asked Questions (FAQ)
      </h1>
      <SectionLayout bg="">
        <AccordionCus title="Questions" />
      </SectionLayout>
    </>
  );
};

export default page;

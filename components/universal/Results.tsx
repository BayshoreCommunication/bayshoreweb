import React from "react";
import SectionLayout from "./SectionLayout";
import { AiOutlineRight } from "react-icons/ai";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import Link from "next/link";
import Reveal from "../motion/Reveal";

interface resultInfo {
  heading: string;
}

const Results: React.FC<resultInfo> = ({ heading }) => {
  return (
    <SectionLayout bg="">
      <div className="flex flex-col items-center">
        <div className="max-w-[690px] mx-auto">
          <h2 className="heading-secondary !text-center">{heading}</h2>
          <p className="text-[1.5rem] !text-center max-w-[622px] mx-auto mb-10">
            We have some amazing results to show you. Our clients are delighted
            with our services and their outcomes. Click below to view our most
            amazing experience with our clients.
          </p>
        </div>
        <Link href="/case-studies">
          <button
            type="submit"
            className="btn text-small !py-4 flex items-center gap-8 r-button border-2 border-primary hover:text-primary"
          >
            <span>View Our Success Stories</span>
            <span className="inline-block translate-y-[2px] ml-2">
              <AiOutlineRight />
            </span>
          </button>
        </Link>
      </div>

      <div className="mt-16">
        <Reveal>
          <ClientLogos />
        </Reveal>
      </div>
    </SectionLayout>
  );
};

export default Results;

const clientLogos = [
  { src: "/assets/client-logo/apex.svg", alt: "Apex Advisors", className: "w-[12rem]" },
  { src: "/assets/client-logo/elite-spa.svg", alt: "Elite Spa", className: "w-[12rem]" },
  { src: "/assets/client-logo/super-equestrian.svg", alt: "Super Equestrian", className: "w-[12rem]" },
  { src: "/assets/client-logo/klothen.svg", alt: "Klothen", className: "w-[12rem]" },
  { src: "/assets/client-logo/the-cat-flix.svg", alt: "The Cat Flix", className: "w-[12rem]" },
  { src: "/assets/client-logo/trip-law.svg", alt: "Trip Law", className: "w-[12rem]" },
  { src: "/assets/client-logo/aireserv.svg", alt: "Aire Serv", className: "w-[12rem]" },
  { src: "/assets/client-logo/butterfly-foundation.svg", alt: "Butterfly Foundation", className: "w-[12rem]" },
  { src: "/assets/client-logo/aci-logo.png", alt: "ACI", className: "w-[7rem]" },
  { src: "/assets/client-logo/huraia.svg", alt: "Huraia", className: "w-[12rem]" },
  { src: "/assets/client-logo/nazara.svg", alt: "Nazara", className: "w-[12rem]" },
  { src: "/assets/client-logo/robert-johnson.svg", alt: "Robert Johnson", className: "w-[12rem]" },
  { src: "/assets/client-logo/butterfly.svg", alt: "Butterfly", className: "w-[12rem]" },
  { src: "/assets/client-logo/embark-logo.png", alt: "Embark", className: "w-[12rem]" },
  { src: "/assets/client-logo/letmates-logo.png", alt: "Letmates", className: "w-[12rem]" },
  { src: "/assets/client-logo/carter-injury-law.png", alt: "Carter Injury Law", className: "w-[12rem]" },
  { src: "/assets/client-logo/melamed-law.png", alt: "Melamed Law", className: "w-[12rem]" },
  { src: "/assets/client-logo/essence-VFX.png", alt: "Essence VFX", className: "w-[12rem]" },
  { src: "/assets/client-logo/zarin-associates.png", alt: "Zarin Associates", className: "w-[12rem]" },
  { src: "/assets/client-logo/tiki-travel.png", alt: "Tiki Travel", className: "w-[12rem]" },
  { src: "/assets/client-logo/Tampa-Motion1.png", alt: "Tampa Motion", className: "w-[12rem]" },
  { src: "/assets/client-logo/bully-projects.png", alt: "Bully Projects", className: "w-[12rem]" },
  { src: "/assets/client-logo/Golden-Wealth.png", alt: "Golden Wealth", className: "w-[12rem]" },
  { src: "/assets/client-logo/Hess@2x.png", alt: "Hess", className: "w-[12rem]" },
  { src: "/assets/client-logo/MC-Culloch-Law.png", alt: "McCulloch Law", className: "w-[12rem]" },
  { src: "/assets/client-logo/NOVASTRA-OFFICIAL.png", alt: "Novastra", className: "w-[12rem]" },
  { src: "/assets/client-logo/Prestige.png", alt: "Prestige", className: "w-[12rem]" },
  { src: "/assets/client-logo/Tripathi-Vongsyprasom.png", alt: "Tripathi Vongsyprasom", className: "w-[12rem]" },
];

const ClientLogos = () => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 justify-center gap-x-20 gap-y-[5rem] justify-items-center items-center lg:mb-20 lg:mt-10">
      {clientLogos.map((logo) => (
        <Image
          key={logo.src}
          src={logo.src}
          alt={logo.alt}
          width={240}
          height={120}
          loading="lazy"
          className={`${logo.className} h-auto`}
        />
      ))}
    </div>
  );
};

import React, { FC } from "react";
import ProposalBtn from "./ProposalBtn";

interface heroInfo {
  text: string;
  heading: string;
  description: string;
}

export const HeroForm = () => {
  return (
    <div className="cus-form flex items-center justify-center md:justify-start gap-4 sm:gap-8 mt-[1.5rem] lg:mt-[2.5rem] flex-col sm:flex-row">
      <ProposalBtn />
    </div>
  );
};

const HeroLeft: FC<heroInfo> = ({ text, heading, description }) => {
  return (
    <div>
      <p className="text-[2rem] text-center md:text-start text-[#3E7BE2] mb-[1.5rem] lg:mb-[2.5rem]">
        {text}
      </p>
      <h1 className="heading-primary">{heading}</h1>
      <p className="text-base">{description}</p>
      <div>
        <HeroForm />
      </div>
    </div>
  );
};

export default HeroLeft;

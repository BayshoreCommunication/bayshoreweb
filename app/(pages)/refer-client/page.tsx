
import ReferClient from '@/components/unique/refer-client/ReferClient';
import { NOINDEX_ROBOTS } from "@/config/noindexRoutes";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refer-Bayshore Communication",
  description:
    "Refer a client to Bayshore Communication and get rewarded. Fill out a form and we will do the rest. Don’t miss this chance. Refer now.",
  robots: NOINDEX_ROBOTS,
};


const page = () => {

  return (
    <div>
      <ReferClient />
    </div>

  );
};

export default page;

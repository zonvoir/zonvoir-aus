import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { ThankYouContent } from "@/components/sections/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Thank you for contacting Zonvoir. Our team will review your consultation request and reply within one business day.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <Header anchorPrefix="/" />
      <main>
        <div className="zv-hero relative isolate flex min-h-[calc(100vh-80px)] items-start justify-center overflow-hidden border-b border-(--rule) px-(--gutter) pb-[84px] pt-[178px] max-[1060px]:pb-[72px] max-[1060px]:pt-[162px] max-[620px]:min-h-0 max-[620px]:px-[16px] max-[620px]:pb-[52px] max-[620px]:pt-[134px]">
          <ThankYouContent />
        </div>
      </main>
      <Footer anchorPrefix="/" />
    </>
  );
}

import { Kantumruy_Pro } from "next/font/google";
import { SiteDocument, siteMetadata } from "../../site";

const khmerFont = Kantumruy_Pro({
  variable: "--font-khmer",
  subsets: ["khmer"],
});

export const metadata = siteMetadata("km");

export default function KhmerLayout({ children }: LayoutProps<"/km">) {
  return (
    <SiteDocument lang="km" className={khmerFont.variable}>
      {children}
    </SiteDocument>
  );
}

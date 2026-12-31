import { SiteDocument, siteMetadata } from "../site";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}

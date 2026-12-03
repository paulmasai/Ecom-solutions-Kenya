import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site";
import "./globals.css";

const base = process.env.NEXT_PUBLIC_BUILD_SITE_URL ?? "https://build.ecommercesolutions.co.ke";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Websites for Kenyan Businesses | E Commerce Solutions Kenya", template: "%s | E Commerce Solutions Kenya" },
  description: "Mobile-first websites, booking flows and e-commerce launches for Kenyan businesses. Fixed-scope packages from KES 15,000.",
  alternates: { canonical: "/" },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  const wa = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254701499849"}`;
  return <html lang="en-KE"><body><a className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-3 focus:left-4 focus:bg-white focus:p-3" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/><a href={wa} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#257b54] text-white shadow-lg transition-transform hover:scale-105"><MessageCircle size={24}/><ArrowUpRight className="absolute right-2 top-2 size-3"/></a></body></html>
}

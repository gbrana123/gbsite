import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/site/header";
import { GoogleAnalytics } from "@/components/site/google-analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grownep-ai-marketing.bradleyjackson1.chatgpt.site"),
  title: { default: "Digital Marketing Expert in Nepal | Digital GB", template: "%s | Digital GB" },
  description: "Digital marketing expert in Nepal helping small and medium businesses use AI to grow sales, attract customers, and increase revenue across Nepal and worldwide.",
  alternates: { canonical: "/" },
  openGraph: { title: "Digital Marketing Expert in Nepal | Digital GB", description: "Digital marketing expert in Nepal helping small and medium businesses use AI to grow sales, attract customers, and increase revenue across Nepal and worldwide.", type: "website", url: "/" },
  icons: { icon: "/grownep-logo.png", shortcut: "/grownep-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "GrowNep — AI Marketing Expert", url: "https://grownep-ai-marketing.bradleyjackson1.chatgpt.site", description: "AI-powered digital marketing for small and medium businesses that want more qualified leads and a clear, practical growth strategy.", areaServed: "Across Nepal", telephone: "+9779806543361", email: "info@grownep.com" };
  return <html lang="en"><body className="antialiased"><noscript><img height="1" width="1" style={{ display: "none" }} src="https://www.facebook.com/tr?id=1165406799292454&ev=PageView&noscript=1" alt="" /></noscript><a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-white px-4 py-2 font-semibold text-primary transition focus:translate-y-0">Skip to content</a><Header />{children}<GoogleAnalytics /><Script id="google-consent-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});gtag('js',new Date());gtag('config','G-W268P0N3E9',{send_page_view:false});`}</Script><Script id="google-analytics-src" src="https://www.googletagmanager.com/gtag/js?id=G-W268P0N3E9" strategy="afterInteractive" /><Script id="google-tag-manager" src="https://www.googletagmanager.com/gtm.js?id=GTM-NMND4GH7" strategy="afterInteractive" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1165406799292454');fbq('track','PageView');`}</Script></body></html>;
}

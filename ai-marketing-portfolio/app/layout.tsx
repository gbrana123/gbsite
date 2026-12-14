import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grownep.com"),
  title: { default: "Digital Marketing Expert in Nepal | Digital GB", template: "%s | Digital GB" },
  description: "Digital marketing expert in Nepal helping small and medium businesses use AI to grow sales, attract customers, and increase revenue across Nepal and worldwide.",
  alternates: { canonical: "/" },
  openGraph: { title: "Digital Marketing Expert in Nepal | Digital GB", description: "Digital marketing expert in Nepal helping small and medium businesses use AI to grow sales, attract customers, and increase revenue across Nepal and worldwide.", type: "website", url: "/" },
  icons: { icon: "/grownep-logo.png", shortcut: "/grownep-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "GrowNep — AI Marketing Expert", url: "https://grownep.com", description: "AI-powered digital marketing for small and medium businesses that want more qualified leads and a clear, practical growth strategy.", areaServed: "Across Nepal", telephone: "+9779806543361", email: "service@grownep.com" };
  return <html lang="en"><body className="antialiased"><noscript><img height="1" width="1" style={{ display: "none" }} src="https://www.facebook.com/tr?id=1165406799292454&ev=PageView&noscript=1" alt="" /></noscript><a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-white px-4 py-2 font-semibold text-primary transition focus:translate-y-0">Skip to content</a><Header />{children}<script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-W268P0N3E9');" }} /><script async src="https://www.googletagmanager.com/gtag/js?id=G-W268P0N3E9" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}

import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { getContent } from "./content";

export const dynamic = "force-dynamic";
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", style: ["normal", "italic"] });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export function generateMetadata() {
  const { site } = getContent();
  return { title: site.page_title, description: site.page_description };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: 'try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}' }} /></head>
      <body>{children}</body>
    </html>
  );
}

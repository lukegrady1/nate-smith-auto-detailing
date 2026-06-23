import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBookBar from "@/components/MobileBookBar";
import { business } from "@/lib/content";

/* Display: tall, condensed, bold. Body: Poppins 300–700. */
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://natesmithautodetailing.com"),
  title: {
    default: `${business.name} — Auto Detailing, Ceramic Coatings & Window Tint | ${business.city}`,
    template: `%s | ${business.name}`,
  },
  description:
    "Premium auto detailing, ceramic coatings, and expert window tinting for cars, trucks, and boats in Whitinsville, MA. Quality and customer satisfaction come first.",
  keywords: [
    "auto detailing",
    "ceramic coating",
    "window tinting",
    "Whitinsville MA",
    "car detailing",
    "boat detailing",
  ],
  openGraph: {
    title: `${business.name} — Showroom Shine, Every Time`,
    description:
      "Premium auto detailing, ceramic coatings, and expert window tinting in Whitinsville, MA.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${poppins.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white pb-[68px] lg:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBookBar />
      </body>
    </html>
  );
}

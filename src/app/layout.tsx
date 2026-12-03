import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/general/navbar/Navbar";
import Footer from "./components/general/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kennethizokun.com"),

  title: "Kenneth E. Izokun | Frontend Developer",

  description:
    "Passionate about building modern, responsive, and user-friendly web applications.",

  openGraph: {
    title: "Kenneth E. Izokun | Frontend Developer",
    description:
      "Explore my portfolio, projects, skills, and experience in frontend development.",
    url: "https://kennethizokun.com",
    siteName: "Kenneth E. Izokun",
    images: [
      {
        url: "/og-image-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Kenneth E. Izokun - Frontend Developer",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.className} antialiased bg-slate-950`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

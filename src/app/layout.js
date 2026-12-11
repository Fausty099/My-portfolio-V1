import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata = {
  title: "Faustina Afua Afriyie — Data Science, ML & LLMOps",
  description:
    "Portfolio of Faustina Afua Afriyie (Fausty) — Data Science & Analytics undergraduate, ML/Data Engineer, and Technical Project Manager based in Accra, Ghana.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 sm:px-10 sm:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

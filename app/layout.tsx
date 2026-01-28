import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const fontSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

const fontHeading = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "La 5 Frați | Vilă Privată în Transilvania",
  description: "Sărbătorește nunți, reuniuni și evenimente la La 5 Frați - o vilă privată în pădure în Covasna, România. Situată în Munții Carpați din Transilvania.",
  keywords: ["vilă de închiriat Transilvania", "locație nuntă România", "cazare Covasna", "refugiu în pădure", "vilă privată Carpați", "locație reuniune familie"],
  authors: [{ name: "La 5 Frați" }],
  openGraph: {
    title: "La 5 Frați | Vilă Privată în Transilvania",
    description: "Sărbătorește nunți, reuniuni și evenimente la La 5 Frați - o vilă privată în pădure în Covasna, România.",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "La 5 Frați | Vilă Privată în Transilvania",
    description: "Sărbătorește nunți, reuniuni și evenimente la La 5 Frați - o vilă privată în pădure în Covasna, România.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontHeading.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

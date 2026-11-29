import type { Metadata } from "next";
import { Cormorant, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Panti Asuhan Asuwain Timor",
  description:
    "Lembaga Kesejahteraan Sosial Anak — rumah, pendidikan, dan pembinaan anak asuh yang transparan.",
  icons: {
    icon: "/images/Logo-Panti-1.png?v=3",
    apple: "/images/Logo-Panti-1.png?v=3",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-white font-sans text-[#13201C] antialiased selection:bg-[#1F4A3D] selection:text-white">
        {children}
      </body>
    </html>
  );
}

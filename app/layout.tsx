import type { Metadata } from "next";
import { Anton, Bitter, Roboto } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: "400",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto", 
});

const bitter = Bitter({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RouteMind AI",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-theme="smartsword"
      lang="en"
      className={`${anton.variable} ${bitter.variable} ${roboto.variable} antialiased`}
    >
      <head>
          <link rel="icon" href="/img/ruta.png" />
      </head>

      <body className=" m-0 p-0 bg-base-200 ">{children}</body>
    </html>
  );
}

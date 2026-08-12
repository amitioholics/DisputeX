import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DisputeX — Command Center",
  description: "Intelligent Dispute & Case Management Platform — FinTech Operations Command Center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8F9FC] text-[#0C111D] antialiased selection:bg-[#C7D7FE] selection:text-[#3538CD]">
        {children}
      </body>
    </html>
  );
}

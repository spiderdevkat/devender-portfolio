import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Devender Kataria | Data Engineer | AWS | Databricks | Spark | PowerBI",

  description:
    "Portfolio of Devender Kataria. Data Engineer specializing in AWS, Spark, Databricks, Airflow, dbt, PowerBI, analytics engineering and cloud-native data platforms.",

  keywords: [
    "Data Engineer",
    "AWS",
    "Databricks",
    "Spark",
    "Airflow",
    "dbt",
    "Python",
    "PowerBI",
    "Analytics Engineer",
    "Data Platform",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Alex Morgan | SQA Engineer Portfolio",
  description:
    "Professional portfolio of Alex Morgan, a Senior Software Quality Assurance Engineer specializing in test automation, CI/CD pipelines, and quality-first engineering practices.",
  keywords: [
    "SQA Engineer",
    "Software Quality Assurance",
    "Test Automation",
    "Selenium",
    "Cypress",
    "Playwright",
    "QA Portfolio",
    "ISTQB",
  ],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    title: "Alex Morgan | SQA Engineer Portfolio",
    description:
      "Senior SQA Engineer with 6+ years of experience in test automation, API testing, and quality engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan | SQA Engineer Portfolio",
    description:
      "Senior SQA Engineer specializing in test automation and quality engineering.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FindJobPro AI | The World's Intelligent Hiring Platform",
  description:
    "AI-first recruitment ecosystem. Build resumes, ace interviews, and land your dream job with intelligent AI assistance.",
  keywords: [
    "AI job search",
    "resume builder",
    "career coach",
    "interview preparation",
    "job matching",
    "AI recruitment",
  ],
  openGraph: {
    title: "FindJobPro AI",
    description: "The World's Intelligent Hiring Platform Powered by AI",
    type: "website",
    locale: "en_US",
    siteName: "FindJobPro AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "FindJobPro AI",
    description: "The World's Intelligent Hiring Platform Powered by AI",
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
      data-theme="light"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('findjobpro-theme') || 'light';
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-text font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

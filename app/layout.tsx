import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { VariantProvider } from "@/components/variant/VariantProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AppShell } from "@/components/shell/AppShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans-loaded" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-loaded" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif-loaded" });

export const metadata: Metadata = {
  title: "globalDash",
  description: "A global dashboard for your life",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-variant="calm"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable} ${serif.variable}`}
    >
      <body>
        <ThemeProvider>
          <VariantProvider>
            <AppShell>{children}</AppShell>
          </VariantProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

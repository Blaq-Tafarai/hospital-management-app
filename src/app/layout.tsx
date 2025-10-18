import type { Metadata } from "next";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeCustomizerProvider } from "@/components/theme/ThemeProvider";
import { SidebarProvider } from "@/context/SidebarContext";
import { Layout } from "./(app)/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js App with Themes",
  description: "A Next.js app with light/dark mode and theme customization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="font-primary antialiased"
        suppressHydrationWarning
      >
        <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
          <ThemeCustomizerProvider>
            <SidebarProvider>
              {children}
            </SidebarProvider>
          </ThemeCustomizerProvider>
        </NextThemesProvider>
      </body>
    </html>
  );
}

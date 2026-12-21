import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/Components/ui/sonner";
import { ThemeProvider } from "@/Components/theme-provider";

export const metadata: Metadata = {
  title: "Classroom Energy Saver",
  description: "Monitor and optimize classroom energy usage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}

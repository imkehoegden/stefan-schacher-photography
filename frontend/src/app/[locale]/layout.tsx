import type { Metadata } from "next";
import "@/app/globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Stefan Schacher | Photography",
  description: "Photography Portfolio",
};

export default async function RootLayout({
  params,
  children,
}: {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 lg:mt-20">
            <Header />
            <main className="min-h-[75vh] max-w-[1540px] mx-auto py-10 space-y-8">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

import "@/app/globals.css";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/contexts/ThemeContext";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { getGlobal } from "@/lib/strapi/strapiQueries";

import type { Metadata } from "next";
import type { Locale } from "@/types/locale";

export const metadata: Metadata = {
  title: "Stefan Schacher | Photography",
  description: "Photography Portfolio",
};

export default async function RootLayout({
  params,
  children,
}: {
  params: Promise<{ locale: Locale }>;
  children: React.ReactNode;
}) {
  const { locale } = await params;
  if (locale !== "de" && locale !== "en") {
    notFound();
  }

  const global = await getGlobal(locale);

  console.log(global, { depth: null });

  return (
    <html lang={locale}>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 lg:mt-20">
            <Header
              locale={locale}
              data={global.header}
              siteName={global.siteName}
            />
            <main className="min-h-[75vh] max-w-[1540px] mx-auto py-10 space-y-8">
              {/* max-w-[1540px] */}
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

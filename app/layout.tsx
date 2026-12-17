import type { Metadata } from "next";
import "@styles/globals.scss";

import { LocaleProvider } from "@/components/LocaleProvider";
import { dictionaries, DEFAULT_LOCALE } from "@/lib/i18n";

const meta = dictionaries[DEFAULT_LOCALE].meta;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}

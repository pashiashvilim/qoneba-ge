import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ქონება.ge — საქართველოს უძრავი ქონების პლატფორმა",
  description:
    "იპოვე შენი ახალი სახლი. 45,000+ განცხადება, გამჭვირვალე ფასები, სანდო სააგენტოები. ბინები, სახლები, კომერციული ფართი და მიწა საქართველოში.",
  openGraph: {
    title: "ქონება.ge — იპოვე შენი ახალი სახლი",
    description: "საქართველოს თანამედროვე უძრავი ქონების პლატფორმა",
    locale: "ka_GE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka">
      <body>{children}</body>
    </html>
  );
}

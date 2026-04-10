import "../style/globals.css";
import { Metadata } from "next";
import { Header } from "./components/header";

export const metadata: Metadata = {
  title: 'Рассчитать стоимость доставки по городу',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/logoMobile.svg" />
      <body
      >
        <Header />
        {children}
      </body>
    </html>
  );
}

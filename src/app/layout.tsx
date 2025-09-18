import Navbar from "@/components/Layout/Nav";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar/>
        <main>{children}</main>
       
      </body>
    </html>
  );
}

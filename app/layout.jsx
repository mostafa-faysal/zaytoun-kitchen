import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Zaytoun Kitchen | Concept demo by Devix",
  description: "Fictional modern Egyptian restaurant. A Next.js concept demo with a working reservations API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="zaytoun">
      <body className="bg-base-100 text-base-content">
        <QueryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}

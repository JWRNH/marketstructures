import "./globals.css";
import { Montserrat } from 'next/font/google';
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import DarkModeToggle from "./components/DarkModeToggle";
import PageTransition from "./components/PageTransition";
import StickyButton from "./components/StickyButton";
import ErrorBoundary from "./components/ErrorBoundary";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata = {
  title: "Market Structures",
  description: "Learn about different market structures in economics",
    generator: 'v0.app'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} bg-[rgb(var(--background))] text-[rgb(var(--foreground))] flex flex-col min-h-screen`}
      >
        <ErrorBoundary>
          <Navigation />
          <PageTransition>
            <main className="flex-grow pt-16">
              {children}
            </main>
          </PageTransition>
          <Footer />
          <DarkModeToggle />
          <StickyButton />
        </ErrorBoundary>
      </body>
    </html>
  );
}

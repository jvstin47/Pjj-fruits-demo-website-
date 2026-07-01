import "./globals.css";
import Providers from "@/components/Providers";
export const metadata = {
  title: "PJJ Fruits | Always Best, Always Fresh",
  description:
    "Premium international fruit export — bridging the world's finest orchards with global markets. Excellence since 1988.",
  keywords: ["premium fruits", "fruit export", "wholesale fruits", "fresh produce", "international supply"],
  openGraph: {
    title: "PJJ Fruits | Always Best, Always Fresh",
    description: "Premium international fruit export — Excellence since 1988.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Nunito+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

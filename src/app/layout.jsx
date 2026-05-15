import "./globals.css";

export const metadata = {
  title: "The Forty Collection — Re-engineered FJ40 Land Cruisers",
  description: "Luxury FJ40 Land Cruiser redesign mockup built with Next.js."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

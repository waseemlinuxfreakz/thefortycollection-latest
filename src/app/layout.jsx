import "./globals.css";

export const metadata = {
  title: "The Forty Collection",
  description: "Re-engineered FJ40 Land Cruisers"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

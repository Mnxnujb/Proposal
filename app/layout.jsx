import "./globals.css";
import "./proposal.css";

export const metadata = {
  title: "A Special Question 💍",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}

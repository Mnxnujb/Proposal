import "./globals.css";
import "./proposal.css";
import "./reasons.css";
import Hearts from "./Hearts";

export const metadata = {
  title: "A Special Question 💍",
  description: "For someone special ❤️",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="romantic-bg font-sans flex items-center justify-center min-h-screen relative overflow-x-hidden">
          <Hearts />
          {children}
        </main>
      </body>
    </html>
  );
}

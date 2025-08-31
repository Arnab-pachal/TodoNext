import "./globals.css";
import Providers from "./Providers"; // adjust path if needed

export const metadata = {
  title: "My App",
  description: "Next.js app with Google Auth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

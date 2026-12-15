
import "./globals.css";

export const metadata = {
  title: "MineCloud | Minecraft Hosting",
  description: "Simple and affordable Minecraft server hosting.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

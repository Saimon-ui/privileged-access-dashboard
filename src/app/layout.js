import "./globals.css";

export const metadata = {
  title: "PAR Dashboard | Privileged Access Risk Monitor",
  description: "Real-time privileged access risk monitoring dashboard for enterprise security teams.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

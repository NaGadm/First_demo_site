import "./globals.css";

export const metadata = {
  title: "NaGaTech | Startup Software Company",
  description: "We build modern, scalable software solutions for startups",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

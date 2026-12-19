import SmoothScroller from "./components/SmoothScroller";
import "./globals.css";

export const metadata = {
  title: "Cohort 2.0 Portfolio",
  description: "My Portfolio Project",
};

export default function RootLayout({ children }) {
  return (
  
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <SmoothScroller>{children}</SmoothScroller>
      </body>
    </html>
  );
}

import SmoothScroller from "./components/SmoothScroller";
import { Inter, Poppins, Roboto_Condensed, Press_Start_2P } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar";
// import NavbarInteractive from "./components/NavbarInteractive";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto-condensed",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-press-start",
});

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
      <body className={`
          ${inter.variable}
          ${poppins.variable}
          ${robotoCondensed.variable}
          ${pressStart.variable}
        min-h-full flex flex-col`} suppressHydrationWarning>
          <NavBar />
        <SmoothScroller>{children}</SmoothScroller>
        
      </body>
    </html>
  );
}

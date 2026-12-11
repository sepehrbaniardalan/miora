import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import { FavoritesProvider } from "@/context/favorites";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata = {
  title: "miora",
  description: "",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} >
      <body className="bg-gray-100">
     <FavoritesProvider>
  <div className="w-full max-w-[430px] min-h-screen mx-auto bg-white">
    {children}
  </div>
    </FavoritesProvider>
</body>
    </html>
  );
}

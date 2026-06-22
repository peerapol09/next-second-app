import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import { Itim } from "next/font/google";
import { Srisakdi } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});
const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});
const srisakdi = Srisakdi({
  subsets: ["latin"],
  weight: ["400","700"],
});
// ตรงส่วนของ metadata จะมีผลต่อ SEO ของเว็บไซต์ และการแสดงผลของเว็บไซต์ใน social ต่างๆ
export const metadata: Metadata = {
  title: "SAU Produuct SALE",
  description: "เว็บไซต์ขายสินค้าของนักศึกษา มหาวิทยาลัยเอเชียอาคเนย์",
  keywords: ["mobile", "laptop", "computer", "notebook", "tablet", "smartphone","electronics"],
  authors:[{name: "Peerapol DTI", url:"https://www.sauproductsale.com"}],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) { 
  return (
    <html
      lang="en"
      className={`${kanit.className}`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        </body>
    </html>
  );
}

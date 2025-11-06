import type { Metadata } from "next";
import "./globals.css";
import Link from 'next/link'; 

export const metadata: Metadata = {
  title: "我的信仰博客",
  description: "一个高级简洁的 Next.js 博客",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      {/* 1. 奶白色背景，圆润黑色字体（假设您项目中已配置了圆润字体，这里使用默认深灰色） */}
      <body className="bg-neutral-50 text-gray-800 antialiased font-sans">
        
        {/* 2. 导航栏 (Header)：莫兰迪粉色 bg-pink-200 */}
        <header className="bg-pink-200 shadow-lg"> 
          <nav className="max-w-3xl mx-auto p-4 flex space-x-6">
            <Link href="/" className="font-bold text-gray-800 hover:text-pink-600 transition">
              主页 (我爱耶稣)
            </Link>
            <Link href="/posts" className="text-gray-600 hover:text-pink-600 transition">
              文章
            </Link>
            <Link href="/gallery" className="text-gray-600 hover:text-pink-600 transition">
              图片
            </Link>
            <Link href="/videos" className="text-gray-600 hover:text-pink-600 transition">
              视频
            </Link>
          </nav>
        </header>

        {/* 3. 主内容区域 (Main)：使用白色背景，与奶白色背景形成微妙层次 */}
        <main className="max-w-3xl mx-auto p-10 mt-8 mb-12 bg-white rounded-xl shadow-lg"> 
          {children}
        </main>
        
        {/* 4. 页脚 (Footer) */}
        <footer className="max-w-3xl mx-auto py-4 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} 信仰与数字时代。保留所有权利。
        </footer>
        
      </body>
    </html>
  );
}
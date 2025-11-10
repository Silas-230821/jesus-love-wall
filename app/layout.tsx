// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "爱的信件 - 耶稣表白墙",
  description: "一个温柔圣洁的信仰网站，让爱与见证在这里流动。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 via-white to-purple-50 text-gray-800 font-sans antialiased">

        {/* 顶部导航栏 */}
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-pink-100 shadow-sm">
          <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
            {/* 左侧 LOGO */}
            <Link
              href="/"
              className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-500 hover:opacity-80 transition"
            >
              我❤️耶稣
            </Link>

            {/* 右侧导航 */}
            <div className="flex space-x-6 text-base">
              <Link href="/" className="text-gray-700 hover:text-pink-600 transition-colors">首页</Link>
              <Link href="/posts" className="text-gray-700 hover:text-pink-600 transition-colors">信件</Link>
              <Link href="/gallery" className="text-gray-700 hover:text-pink-600 transition-colors">图片</Link>
              <Link href="/videos" className="text-gray-700 hover:text-pink-600 transition-colors">视频</Link>
            </div>
          </nav>
        </header>

        {/* 主内容区域 */}
        <main className="flex-grow flex items-center justify-center px-4 py-10">
          <div className="w-full max-w-5xl bg-white/80 rounded-3xl shadow-md backdrop-blur-sm p-8 sm:p-12">
            {children}
          </div>
        </main>

        {/* 页脚 */}
        <footer className="py-6 text-center text-sm text-gray-500 bg-white/60 backdrop-blur-sm border-t border-pink-100">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-pink-500">耶稣表白墙</span> · 爱就要表白！
          </p>
        </footer>
      </body>
    </html>
  );
}

// app/page.tsx (主页)
import Link from 'next/link';

export const metadata = {
  title: '主页 - 我爱耶稣',
  description: '在这里，我们勇敢表达对主耶稣的爱与感恩，共同见证信仰的力量。',
};

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center w-full h-screen 
                     text-center overflow-hidden 
                     bg-gradient-to-br from-pink-100 via-white to-purple-100">

      {/* 背景柔光效果 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,182,193,0.4),transparent_60%),_radial-gradient(circle_at_70%_80%,rgba(216,180,254,0.4),transparent_60%)] blur-3xl animate-pulse"></div>

      {/* 内容层 */}
      <div className="relative z-10 px-4 sm:px-8">
        
        {/* 标题 */}
        <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight 
                       bg-clip-text text-transparent 
                       bg-gradient-to-r from-pink-400 via-rose-400 to-purple-500 
                       drop-shadow-lg">
          我爱你耶稣
        </h1>

        {/* 副标题 */}
        <p className="mt-8 text-lg sm:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
          让我们在这里勇敢地表达对主耶稣的爱与感恩，  
          <span className="text-pink-500 font-semibold">共同见证信仰的力量！</span>
        </p>

        {/* 按钮区 */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* 我要表白 → 跳转到写信页面 */}
          <Link
            href="/write"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-purple-500
                       text-white font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-xl
                       transition-transform duration-300"
          >
            我要表白
          </Link>

          {/* 查看见证 → 跳转到信件列表 */}
          <Link
            href="/posts"
            className="px-8 py-4 rounded-2xl border-2 border-pink-300
                       text-pink-600 font-semibold text-lg hover:bg-pink-100
                       transition-colors duration-300"
          >
            查看见证
          </Link>
        </div>

      </div>
    </main>
  );
}

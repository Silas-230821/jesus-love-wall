// app/posts/page.tsx

import Link from 'next/link';

export const metadata = {
  title: '写给祢的信', // 更新页面标题
  description: '所有给主的信件和灵性思考的列表。',
};

export default function PostsPage() {
  // 模拟多篇“信件”数据，方便未来扩展
  const letters = [
    { 
      id: 'first-post', 
      title: '第一封信：信仰与数字时代的初衷', 
      date: '2025年11月6日',
      excerpt: '回顾我们开始构建这个数字空间的原因和目的，感恩一切的发生。'
    },
    { 
      id: 'second-letter', 
      title: '第二封信：关于爱、希望与平静的沉思', 
      date: '2025年11月10日',
      excerpt: '在喧嚣的世界中，如何保持内心的爱、希望与平静的力量。'
    },
    { 
      id: 'third-letter', 
      title: '第三封信：每日的挑战与恩典', 
      date: '2025年11月15日',
      excerpt: '分享日常生活中遇到的困难，以及从中获得的启示和恩典。'
    },
  ];

  return (
    <div className="space-y-8">
      {/* 统一的标题风格 */}
      <h1 className="text-4xl font-bold border-b-2 border-pink-300 pb-2 mb-6">
        💌 写给祢的信
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        这里是所有带着敬畏和感恩之心写下的信件和灵性思考的存档。
      </p>

      {/* 信件列表 (上下列表式展开) */}
      <div className="divide-y divide-pink-100 border-t border-b border-pink-100">
        {letters.map((letter) => (
          // 列表项：使用柔和的背景和 hover 效果
          <div 
            key={letter.id} 
            className="py-5 px-3 hover:bg-pink-50 transition duration-200"
          >
            <Link 
              href={`/posts/${letter.id}`} // 链接到具体的信件详情页
              className="group block"
            >
              <h2 className="text-2xl font-semibold text-gray-800 group-hover:text-pink-600 transition">
                {letter.title}
              </h2>
              <p className="mt-2 text-gray-600 text-base line-clamp-2">
                {letter.excerpt}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                发布于: {letter.date}
              </p>
            </Link>
          </div>
        ))}
      </div>
      
      {/* 提示：由于我们只创建了 first-post 文件，点击其他信件会是 404 页面，需要后续创建 */}
    </div>
  );
}

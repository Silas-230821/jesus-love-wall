// app/gallery/page.tsx

import Image from 'next/image';

export const metadata = {
  title: '图片画廊',
  description: '网站图片展示页面',
};

export default function GalleryPage() {
  // 定义图片数据 (方便管理)
  const images = [
    { src: "https://via.placeholder.com/400x300.png?text=Image+1", alt: "灵感之光 1" },
    { src: "https://via.placeholder.com/400x500.png?text=Image+2", alt: "宁静时刻 2" },
    { src: "https://via.placeholder.com/400x350.png?text=Image+3", alt: "温暖光线 3" },
    { src: "https://via.placeholder.com/400x450.png?text=Image+4", alt: "信仰之美 4" },
    { src: "https://via.placeholder.com/400x300.png?text=Image+5", alt: "希望之源 5" },
    { src: "https://via.placeholder.com/400x500.png?text=Image+6", alt: "平静世界 6" },
  ];

  return (
    <div className="space-y-8">
      {/* 1. 统一的标题风格 */}
      <h1 className="text-4xl font-bold border-b-2 border-pink-300 pb-2 mb-4">图片画廊</h1>
      <p className="text-lg text-gray-600 mb-8">
        采用简洁并列的画廊风格，展示精选的灵性图片，视觉效果专业统一。
      </p>

      {/* 2. 图片并列拼接布局 (Grid Layout) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, index) => (
          // 图片卡片容器
          <div key={index} className="overflow-hidden rounded-lg shadow-md bg-white hover:shadow-xl transition duration-300">
            <Image
              src={img.src}
              alt={img.alt}
              width={400} // 注意：这里需要设置原始尺寸，Next.js会优化
              height={300 + (index % 3) * 50} // 模拟不同高度，实现拼接效果
              className="w-full h-auto object-cover"
              priority={index < 3} // 前3张优先加载
            />
            <p className="p-3 text-center text-sm text-gray-500 bg-gray-50 border-t border-pink-100">
              {img.alt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
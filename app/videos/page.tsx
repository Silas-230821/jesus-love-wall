// app/videos/page.tsx

export const metadata = {
  title: '视频中心',
};

export default function VideosPage() {
  // 定义视频数据 (方便管理)
  const videos = [
    { id: "dQw4w9WgXcQ", title: "灵性短片 1" },
    { id: "dQw4w9WgXcQ", title: "深度访谈 2" },
    { id: "dQw4w9WgXcQ", title: "每日祷告 3" },
    { id: "dQw4w9WgXcQ", title: "见证分享 4" },
    { id: "dQw4w9WgXcQ", title: "信仰问答 5" },
    { id: "dQw4w9WgXcQ", title: "圣经故事 6" },
    { id: "dQw4w9WgXcQ", title: "静心冥想 7" },
    { id: "dQw4w9WgXcQ", title: "周末讲道 8" },
  ];

  return (
    <div className="space-y-8">
      {/* 1. 统一的标题风格 */}
      <h1 className="text-4xl font-bold border-b-2 border-pink-300 pb-2 mb-4">视频中心</h1>
      <p className="text-lg text-gray-600 mb-8">
        精选优质视频内容，采用四排并列的栅格布局，方便快速浏览。
      </p>

      {/* 2. 视频四排并列布局 (4-Column Grid) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {videos.map((video, index) => (
          // 视频卡片容器
          <div key={index} className="rounded-lg shadow-md overflow-hidden bg-white hover:shadow-xl transition duration-300">
            {/* 视频缩略图和播放区域 */}
            <div className="aspect-video w-full"> 
              <iframe 
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  frameBorder="0"
                  allowFullScreen
              ></iframe>
            </div>
            
            {/* 视频标题和描述 */}
            <div className="p-2 text-center bg-gray-50 border-t border-pink-100">
                <h2 className="text-sm font-semibold text-gray-800 truncate">
                  {video.title}
                </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
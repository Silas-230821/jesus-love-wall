import Link from 'next/link';
export default function Home() {
  return (<div className="flex min-h-screen flex-col items-center justify-center p-24">
      
      {/* 1. 标题：我爱耶稣 */}
      <h1 className="text-4xl font-bold mb-8">
        我爱耶稣
      </h1>{/* 2. 返回 First Post 页面的链接 */}
      <p className="text-xl">
        <Link 
          href="/posts/first-post" 
          className="text-blue-600 hover:text-blue-800" 
        >
          返回 First Post
        </Link>
      </p>
    </div>
  );
}
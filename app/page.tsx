// app/page.tsx (主页)

export const metadata = {
  title: '主页 - 我爱你耶稣',
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      
      {/* 标题：使用柔和的粉色到紫色渐变 */}
      <h1 className="text-7xl font-extrabold tracking-tighter sm:text-8xl 
                     bg-clip-text text-transparent 
                     bg-gradient-to-r from-pink-400 to-purple-500">
        我爱你耶稣
      </h1>
      
      <p className="mt-8 text-xl text-gray-600 max-w-md">
        在这个数字空间，探索信仰、灵性和知识。请通过上方导航栏开始您的旅程。
      </p>

    </div>
  );
}
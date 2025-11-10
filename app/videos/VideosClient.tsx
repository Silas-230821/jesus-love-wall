"use client";

import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Video {
  id: string;
  title: string;
  url: string;
  created_at?: string;
}

export default function VideosClient() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 获取视频列表
  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error } = await supabase
          .from("videos")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setVideos(data as Video[]);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("加载视频时出错");
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // 上传视频
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const fileName = `${Date.now()}-${file.name}`;

      // 上传到 Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("videos")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // 获取公开 URL
      const { data } = supabase.storage.from("videos").getPublicUrl(fileName);
      const publicURL = data.publicUrl;

      // 插入数据库
      const { error: insertError } = await supabase.from("videos").insert([
        {
          title: file.name,
          url: publicURL,
        },
      ]);

      if (insertError) throw insertError;

      // 更新前端列表
      setVideos((prev) => [
        { id: fileName, title: file.name, url: publicURL },
        ...prev,
      ]);

      alert("上传成功！");
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
      else alert("上传失败");
    }
  };

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
        <p className="text-xl text-pink-500 font-semibold animate-pulse">
          视频加载中...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 text-center px-6">
        <h1 className="text-3xl font-bold text-red-600 mb-4">加载失败</h1>
        <p className="text-lg text-gray-700 mb-8">{error}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 py-12 px-6">
      {/* 标题 + 上传按钮 */}
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold border-b-2 border-pink-300 pb-2">
          视频中心
        </h1>

        <label className="px-4 py-2 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 cursor-pointer transition">
          上传视频
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>

      {/* 视频网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {videos.map((video) => (
          <div
            key={video.id}
            className="rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition"
          >
            <div className="aspect-video w-full">
              <video
                className="w-full h-full"
                src={video.url}
                controls
              ></video>
            </div>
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

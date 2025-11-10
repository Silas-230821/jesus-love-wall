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

export default function VideoGallery() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [titleInput, setTitleInput] = useState("");
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [activeActions, setActiveActions] = useState<string | null>(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return console.error(error);
    setVideos(data as Video[]);
  };

  const handleUrlSubmit = async () => {
    if (!urlInput) return alert("请输入视频链接");
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
    try {
      await supabase.from("videos").insert([
        { id, title: titleInput || "在线视频", url: urlInput }
      ]);
      setUrlInput("");
      setTitleInput("");
      setShowUpload(false);
      fetchVideos();
    } catch (err) {
      alert("提交失败：" + (err instanceof Error ? err.message : "未知错误"));
    }
  };

  const handleFileUpload = async () => {
    if (!fileInput) return alert("请选择视频文件");
    setUploading(true);
    const fileName = `${Date.now()}_${fileInput.name}`;
    try {
      const { error: storageError } = await supabase.storage
        .from("videos")
        .upload(fileName, fileInput, { upsert: true });
      if (storageError) throw storageError;

      const { data: urlData } = supabase.storage
        .from("videos")
        .getPublicUrl(fileName);

      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
      await supabase.from("videos").insert([
        { id, title: titleInput || fileInput.name, url: urlData.publicUrl }
      ]);

      setFileInput(null);
      setTitleInput("");
      setShowUpload(false);
      fetchVideos();
    } catch (err) {
      alert("上传失败：" + (err instanceof Error ? err.message : "未知错误"));
    } finally {
      setUploading(false);
    }
  };

  const parseEmbedUrl = (url: string) => {
    if (url.includes("bilibili.com")) {
      const bvidMatch = url.match(/BV\w+/);
      if (bvidMatch)
        return `https://player.bilibili.com/player.html?bvid=${bvidMatch[0]}&autoplay=0&muted=0`;
      return url;
    }
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      let videoId = "";
      if (url.includes("watch?v=")) videoId = url.split("watch?v=")[1].split("&")[0];
      else if (url.includes("youtu.be/")) videoId = url.split("youtu.be/")[1].split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  const handlePlayVideo = (id: string) => setActiveVideoId(id);
  const handleNext = (currentId: string) => {
    const currentIndex = videos.findIndex(v => v.id === currentId);
    const nextIndex = (currentIndex + 1) % videos.length;
    setActiveVideoId(videos[nextIndex].id);
  };
  const toggleActions = (id: string) =>
    setActiveActions(activeActions === id ? null : id);

  const handleDelete = async (video: Video) => {
    if (!confirm(`确定删除视频 "${video.title}" 吗？`)) return;
    try {
      await supabase.from("videos").delete().eq("id", video.id);
      if (video.url.includes("supabase")) {
        const fileName = video.url.split("/storage/v1/object/public/videos/")[1];
        if (fileName) await supabase.storage.from("videos").remove([fileName]);
      }
      setVideos(prev => prev.filter(v => v.id !== video.id));
    } catch (err) {
      alert("删除失败：" + (err instanceof Error ? err.message : "未知错误"));
    }
  };

  const renderVideo = (video: Video) => {
    const embedUrl = parseEmbedUrl(video.url);
    if (embedUrl.includes("player.bilibili.com") || embedUrl.includes("youtube.com/embed")) {
      return (
        <iframe
          src={embedUrl}
          className="w-full h-full rounded-md"
          allowFullScreen
          title={video.title}
        ></iframe>
      );
    }
    if (embedUrl.endsWith(".mp4") || embedUrl.endsWith(".webm")) {
      return (
        <video
          src={embedUrl}
          controls
          autoPlay={video.id === activeVideoId}
          onEnded={() => handleNext(video.id)}
          className="w-full h-full rounded-md"
        />
      );
    }
    return <iframe src={embedUrl} className="w-full h-full rounded-md" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 py-12 px-6 relative">
      {/* 上传按钮 - 固定右上角 */}
      <div className="fixed top-6 right-6 z-50">
        {!showUpload ? (
          <button
            onClick={() => setShowUpload(true)}
            className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition"
          >
            上传视频
          </button>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow-lg flex gap-6 w-[600px] justify-center items-start relative">
            {/* 链接上传 */}
            <div className="flex-1 flex flex-col gap-2">
              <h2 className="text-gray-700 font-semibold text-center">链接上传</h2>
              <input
                type="text"
                placeholder="视频链接"
                className="px-3 py-2 border rounded w-full"
                value={urlInput}
                onChange={e => setUrlInput(e.target.value)}
              />
              <input
                type="text"
                placeholder="标题（可选）"
                className="px-3 py-2 border rounded w-full"
                value={titleInput}
                onChange={e => setTitleInput(e.target.value)}
              />
              <button
                onClick={handleUrlSubmit}
                className="px-4 py-2 bg-red-600 text-white rounded hover:scale-105 transform transition"
              >
                链接上传
              </button>
            </div>

            {/* 本地上传 */}
            <div className="flex-1 flex flex-col gap-2">
              <h2 className="text-gray-700 font-semibold text-center">本地上传</h2>
              <input
                type="file"
                accept="video/mp4,video/webm"
                onChange={e => setFileInput(e.target.files?.[0] || null)}
                className="px-3 py-2 border rounded w-full"
              />
              <input
                type="text"
                placeholder="文件名（可选）"
                className="px-3 py-2 border rounded w-full"
                value={titleInput}
                onChange={e => setTitleInput(e.target.value)}
              />
              <button
                onClick={handleFileUpload}
                className="px-4 py-2 bg-red-600 text-white rounded hover:scale-105 transform transition"
                disabled={uploading}
              >
                {uploading ? "上传中..." : "上传文件"}
              </button>
            </div>

            <button
              onClick={() => setShowUpload(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* 视频展示区 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-12">
        {videos.map(video => (
          <div
            key={video.id}
            className="relative rounded-xl overflow-hidden shadow-lg bg-white cursor-pointer transform transition-all duration-300 hover:scale-105"
            onDoubleClick={() => toggleActions(video.id)}
            onClick={() => handlePlayVideo(video.id)}
          >
            <div className="aspect-video w-full">{renderVideo(video)}</div>
            <div className="p-2 text-center bg-gray-50 border-t border-gray-200">
              <h2 className="text-sm font-semibold text-gray-800 truncate">{video.title}</h2>
            </div>

            {activeActions === video.id && (
              <div className="absolute top-2 right-2 flex flex-col gap-2 bg-white/90 p-2 rounded shadow z-50">
                <button className="px-2 py-1 bg-yellow-200 text-gray-800 rounded hover:scale-105 transform transition">
                  编辑
                </button>
                <button
                  className="px-2 py-1 bg-red-200 text-gray-800 rounded hover:scale-105 transform transition"
                  onClick={() => handleDelete(video)}
                >
                  删除
                </button>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 bg-green-200 text-gray-800 rounded hover:scale-105 transform transition"
                  download
                >
                  下载
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

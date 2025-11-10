"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Photo {
  id: string;
  name: string;
  url: string;
}

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ 初次加载图片
  useEffect(() => {
    fetchImages();
  }, []);

  // ✅ 加载 Supabase 图片列表
  async function fetchImages() {
    setLoading(true);
    const { data, error } = await supabase.storage
      .from("user-photos")
      .list("", {
        limit: 100,
        sortBy: { column: "name", order: "desc" },
      });

    if (error) {
      console.error("加载图片失败：", error);
      alert("加载图片失败，请检查 Supabase 配置。");
      setLoading(false);
      return;
    }

    const urls = data.map((file) => ({
      id: file.id ?? file.name,
      name: file.name,
      url: `${process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(
        ".co",
        ".co/storage/v1/object/public"
      )}/user-photos/${file.name}`,
    }));

    setPhotos(urls);
    setLoading(false);
  }

  // ✅ 上传图片
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      const file = e.target.files?.[0];
      if (!file) return;
      setUploading(true);

      const fileName = `${Date.now()}-${file.name}`;
      const { error } = await supabase.storage
        .from("user-photos")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) {
        alert("上传失败：" + error.message);
        return;
      }

      // ✅ 上传成功后直接更新列表（无需刷新按钮）
      await fetchImages();
    } catch (err) {
      console.error(err);
      alert("上传时出错。");
    } finally {
      setUploading(false);
    }
  }

  // ✅ 删除图片
  async function handleDelete(name: string) {
    if (!confirm("确定要删除这张图片吗？")) return;
    const { error } = await supabase.storage.from("user-photos").remove([name]);
    if (error) {
      alert("删除失败：" + error.message);
      return;
    }
    await fetchImages();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-8">
      {/* 顶部标题与上传 */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-5xl font-extrabold text-pink-500 tracking-tight">
          💖 照片墙
        </h1>

        <label className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full cursor-pointer transition shadow-lg">
          {uploading ? "上传中..." : "📤 上传图片"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>

      {/* 加载提示 */}
      {loading && (
        <p className="text-center text-gray-500 mt-16 text-lg">
          图片加载中，请稍候...
        </p>
      )}

      {/* 图片展示区 */}
      {!loading && photos.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03]"
            >
              {/* 图片保持比例 */}
              <img
                src={photo.url}
                alt="用户上传"
                className="w-full h-48 object-contain cursor-pointer bg-white transition-transform duration-300 group-hover:scale-105"
                onClick={() => setSelectedPhoto(photo.url)}
              />

              {/* 删除按钮 */}
              <button
                onClick={() => handleDelete(photo.name)}
                className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      ) : (
        !loading && (
          <p className="text-center text-gray-500 mt-16 text-lg">
            🌸 暂无照片，快来成为第一个上传的人吧！
          </p>
        )
      )}

      {/* ✅ 点击放大预览 */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 cursor-zoom-out"
        >
          <img
            src={selectedPhoto}
            alt="预览"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}

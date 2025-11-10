"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/utils/supabase/client";
import Link from "next/link";

interface Letter {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
}

export default function LetterDetailPage() {
  const { id } = useParams();
  const [letter, setLetter] = useState<Letter | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchLetter = async () => {
      const { data, error } = await supabase
        .from("letters")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("读取信件失败:", error);
      } else {
        setLetter(data as Letter);
      }

      setIsLoading(false);
    };

    fetchLetter();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 via-white to-purple-50">
        <p className="text-lg text-gray-600">正在加载信件内容...</p>
      </div>
    );
  }

  if (!letter) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-50 via-white to-purple-50 text-center px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">信件未找到</h1>
        <p className="text-gray-600 mb-8">抱歉，没有找到这封信，可能已被删除。</p>
        <Link
          href="/posts"
          className="px-6 py-3 bg-gradient-to-r from-red-400 to-red-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          返回爱的信列表
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 py-12 px-6 flex flex-col items-center">
      {/* 顶部标题 */}
      <h1 className="text-5xl font-extrabold text-gray-800 mb-8 text-center">
        💌 {letter.title || "写给耶稣的信"}
      </h1>

      {/* 信件卡片 */}
      <div className="bg-white shadow-lg rounded-3xl p-10 w-full max-w-4xl border border-gray-200">
        <div className="text-gray-900 whitespace-pre-wrap leading-relaxed font-serif text-lg">
          {letter.content}
        </div>

        <div className="text-right mt-10 text-gray-600 font-medium">
          来自：{letter.author || "一位访客"}  
          <br />
          {new Date(letter.created_at).toLocaleDateString()}
        </div>
      </div>

      {/* 返回按钮 */}
      <div className="mt-10">
        <Link
          href="/posts"
          className="px-8 py-3 bg-gradient-to-r from-red-400 to-red-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          返回爱的信列表
        </Link>
      </div>
    </div>
  );
}

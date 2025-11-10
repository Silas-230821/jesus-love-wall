"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabase/client";

interface Letter {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
}

export default function PostsPage() {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const fetchLetters = async () => {
      const { data, error } = await supabase
        .from("letters")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("读取信件失败:", error);
      } else {
        setLetters(data as Letter[]);
      }
      setIsLoading(false);
    };
    fetchLetters();
  }, []);

  const filteredLetters = letters.filter(
    (letter) =>
      letter.title.toLowerCase().includes(searchText.toLowerCase()) ||
      letter.content.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 py-12 px-6 flex flex-col items-center space-y-12 relative">
      {/* 顶部标题 + 配文 */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-extrabold text-gray-800 mb-2">💌 爱的信</h1>
          <p className="text-xl text-gray-600">请把你想对耶稣说的写下来吧！</p>
        </div>
        <Link
          href="/write"
          className="px-6 py-3 bg-gradient-to-r from-red-400 to-red-600 text-white font-bold text-lg rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          + 写信给耶稣
        </Link>
      </div>

      {/* 加载状态 */}
      {isLoading && (
        <p className="text-center text-lg text-gray-500 py-8">
          正在从数据库加载信件...
        </p>
      )}

      {/* 无信件提示 */}
      {!isLoading && letters.length === 0 && (
        <p className="text-center text-lg text-gray-500 py-8">
          目前还没有信件。成为第一个写信的人吧！
        </p>
      )}

      {/* 信件列表 */}
      <div className="w-full max-w-6xl flex flex-col space-y-4 relative">
        {filteredLetters.map((letter) => (
          <Link
            key={letter.id}
            href={`/posts/${letter.id}`}
            className="block bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition hover:-translate-y-1 duration-200"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{letter.title || "（无标题）"}</h3>
            <p className="text-gray-600 whitespace-pre-wrap line-clamp-6">{letter.content}</p>
            <p className="text-sm text-gray-400 mt-2">
              来自: {letter.author} | 发布于:{" "}
              {new Date(letter.created_at).toLocaleString()}
            </p>
          </Link>
        ))}
      </div>

      {/* 搜索框右下角 */}
      <input
        type="text"
        placeholder="搜索信件"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="absolute bottom-8 right-8 w-48 px-3 py-2 rounded-lg bg-pink-50 border border-pink-300 focus:outline-none shadow-inner text-gray-700"
      />
    </div>
  );
}

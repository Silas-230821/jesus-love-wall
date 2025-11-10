"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

const getCurrentDate = () => {
  const now = new Date();
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
};

interface LinedTextareaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  className?: string;
}

const LinedTextarea = ({ value, onChange, disabled, className }: LinedTextareaProps) => (
  <textarea
    value={value}
    onChange={onChange}
    disabled={disabled}
    placeholder="请在此输入内容……"
    className={`w-full h-96 p-8 border-none resize-none font-serif text-lg leading-relaxed
      focus:outline-none focus:ring-0 bg-[#fffaf0] text-gray-800 rounded-2xl shadow-inner
      transition-shadow duration-200 ${className}`}
    style={{
      lineHeight: "2rem",
      fontSize: "1.125rem",
      textIndent: "2em",
      backgroundImage:
        "repeating-linear-gradient(#fffaf0, #fffaf0 1.8rem, #ffefc1 1.8rem, #ffefc1 1.82rem)",
    }}
  />
);

export default function WritePage() {
  const router = useRouter();
  const currentDate = getCurrentDate();
  const letterOptions = ["代祷信", "赞美信", "见证信", "抒情信"];

  const getInitialState = () => {
    try {
      const raw = localStorage.getItem("write_draft_v7");
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bodyContent: parsed.body || "",
          signer: parsed.signer || "写信人",
          title: parsed.title || "",
          greeting: parsed.greeting || "亲爱的耶稣：",
        };
      }
    } catch {}
    return { bodyContent: "", signer: "写信人", title: "", greeting: "亲爱的耶稣：" };
  };

  const initialState = getInitialState();
  const [bodyContent, setBodyContent] = useState<string>(initialState.bodyContent);
  const [signer, setSigner] = useState<string>(initialState.signer);
  const [title, setTitle] = useState<string>(initialState.title);
  const [greeting, setGreeting] = useState<string>(initialState.greeting);
  const [isSending, setIsSending] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        "write_draft_v7",
        JSON.stringify({ body: bodyContent, signer, title, greeting })
      );
    } catch {}
  }, [bodyContent, signer, title, greeting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const fullContent = `${greeting}\n\n${bodyContent.trim()}\n\n\n${
      signer.trim() === "写信人" ? "一位访客" : signer
    }\n${currentDate}`;

    try {
      const { data, error } = await supabase
        .from("letters")
        .insert([
          {
            title: title.trim() || "(无标题)",
            content: fullContent,
            author: signer.trim() === "写信人" ? "一位访客" : signer,
            type: letterOptions.includes(title) ? title : "代祷信",
          },
        ])
        .select("id");

      if (error) throw error;

      localStorage.removeItem("write_draft_v7");
      alert("信件已发送成功！");
      router.push(`/posts/${data![0].id}`);
    } catch (err) {
      console.error("发送失败:", err);
      alert("发送失败，请检查 Supabase 配置！");
    } finally {
      setIsSending(false);
    }
  };

  // select 显示逻辑
  const selectValue = letterOptions.includes(title) ? title : "";

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 py-12 px-6 flex flex-col items-center">
      <h1 className="text-5xl font-bold text-gray-800 border-b-4 border-pink-300 pb-3 mb-6 text-center">
        ✍️ 写信给耶稣
      </h1>

      <p className="text-lg text-gray-600 mb-8 text-center max-w-3xl">
        请把你想对耶稣说的话，祷告事项与亲身见证写在下面。发送后即可分享给他人阅读。
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200 w-full max-w-4xl flex flex-col gap-6"
      >
        {/* 标题 + 下拉 */}
        <div className="relative flex justify-center items-center">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 12))}
            placeholder="信件标题"
            className="font-bold text-2xl text-gray-800 px-3 py-2 border-b-2 border-gray-400 focus:outline-none text-center w-64"
          />

          <select
            value={selectValue}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "") return;
              setTitle(v);
            }}
            className={`absolute right-0 top-1/2 -translate-y-1/2 appearance-none bg-transparent border-none focus:outline-none cursor-pointer
              ${selectValue === "" ? "text-black text-2xl w-8 text-center" : "text-black text-base w-auto px-2"}`}
            aria-label="标题选择"
          >
            <option value="">▼</option>
            {letterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 亲爱的耶稣： */}
        <div className="text-left">
          <input
            type="text"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value.slice(0, 10))}
            placeholder="亲爱的耶稣："
            className={`inline-block font-serif font-bold text-2xl text-gray-900 focus:outline-none px-1 ${
              greeting.trim() ? "" : "border-b border-gray-300"
            }`}
          />
        </div>

        <LinedTextarea
          value={bodyContent}
          onChange={(e) => setBodyContent(e.target.value)}
          disabled={isSending}
        />

        {/* 签名与日期 */}
        <div className="flex justify-end items-center gap-4 mt-2">
          <input
            type="text"
            value={signer}
            onChange={(e) => setSigner(e.target.value)}
            onFocus={() => signer === "写信人" && setSigner("")}
            onBlur={() => !signer && setSigner("写信人")}
            className="font-semibold text-lg bg-gray-50 px-3 py-2 rounded-lg focus:outline-none shadow-inner text-right"
            disabled={isSending}
            style={{ minWidth: "120px" }}
          />
          <span className="text-gray-500">{currentDate}</span>
        </div>

        {/* 发送按钮 */}
        <div className="flex justify-center mt-4">
          <button
            type="submit"
            disabled={isSending}
            className={`px-10 py-3 text-white font-semibold text-lg rounded-xl shadow-md transition-transform transform
              ${isSending ? "bg-red-300" : "bg-gradient-to-r from-red-400 to-red-600 hover:scale-105"}`}
          >
            {isSending ? "发送中..." : "发送信件"}
          </button>
        </div>
      </form>

      <div className="mt-6">
        <Link href="/posts" className="text-red-500 hover:text-red-700 font-semibold transition">
          返回信件列表
        </Link>
      </div>
    </div>
  );
}

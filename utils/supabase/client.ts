// utils/supabase/client.ts

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // 浏览器可能会显示这个错误，如果 .env.local 没有正确加载
  console.error('Supabase URL 或 Anon Key 未在 .env.local 中配置');
}

export const supabase = createClient(
  supabaseUrl as string,
  supabaseAnonKey as string
);
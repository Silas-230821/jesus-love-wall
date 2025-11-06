/** @type {import('next').NextConfig} */
const nextConfig = {
  // 在这里添加 images 配置
  images: {
    remotePatterns: [
      {
        protocol: 'https', // 必须是 https
        hostname: 'via.placeholder.com', // 添加这个域名
        port: '', // 端口号，通常为空
        pathname: '/**', // 允许该域名下的所有路径
      },
      // 如果您将来还需要其他域名，可以继续在这里添加
    ],
  },
};

export default nextConfig;
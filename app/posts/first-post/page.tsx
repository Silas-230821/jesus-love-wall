import Link from 'next/link'; 

export default function FirstPost() {
  return (
    <div>
      <h1>First Post</h1>
      <p>耶稣爱你</p>
      <h2>
        <Link href="/">
          返回首页
        </Link>
      </h2>
    </div>
  );
}
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>TESTING</h1>
      <br />
      <Link href="/posts">HALAMAN POSTINGAN</Link>
      <br />
      <Link href="/albums">HALAMAN ALBUM</Link>
    </>
  );
}

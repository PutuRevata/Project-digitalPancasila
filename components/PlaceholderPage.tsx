import Link from "next/link";

export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <main className="placeholder-page">
      <p className="eyebrow">PANCASILA DALAM BUDAYA</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <p className="coming-note">Konten halaman ini sedang disiapkan.</p>
      <div><Link className="button-outline" href="/">Kembali ke Beranda</Link></div>
    </main>
  );
}

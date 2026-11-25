import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="mb-3 text-2xl font-bold text-blue-600">
          {process.env.APP_NAME || "Sistem Akademik Mahasiswa"}
        </h1>
        <p className="mb-8 leading-relaxed text-slate-600">
          Modul 8: Pengenalan Next.js 16, Koneksi Database MySQL Laragon,
          Implementasi Login, Session Cookie, serta Proteksi Halaman dengan
          proxy.ts.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/register"
            className="rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700"
          >
            Registrasi Akun
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
          >
            Login Sistem
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg bg-slate-800 px-5 py-2.5 font-semibold text-white hover:bg-slate-900"
          >
            Akses Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

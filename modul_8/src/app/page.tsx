import Link from "next/link";
import { PageTransition } from "@/components/page-transition";

export default function HomePage() {
  return (
    <PageTransition>
      <main className="simple-shell">
        <div className="simple-wrap">
          <header className="simple-header">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="simple-brand"
              aria-label="Beranda portal akademik"
            >
              <span className="simple-brand-icon">A</span>
              <span>Portal Akademik</span>
            </Link>
          </header>

          <section className="glass-surface simple-card simple-home">
            <p className="simple-kicker">PORTAL MAHASISWA · MODUL 08</p>
            <h1 className="simple-heading">
              {process.env.APP_NAME || "Portal Akademik"}
            </h1>
            <p className="simple-description">
              Daftar atau masuk untuk melihat dashboard akademikmu.
            </p>
            <nav className="simple-actions" aria-label="Pilihan akses portal">
              <Link
                href="/register"
                transitionTypes={["nav-forward"]}
                className="simple-action"
              >
                Registrasi Akun <span>→</span>
              </Link>
              <Link
                href="/login"
                transitionTypes={["nav-forward"]}
                className="simple-action"
              >
                Login Sistem <span>→</span>
              </Link>
              <Link
                href="/dashboard"
                transitionTypes={["nav-forward"]}
                className="simple-action"
              >
                Akses Dashboard <span>→</span>
              </Link>
            </nav>
          </section>
          <p className="simple-caption">PORTAL AKADEMIK MAHASISWA</p>
        </div>
      </main>
    </PageTransition>
  );
}

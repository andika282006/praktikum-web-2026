"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/actions/auth";
import { PageTransition } from "@/components/page-transition";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    undefined,
  );

  return (
    <PageTransition>
      <main className="simple-shell">
        <div className="simple-wrap">
          <header className="simple-header">
            <Link href="/" transitionTypes={["nav-back"]} className="simple-brand">
              <span className="simple-brand-icon">A</span>
              <span>Portal Akademik</span>
            </Link>
            <Link href="/" transitionTypes={["nav-back"]} className="simple-text-link">
              Beranda
            </Link>
          </header>

          <section className="glass-surface simple-card simple-auth">
            <p className="simple-kicker">AKUN MAHASISWA</p>
            <h1 className="simple-heading">Registrasi Akun</h1>
            <p className="simple-description">
              Isi data berikut untuk membuat akun.
            </p>

            {state?.error && (
              <div role="alert" className="form-error">
                {state.error}
              </div>
            )}

            <form action={formAction} className="simple-form">
              <div className="simple-field">
                <label htmlFor="name">Nama Lengkap</label>
                <input
                  className="simple-input"
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Nama mahasiswa"
                />
              </div>
              <div className="simple-field">
                <label htmlFor="nim">NIM</label>
                <input
                  className="simple-input"
                  id="nim"
                  name="nim"
                  type="text"
                  required
                  autoComplete="off"
                  placeholder="Nomor Induk Mahasiswa"
                />
              </div>
              <div className="simple-field">
                <label htmlFor="email">Alamat Email</label>
                <input
                  className="simple-input"
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="nama@email.com"
                />
              </div>
              <div className="simple-field">
                <label htmlFor="password">Password (minimal 6 karakter)</label>
                <input
                  className="simple-input"
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Buat password"
                />
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="simple-submit"
              >
                {isPending ? "Menyimpan..." : "Daftar Sekarang"}
              </button>
            </form>

            <p className="simple-switch">
              Sudah punya akun?{" "}
              <Link
                href="/login"
                transitionTypes={["nav-back"]}
                className="simple-text-link"
              >
                Login
              </Link>
            </p>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}

// File: src/app/login/page.tsx
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/actions/auth";
import { PageTransition } from "@/components/page-transition";

export default function LoginPage() {
 const [state, formAction, isPending] = useActionState(loginAction, undefined);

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
           <h1 className="simple-heading">Login Sistem</h1>
           <p className="simple-description">
             Masuk untuk mengakses dashboard.
           </p>

           {state?.error && (
             <div role="alert" className="form-error">
               {state.error}
             </div>
           )}

           <form action={formAction} className="simple-form">
             <div className="simple-field">
               <label htmlFor="email">Alamat Email</label>
               <input
                 className="simple-input"
                 type="email"
                 id="email"
                 name="email"
                 required
                 autoComplete="email"
                 placeholder="nama@email.com"
               />
             </div>
             <div className="simple-field">
               <label htmlFor="password">Password</label>
               <input
                 className="simple-input"
                 type="password"
                 id="password"
                 name="password"
                 required
                 autoComplete="current-password"
                 placeholder="Masukkan password"
               />
             </div>
             <button
               type="submit"
               disabled={isPending}
               className="simple-submit"
             >
               {isPending ? "Memverifikasi..." : "Masuk"}
             </button>
           </form>

           <p className="simple-switch">
             Belum punya akun?{" "}
             <Link
               href="/register"
               transitionTypes={["nav-forward"]}
               className="simple-text-link"
             >
               Registrasi
             </Link>
           </p>
         </section>
       </div>
     </main>
   </PageTransition>
 );
}

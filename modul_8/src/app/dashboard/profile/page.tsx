import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { PageTransition } from "@/components/page-transition";

export const instant = false;

type ProfileSession = {
  name: string;
  nim?: string | null;
  email: string;
  role: string;
};

function isProfileSession(value: unknown): value is ProfileSession {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "role" in value &&
    typeof value.role === "string" &&
    (!("nim" in value) || typeof value.nim === "string" || value.nim === null)
  );
}

export default async function ProfilePage() {
  const sessionCookie = (await cookies()).get("praktikum_session");
  if (!sessionCookie) {
    redirect("/login");
  }

  let sessionValue: unknown;
  try {
    sessionValue = JSON.parse(sessionCookie.value);
  } catch (error) {
    if (error instanceof SyntaxError) {
      redirect("/login");
    }
    throw error;
  }

  if (!isProfileSession(sessionValue)) {
    redirect("/login");
  }

  return (
    <PageTransition>
      <main className="simple-shell">
        <div className="simple-wrap simple-dashboard-wrap">
          <header className="glass-surface simple-header simple-header-panel">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="simple-brand"
            >
              <span className="simple-brand-icon">A</span>
              <span>Portal Akademik</span>
            </Link>
            <div className="simple-controls">
              <Link
                href="/dashboard"
                transitionTypes={["nav-back"]}
                className="simple-text-link"
              >
                Dashboard
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="simple-small-button">
                  Keluar
                </button>
              </form>
            </div>
          </header>

          <section className="glass-surface simple-card simple-dashboard-card">
            <p className="simple-kicker">PROFIL MAHASISWA</p>
            <h1 className="simple-heading">Informasi Profil</h1>
            <div className="simple-info-list">
              <div className="simple-info-row">
                <span>Nama Lengkap</span>
                <strong>{sessionValue.name}</strong>
              </div>
              <div className="simple-info-row">
                <span>NIM</span>
                <strong>{sessionValue.nim || "Belum diisi"}</strong>
              </div>
              <div className="simple-info-row">
                <span>Email</span>
                <strong>{sessionValue.email}</strong>
              </div>
              <div className="simple-info-row">
                <span>Hak Akses</span>
                <strong>{sessionValue.role}</strong>
              </div>
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}

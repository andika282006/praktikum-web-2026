import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { PageTransition } from "@/components/page-transition";

export const instant = false;

type DashboardSession = {
  id: number;
  name: string;
  email: string;
  role: string;
  loginAt: string;
};

function isDashboardSession(value: unknown): value is DashboardSession {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "role" in value &&
    typeof value.role === "string" &&
    "loginAt" in value &&
    typeof value.loginAt === "string" &&
    !Number.isNaN(Date.parse(value.loginAt))
  );
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) {
    redirect("/login");
  }

  let sessionValue: unknown;
  try {
    sessionValue = JSON.parse(sessionCookie.value);
  } catch (error) {
    if (error instanceof SyntaxError) {
      redirect("/");
    }
    throw error;
  }

  if (!isDashboardSession(sessionValue)) {
    redirect("/");
  }

  const loginTime = new Date(sessionValue.loginAt).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
  });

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
                href="/dashboard/profile"
                transitionTypes={["nav-forward"]}
                className="simple-text-link"
              >
                Profil
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="simple-small-button">
                  Keluar
                </button>
              </form>
            </div>
          </header>

          <section className="glass-surface simple-card simple-dashboard-card">
            <p className="simple-kicker">DASHBOARD</p>
            <h1 className="simple-heading">
              Selamat datang, {sessionValue.name}
            </h1>
            <p className="simple-description">
              Informasi akun dan sesi aktifmu.
            </p>

            <div className="simple-info-list">
              <div className="simple-info-row">
                <span>ID Pengguna</span>
                <strong>#{sessionValue.id}</strong>
              </div>
              <div className="simple-info-row">
                <span>Nama Lengkap</span>
                <strong>{sessionValue.name}</strong>
              </div>
              <div className="simple-info-row">
                <span>Email</span>
                <strong>{sessionValue.email}</strong>
              </div>
              <div className="simple-info-row">
                <span>Hak Akses</span>
                <strong>{sessionValue.role}</strong>
              </div>
              <div className="simple-info-row">
                <span>Waktu Login</span>
                <strong>{loginTime}</strong>
              </div>
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}

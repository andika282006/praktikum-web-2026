import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "@/actions/auth";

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
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              HALAMAN TERPROTEKSI (MYSQL LARAGON SESSION)
            </span>
            <h1 className="text-2xl font-bold text-slate-800">
              Selamat Datang, {sessionValue.name}
            </h1>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Keluar (Logout)
            </button>
          </form>
        </div>

        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <h2 className="mb-3 text-base font-bold text-slate-800">
            Informasi Sesi Aktif:
          </h2>
          <p>
            <strong>ID Pengguna (MySQL):</strong> #{sessionValue.id}
          </p>
          <p>
            <strong>Nama Lengkap:</strong> {sessionValue.name}
          </p>
          <p>
            <strong>Email Terdaftar:</strong> {sessionValue.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {sessionValue.role}
          </p>
          <p>
            <strong>Waktu Login:</strong> {loginTime}
          </p>
        </div>
      </div>
    </main>
  );
}

"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

type ActionState = {
  error?: string;
};

export async function registerAction(
  _previousState: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const nameValue = formData.get("name");
  const nimValue = formData.get("nim");
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");

  if (
    typeof nameValue !== "string" ||
    typeof nimValue !== "string" ||
    typeof emailValue !== "string" ||
    typeof passwordValue !== "string" ||
    !nameValue.trim() ||
    !nimValue.trim() ||
    !emailValue.trim() ||
    !passwordValue
  ) {
    return { error: "Semua kolom wajib diisi!" };
  }

  const name = nameValue.trim();
  const nim = nimValue.trim();
  const email = emailValue.trim().toLowerCase();
  const password = passwordValue;

  if (password.length < 6) {
    return { error: "Password minimal 6 karakter!" };
  }

  const existingUser = await prisma.orm.User.where({ email }).first();
  if (existingUser) {
    return { error: "Email sudah terdaftar! Silakan gunakan email lain." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await prisma.orm.User.create({
    nim,
    name,
    email,
    password: hashedPassword,
  });

  redirect("/login");
}

export async function loginAction(
  _previousState: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");

  if (
    typeof emailValue !== "string" ||
    typeof passwordValue !== "string" ||
    !emailValue.trim() ||
    !passwordValue
  ) {
    return { error: "Email dan password wajib diisi!" };
  }

  const email = emailValue.trim().toLowerCase();
  const user = await prisma.orm.User.where({ email }).first();
  if (!user) {
    return { error: "Email tidak ditemukan dalam sistem!" };
  }

  if (!user.password) {
    return { error: "Akun ini belum memiliki password. Silakan daftar akun baru." };
  }

  const isMatch = await bcrypt.compare(passwordValue, user.password);
  if (!isMatch) {
    return { error: "Password yang Anda masukkan salah!" };
  }

  const sessionPayload = JSON.stringify({
    id: user.id,
    name: user.name ?? "Mahasiswa",
    nim: user.nim,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString(),
  });
  const cookieStore = await cookies();

  cookieStore.set("praktikum_session", sessionPayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("praktikum_session");
  redirect("/login");
}

"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { getAdminPassword } from "@/lib/env"

const COOKIE_NAME = "admin_session"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7일

export async function loginAction(prevState: { error: string }, formData: FormData) {
  const password = formData.get("password") as string

  if (!password) {
    return { error: "비밀번호를 입력해주세요." }
  }

  const adminPassword = getAdminPassword()

  if (password !== adminPassword) {
    return { error: "비밀번호가 올바르지 않습니다." }
  }

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  })

  redirect("/admin")
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  redirect("/admin/login")
}

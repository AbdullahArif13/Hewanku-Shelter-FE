"use server";

import request, { handleAxiosError } from "@/utils/baseRequest";

export async function login({ body }) {
  try {
    const res = await request.post("/pengguna/auth/login", body);
    return res.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function logout() {
  // Karena tidak ada token/cookie yang disimpan, logout cukup noop.
  // Jika backend punya endpoint logout (mis: invalidate session), kamu bisa panggil di sini.
  return { success: true };
}

export async function register({ body }) {
  try {
    const res = await request.post("/pengguna/auth/register", body);
    return res.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function forgotPassword({ body }) {
  try {
    const res = await request.post("/pengguna/auth/forgot", body);
    return res.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function verifyOTP({ body }) {
  try {
    const res = await request.post("/pengguna/auth/verify", body);
    return res.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function changePass({ body }) {
  try {
    const res = await request.post("/pengguna/auth/change", body);
    return res.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

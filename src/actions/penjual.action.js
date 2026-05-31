"use server";

import request, { handleAxiosError } from "@/utils/baseRequest";

export async function getSellerOrders() {
  try {
    const response = await request.get("/pesanan/pengguna/view");
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function createSellerOrder({ id, body }) {
  try {
    const response = await request.post(`/pesanan/${id}/create`, body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function fillSellerForm({ id, body }) {
  try {
    const response = await request.post(`/pesanan/${id}/fill`, body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function viewSellerReview() {
  try {
    const response = await request.get("/ulasan/1");
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

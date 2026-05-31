"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { getSellerOrders } from "@/actions/penjual.action";

const normalizeOrders = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.details?.data)) return payload.details.data;
  if (Array.isArray(payload.details?.payload)) return payload.details.payload;
  return [];
};

export function useGetSellerOrders() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["sellerOrders"],
    queryFn: getSellerOrders,
    retry: false,
    staleTime: 300000,
    cacheTime: 300000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    onError: () => {
      toast.error("Gagal memuat data penjual dari backend.");
    },
  });

  const orders = useMemo(() => normalizeOrders(data), [data]);

  return {
    orders,
    isLoading,
    isError,
  };
}

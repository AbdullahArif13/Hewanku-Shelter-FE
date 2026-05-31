"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Column,
  Container,
  Row,
  Text,
  SizedBox,
} from "@/components/shared/custom_widget";
import { useGetSellerOrders } from "@/hooks/penjual.hooks";
import { ChevronLeft, ChevronRight, Check, X } from "lucide-react";

export default function TableFormStatus() {
  const [currentPage, setCurrentPage] = useState(1);
  const postPerPage = 4;
  const { orders, isLoading } = useGetSellerOrders();

  const mappedOrders = useMemo(
    () =>
      orders.map((item, index) => ({
        id: item?.id || item?._id || index,
        animalImage:
          item?.hewan?.gambar || item?.animalImage || "/images/placeholder_animal.png",
        animalName:
          item?.hewan?.nama || item?.animalName || item?.orderName || "Hewan",
        animalBreed:
          item?.hewan?.jenis || item?.animalBreed || item?.breed || "-",
        pdf: item?.formUrl || item?.pdf || item?.dokumen || "-",
        timeInText:
          item?.tanggalMasuk || item?.createdAt || item?.updatedAt || item?.tanggal || "-",
        userName:
          item?.pengguna?.nama || item?.userName || item?.customerName || "Pengguna",
        userAvatar:
          item?.pengguna?.avatar || item?.userAvatar || "/images/avatar_placeholder.png",
      })),
    [orders]
  );

  const totalPosts = mappedOrders.length;
  const totalPages = Math.ceil(totalPosts / postPerPage);

  const endIndex = currentPage * postPerPage;
  const startIndex = endIndex - postPerPage;
  const currentPosts = mappedOrders.slice(startIndex, endIndex);

  const paginate = (page) => setCurrentPage(page);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  if (isLoading) {
    return <div className="text-center py-12">Memuat data form penjual...</div>;
  }

  if (mappedOrders.length === 0) {
    return <div className="text-center py-12">Belum ada data form penjual.</div>;
  }

  return (
    <>
      <Container className="w-full border-gray-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1.6fr_0.8fr_0.8fr_0.9fr_0.5fr_0.5fr] px-6 py-4 border-b border-[#6C7AA0] text-sm font-semibold text-gray-900">
          <div>Daftar Hewan</div>
          <div>Lihat Form</div>
          <div>Waktu Masuk</div>
          <div>User</div>
          <div>Setuju</div>
          <div>Tolak</div>
        </div>

        <div className="divide-y">
          {currentPosts.map((item) => (
            <div
              key={item.id}
              className="my-4 grid grid-cols-[1.6fr_0.8fr_0.8fr_0.9fr_0.5fr_0.5fr] px-6 py-3 items-center bg-white rounded-4xl"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={item.animalImage}
                    alt={item.animalName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs text-gray-900 leading-5 truncate">
                    {item.animalName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {item.animalBreed}
                  </p>
                </div>
              </div>

              <div className="text-xs text-gray-900">{item.pdf}</div>

              <div className="text-xs text-gray-900">{item.timeInText}</div>

              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={item.userAvatar}
                    alt={item.userName}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-gray-900 truncate">
                  {item.userName}
                </p>
              </div>

              <button className="cursor-pointer">
                <Check color="#000000" />
              </button>
              <button className="cursor-pointer">
                <X color="#000000" />
              </button>
            </div>
          ))}
        </div>
      </Container>
      <Row className="gap-x-2 my-4" mainAxisAlignment="between">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center gap-1 px-4 py-2 rounded-md border text-xs font-medium transition-colors
            ${
              currentPage === 1
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-300 text-gray-500 cursor-pointer bg-white hover:bg-gray-50"
            }`}
        >
          <ChevronLeft size={16} />
          Prev
        </button>

        <div className="flex items-center gap-x-2 mx-2">
          {pageNumbers.map((number) => (
            <button
              key={number}
              onClick={() => paginate(number)}
              className={`w-8 h-8 flex items-center justify-center rounded-md text-xs font-semibold transition-all cursor-pointer
                ${
                  currentPage === number
                    ? "bg-orange-500 text-white border-none shadow-sm"
                    : "bg-white text-gray-500 border border-gray-300 hover:bg-gray-50"
                }`}
            >
              {number}
            </button>
          ))}
        </div>

        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center gap-1 px-4 py-2 rounded-md border text-xs font-medium transition-colors
            ${
              currentPage === totalPages
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-300 text-gray-500 cursor-pointer bg-white hover:bg-gray-50"
            }`}
        >
          Next
          <ChevronRight size={16} />
        </button>
      </Row>
    </>
  );
}

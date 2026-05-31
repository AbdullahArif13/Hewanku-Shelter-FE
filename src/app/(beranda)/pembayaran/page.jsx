"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Column,
  Container,
  Row,
  Text,
} from "@/components/shared/custom_widget";
import { useGetSellerOrders } from "@/hooks/penjual.hooks";
import { ImageAssets } from "@/common/constant/assets";
import { formatRupiah } from "@/utils/helper";
import { ChevronLeft, ChevronRight } from "lucide-react";

const paymentLogoMap = {
  qris: ImageAssets.qrisLogo,
  mandiri: ImageAssets.mandiriLogo,
  gopay: ImageAssets.gopayLogo,
  dana: ImageAssets.danaLogo,
};

export default function PembayaranPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const postPerPage = 6;
  const { orders, isLoading } = useGetSellerOrders();

  const mappedOrders = useMemo(
    () =>
      orders.map((item, index) => ({
        id: item?.id || item?._id || index,
        animalImage:
          item?.hewan?.gambar || item?.animalImage || ImageAssets.placeholderAnimal,
        animalName:
          item?.hewan?.nama || item?.animalName || item?.orderName || "Hewan",
        animalBreed:
          item?.hewan?.jenis || item?.animalBreed || item?.breed || "-",
        price: Number(item?.harga || item?.price || 0),
        paymentMethod:
          item?.metodePembayaran || item?.paymentMethod || "qris",
        userName:
          item?.pengguna?.nama || item?.userName || item?.customerName || "Pengguna",
        userAvatar:
          item?.pengguna?.avatar || item?.userAvatar || ImageAssets.avatarPlaceholder,
        timeInText:
          item?.tanggalMasuk || item?.createdAt || item?.updatedAt || item?.tanggal || "-",
      })),
    [orders]
  );

  const totalPosts = mappedOrders.length;
  const totalPages = Math.ceil(totalPosts / postPerPage);

  const endIndex = currentPage * postPerPage;
  const startIndex = endIndex - postPerPage;
  const currentPosts = mappedOrders.slice(startIndex, endIndex);

  const paginate = (page) => setCurrentPage(page);

  if (isLoading) {
    return <div className="text-center py-12">Memuat data pembayaran...</div>;
  }

  if (mappedOrders.length === 0) {
    return <div className="text-center py-12">Belum ada data pembayaran.</div>;
  }

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  return (
    <Column crossAxisAlignment="start" className="w-full p-6">
      <Text className="font-semibold text-xl mb-4">Pembayaran</Text>

      <Container className="w-full border-gray-200 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1.6fr_0.8fr_0.8fr_0.9fr_0.9fr] px-6 py-4 border-b-2 border-[#6C7AA0] text-sm font-semibold text-gray-900">
          <div>Daftar Hewan</div>
          <div>Harga</div>
          <div>Pembayaran</div>
          <div>User</div>
          <div>Waktu Masuk</div>
        </div>

        {/* Rows */}
        <div className="divide-y">
          {currentPosts.map((item) => (
            <div
              key={item.id}
              className="my-4 grid grid-cols-[1.6fr_0.8fr_0.8fr_0.9fr_0.9fr] px-6 py-2 items-center bg-white rounded-4xl"
            >
              {/* Daftar Hewan */}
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

              {/* Harga */}
              <div className="text-xs text-gray-900">
                {formatRupiah(item.price)}
              </div>

              {/* Pembayaran */}
              <div className="flex items-center">
                <Image
                  src={paymentLogoMap[item.paymentMethod] || ImageAssets.qrisLogo}
                  alt={item.paymentMethod || "pembayaran"}
                  width={item.paymentMethod == "qris" ? 40 : 50}
                  height={item.paymentMethod == "qris" ? 40 : 50}
                  className="object-contain"
                />
              </div>

              {/* User */}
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

              {/* Waktu */}
              <div className="text-xs text-gray-900">{item.timeInText}</div>
            </div>
          ))}
        </div>
      </Container>

      {/* PAGINATION (tetap pakai widget kamu) */}
      <Row className="gap-x-2" mainAxisAlignment="between">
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
    </Column>
  );
}

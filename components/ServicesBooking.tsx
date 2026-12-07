"use client";

import { useSearchParams } from "next/navigation";
import BookingForm from "./BookingForm";

export default function ServicesBooking() {
  const searchParams = useSearchParams();
  return <BookingForm initialService={searchParams.get("service") ?? ""} />;
}
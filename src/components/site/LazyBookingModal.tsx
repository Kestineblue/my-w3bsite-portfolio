import { lazy } from "react";

const loadBookingModal = () => import("./BookingModal");

export const LazyBookingModal = lazy(() => loadBookingModal().then((module) => ({ default: module.BookingModal })));

/** Warm the enquiry form code so opening it feels instant. */
export function preloadBookingModal() {
  void loadBookingModal();
}

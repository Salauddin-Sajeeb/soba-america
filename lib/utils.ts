import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateRequisitionCode() {
  const prefix = "REQ";
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}${timestamp}${random}`;
}

export function formatEventDate2(date: string) {
  const d = new Date(date);

  // Format: DD-Mon-YYYY at HH:mm
  const formattedDate = d
    .toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour12: false,
    })
    .replace(",", " at");

  return formattedDate;
}

export function formatEventDate(date: string) {
  const d = new Date(date);

  // Format: DD-Mon-YYYY at HH:mm
  const formattedDate = d
    .toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(",", " at");

  return formattedDate;
}

export function formatDuration(startDate: string) {
  const start = new Date(startDate);
  const now = new Date();
  const diff = now.getTime() - start.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    fullDuration: `${days} days, ${hours} hours ${minutes} minutes ${seconds} seconds`,
    liveDuration: `Live duration: ${hours} hours`,
  };
}

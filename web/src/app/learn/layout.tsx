import type { Metadata } from "next";
import { ToastProvider } from "@/components/learner/kit";

export const metadata: Metadata = { title: "Proshikhon | Learner Web" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}

import type { Metadata } from "next";
import LoginForm from "./_components/LoginForm";

export const metadata: Metadata = {
  title: "Admin login — S-Sense Media",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#FFF4DE] px-5 py-12">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots absolute inset-0 opacity-50"
      />
      <LoginForm />
    </main>
  );
}

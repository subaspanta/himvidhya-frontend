import { Suspense } from "react";
import { Footer } from "@/features/landing";
import { Navbar } from "@/components/navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0c1210] flex flex-col">
      <Suspense
        fallback={
          <div className="h-16 w-full border-b border-white/10" />
        }
      >
        <Navbar
          className="mx-auto h-16 w-full px-4 sm:px-6 lg:px-10"
          variant="landing"
        />
      </Suspense>
      {children}
      <Footer variant="landing" className="p-4 md:p-6 lg:p-8" />
    </div>
  );
}

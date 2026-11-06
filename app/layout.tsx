import type { Metadata } from "next";
import ToasterProvider from "@/providers/toaster-provider";
import { AuthInitializer } from "@/features/auth/components/AuthInitializer";
import { AuthSessionBoundary } from "@/features/auth/components/AuthSessionBoundary";
import "./globals.css";
import RootProvider from "@/providers/root-provider";
import { AuthQueryModalHost } from "@/features/auth/components/AuthQueryModalHost";

export const metadata: Metadata = {
  title: "HimVidhya | Classroom operations, kept clear",
  description:
    "Manage class enrollment, announcements, deadlines, and attendance in one clear workspace for teachers and students.",
  icons: {
    icon: "/Logo.svg",
  },
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RootProvider>
          <AuthInitializer />
          <AuthSessionBoundary />
          {children}
          <AuthQueryModalHost />
          <div id="modal-root"></div>
        </RootProvider>
        <ToasterProvider />
      </body>
    </html>
  );
}

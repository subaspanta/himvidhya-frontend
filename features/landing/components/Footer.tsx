import React from "react";
import Link from "next/link";
import { AppLogo } from "@/features/landing/components/AppLogo";
import { cn } from "@/shared/utils";
import { getNavbarTheme } from "@/components/navbar/navbar.theme";

export const Footer: React.FC<{
  className?: string;
  variant?: "landing" | "dashboard";
}> = ({ className, variant = "dashboard" }) => {
  const theme = getNavbarTheme(variant);

  return (
    <footer className={cn("w-full px-0 py-6 md:py-8", theme.nav, className)}>
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between gap-4 md:gap-6 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-muted-foreground">
          <AppLogo
            size="lg"
            variant={variant === "landing" ? "landing" : "dashboard"}
          />
          <div className="text-[13px]">
            © 2026 HimVidhya. Classroom operations, kept clear.
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-6 mt-2 md:mt-0">
          <Link
            href={variant === "landing" ? "/#product" : "/help"}
            className={cn(
              "text-sm transition",
              variant === "landing"
                ? "text-slate-300 hover:text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {variant === "landing" ? "Product" : "Help Center"}
          </Link>
          <Link
            href={variant === "landing" ? "/#for-teachers" : "/privacy"}
            className={cn(
              "text-sm transition",
              variant === "landing"
                ? "text-slate-300 hover:text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {variant === "landing" ? "For teachers" : "Privacy Policy"}
          </Link>
          <Link
            href={variant === "landing" ? "/#for-students" : "/terms"}
            className={cn(
              "text-sm transition",
              variant === "landing"
                ? "text-slate-300 hover:text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {variant === "landing" ? "For students" : "Terms of Service"}
          </Link>
          <Link
            href={variant === "landing" ? "/login" : "/feedback"}
            className={cn(
              "text-sm transition",
              variant === "landing"
                ? "text-slate-300 hover:text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {variant === "landing" ? "Sign in" : "Feedback"}
          </Link>
        </div>
      </div>
    </footer>
  );
};

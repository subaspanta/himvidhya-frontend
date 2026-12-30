"use client";

import Link from "next/link";
import { NavbarLogo } from "../NavbarLogo";
import { NavbarUserDropdown } from "../NavbarUserDropdown";
import { AuthenticatedProps, NavbarBaseProps } from "../navbar.types";
import { AuthButtons } from "./AuthButtons";

type Props = {
  isLoggedIn: boolean;
  variant: NavbarBaseProps["variant"];
  userDropdownProps: AuthenticatedProps | null;
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

export const LandingNavbarContent: React.FC<Props> = ({
  isLoggedIn,
  variant,
  userDropdownProps,
  onLoginClick,
  onRegisterClick,
}) => {
  return (
    <div className="flex items-center justify-between w-full">
      <NavbarLogo isLoggedIn={isLoggedIn} variant={variant} />

      <div className="flex items-center gap-5 lg:gap-8">
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/#product"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Product
          </Link>
          <Link
            href="/#for-teachers"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            For teachers
          </Link>
          <Link
            href="/#for-students"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            For students
          </Link>
        </div>
        {!isLoggedIn && (
          <AuthButtons
            onLoginClick={onLoginClick}
            onRegisterClick={onRegisterClick}
          />
        )}
        {userDropdownProps && <NavbarUserDropdown {...userDropdownProps} />}
      </div>
    </div>
  );
};

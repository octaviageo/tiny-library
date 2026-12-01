"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type CategoryNavLinkProps = {
  href: string;
  children: React.ReactNode;
  exact?: boolean;
};

export default function CategoryNavLink({
  href,
  children,
  exact = false,
}: CategoryNavLinkProps) {
  const pathname = usePathname();

  const isActive = exact
    ? pathname === href
    : pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      //Old className for reference with button-like styling
            // className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition duration-300 ${
            //   isActive
            //     ? "border-black bg-black text-white"
            //     : "border-gray-300 bg-white text-black hover:border-black hover:bg-black hover:text-white"
            // }`}
      className={`px-3 py-1.5 md:px-8 md:${
        isActive
      ? "font-semibold underline underline-offset-4 decoration-[#F77429] text-[#F77429]"
      : "text-black-800 transition duration-300 hover:text-black-600 hover:underline hover:decoration-[#F77429] hover:text-[#F77429] hover:underline-offset-4"
      }`}
    >
      {children}
    </Link>
  );
}
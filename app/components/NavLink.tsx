"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({href, children, matchPrefix}: {href: string, children: React.ReactNode, matchPrefix?: boolean}) {
    const pathname = usePathname();
    const isActive = matchPrefix
  ? pathname === href || pathname.startsWith(`${href}/`)
  : pathname === href;

    return (
        <Link href={href} className={
    isActive
      ? "font-semibold underline underline-offset-4 decoration-[#F77429] text-[#F77429]"
      : "text-black-800 transition duration-300 hover:text-black-600 hover:underline hover:decoration-[#F77429] hover:text-[#F77429] hover:underline-offset-4"
  }>
            {children}
        </Link>
    );
}


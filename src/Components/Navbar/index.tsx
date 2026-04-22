"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger + close icons
import Image from "next/image";
import Logo from "../../../public/Royal_logo_blue.png";
import { useUser } from "@/hooks/useUser";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, refetchUser } = useUser();
  const [role, setRole] = useState<"designer" | "merchant" | "">("");

  useEffect(() => {
    refetchUser();
  }, [pathname, refetchUser]);

  useEffect(() => {
    if (user?.role === "designer" || user?.role === "merchant") {
      setRole(user.role);
    } else {
      setRole("");
    }
  }, [user]);

  let navItems = [
    { label: "Home", href: "/" },
    { label: "Help", href: "/help" },
  ];

  let navMobileItems = [
    { label: "Home", href: "/" },
    { label: "Help", href: "/help" },
  ];

  const HomeRef = ["/royal-dashboard","/merchant/royal-dashboard"]
  const Home = ["/", "/merchant"]

  switch (role) {
    case "designer":
      navItems = [
        { label: "Home", href: "/" },
        { label: "View Royalties", href: "/view-royalities" },
        { label: "Withdraw funds", href: "/withdraw-funds" },
        { label: "Help", href: "/help" },
      ];

      navMobileItems = [
        { label: "Royal Dashboard", href: "/royal-dashboard" },
        ...navItems,
      ];
      break;

    case "merchant":
      navItems = [
        { label: "Home", href: "/merchant" },
        { label: "Help", href: "/help" },
      ];
      navMobileItems = navItems;
      break;

    default:
      navItems = [
        { label: "Home", href: "/" },
        { label: "Help", href: "/help" },
      ];
      navMobileItems = navItems;
      break;
  }

  return (
    <nav className="w-full sticky top-0 z-10 bg-secondary">
      {/* Desktop Navbar */}
      <div className="mx-auto sm:max-w-[95%] flex items-center justify-between px-4  py-2 md:py-2">
        {/* Left side links (desktop) */}
        {/* <div className="hidden md:flex items-center gap-8 text-[20px] text-black"> */}
        <div className="flex items-center whitespace-nowrap gap-2 md:gap-8 text-[12px] md:text-[20px] text-black">
          {navItems.map((item) => {
            const isActive = (pathname === item.href) || (Home.includes(item.href) && HomeRef.includes(pathname));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 transition-colors ${
                  isActive ? "font-bold" : "font-semibold"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive
                      ? "bg-[#0000D0]" // active = blue dot
                      : "border border-black bg-transparent" // inactive = hollow dot
                  }`}
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Brand (always visible) */}
        <div className="font-bold text-black">
          <Link
            href={
              role === "designer"
                ? "/royal-dashboard"
                : role === "merchant"
                ? "/merchant/royal-dashboard"
                : "/"
            }
          >
            <Image src={Logo} alt="Logo" width={25}  height={25}priority />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        {/* <button
          className="md:hidden p-2 text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button> */}
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col space-y-3 px-4 pb-4 text-sm">
          {navMobileItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)} // close menu on click
                className={`flex items-center gap-2 transition-colors ${
                  isActive ? "text-black font-bold" : "text-black font-semibold"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive
                      ? "bg-[#0000D0]"
                      : "border border-black bg-transparent"
                  }`}
                />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}

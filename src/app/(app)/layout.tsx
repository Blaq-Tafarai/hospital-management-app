"use client";

import { useSidebar } from "../../context/SidebarContext";
import AppHeader from "../../components/layouts/AppHeader";
import { Sidebar } from "../../components/layouts/Sidebar";
import Backdrop from "../../components/layouts/Backdrop";
import ThemeCustomizer from "../../components/theme/ThemeCustomizer";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  // const pathname = usePathname();
  // const authPaths = ['/login', '/forgot-password', '/verify-otp', '/update-password'];
  // const isAuth = authPaths.includes(pathname);

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";


  //   if (isAuth) {
  //   return <div className="min-h-screen flex items-center justify-center bg-background">{children}</div>;
  // }

  return (
    <div className="min-h-screen xl:flex">
      {/* Sidebar and Backdrop */}
      <Sidebar />
      <Backdrop />
      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
      >
        {/* Header */}
        <AppHeader />
        {/* Page Content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-8">{children}</div>
      </div>
      {/* Theme Customizer */}
      <ThemeCustomizer />
    </div>
  );
}

export { AdminLayout as Layout };

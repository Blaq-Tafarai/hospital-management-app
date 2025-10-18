"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../../context/SidebarContext";
import { X, Grid3X3, Calendar, User, List, Table, FileText, PieChart, Box, Zap, MoreHorizontal, ChevronDown, DollarSign, Home, BarChart, Bed, Users, Dot, Circle } from "lucide-react";
import SidebarWidget from "./SidebarWidget";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

// Core Hotel Management
const coreItems: NavItem[] = [
  {
    icon: <Grid3X3 />,
    name: "Dashboard",
    subItems: [
      { name: "Admin Dashboard", path: "/" },
      { name: "Receiptionist Dashboard", path: "/receptionist" },
      { name: "Housekeeping Dashboard", path: "/housekeeper-dashboard" },
    ]
  },
  {
    icon: <Calendar />,
    name: "Reservation",
    path: "/reservation",
  },
  {
    icon: <Bed />,
    name: "Rooms",
    path: "/rooms",
  },
  {
    icon: <Calendar />,
    name: "Calendar",
    path: "/calendar",
  },
];

// Operations & Services
const operationsItems: NavItem[] = [
  {
    icon: <User />,
    name: "Concierge",
    path: "/concierge",
  },
  {
    icon: <Home />,
    name: "House Keeping",
    path: "/house-keeping",
  },
  {
    icon: <Box />,
    name: "Inventory",
    path: "/inventory",
  },
];

// Financial Management
const financialItems: NavItem[] = [
  {
    icon: <DollarSign />,
    name: "Financials",
    subItems: [
      { name: "Expenses", path: "/expenses" },
      { name: "Invoice", path: "/invoice" },
    ],
  },
];

// Administration
const adminItems: NavItem[] = [
  {
    icon: <Users />,
    name: "Users",
    path: "/users",
  },
  {
    icon: <List />,
    name: "User Logs",
    path: "/user-logs",
  },
];

// Analytics & Reports
const analyticsItems: NavItem[] = [
  {
    icon: <BarChart />,
    name: "Reports",
    path: "/reports",
  },
  {
    icon: <Circle />,
    name: "Notifications",
    path: "/notifications",
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, setIsMobileOpen } = useSidebar();
  const pathname = usePathname();

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "core" | "operations" | "financial" | "admin" | "analytics" | "others"
  ) => (
    <ul className="space-y-2">
      {navItems.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 border-primary text-sm font-medium transition-all duration-200 hover:bg-background group ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "bg-primary/10 text-primary border-primary border-r-4"
                  : "text-muted-foreground border-transparent"
              } ${
                !isExpanded && !isHovered
                  ? "lg:justify-center lg:px-2"
                  : "justify-start"
              }`}
            >
              <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <>
                  <span className="flex-grow text-left truncate">{nav.name}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 flex-shrink-0 ${
                      openSubmenu?.type === menuType &&
                      openSubmenu?.index === index
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </>
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                href={nav.path}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-background group ${
                  isActive(nav.path) 
                    ? "bg-primary/10 text-primary border-primary border-r-4" 
                    : "text-muted-foreground border-transparent"
                } ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center lg:px-2"
                    : "justify-start"
                }`}
              >
                <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="truncate">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300 ease-out"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <div className="pb-2">
                <ul className="space-y-0.5 bg-muted border border-border ml-8">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        href={subItem.path}
                        className={`flex items-center gap-3 py-2 px-3 text-sm transition-all duration-200 group ${
                          isActive(subItem.path)
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-background"
                        }`}
                      >
                        {/* Icon for submenu items */}
                        <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
                          <Circle className="w-2 h-2" />
                        </span>
                        <span className="truncate">{subItem.name}</span>
                        {/* Optional: Pro badge or new badge */}
                        {subItem.pro && (
                          <span className="bg-primary text-primary-foreground px-1.5 py-0.5 rounded text-xs font-medium">
                            Pro
                          </span>
                        )}
                        {subItem.new && (
                          <span className="bg-green-500 text-white px-1.5 py-0.5 rounded text-xs font-medium">
                            New
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "core" | "operations" | "financial" | "admin" | "analytics" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  useEffect(() => {
    // Check if the current path matches any submenu item
    let submenuMatched = false;
    const menuTypes = ["core", "operations", "financial", "admin", "analytics", "others"] as const;
    
    menuTypes.forEach((menuType) => {
      const items = 
        menuType === "core" ? coreItems :
        menuType === "operations" ? operationsItems :
        menuType === "financial" ? financialItems :
        menuType === "admin" ? adminItems :
        menuType === "analytics" ? analyticsItems :
        
        [];
    });

    // If no submenu item matches, close the open submenu
    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [pathname, isActive]);

  useEffect(() => {
    // Set the height of the submenu items when the submenu is opened
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "core" | "operations" | "financial" | "admin" | "analytics" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderSection = (title: string, items: NavItem[], type: "core" | "operations" | "financial" | "admin" | "analytics" | "others") => (
    <div>
      <div
        className={`mb-4 px-3 ${
          !isExpanded && !isHovered
            ? "lg:flex lg:justify-center"
            : "flex justify-start"
        }`}
      >
        {isExpanded || isHovered || isMobileOpen ? (
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </h2>
        ) : (
          <div className="w-6 h-px bg-border"></div>
        )}
      </div>
      {renderMenuItems(items, type)}
    </div>
  );

  return (
    <aside
      className={`fixed top-0 left-0 h-screen border-r transition-all duration-300 ease-in-out z-50 bg-card ${
        isExpanded || isMobileOpen
          ? "xl:w-[290px] lg:w-[250px] md:w-[220px] w-[290px]"
          : isHovered
          ? "xl:w-[290px] lg:w-[250px] md:w-[220px] w-[290px]"
          : "xl:w-[90px] lg:w-[80px] md:w-[70px] w-[90px]"
      }
      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0 backdrop-blur-xl`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div
          className={`flex items-center px-6 py-4 ${
            !isExpanded && !isHovered ? "lg:justify-center lg:px-4" : "justify-start"
          }`}
        >
          <Link 
            href="/" 
            className="flex items-center gap-3 text-xl font-bold transition-colors"
          >
            <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
              <span className="text-background font-bold text-sm">L</span>
            </div>
            {(isExpanded || isHovered || isMobileOpen) && (
              <span>Logo</span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8" style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          
          {/* Core Hotel Management */}
          {renderSection("Core", coreItems, "core")}
          
          {/* Operations & Services */}
          {renderSection("Operations", operationsItems, "operations")}
          
          {/* Financial Management */}
          {renderSection("Financial", financialItems, "financial")}
          
          {/* Administration */}
          {renderSection("Administration", adminItems, "admin")}
          
          {/* Analytics & Reports */}
          {renderSection("Analytics", analyticsItems, "analytics")}
        </div>

        {/* Widget */}
        {(isExpanded || isHovered || isMobileOpen) && (
          <div className="px-4 pb-6">
            <SidebarWidget />
          </div>
        )}
      </div>
    </aside>
  );
};

export { AppSidebar as Sidebar };
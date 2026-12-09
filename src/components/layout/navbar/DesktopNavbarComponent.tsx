
"use client";

import { Box } from "lucide-react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { menuList } from "@/lib/menu-list";
import type { MenuItem } from "./NavbarComponent";

export default function DesktopNavbarComponent() {
  return (
    <nav className="hidden items-center justify-between py-3 min-[480px]:flex">
      <Link href="/" aria-label="Home" className="flex items-center">
        <Box className="size-6" aria-hidden="true" />
      </Link>
      <NavigationMenu>
        <NavigationMenuList className="gap-4">
          {menuList.map((item) => renderMenuItem(item))}
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}

// render url and name of each pages
export const renderMenuItem = (item: MenuItem) => {
  return (
    <NavigationMenuItem key={item.name}>
      <NavigationMenuLink href={item.url} className="text-sm italic">
        {item.name}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
}

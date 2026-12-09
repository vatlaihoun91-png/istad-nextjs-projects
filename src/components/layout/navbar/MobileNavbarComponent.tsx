
import { Box, Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { menuList } from "@/lib/menu-list";

export default function MobileNavbarComponent() {
  return (
    <div className="hidden items-center justify-between py-3 max-[479px]:flex">
      <Link href="/" aria-label="Home" className="flex items-center">
        <Box className="size-6" aria-hidden="true" />
      </Link>
      <Sheet>
        <SheetTrigger render={<Button variant="outline" size="icon" />}>
          <Menu className="size-4" />
        </SheetTrigger>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              <Link href="/" aria-label="Home" className="flex items-center">
                <Box className="size-6" aria-hidden="true" />
              </Link>
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-6 p-4">
            {menuList.map((item) => (
              <Link key={item.name} href={item.url}>
                {item.name}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
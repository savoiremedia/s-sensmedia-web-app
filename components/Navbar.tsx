"use client";
import { cn } from "cn";
import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CplCalculator from "@/components/CplCalculator";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAVBAR_MENU, type NavbarItem } from "@/lib/constant";

export default function Navbar() {
  const [isToggle, setIsToggle] = useState(false);
  const [cplOpen, setCplOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="">
        <div className="flex  items-center justify-between gap-6 px-4 md:px-6">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.avif"
              height={100}
              width={100}
              alt="S-Sense Media logo"
              priority
              title="S-Sense Media"
            />
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <nav aria-label="Main">
              <NavigationMenu>
                <NavigationMenuList>
                  {NAVBAR_MENU.slice(0, 6).map((item) =>
                    item.subMenu?.length ? (
                      <NavigationMenuItem key={item.name}>
                        <NavigationMenuTrigger>
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul
                            className={cn(
                              "flex p-3",
                              item.subMenu.some(
                                (group) => group.subMenu?.length,
                              )
                                ? "items-start gap-6"
                                : "min-w-48 flex-col gap-0.5",
                            )}
                          >
                            {item.subMenu.map((group) => (
                              <li key={group.name} className="w-max min-w-40">
                                <DesktopMenuGroup
                                  item={group}
                                  pathname={pathname}
                                />
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ) : (
                      <NavigationMenuItem key={item.name}>
                        <NavigationMenuLink
                          render={<Link href={item.link ?? "#"} />}
                          className={navigationMenuTriggerStyle()}
                          active={pathname === item.link}
                          closeOnClick
                        >
                          {item.name}
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ),
                  )}
                </NavigationMenuList>
              </NavigationMenu>
            </nav>
            <button
              onClick={() => setCplOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFD84D] px-4 py-2 text-[0.7rem] font-extrabold tracking-[0.14em] text-[#132B3F] uppercase shadow-sm transition-all duration-200 hover:bg-[#132B3F] hover:text-white hover:shadow-md"
            >
              CPL Calculator
            </button>
          </div>

          <div className="lg:hidden">
            <Sheet open={isToggle} onOpenChange={setIsToggle}>
              <SheetTrigger
                aria-label="Open menu"
                render={
                  <Button variant="ghost">
                    <Menu />
                  </Button>
                }
              />
              <SheetContent
                side="left"
                className="gap-0 p-0 "
                showCloseButton={false}
              >
                <SheetHeader className="border-b border-border px-4 py-0">
                  <SheetTitle>
                    <Link href="/" onClick={() => setIsToggle(false)}>
                      <Image
                        src="/logo.avif"
                        height={70}
                        width={70}
                        alt="S-Sense Media logo"
                        title="S-Sense Media"
                        priority
                      />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile"
                  className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4 "
                >
                  {NAVBAR_MENU.slice(0, 6).map((item) => (
                    <MobileMenuItem
                      key={item.name}
                      item={item}
                      pathname={pathname}
                      onNavigate={() => setIsToggle(false)}
                    />
                  ))}
                  <button
                    onClick={() => {
                      setIsToggle(false);
                      setCplOpen(true);
                    }}
                    className="mt-2 flex bg-[#FFD84D] cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[#132B3F] hover:text-white"
                  >
                    CPL Calculator
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <CplCalculator open={cplOpen} onClose={() => setCplOpen(false)} />
    </>
  );
}

function DesktopMenuGroup({
  item,
  pathname,
}: {
  item: NavbarItem;
  pathname: string;
}) {
  if (item.subMenu?.length) {
    return (
      <div className="flex flex-col gap-1 ">
        <p className="px-3 pt-1 pb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {item.link ? (
            <Link
              href={item.link}
              className="transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </p>
        <ul className="flex flex-col gap-0.5">
          {item.subMenu.map((child) => (
            <li key={child.name}>
              {child.subMenu?.length ? (
                <DesktopMenuGroup item={child} pathname={pathname} />
              ) : (
                <NavigationMenuLink
                  render={<Link href={child.link ?? "#"} />}
                  className="block rounded-xl px-3 py-2 text-sm"
                  active={pathname === child.link}
                  closeOnClick
                >
                  {child.name}
                </NavigationMenuLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <NavigationMenuLink
      render={<Link href={item.link ?? "#"} />}
      className="block rounded-xl px-3 py-2 text-sm"
      active={pathname === item.link}
      closeOnClick
    >
      {item.name}
    </NavigationMenuLink>
  );
}

function MobileMenuItem({
  item,
  pathname,
  onNavigate,
}: {
  item: NavbarItem;
  pathname: string;
  onNavigate: () => void;
}) {
  if (item.subMenu?.length) {
    return (
      <Collapsible>
        <div className="flex items-center gap-1">
          {item.link ? (
            <Link
              href={item.link}
              onClick={onNavigate}
              className={cn(
                "flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                pathname === item.link && "bg-muted",
              )}
            >
              {item.name}
            </Link>
          ) : (
            <CollapsibleTrigger className="flex flex-1 items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-muted">
              {item.name}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </CollapsibleTrigger>
          )}
          {item.link && (
            <CollapsibleTrigger
              aria-label={`Toggle ${item.name}`}
              className="group rounded-lg p-2.5 transition-colors hover:bg-muted"
            >
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </CollapsibleTrigger>
          )}
        </div>
        <CollapsibleContent>
          <div className="ml-4 flex flex-col gap-0.5 border-l border-border py-1 pl-3">
            {item.subMenu.map((child) => (
              <MobileMenuItem
                key={child.name}
                item={child}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <Link
      href={item.link ?? "#"}
      onClick={onNavigate}
      className={cn(
        "rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted hover:text-foreground",
        pathname === item.link && "bg-muted font-medium text-foreground",
      )}
    >
      {item.name}
    </Link>
  );
}
import { NAVBAR_MENU } from "@/lib/constant";

export const WHATSAPP_URL = "https://wa.me/918446661417";
export const CONTACT_PHONE = "+91 844666 1417";
export const CONTACT_TEL = "tel:+918446661417";

const servicesGroup = NAVBAR_MENU.find((item) => item.name === "Services");

const serviceLeaves =
  servicesGroup?.subMenu?.flatMap((group) => group.subMenu ?? []) ?? [];

export const SERVICE_OPTIONS: string[] = serviceLeaves.map((leaf) => leaf.name);

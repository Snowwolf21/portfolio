import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

// Single source of truth for social links (hero, footer).
export const socials: { name: string; href: string; Icon: IconType }[] = [
  { name: "GitHub", href: "https://github.com/Snowwolf21", Icon: FaGithub },
  { name: "LinkedIn", href: "https://linkedin.com/in/engakinkunmi", Icon: FaLinkedinIn },
  { name: "X", href: "https://x.com/engakinkunmi", Icon: FaXTwitter },
];

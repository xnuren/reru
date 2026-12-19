import {
  Copy,
  FileText,
  Globe,
  Image as ImageIcon,
  Link2,
  ListChecks,
  Mail,
  Paperclip,
  Send,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type IconKey =
  | "copy"
  | "send"
  | "shield"
  | "list"
  | "mail"
  | "file"
  | "link"
  | "image"
  | "paperclip"
  | "globe";

export const ICONS: Record<IconKey, LucideIcon> = {
  copy: Copy,
  send: Send,
  shield: ShieldCheck,
  list: ListChecks,
  mail: Mail,
  file: FileText,
  link: Link2,
  image: ImageIcon,
  paperclip: Paperclip,
  globe: Globe,
};

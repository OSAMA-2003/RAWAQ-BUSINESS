import {
  Award,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  Check,
  Code,
  Cpu,
  Eye,
  Facebook,
  Flag,
  Gem,
  GraduationCap,
  Handshake,
  HeartPulse,
  Image as ImageIcon,
  Mail,
  Megaphone,
  MessageCircle,
  Newspaper,
  Phone,
  Rocket,
  Scale,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/data/site";

const ICONS: Record<IconName, React.ComponentType<LucideProps>> = {
  megaphone: Megaphone,
  "heart-pulse": HeartPulse,
  brain: Brain,
  "shopping-bag": ShoppingBag,
  scale: Scale,
  briefcase: Briefcase,
  code: Code,
  "graduation-cap": GraduationCap,
  "building-2": Building2,
  users: Users,
  cpu: Cpu,
  "trending-up": TrendingUp,
  handshake: Handshake,
  rocket: Rocket,
  calendar: Calendar,
  newspaper: Newspaper,
  award: Award,
  sparkles: Sparkles,
  eye: Eye,
  target: Target,
  flag: Flag,
  gem: Gem,
  image: ImageIcon,
  check: Check,
  mail: Mail,
  phone: Phone,
  "message-circle": MessageCircle,
  facebook: Facebook,
};

export default function Icon({
  name,
  className = "ic",
}: {
  name: IconName;
  className?: string;
}) {
  const Comp = ICONS[name];
  return <Comp className={className} aria-hidden="true" />;
}

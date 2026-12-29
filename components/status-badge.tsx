import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  label: string;
  variant?: "default" | "success" | "warning" | "destructive" | "outline";
}

export function StatusBadge({ label, variant = "default" }: StatusBadgeProps) {
  return <Badge variant={variant}>{label}</Badge>;
}

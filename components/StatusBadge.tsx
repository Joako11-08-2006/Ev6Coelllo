import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type CourseStatus = "Activo" | "En Progreso" | "Finalizado";

interface StatusBadgeProps {
  status: CourseStatus;
  className?: string;
}

const statusConfig: Record<CourseStatus, { label: string; className: string }> = {
  Activo: {
    label: "Activo",
    className: "bg-green-100 text-green-800 border-green-200 hover:bg-green-100",
  },
  "En Progreso": {
    label: "En Progreso",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100",
  },
  Finalizado: {
    label: "Finalizado",
    className: "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-100",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={cn("font-medium text-xs px-2.5 py-0.5", config.className, className)}
    >
      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {config.label}
    </Badge>
  );
}

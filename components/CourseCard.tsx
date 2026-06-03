import Image from "next/image";
import { BookOpen } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { StatusBadge, type CourseStatus } from "@/components/StatusBadge";
import { ActionButton } from "@/components/ActionButton";

export interface Course {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  imagen?: string;
  duracion: number;
  status: CourseStatus;
}

interface CourseCardProps {
  course: Course;
  onVerDetalles?: (course: Course) => void;
}

const categoryColors: Record<string, string> = {
  Frontend: "bg-blue-50 text-blue-700",
  Backend: "bg-purple-50 text-purple-700",
  DevOps: "bg-orange-50 text-orange-700",
  Mobile: "bg-pink-50 text-pink-700",
  "Base de Datos": "bg-teal-50 text-teal-700",
  Seguridad: "bg-red-50 text-red-700",
};

export function CourseCard({ course, onVerDetalles }: CourseCardProps) {
  const colorClass = categoryColors[course.categoria] ?? "bg-gray-50 text-gray-700";

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
      {/* Imagen del curso */}
      <div className="relative h-44 w-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
        {course.imagen ? (
          <Image
            src={course.imagen}
            alt={course.nombre}
            fill
            className="object-cover"
          />
        ) : (
          <BookOpen className="h-16 w-16 text-slate-400" />
        )}
        <div className="absolute top-3 right-3">
          <StatusBadge status={course.status} />
        </div>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base leading-snug text-gray-900 line-clamp-2">
            {course.nombre}
          </h3>
        </div>
        <span
          className={`inline-block self-start rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClass}`}
        >
          {course.categoria}
        </span>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-gray-600 line-clamp-3">{course.descripcion}</p>
        <p className="mt-2 text-xs text-gray-400">
          Duración: <span className="font-medium text-gray-600">{course.duracion} horas</span>
        </p>
      </CardContent>

      <CardFooter className="pt-0">
        <ActionButton
          variant="primary"
          label="Ver Detalles"
          className="w-full"
          onClick={() => onVerDetalles?.(course)}
        />
      </CardFooter>
    </Card>
  );
}

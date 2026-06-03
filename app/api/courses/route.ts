import { NextResponse } from "next/server";
import { coursesData } from "@/lib/data";

// GET /api/courses — lista todos los cursos
export async function GET() {
  return NextResponse.json(coursesData, { status: 200 });
}

// POST /api/courses — registra un nuevo curso
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { nombre, categoria, duracion } = body;

    if (!nombre || !categoria || !duracion) {
      return NextResponse.json(
        { error: "Los campos nombre, categoria y duracion son requeridos." },
        { status: 400 }
      );
    }

    const newId = coursesData.length > 0 ? Math.max(...coursesData.map((c) => c.id)) + 1 : 1;

    const newCourse = {
      id: newId,
      nombre,
      categoria,
      duracion: Number(duracion),
      descripcion: body.descripcion ?? "Sin descripción.",
      status: body.status ?? "Activo",
    };

    coursesData.push(newCourse);

    return NextResponse.json(newCourse, { status: 201 });
  } catch {
    return NextResponse.json({ error: "JSON inválido en el cuerpo de la solicitud." }, { status: 400 });
  }
}

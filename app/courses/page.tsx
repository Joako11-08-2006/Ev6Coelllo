"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { CourseCard, type Course } from "@/components/CourseCard";
import { coursesData } from "@/lib/data";

const categories = ["Todos", ...Array.from(new Set(coursesData.map((c) => c.categoria)))];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filtered = coursesData.filter((c) => {
    const matchesSearch =
      c.nombre.toLowerCase().includes(search.toLowerCase()) ||
      c.descripcion.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || c.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Catálogo de Cursos</h1>
          <p className="mt-2 text-gray-500">
            Explora nuestros cursos tecnológicos y potencia tus habilidades.
          </p>

          {/* Search & Filter */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar cursos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm text-gray-500 mb-6">
          Mostrando <span className="font-semibold text-gray-800">{filtered.length}</span> cursos
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            No se encontraron cursos con ese criterio.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onVerDetalles={setSelectedCourse}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal detalle */}
      {selectedCourse && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-1">{selectedCourse.nombre}</h2>
            <p className="text-sm text-gray-500 mb-3">{selectedCourse.categoria}</p>
            <p className="text-gray-700 text-sm mb-4">{selectedCourse.descripcion}</p>
            <p className="text-sm text-gray-500">
              Duración:{" "}
              <span className="font-semibold text-gray-800">{selectedCourse.duracion} horas</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Estado:{" "}
              <span className="font-semibold text-gray-800">{selectedCourse.status}</span>
            </p>
            <button
              onClick={() => setSelectedCourse(null)}
              className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

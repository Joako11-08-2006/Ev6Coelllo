"use client";

import { useState } from "react";
import { BookOpen, CheckCircle, Clock, PlayCircle, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { coursesData } from "@/lib/data";
import type { Course } from "@/components/CourseCard";

const stats = [
  {
    label: "Total de Cursos",
    value: coursesData.length,
    icon: BookOpen,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Cursos Activos",
    value: coursesData.filter((c) => c.status === "Activo").length,
    icon: PlayCircle,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "En Progreso",
    value: coursesData.filter((c) => c.status === "En Progreso").length,
    icon: Clock,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
  {
    label: "Finalizados",
    value: coursesData.filter((c) => c.status === "Finalizado").length,
    icon: CheckCircle,
    color: "text-gray-600",
    bg: "bg-gray-50",
  },
];

function CourseRow({ course }: { course: Course }) {
  return (
    <div className="flex items-center justify-between py-3 border-b last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{course.nombre}</p>
        <p className="text-xs text-gray-500">{course.categoria} · {course.duracion}h</p>
      </div>
      <StatusBadge status={course.status} className="ml-3 shrink-0" />
    </div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("todos");

  const filteredCourses =
    activeTab === "todos"
      ? coursesData
      : activeTab === "activos"
      ? coursesData.filter((c) => c.status === "Activo")
      : activeTab === "progreso"
      ? coursesData.filter((c) => c.status === "En Progreso")
      : coursesData.filter((c) => c.status === "Finalizado");

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">TechSolutions — Panel de gestión de cursos</p>
          </div>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Nuevo Curso
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Courses table with Tabs */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Lista de Cursos</CardTitle>
                <CardDescription className="mt-1">Gestiona todos los cursos del catálogo</CardDescription>
              </div>
              <Badge variant="secondary">{filteredCourses.length} cursos</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="todos">Todos</TabsTrigger>
                <TabsTrigger value="activos">Activos</TabsTrigger>
                <TabsTrigger value="progreso">En Progreso</TabsTrigger>
                <TabsTrigger value="finalizados">Finalizados</TabsTrigger>
              </TabsList>

              {["todos", "activos", "progreso", "finalizados"].map((tab) => (
                <TabsContent key={tab} value={tab}>
                  {filteredCourses.length === 0 ? (
                    <p className="text-sm text-center text-gray-400 py-8">
                      No hay cursos en esta categoría.
                    </p>
                  ) : (
                    <div>
                      {filteredCourses.map((course) => (
                        <CourseRow key={course.id} course={course} />
                      ))}
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Category breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Distribución por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {Array.from(new Set(coursesData.map((c) => c.categoria))).map((cat) => {
                const count = coursesData.filter((c) => c.categoria === cat).length;
                return (
                  <div key={cat} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">{cat}</span>
                    <Badge variant="secondary" className="text-xs">
                      {count}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
